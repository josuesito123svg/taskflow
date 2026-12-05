
import { Router } from "express";

import {
  getTasks,
  createTask,
  getTaskById,
  updateTask,
  updateTaskStatus,
  deleteTask,
  getTasksSummary
} from "../controllers/taskController.js";

import { authenticateToken } from "../middlewares/authMiddleware.js";
import { validateRequest } from "../middlewares/validateMiddleware.js";

import {
  createTaskValidator,
  taskIdValidator,
  updateTaskValidator,
  updateTaskStatusValidator
} from "../validators/taskValidators.js";

const router = Router();

// Todas las rutas de tareas requieren JWT válido.
router.use(authenticateToken);

// IMPORTANTE: summary debe ir antes de /:id
router.get("/summary", getTasksSummary);

// Listar tareas propias
router.get("/", getTasks);

// Crear tarea
router.post(
  "/",
  createTaskValidator,
  validateRequest,
  createTask
);

// Consultar una tarea propia
router.get(
  "/:id",
  taskIdValidator,
  validateRequest,
  getTaskById
);

// Editar título y descripción
router.put(
  "/:id",
  updateTaskValidator,
  validateRequest,
  updateTask
);

// Marcar como pendiente o completada
router.patch(
  "/:id/status",
  updateTaskStatusValidator,
  validateRequest,
  updateTaskStatus
);

// Eliminar tarea
router.delete(
  "/:id",
  taskIdValidator,
  validateRequest,
  deleteTask
);

export default router;
