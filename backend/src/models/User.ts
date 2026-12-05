
import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      trim: true,
      minlength: 2,
      maxlength: 80
    },

    email: {
      type: String,
      required: [true, "El correo es obligatorio"],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 150
    },

    passwordHash: {
      type: String,
      required: [true, "La contraseña es obligatoria"],
      select: false
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const User = model("User", userSchema);

export default User;
