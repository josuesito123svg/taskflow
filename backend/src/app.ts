
import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

const frontendUrl =
  process.env.FRONTEND_URL || "http://localhost:3000";

// Seguridad mediante encabezados HTTP
app.use(helmet());

// Configuración CORS
app.use(
  cors({
    origin: frontendUrl,
  })
);

// Procesamiento de solicitudes JSON
app.use(express.json({ limit: "10kb" }));

// Ruta inicial para verificar que la API funciona
app.get("/api/health", (_req, res) => {
  return res.status(200).json({
    success: true,
    message: "TaskFlow API funcionando correctamente",
  });
});

// Ruta para direcciones inexistentes
app.use((_req, res) => {
  return res.status(404).json({
    success: false,
    message: "Ruta no encontrada",
  });
});

export default app;
