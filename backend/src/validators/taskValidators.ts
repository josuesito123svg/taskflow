
import { body, param } from "express-validator";

export const createTaskValidator = [
  body("title")
    .isString()
    .withMessage("El título debe ser texto")
    .bail()
    .trim()
    .isLength({ min: 1, max: 120 })
    .withMessage("El título debe tener entre 1 y 120 caracteres"),

  body("description")
    .optional()
    .isString()
    .withMessage("La descripción debe ser texto")
    .bail()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Máximo 1000 caracteres")
];

export const taskIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("El identificador de tarea no es válido")
];

export const updateTaskValidator = [
  param("id")
    .isMongoId()
    .withMessage("El identificador de tarea no es válido"),

  body("title")
    .optional()
    .isString()
    .withMessage("El título debe ser texto")
    .bail()
    .trim()
    .isLength({ min: 1, max: 120 })
    .withMessage("El título debe tener entre 1 y 120 caracteres"),

  body("description")
    .optional()
    .isString()
    .withMessage("La descripción debe ser texto")
    .bail()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Máximo 1000 caracteres"),

  body().custom((value) => {
    if (
      !value ||
      typeof value !== "object" ||
      Array.isArray(value)
    ) {
      throw new Error("El cuerpo de la solicitud no es válido");
    }

    const keys = Object.keys(value);
    const allowed = ["title", "description"];

    if (keys.length === 0) {
      throw new Error("Debes enviar al menos un campo para actualizar");
    }

    if (keys.some((key) => !allowed.includes(key))) {
      throw new Error("Solo puedes modificar título y descripción");
    }

    return true;
  })
];

export const updateTaskStatusValidator = [
  param("id")
    .isMongoId()
    .withMessage("El identificador de tarea no es válido"),

  body("status")
    .isIn(["pending", "completed"])
    .withMessage("El estado debe ser pending o completed")
];
