// db.js
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true,
  queueLimit: 0,
  charset: "utf8mb4",
});

// Export pool as default and a helper to verify connectivity early.
export async function verifyConnection() {
  try {
    // quick query to validate credentials and connectivity
    await pool.query("SELECT 1");
    console.log("DB: conexão verificada com sucesso");
    return true;
  } catch (err) {
    console.error(
      "DB: falha ao verificar conexão:",
      err.code || err.message || err
    );
    // rethrow so callers can decide (app may exit or handle gracefully)
    throw err;
  }
}

export default pool;
