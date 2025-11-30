// routes/operations.js
import express from "express";
import pool from "../db.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/*
  ⚠️ ЛОГИКА ОПЕРАЦИЙ:
  - Создание операции
  - Проверка дубликатов
  - Если дубликат → отправить клиенту предложение обновить
*/

router.get("/", authMiddleware, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM operations ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("fetch ops error:", err);
    res.status(500).json({ error: "Ошибка сервера" });
  }
});

// Создание операции
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { name, value } = req.body;

    // Проверяем дубликат
    const exists = await pool.query(
      "SELECT * FROM operations WHERE name=$1",
      [name]
    );

    if (exists.rows.length > 0) {
      return res.json({
        duplicate: true,
        message: "Такая операция уже существует. Обновить?"
      });
    }

    const result = await pool.query(
      "INSERT INTO operations (name, value) VALUES ($1, $2) RETURNING *",
      [name, value]
    );

    res.json(result.rows[0]);

  } catch (err) {
    console.error("create op error:", err);
    res.status(500).json({ error: "Ошибка сервера" });
  }
});

// Обновление операции, если пользователь выбрал "обновить"
router.put("/:name", authMiddleware, async (req, res) => {
  try {
    const { value } = req.body;

    const result = await pool.query(
      "UPDATE operations SET value=$1 WHERE name=$2 RETURNING *",
      [value, req.params.name]
    );

    res.json(result.rows[0]);

  } catch (err) {
    console.error("update op error:", err);
    res.status(500).json({ error: "Ошибка сервера" });
  }
});

export default router;
