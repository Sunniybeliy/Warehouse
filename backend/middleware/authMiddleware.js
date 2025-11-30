// middleware/authMiddleware.js
import jwt from "jsonwebtoken";

// Проверяем токен перед доступом к защищённым маршрутам
export default function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token)
    return res.status(401).json({ error: "Нет токена доступа" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // сохраняем данные пользователя
    next();
  } catch (err) {
    return res.status(401).json({ error: "Токен недействителен" });
  }
}
