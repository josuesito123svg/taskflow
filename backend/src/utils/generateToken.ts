
import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";

export const generateToken = (userId: string): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET no está configurado");
  }

  const expiresIn = (
    process.env.JWT_EXPIRES_IN || "30d"
  ) as NonNullable<SignOptions["expiresIn"]>;

  return jwt.sign(
    { sub: userId },
    secret,
    { expiresIn }
  );
};
