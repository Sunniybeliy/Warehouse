// db.js
import pkg from "pg";
import dotenv from "dotenv";
dotenv.config();
const { Pool } = pkg;

// ⚠️ Неон требует SSL
// Здесь создаём пул соединений
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false,
});

// Проверка соединения
pool.connect()
  .then(() => console.log("✔ Connected to Neon PostgreSQL"))
  .catch(err => console.error("❌ DB connection error:", err));

export default pool;
