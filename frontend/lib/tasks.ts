import { api } from "./api";

import type {
  TaskInput,
  TaskListResponse,
  TaskMutationResponse,
  TaskStatus,
  TaskSummaryResponse,
} from "../types/task";

// Listar las tareas del usuario autenticado.
export const getTasks = async (): Promise<TaskListResponse> => {
  const response = await api.get<TaskListResponse>("/tasks");
  return response.data;
};

// Obtener el resumen de tareas.
export const getTasksSummary = async (): Promise<TaskSummaryResponse> => {
  const response = await api.get<TaskSummaryResponse>("/tasks/summary");
  return response.data;
};

// Crear una tarea.
export const createTask = async (
  data: TaskInput
): Promise<TaskMutationResponse> => {
  const response = await api.post<TaskMutationResponse>("/tasks", data);
  return response.data;
};

// Actualizar título y descripción.
export const updateTask = async (
  id: string,
  data: TaskInput
): Promise<TaskMutationResponse> => {
  const response = await api.put<TaskMutationResponse>(
    `/tasks/${encodeURIComponent(id)}`,
    data
  );

  return response.data;
};

// Cambiar el estado de una tarea.
export const updateTaskStatus = async (
  id: string,
  status: TaskStatus
): Promise<TaskMutationResponse> => {
  const response = await api.patch<TaskMutationResponse>(
    `/tasks/${encodeURIComponent(id)}/status`,
    { status }
  );

  return response.data;
};

// Eliminar una tarea.
export const deleteTask = async (
  id: string
): Promise<{ success: boolean; message: string }> => {
  const response = await api.delete(
    `/tasks/${encodeURIComponent(id)}`
  );

  return response.data;
};