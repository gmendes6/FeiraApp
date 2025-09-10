import express from "express";
import adminAuthMiddleware from "../middleware/adminAuth.js";
import pool from "../db.js";
import crypto from "node:crypto";
import ExcelJS from "exceljs";

const router = express.Router();

// Protege export diretamente no router para não depender da ordem em app.js
router.use("/indicacoes/export", adminAuthMiddleware);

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

// --- CREATE ---
router.post("/indicacoes", debounceSubmission, async (req, res) => {
  // Desestrutura fora do try para estar disponível mesmo em erros de conexão (evita ReferenceError)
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
  const bodySnapshot = {
    nome_indicador,
    email_indicador,
    telefone_indicador,
    empresa_indicador,
    nome_cliente,
    email_cliente,
    telefone_cliente,
    empresa_cliente,
  };
  try {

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
    // Inserção com retry único em caso de ETIMEDOUT (timeout de conexão)
    let result;
    try {
      ;[result] = await pool.execute(sql, params);
    } catch (err) {
      if (err?.code === "ETIMEDOUT") {
        console.warn("[CREATE indicacoes] ETIMEDOUT na primeira tentativa, retry uma vez...");
        try {
          ;[result] = await pool.execute(sql, params);
        } catch (err2) {
          // Propaga segundo erro, marcando que houve retry
          err2._firstTryTimeout = true; // flag interna
          throw err2;
        }
      } else {
        throw err;
      }
    }

    res.status(201).json({ ok: true, id: result.insertId });
  } catch (e) {
    console.error("[CREATE indicacoes] erro bruto:", e);
    console.error("[CREATE indicacoes] detalhes resumidos", {
      code: e?.code,
      errno: e?.errno,
      sqlState: e?.sqlState,
      fatal: e?.fatal,
      message: e?.message,
      sql: e?.sql,
      parameters: bodySnapshot,
    });
    if (e && e.code === "ETIMEDOUT") {
      const host = process.env.DB_HOST;
      const port = process.env.DB_PORT;
      const ct = process.env.DB_CONNECT_TIMEOUT_MS || "5000";
      return res.status(503).json({
        ok: false,
        error:
          `Serviço indisponível: timeout ao conectar no banco (${host}:${port}) dentro de ${ct}ms. Verifique firewall/host/porta.`,
        code: e.code,
        retried: !!e._firstTryTimeout,
      });
    }
    if (e && e.code === "ER_ACCESS_DENIED_ERROR") {
      return res.status(502).json({
        ok: false,
        error:
          "Erro de autenticação/permissão no banco (ER_ACCESS_DENIED_ERROR). Verifique credenciais.",
        code: e.code,
      });
    }
    if (e && e.code === "ER_NO_SUCH_TABLE") {
      return res.status(500).json({
        ok: false,
        error:
          "Tabela indicacao_form não existe. Execute o script de criação antes de enviar indicações.",
        code: e.code,
      });
    }
    if (e && e.code === "ER_DATA_TOO_LONG") {
      return res.status(400).json({
        ok: false,
        error:
          "Um dos campos excedeu o tamanho máximo permitido (DATA_TOO_LONG). Revise comprimentos.",
        code: e.code,
      });
    }
    const debug = process.env.DEBUG_ERRORS === "1";
    const baseMsg = "Erro ao criar indicação";
    const detailed = e?.sqlMessage || e?.message;
    res.status(500).json({
      ok: false,
      error: debug && detailed ? `${baseMsg}: ${detailed}` : baseMsg,
      code: debug ? e?.code : undefined,
    });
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

// --- EXPORT XLSX ---
router.get("/indicacoes/export", async (req, res) => {
  try {
    const format = (req.query.format || "xlsx").toString().toLowerCase();
    const [rows] = await pool.query(
      `SELECT id, nome_indicador, email_indicador, telefone_indicador, empresa_indicador,
              nome_cliente, email_cliente, telefone_cliente, empresa_cliente, created_at
         FROM indicacao_form
         ORDER BY id DESC`
    );

    if (format === "csv") {
      const headers = [
        "ID",
        "Nome Indicador",
        "Email Indicador",
        "Telefone Indicador",
        "Empresa Indicador",
        "Nome Cliente",
        "Email Cliente",
        "Telefone Cliente",
        "Empresa Cliente",
        "Criado em",
      ];
      const escapeCsv = (v) => {
        if (v == null) return "";
        const s = String(v);
        return /[";\n,]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      };
      const lines = [headers.join(";")];
      for (const r of rows) {
        lines.push(
          [
            r.id,
            r.nome_indicador,
            r.email_indicador,
            r.telefone_indicador,
            r.empresa_indicador,
            r.nome_cliente,
            r.email_cliente,
            r.telefone_cliente,
            r.empresa_cliente,
            r.created_at ? new Date(r.created_at).toISOString() : "",
          ]
            .map(escapeCsv)
            .join(";")
        );
      }
      const csv = "\uFEFF" + lines.join("\n");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="indicacoes_${Date.now()}.csv"`
      );
      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      return res.send(csv);
    }

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Indicações");

    // cabeçalho
    sheet.columns = [
      { header: "ID", key: "id", width: 10 },
      { header: "Nome Indicador", key: "nome_indicador", width: 30 },
      { header: "Email Indicador", key: "email_indicador", width: 30 },
      { header: "Telefone Indicador", key: "telefone_indicador", width: 20 },
      { header: "Empresa Indicador", key: "empresa_indicador", width: 25 },
      { header: "Nome Cliente", key: "nome_cliente", width: 30 },
      { header: "Email Cliente", key: "email_cliente", width: 30 },
      { header: "Telefone Cliente", key: "telefone_cliente", width: 20 },
      { header: "Empresa Cliente", key: "empresa_cliente", width: 25 },
      { header: "Criado em", key: "created_at", width: 22 },
    ];

    // linhas
    rows.forEach((r) => {
      sheet.addRow({
        id: r.id,
        nome_indicador: r.nome_indicador,
        email_indicador: r.email_indicador,
        telefone_indicador: r.telefone_indicador,
        empresa_indicador: r.empresa_indicador,
        nome_cliente: r.nome_cliente,
        email_cliente: r.email_cliente,
        telefone_cliente: r.telefone_cliente,
        empresa_cliente: r.empresa_cliente,
        created_at: r.created_at ? new Date(r.created_at) : null,
      });
    });

    // formata coluna de data
    const dateCol = sheet.getColumn("created_at");
    dateCol.numFmt = "dd/mm/yyyy hh:mm:ss";

    // estilo header
    sheet.getRow(1).font = { bold: true };

    // gera buffer e envia como attachment
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="indicacoes_${Date.now()}.xlsx"`
    );
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Erro ao exportar XLSX" });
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
