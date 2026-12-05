
import { body } from "express-validator";

export const registerValidator = [
  body("name")
    .isString()
    .withMessage("El nombre debe ser texto")
    .bail()
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage("El nombre debe tener entre 2 y 80 caracteres"),

  body("email")
    .isString()
    .withMessage("El correo debe ser texto")
    .bail()
    .trim()
    .isEmail()
    .withMessage("Ingresa un correo válido"),

  body("password")
    .isString()
    .withMessage("La contraseña debe ser texto")
    .bail()
    .isLength({ min: 8, max: 72 })
    .withMessage("La contraseña debe tener entre 8 y 72 caracteres")
];

export const loginValidator = [
  body("email")
    .isString()
    .withMessage("El correo debe ser texto")
    .bail()
    .trim()
    .isEmail()
    .withMessage("Ingresa un correo válido"),

  body("password")
    .isString()
    .withMessage("La contraseña debe ser texto")
    .bail()
    .isLength({ min: 1, max: 72 })
    .withMessage("La contraseña es obligatoria")
];
