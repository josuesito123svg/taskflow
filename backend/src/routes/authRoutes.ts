
import { Router } from "express";

import {
  register,
  login,
  getCurrentUser
} from "../controllers/authController.js";

import {
  registerValidator,
  loginValidator
} from "../validators/authValidators.js";

import { validateRequest } from "../middlewares/validateMiddleware.js";
import { authenticateToken } from "../middlewares/authMiddleware.js";

const router = Router();

// Registro de usuarios
router.post(
  "/register",
  registerValidator,
  validateRequest,
  register
);

// Inicio de sesión
router.post(
  "/login",
  loginValidator,
  validateRequest,
  login
);

// Obtener información del usuario autenticado
router.get(
  "/me",
  authenticateToken,
  getCurrentUser
);

// Exportación predeterminada para app.ts
export default router;
