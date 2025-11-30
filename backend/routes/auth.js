// routes/auth.js
import express from "express";
import pool from "../db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

/*
  ⚠️ ЛОГИКА:
  1. Получаем username + password
  2. Ищем пользователя в PostgreSQL
  3. Проверяем пароль с bcrypt.compare
  4. Генерируем JWT
*/

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    // Проверяем, что поля переданы
    if (!username || !password)
      return res.status(400).json({ error: "Введите логин и пароль" });

    // Ищем пользователя
    const result = await pool.query(
      "SELECT * FROM users WHERE username = $1",
      [username]
    );

    if (result.rows.length === 0)
      return res.status(401).json({ error: "Неверный логин или пароль" });

    const user = result.rows[0];

    // Проверяем пароль bcrypt
    const validPass = await bcrypt.compare(password, user.password_hash);
    if (!validPass)
      return res.status(401).json({ error: "Неверный логин или пароль" });

    // Генерируем токен JWT
    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });

  } catch (err) {
    console.error("auth error:", err);
    res.status(500).json({ error: "Ошибка сервера" });
  }
});

export default router;
