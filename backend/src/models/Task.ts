
import { Schema, model } from "mongoose";

const taskSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    title: {
      type: String,
      required: [true, "El título es obligatorio"],
      trim: true,
      minlength: 1,
      maxlength: 120
    },

    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ""
    },

    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending",
      required: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

taskSchema.index({ userId: 1, createdAt: -1 });

const Task = model("Task", taskSchema);

export default Task;

