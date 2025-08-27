import express from "express";
import pool from "../db.js";
import crypto from "node:crypto";

const router = express.Router();

// --- Helpers de validação ---
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v || "");
const isPhone = (v) => /^\+?[0-9\s\-()]{8,20}$/.test(v || "");
const cleanStr = (v, max) => {
  const s = (v ?? "").toString().trim();
  return s.length > max ? s.slice(0, max) : s;
};
const badReq = (res, msg) => res.status(400).json({ ok: false, error: msg });

// --- Util para hash estável do payload ---
function stableStringify(obj) {
  if (obj === null || typeof obj !== "object") return JSON.stringify(obj);
  if (Array.isArray(obj)) return `[${obj.map(stableStringify).join(",")}]`;
  const keys = Object.keys(obj).sort();
  return `{${keys
    .map((k) => JSON.stringify(k) + ":" + stableStringify(obj[k]))
    .join(",")}}`;
}

// --- Debounce por IP + payload para evitar reenvios repetidos (15s) ---
const SUBMIT_DEBOUNCE_MS = 15_000;
const submissionCache = new Map();

function debounceSubmission(req, res, next) {
  try {
    const ip =
      req.ip ||
      req.headers["x-forwarded-for"] ||
      req.connection?.remoteAddress ||
      "unknown";
    const payloadKey = crypto
      .createHash("sha256")
      .update(String(ip) + "|" + stableStringify(req.body || {}))
      .digest("hex");
    const now = Date.now();
    const last = submissionCache.get(payloadKey);
    if (last && now - last < SUBMIT_DEBOUNCE_MS) {
      return res.status(429).json({
        ok: false,
        error:
          "Requisição duplicada detectada. Aguarde alguns segundos e tente novamente.",
      });
    }
    submissionCache.set(payloadKey, now);
    // limpeza eventual para evitar crescimento sem limites
    if (submissionCache.size > 10_000) {
      for (const [k, t] of submissionCache) {
        if (now - t > SUBMIT_DEBOUNCE_MS * 4) submissionCache.delete(k);
      }
    }
    next();
  } catch (err) {
    next(err);
  }
}

// --- Health deste módulo ---
router.get("/health", async (_req, res) => {
  try {
    // checagem rápida do pool e ping explícito
    const [rows] = await pool.query("SELECT 1 AS ok");
    const dbOk = rows && rows[0] && rows[0].ok === 1;
    res.json({ ok: true, db: dbOk });
  } catch (e) {
    // log completo no servidor
    console.error("/health DB error:", e);
    // resposta com mais detalhes de diagnóstico (sem vazar credenciais)
    const target =
      process.env.DB_SOCKET ||
      `${process.env.DB_HOST}:${process.env.DB_PORT || 3306}`;
    res.status(500).json({
      ok: false,
      error: e?.message || String(e) || "health check failed",
      code: e?.code || null,
      errno: e?.errno || null,
      sqlState: e?.sqlState || null,
      target,
    });
  }
});

// Health sem DB
router.get("/healthz", (_req, res) => {
  res.json({ ok: true, service: "routes/form", uptime: process.uptime() });
});

// --- CREATE ---
router.post("/indicacoes", debounceSubmission, async (req, res) => {
  try {
    const {
      nome_indicador,
      email_indicador,
      telefone_indicador,
      empresa_indicador,
      nome_cliente,
      email_cliente,
      telefone_cliente,
      empresa_cliente,
    } = req.body || {};

    // validações mínimas
    if (!nome_indicador) return badReq(res, "nome_indicador é obrigatório");
    if (!email_indicador || !isEmail(email_indicador))
      return badReq(res, "email_indicador inválido");
    if (!nome_cliente) return badReq(res, "nome_cliente é obrigatório");
    if (!email_cliente || !isEmail(email_cliente))
      return badReq(res, "email_cliente inválido");
    if (telefone_indicador && !isPhone(telefone_indicador))
      return badReq(res, "telefone_indicador inválido");
    if (telefone_cliente && !isPhone(telefone_cliente))
      return badReq(res, "telefone_cliente inválido");

    const params = {
      nome_indicador: cleanStr(nome_indicador, 150),
      email_indicador: cleanStr(email_indicador, 150),
      telefone_indicador: cleanStr(telefone_indicador, 20),
      empresa_indicador: cleanStr(empresa_indicador, 150),
      nome_cliente: cleanStr(nome_cliente, 150),
      email_cliente: cleanStr(email_cliente, 150),
      telefone_cliente: cleanStr(telefone_cliente, 20),
      empresa_cliente: cleanStr(empresa_cliente, 150),
    };

    const sql = `
      INSERT INTO indicacao_form
      (nome_indicador, email_indicador, telefone_indicador, empresa_indicador,
       nome_cliente, email_cliente, telefone_cliente, empresa_cliente)
      VALUES (:nome_indicador, :email_indicador, :telefone_indicador, :empresa_indicador,
              :nome_cliente, :email_cliente, :telefone_cliente, :empresa_cliente)
    `;
    const [result] = await pool.execute(sql, params);

    res.status(201).json({ ok: true, id: result.insertId });
  } catch (e) {
    console.error(e);
    const devMsg =
      process.env.NODE_ENV === "production"
        ? "Erro ao criar indicação"
        : e.sqlMessage || e.message || "Erro ao criar indicação";
    res.status(500).json({ ok: false, error: devMsg });
  }
});

