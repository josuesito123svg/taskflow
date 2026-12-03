
import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/database.js";

const PORT = Number(process.env.PORT) || 5000;

const startServer = async (): Promise<void> => {
  try {
    // Primero conectamos con MongoDB
    await connectDB();

    // Solo iniciamos Express si la base de datos está conectada
    const server = app.listen(PORT, "0.0.0.0", () => {
      console.log("------------------------------------");
      console.log("       TASKFLOW - BACKEND");
      console.log("------------------------------------");
      console.log(`Servidor ejecutándose en puerto ${PORT}`);
      console.log("API: /api/health");
      console.log("------------------------------------");
    });

    server.on("error", (error: NodeJS.ErrnoException) => {
      console.error("Error al iniciar el servidor:", error.message);
      process.exit(1);
    });

  } catch (error) {
    console.error("No se pudo iniciar TaskFlow.");

    if (error instanceof Error) {
      console.error(error.message);
    }

    process.exit(1);
  }
};

void startServer();
