
import type { RequestHandler } from "express";
import bcrypt from "bcryptjs";

import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";

// REGISTRAR USUARIO
export const register: RequestHandler = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const normalizedEmail = email.trim().toLowerCase();

    // Comprobar si el correo ya existe
    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      res.status(409).json({
        success: false,
        message: "Este correo ya está registrado"
      });
      return;
    }

    // Proteger contraseña mediante bcrypt
    const passwordHash = await bcrypt.hash(password, 12);

    // Crear usuario en MongoDB
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash
    });

    // Generar token JWT
    const token = generateToken(user._id.toString());

    res.status(201).json({
      success: true,
      message: "Usuario registrado correctamente",
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email
      },
      token
    });

  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      res.status(409).json({
        success: false,
        message: "Este correo ya está registrado"
      });
      return;
    }

    console.error("Error al registrar usuario:", error);

    res.status(500).json({
      success: false,
      message: "Error interno al registrar usuario"
    });
  }
};

// INICIAR SESIÓN
export const login: RequestHandler = async (req, res) => {
  try {
    const { email, password } = req.body;

    const normalizedEmail = email.trim().toLowerCase();

    // Buscar usuario y recuperar su hash
    const user = await User.findOne({
      email: normalizedEmail
    }).select("+passwordHash");

    if (!user) {
      res.status(401).json({
        success: false,
        message: "Correo o contraseña incorrectos"
      });
      return;
    }

    // Comparar contraseña con el hash almacenado
    const passwordIsValid = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!passwordIsValid) {
      res.status(401).json({
        success: false,
        message: "Correo o contraseña incorrectos"
      });
      return;
    }

    const token = generateToken(user._id.toString());

    res.status(200).json({
      success: true,
      message: "Inicio de sesión correcto",
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email
      },
      token
    });

  } catch (error) {
    console.error("Error al iniciar sesión:", error);

    res.status(500).json({
      success: false,
      message: "Error interno al iniciar sesión"
    });
  }
};

// OBTENER USUARIO AUTENTICADO
export const getCurrentUser: RequestHandler = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Usuario no autenticado"
      });
      return;
    }

    const user = await User.findById(userId)
      .select("name email createdAt");

    if (!user) {
      res.status(404).json({
        success: false,
        message: "Usuario no encontrado"
      });
      return;
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    console.error("Error al consultar usuario:", error);

    res.status(500).json({
      success: false,
      message: "Error al consultar el usuario"
    });
  }
};
