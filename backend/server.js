// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import authRoutes from "./routes/auth.js";
import operationsRoutes from "./routes/operations.js";

console.log("JWT secret loaded:", process.env.JWT_SECRET);
console.log("Connecting to Neon...");

const app = express();
app.use(cors());
app.use(express.json());

// Маршруты
app.use("/api/auth", authRoutes);
app.use("/api/operations", operationsRoutes);

app.get("/", (req, res) => res.send("Warehouse backend running!"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
