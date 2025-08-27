import express from "express";
import helmet from "helmet";
import cors from "cors";
import formRoutes from "./routes/form.js";

const app = express();

const PORT = process.env.PORT || 1001;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`API ouvindo em http://localhost:${PORT}`);
});

const allowed = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(helmet());

app.use(express.json({ limit: "1mb" }));

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowed.includes(origin)) return cb(null, true);
      return cb(new Error("Origin not allowed by CORS"), false);
    },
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
app.use("/v1/api", formRoutes);

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

export default app;
