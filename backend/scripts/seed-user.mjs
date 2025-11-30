// Скрипт: создаёт/обновляет пользователя Initial с паролем 231125 (bcrypt)
import pool from "../db.js";
import bcrypt from "bcrypt";

const USERNAME = "Initial";
const PASSWORD = "231125";

async function run() {
  try {
    const hash = await bcrypt.hash(PASSWORD, 10);
    await pool.query(
      `INSERT INTO users (username, password_hash) VALUES ($1,$2)
       ON CONFLICT (username) DO UPDATE SET password_hash = EXCLUDED.password_hash`,
      [USERNAME, hash]
    );
    console.log("Seeded user:", USERNAME);
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

run();
