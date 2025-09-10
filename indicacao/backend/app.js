import express from "express";
import helmet from "helmet";
import cors from "cors";
import formRoutes from "./routes/form.js";
import pool, { verifyConnection } from "./db.js";
import adminAuthMiddleware, {
  createSession,
  adminSessions,
  ADMIN_SESSION_TTL_MS,
  ADMIN_PASSWORD,
} from "./middleware/adminAuth.js";

const app = express();

const PORT = process.env.PORT || 1001;

// Verifica conexão com banco antes (log assíncrono, não bloqueia start completo)
verifyConnection().catch((e) => {
  console.error("[BOOT] Falha ao verificar DB:", e.code || e.message || e);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`API ouvindo em http://localhost:${PORT}`);
});

// Configuração de CORS permissiva - permite todas as origens
app.use(
  cors({
    origin: true, // Permite qualquer origem
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-Requested-With",
      "Accept",
      "Origin",
    ],
    optionsSuccessStatus: 200, // Para suportar browsers legados
  })
);

app.use(helmet());

app.use(express.json({ limit: "1mb" }));

// Log simples de duração para endpoints de indicação (diagnóstico de timeout)
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    if (req.originalUrl.includes("/indicacoes")) {
      const dur = Date.now() - start;
      console.log(
        `[REQ] ${req.method} ${req.originalUrl} -> ${res.statusCode} em ${dur}ms`
      );
    }
  });
  next();
});

// --- Rate limit simples por IP (anti-DDoS básico) ---
const RATE_WINDOW_MS = 60_000; // 1 minuto
const RATE_MAX = 120; // máx. 120 req/min por IP
const ipHits = new Map(); // ip => [timestamps]

app.use((req, res, next) => {
  const now = Date.now();
  const ip =
    req.ip ||
    req.headers["x-forwarded-for"] ||
    req.connection?.remoteAddress ||
    "unknown";

  let hits = ipHits.get(ip) || [];
  hits = hits.filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_MAX) {
    return res.status(429).json({
      success: false,
      message: "Muitas requisições. Aguarde um pouco e tente novamente.",
    });
  }
  hits.push(now);
  ipHits.set(ip, hits);

  if (ipHits.size > 5000) {
    for (const [key, arr] of ipHits) {
      const pruned = arr.filter((t) => now - t < RATE_WINDOW_MS);
      if (pruned.length) ipHits.set(key, pruned);
      else ipHits.delete(key);
    }
  }
  next();
});

// --- Rotas ---
// Protege rota de export para exigir sessão admin (mesmo acesso direto via URL)
app.use("/v1/api/indicacoes/export", adminAuthMiddleware);
app.use("/v1/api", formRoutes);

// Ping de diagnóstico do DB (não expor publicamente sem proteção em produção se sensível)
app.get("/v1/api/_db_ping", async (req, res) => {
  try {
    const t0 = Date.now();
    await pool.query("SELECT 1 AS ok");
    res.json({ ok: true, tookMs: Date.now() - t0 });
  } catch (e) {
    console.error("[DB_PING] Erro detalhado:", {
      code: e.code,
      errno: e.errno,
      message: e.message,
      sqlState: e.sqlState,
      stack: process.env.NODE_ENV !== "production" ? e.stack : undefined,
    });
    res.status(500).json({
      ok: false,
      error: e.code || e.message,
      details:
        process.env.NODE_ENV !== "production"
          ? {
              errno: e.errno,
              sqlState: e.sqlState,
            }
          : undefined,
    });
  }
});

// --- Views admin muito simples (HTML inline) ---
app.get("/admin/login", (req, res) => {
  const frontend = process.env.PUBLIC_BASE_URL || "http://localhost:5173";
  return res.redirect(302, `${frontend.replace(/\/$/, "")}/admin/login`);
});

// Handler reutilizável para login admin (usado em /admin/login e /v1/api/admin/login)
function handleAdminLogin(req, res) {
  if (!ADMIN_PASSWORD)
    return res.status(503).send("ADMIN_PASSWORD não configurada.");
  const pass = (req.body.password || "").toString();
  if (pass !== ADMIN_PASSWORD) {
    // Em chamadas JSON sempre responder JSON
    const wantsJson =
      (req.headers["x-requested-with"] || "").toLowerCase() ===
        "xmlhttprequest" ||
      (req.headers.accept || "").toLowerCase().includes("application/json") ||
      (req.headers["content-type"] || "")
        .toLowerCase()
        .includes("application/json");
    if (wantsJson)
      return res.status(401).json({ ok: false, error: "Senha inválida" });
    return res
      .status(401)
      .send('Senha inválida. <a href="/admin/login">Tentar novamente</a>');
  }
  const token = createSession(
    req.ip ||
      req.headers["x-forwarded-for"] ||
      req.connection?.remoteAddress ||
      "unknown"
  );
  const wantsJson =
    (req.headers["x-requested-with"] || "").toLowerCase() ===
      "xmlhttprequest" ||
    (req.headers.accept || "").toLowerCase().includes("application/json") ||
    (req.headers["content-type"] || "")
      .toLowerCase()
      .includes("application/json");
  const allowCookie = process.env.ADMIN_ALLOW_COOKIE !== "0";
  if (allowCookie) {
    res.setHeader(
      "Set-Cookie",
      `admin_session=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${
        ADMIN_SESSION_TTL_MS / 1000
      }`
    );
  }
  if (wantsJson) return res.json({ ok: true, token });
  return res.redirect(302, "/admin");
}

app.post(
  "/admin/login",
  express.urlencoded({ extended: false }),
  handleAdminLogin
);
// Alias sob o prefixo de API para ambientes onde somente /v1/api/* é roteado ao backend.
app.post(
  "/v1/api/admin/login",
  express.urlencoded({ extended: false }),
  (req, res) => {
    // Força resposta JSON neste alias (uso exclusivo de XHR)
    req.headers.accept = "application/json";
    return handleAdminLogin(req, res);
  }
);

app.get("/admin/logout", (req, res) => {
  const cookie = (req.headers.cookie || "")
    .split(/; */)
    .find((c) => c.startsWith("admin_session="));
  if (cookie) {
    const token = cookie.split("=")[1];
    adminSessions.delete(token);
  }
  res.setHeader(
    "Set-Cookie",
    "admin_session=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0"
  );
  res.redirect(302, "/admin/login");
});

// Página principal admin (usa endpoint de export existente)
app.get("/admin", adminAuthMiddleware, (req, res) => {
  const frontend = process.env.PUBLIC_BASE_URL || "http://localhost:5173";
  return res.redirect(302, `${frontend.replace(/\/$/, "")}/admin`);
});

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

// --- Error handler global ---
// Mantém formato consistente e evita stack trace em produção.
// Colocar antes de export default.
app.use((err, req, res, next) => {
  console.error("[ERR]", err?.message || err);
  res.status(500).json({ ok: false, error: "Erro interno" });
});

export default app;