// --- LIST (com paginação e busca simples) ---
router.get("/indicacoes", async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page || "1", 10), 1);
    const pageSize = Math.min(
      Math.max(parseInt(req.query.pageSize || "10", 10), 1),
      100
    );
    const search = (req.query.search || "").toString().trim();

    const where = [];
    const args = {};
    if (search) {
      where.push(`(
        nome_indicador LIKE :q OR email_indicador LIKE :q OR
        nome_cliente LIKE :q OR email_cliente LIKE :q
      )`);
      args.q = `%${search}%`;
    }
    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";

    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM indicacao_form ${whereSql}`,
      args
    );

    const [rows] = await pool.query(
      `SELECT id, nome_indicador, email_indicador, telefone_indicador, empresa_indicador,
              nome_cliente, email_cliente, telefone_cliente, empresa_cliente, created_at
         FROM indicacao_form
         ${whereSql}
         ORDER BY id DESC
         LIMIT :limit OFFSET :offset`,
      { ...args, limit: pageSize, offset: (page - 1) * pageSize }
    );

    res.json({ ok: true, page, pageSize, total, data: rows });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Erro ao listar indicações" });
  }
});

// --- READ by ID ---
router.get("/indicacoes/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return badReq(res, "id inválido");

    const [rows] = await pool.query(
      `SELECT id, nome_indicador, email_indicador, telefone_indicador, empresa_indicador,
              nome_cliente, email_cliente, telefone_cliente, empresa_cliente, created_at
         FROM indicacao_form WHERE id = :id LIMIT 1`,
      { id }
    );

    if (!rows.length)
      return res
        .status(404)
        .json({ ok: false, error: "Registro não encontrado" });
    res.json({ ok: true, data: rows[0] });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Erro ao buscar indicação" });
  }
});

// --- UPDATE (PUT total) ---
router.put("/indicacoes/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return badReq(res, "id inválido");

    const {
      nome_indicador,
      email_indicador,
      telefone_indicador,
      empresa_indicador,
      nome_cliente,
      email_cliente,
      telefone_cliente,
      empresa_cliente,
    } = req.body || {};

    if (!nome_indicador) return badReq(res, "nome_indicador é obrigatório");
    if (!email_indicador || !isEmail(email_indicador))
      return badReq(res, "email_indicador inválido");
    if (!nome_cliente) return badReq(res, "nome_cliente é obrigatório");
    if (!email_cliente || !isEmail(email_cliente))
      return badReq(res, "email_cliente inválido");
    if (telefone_indicador && !isPhone(telefone_indicador))
      return badReq(res, "telefone_indicador inválido");
    if (telefone_cliente && !isPhone(telefone_cliente))
      return badReq(res, "telefone_cliente inválido");

    const [result] = await pool.execute(
      `UPDATE indicacao_form
          SET nome_indicador = :nome_indicador,
              email_indicador = :email_indicador,
              telefone_indicador = :telefone_indicador,
              empresa_indicador = :empresa_indicador,
              nome_cliente = :nome_cliente,
              email_cliente = :email_cliente,
              telefone_cliente = :telefone_cliente,
              empresa_cliente = :empresa_cliente
        WHERE id = :id`,
      {
        id,
        nome_indicador: cleanStr(nome_indicador, 150),
        email_indicador: cleanStr(email_indicador, 150),
        telefone_indicador: cleanStr(telefone_indicador, 20),
        empresa_indicador: cleanStr(empresa_indicador, 150),
        nome_cliente: cleanStr(nome_cliente, 150),
        email_cliente: cleanStr(email_cliente, 150),
        telefone_cliente: cleanStr(telefone_cliente, 20),
        empresa_cliente: cleanStr(empresa_cliente, 150),
      }
    );

    if (result.affectedRows === 0)
      return res
        .status(404)
        .json({ ok: false, error: "Registro não encontrado" });
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Erro ao atualizar indicação" });
  }
});

// --- PATCH (parcial) ---
router.patch("/indicacoes/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return badReq(res, "id inválido");

    // constrói update dinâmico apenas com campos enviados
    const allow = [
      "nome_indicador",
      "email_indicador",
      "telefone_indicador",
      "empresa_indicador",
      "nome_cliente",
      "email_cliente",
      "telefone_cliente",
      "empresa_cliente",
    ];
    const set = [];
    const params = { id };
    for (const k of allow) {
      if (k in req.body) {
        let v = req.body[k];
        if (k.includes("email") && v && !isEmail(v))
          return badReq(res, `${k} inválido`);
        if (k.includes("telefone") && v && !isPhone(v))
          return badReq(res, `${k} inválido`);
        const max =
          k.includes("email") || k.includes("nome") || k.includes("empresa")
            ? 150
            : 20;
        set.push(`${k} = :${k}`);
        params[k] = cleanStr(v, max);
      }
    }
    if (!set.length) return badReq(res, "Nenhum campo válido para atualizar");

    const [result] = await pool.execute(
      `UPDATE indicacao_form SET ${set.join(", ")} WHERE id = :id`,
      params
    );

    if (result.affectedRows === 0)
      return res
        .status(404)
        .json({ ok: false, error: "Registro não encontrado" });
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Erro no patch" });
  }
});

export default router;
