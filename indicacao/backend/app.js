import express from "express";
import helmet from "helmet";
import cors from "cors";
import formRoutes from "./routes/form.js";
import adminAuthMiddleware, {
  createSession,
  adminSessions,
  ADMIN_SESSION_TTL_MS,
  ADMIN_PASSWORD,
} from "./middleware/adminAuth.js";

const app = express();

const PORT = process.env.PORT || 1001;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`API ouvindo em http://localhost:${PORT}`);
});

// --- CORS ---
// Configuração simplificada: permite todas as origens por padrão.
// Se quiser restringir, defina lógica personalizada ou ajuste aqui para usar
// process.env.PUBLIC_BASE_URL ou outra variável.
app.use(helmet());

app.use(express.json({ limit: "1mb" }));

app.use(
  cors({
    // origin: true reflete o Origin da requisição e permite CORS dinâmico.
    origin: true,
    credentials: true,
  })
);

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

// --- Views admin muito simples (HTML inline) ---
app.get("/admin/login", (req, res) => {
  const frontend = process.env.PUBLIC_BASE_URL || "http://localhost:5173";
  return res.redirect(302, `${frontend.replace(/\/$/, "")}/admin/login`);
});

app.post(
  "/admin/login",
  express.urlencoded({ extended: false }),
  (req, res) => {
    if (!ADMIN_PASSWORD)
      return res.status(503).send("ADMIN_PASSWORD não configurada.");
    const pass = (req.body.password || "").toString();
    if (pass !== ADMIN_PASSWORD) {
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
    // Se for XHR/API (fetch/axios) prefer retornar JSON com token (SPA pode armazenar)
    const wantsJson =
      (req.headers["x-requested-with"] || "").toLowerCase() ===
        "xmlhttprequest" ||
      (req.headers.accept || "").toLowerCase().includes("application/json") ||
      (req.headers["content-type"] || "")
        .toLowerCase()
        .includes("application/json");

    // seta cookie apenas se permitido por configuração
    const allowCookie = process.env.ADMIN_ALLOW_COOKIE !== "0";
    if (allowCookie) {
      res.setHeader(
        "Set-Cookie",
        `admin_session=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${
          ADMIN_SESSION_TTL_MS / 1000
        }`
      );
    }

    if (wantsJson) {
      return res.json({ ok: true, token });
    }
    return res.redirect(302, "/admin");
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

// --- Error handler global (inclui CORS) ---
// Mantém formato consistente e evita stack trace em produção.
// Colocar antes de export default.
app.use((err, req, res, next) => {
  // Erros de CORS não são tratados de forma especial aqui.
  console.error("[ERR]", err?.message || err);
  res.status(500).json({ ok: false, error: "Erro interno" });
});

export default app;
