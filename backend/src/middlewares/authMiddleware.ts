
import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";

export const authenticateToken: RequestHandler = (
  req,
  res,
  next
) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    res.status(401).json({
      success: false,
      message: "Acceso denegado. Se requiere autenticación"
    });
    return;
  }

  const token = authorization.substring(7).trim();
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    res.status(500).json({
      success: false,
      message: "Configuración de autenticación no disponible"
    });
    return;
  }

  try {
    const decoded = jwt.verify(token, secret);

    if (
      typeof decoded === "string" ||
      typeof decoded.sub !== "string"
    ) {
      res.status(401).json({
        success: false,
        message: "Token inválido"
      });
      return;
    }

    // Identidad obtenida del JWT verificado.
    req.user = {
      id: decoded.sub
    };

    next();

  } catch {
    res.status(401).json({
      success: false,
      message: "Token inválido o expirado"
    });
  }
};
