
import type { RequestHandler } from "express";
import Task from "../models/Task.js";

interface CreateTaskBody {
  title: string;
  description?: string;
}

interface UpdateTaskBody {
  title?: string;
  description?: string;
}

interface UpdateStatusBody {
  status: "pending" | "completed";
}

const formatTask = (task: any) => ({
  id: task._id.toString(),
  title: task.title,
  description: task.description,
  status: task.status,
  createdAt: task.createdAt,
  updatedAt: task.updatedAt
});

// OBTENER TODAS LAS TAREAS DEL USUARIO
export const getTasks: RequestHandler = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Usuario no autenticado"
      });
      return;
    }

    const tasks = await Task.find({ userId })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: tasks.length,
      tasks: tasks.map(formatTask)
    });

  } catch (error) {
    console.error("Error al obtener tareas:", error);

    res.status(500).json({
      success: false,
      message: "Error al consultar las tareas"
    });
  }
};

// CREAR UNA TAREA
export const createTask: RequestHandler = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Usuario no autenticado"
      });
      return;
    }

    const { title, description } =
      req.body as CreateTaskBody;

    const task = await Task.create({
      userId,
      title,
      description: description ?? "",
      status: "pending"
    });

    res.status(201).json({
      success: true,
      message: "Tarea creada correctamente",
      task: formatTask(task)
    });

  } catch (error) {
    console.error("Error al crear tarea:", error);

    res.status(500).json({
      success: false,
      message: "Error al crear la tarea"
    });
  }
};

// CONSULTAR UNA TAREA
export const getTaskById: RequestHandler = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Usuario no autenticado"
      });
      return;
    }

    const task = await Task.findOne({
      _id: req.params.id,
      userId
    });

    if (!task) {
      res.status(404).json({
        success: false,
        message: "Tarea no encontrada"
      });
      return;
    }

    res.status(200).json({
      success: true,
      task: formatTask(task)
    });

  } catch (error) {
    console.error("Error al consultar tarea:", error);

    res.status(500).json({
      success: false,
      message: "Error al consultar la tarea"
    });
  }
};

// EDITAR TÍTULO Y DESCRIPCIÓN
export const updateTask: RequestHandler = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Usuario no autenticado"
      });
      return;
    }

    const { title, description } =
      req.body as UpdateTaskBody;

    const updates: UpdateTaskBody = {};

    if (title !== undefined) {
      updates.title = title;
    }

    if (description !== undefined) {
      updates.description = description;
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        userId
      },
      {
        $set: updates
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      res.status(404).json({
        success: false,
        message: "Tarea no encontrada"
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Tarea actualizada correctamente",
      task: formatTask(task)
    });

  } catch (error) {
    console.error("Error al actualizar tarea:", error);

    res.status(500).json({
      success: false,
      message: "Error al actualizar la tarea"
    });
  }
};

// CAMBIAR ESTADO
export const updateTaskStatus: RequestHandler = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Usuario no autenticado"
      });
      return;
    }

    const { status } = req.body as UpdateStatusBody;

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        userId
      },
      {
        $set: { status }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      res.status(404).json({
        success: false,
        message: "Tarea no encontrada"
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Estado actualizado correctamente",
      task: formatTask(task)
    });

  } catch (error) {
    console.error("Error al actualizar estado:", error);

    res.status(500).json({
      success: false,
      message: "Error al cambiar el estado"
    });
  }
};

// ELIMINAR TAREA
export const deleteTask: RequestHandler = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Usuario no autenticado"
      });
      return;
    }

    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId
    });

    if (!task) {
      res.status(404).json({
        success: false,
        message: "Tarea no encontrada"
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Tarea eliminada correctamente"
    });

  } catch (error) {
    console.error("Error al eliminar tarea:", error);

    res.status(500).json({
      success: false,
      message: "Error al eliminar la tarea"
    });
  }
};

// RESUMEN DEL DASHBOARD
export const getTasksSummary: RequestHandler = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Usuario no autenticado"
      });
      return;
    }

    const [total, pending, completed] = await Promise.all([
      Task.countDocuments({ userId }),
      Task.countDocuments({ userId, status: "pending" }),
      Task.countDocuments({ userId, status: "completed" })
    ]);

    res.status(200).json({
      success: true,
      summary: {
        total,
        pending,
        completed
      }
    });

  } catch (error) {
    console.error("Error al obtener resumen:", error);

    res.status(500).json({
      success: false,
      message: "Error al obtener el resumen de tareas"
    });
  }
};
