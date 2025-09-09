import dotenv from "dotenv";
import crypto from "node:crypto";

dotenv.config();

// --- Config simples de autenticação admin por senha em var de ambiente ---
const _rawAdminPassword =
  process.env.ADMIN_PASSWORD || process.env.EXPORT_ADMIN_PASSWORD || "";
// remove aspas simples/duplas ao redor caso o .env tenha valores entre aspas
export const ADMIN_PASSWORD = _rawAdminPassword
  ? _rawAdminPassword.replace(/^['"]|['"]$/g, "")
  : undefined;
export const ADMIN_SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2h
export const adminSessions = new Map(); // token => { createdAt, ip }

export function createSession(ip) {
  const token = crypto.randomBytes(24).toString("hex");
  adminSessions.set(token, { createdAt: Date.now(), ip });
  return token;
}

export function purgeOldSessions() {
  const now = Date.now();
  for (const [t, meta] of adminSessions) {
    if (now - meta.createdAt > ADMIN_SESSION_TTL_MS) adminSessions.delete(t);
  }
}

export function adminAuthMiddleware(req, res, next) {
  purgeOldSessions();
  if (!ADMIN_PASSWORD) {
    return res
      .status(503)
      .send("Admin desabilitado: defina ADMIN_PASSWORD no ambiente.");
  }
  // 1) cookie-based session (legacy)
  const allowCookie = process.env.ADMIN_ALLOW_COOKIE !== "0";
  if (allowCookie) {
    const cookie = (req.headers.cookie || "")
      .split(/; */)
      .find((c) => c.startsWith("admin_session="));
    if (cookie) {
      const token = cookie.split("=")[1];
      const data = adminSessions.get(token);
      if (data && Date.now() - data.createdAt <= ADMIN_SESSION_TTL_MS) {
        return next();
      }
    }
  }
  // 2) Authorization: Bearer <token> (useful for SPA/scripted clients)
  const auth = req.headers.authorization || req.headers.Authorization || "";
  if (auth.startsWith("Bearer ")) {
    const token = auth.slice(7).trim();
    const data = adminSessions.get(token);
    if (data && Date.now() - data.createdAt <= ADMIN_SESSION_TTL_MS) {
      return next();
    }
  }
  // 3) fallback: token via query param ?admin_token=...
  if (req.query && req.query.admin_token) {
    const token = String(req.query.admin_token || "");
    const data = adminSessions.get(token);
    if (data && Date.now() - data.createdAt <= ADMIN_SESSION_TTL_MS) {
      return next();
    }
  }
  // Não autenticado: comportamento diferente para navegadores (HTML) e API clients.
  const accept = (req.headers.accept || "").toLowerCase();
  if (accept.includes("text/html")) {
    // navegador: redireciona para a SPA de login (frontend)
    const frontend = process.env.PUBLIC_BASE_URL || "http://localhost:5173";
    return res.redirect(302, `${frontend.replace(/\/$/, "")}/admin/login`);
  }
  // clients API (curl/fetch): retorna 401 JSON para impedir download direto
  return res.status(401).json({ ok: false, error: "Não autorizado" });
}

export default adminAuthMiddleware;
