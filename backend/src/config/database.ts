
import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    throw new Error(
      "No se encontró la variable MONGODB_URI en el archivo .env"
    );
  }

  try {
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("------------------------------------");
    console.log("   CONEXIÓN EXITOSA A MONGODB");
    console.log(`   Base de datos: ${mongoose.connection.name}`);
    console.log("------------------------------------");
  } catch (error) {
    console.error("Error al conectar con MongoDB:");

    if (error instanceof Error) {
      console.error(error.message);
    }

    throw error;
  }
};
