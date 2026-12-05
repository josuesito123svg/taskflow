
import type { RequestHandler } from "express";
import { validationResult } from "express-validator";

export const validateRequest: RequestHandler = (
  req,
  res,
  next
) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      message: "Los datos ingresados no son válidos",
      errors: errors.array().map((error) => ({
        field: "path" in error ? error.path : "general",
        message: error.msg
      }))
    });

    return;
  }

  next();
};
