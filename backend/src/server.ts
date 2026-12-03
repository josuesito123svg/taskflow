
import "dotenv/config";
import app from "./app.js";

const PORT = Number(process.env.PORT) || 5000;

// Iniciar servidor
const server = app.listen(PORT, "0.0.0.0", () => {
  console.log("------------------------------------");
  console.log("       TASKFLOW - BACKEND");
  console.log("------------------------------------");
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
  console.log("API: /api/health");
  console.log("------------------------------------");
});

// Manejo de errores del servidor
server.on("error", (error: NodeJS.ErrnoException) => {
  console.error("Error al iniciar el servidor:", error.message);
  process.exit(1);
});
