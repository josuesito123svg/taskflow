
import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();

const frontendUrl =
  process.env.FRONTEND_URL || "http://localhost:3000";

// Seguridad HTTP
app.use(helmet());

// Control de acceso entre frontend y backend
app.use(
  cors({
    origin: frontendUrl
  })
);

// Procesar JSON
app.use(express.json({ limit: "10kb" }));

// Rutas de autenticación
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Verificación de la API
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "TaskFlow API funcionando correctamente"
  });
});

// Rutas inexistentes
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Ruta no encontrada"
  });
});

export default app;
