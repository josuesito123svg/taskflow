"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";

import { useAuth } from "../../context/AuthContext";

import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
  updateTaskStatus,
} from "../../lib/tasks";

import type { Task, TaskStatus } from "../../types/task";

interface ApiErrorBody {
  message?: string;
  errors?: { msg?: string }[];
}

type TaskFilter = "all" | "pending" | "completed";

const getErrorMessage = (error: unknown, fallback: string): string => {
  if (isAxiosError<ApiErrorBody>(error)) {
    const data = error.response?.data;

    return (
      data?.errors?.[0]?.msg ||
      data?.message ||
      fallback
    );
  }

  return fallback;
};

export default function TasksPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [actionTaskId, setActionTaskId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [filter, setFilter] = useState<TaskFilter>("all");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Consultar las tareas del usuario autenticado.
  const loadTasks = useCallback(async () => {
    setTasksLoading(true);
    setError("");

    try {
      const response = await getTasks();
      setTasks(response.tasks);
    } catch (err: unknown) {
      if (isAxiosError(err) && err.response?.status === 401) {
        logout();
        router.replace("/login");
        return;
      }

      setError(
        getErrorMessage(err, "No se pudieron cargar las tareas.")
      );
    } finally {
      setTasksLoading(false);
    }
  }, [logout, router]);

  // Comprobar la autenticación antes de cargar las tareas.
  // Comprobar la autenticación y cargar las tareas iniciales.
useEffect(() => {
  if (loading) {
    return;
  }

  if (!user) {
    router.replace("/login");
    return;
  }

  let active = true;

  const fetchInitialTasks = async () => {
    try {
      const response = await getTasks();

      if (active) {
        setTasks(response.tasks);
      }
    } catch (err: unknown) {
      if (!active) {
        return;
      }

      if (isAxiosError(err) && err.response?.status === 401) {
        logout();
        router.replace("/login");
        return;
      }

      setError(
        getErrorMessage(err, "No se pudieron cargar las tareas.")
      );
    } finally {
      if (active) {
        setTasksLoading(false);
      }
    }
  };

  void fetchInitialTasks();

  return () => {
    active = false;
  };
}, [loading, user, router, logout]);

  // Filtrar las tareas.
  const filteredTasks = useMemo(() => {
    if (filter === "pending") {
      return tasks.filter((task) => task.status === "pending");
    }

    if (filter === "completed") {
      return tasks.filter((task) => task.status === "completed");
    }

    return tasks;
  }, [tasks, filter]);

  const pendingCount = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  const completedCount = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  // Limpiar formulario.
  const resetForm = () => {
    setTitle("");
    setDescription("");
    setEditingTask(null);
  };

  // Crear o editar una tarea.
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setNotice("");

    const taskData = {
      title: title.trim(),
      description: description.trim(),
    };

    if (!taskData.title) {
      setError("El título de la tarea es obligatorio.");
      return;
    }

    setSubmitting(true);

    try {
      if (editingTask) {
        await updateTask(editingTask.id, taskData);
        setNotice("Tarea actualizada correctamente.");
      } else {
        await createTask(taskData);
        setNotice("Tarea creada correctamente.");
      }

      resetForm();
      await loadTasks();
    } catch (err: unknown) {
      if (isAxiosError(err) && err.response?.status === 401) {
        logout();
        router.replace("/login");
        return;
      }

      setError(
        getErrorMessage(err, "No se pudo guardar la tarea.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Preparar el formulario para editar.
  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
    setError("");
    setNotice("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Cambiar el estado de una tarea.
  const handleToggleStatus = async (task: Task) => {
    setError("");
    setNotice("");
    setActionTaskId(task.id);

    const newStatus: TaskStatus =
      task.status === "pending" ? "completed" : "pending";

    try {
      await updateTaskStatus(task.id, newStatus);

      setNotice(
        newStatus === "completed"
          ? "Tarea marcada como completada."
          : "Tarea marcada como pendiente."
      );

      await loadTasks();
    } catch (err: unknown) {
      if (isAxiosError(err) && err.response?.status === 401) {
        logout();
        router.replace("/login");
        return;
      }

      setError(
        getErrorMessage(err, "No se pudo cambiar el estado.")
      );
    } finally {
      setActionTaskId(null);
    }
  };

  // Eliminar una tarea.
  const handleDelete = async (task: Task) => {
    const confirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar "${task.title}"?`
    );

    if (!confirmed) {
      return;
    }

    setError("");
    setNotice("");
    setActionTaskId(task.id);

    try {
      await deleteTask(task.id);

      if (editingTask?.id === task.id) {
        resetForm();
      }

      setNotice("Tarea eliminada correctamente.");
      await loadTasks();
    } catch (err: unknown) {
      if (isAxiosError(err) && err.response?.status === 401) {
        logout();
        router.replace("/login");
        return;
      }

      setError(
        getErrorMessage(err, "No se pudo eliminar la tarea.")
      );
    } finally {
      setActionTaskId(null);
    }
  };

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  if (loading || !user) {
    return (
      <main className="auth-loading">
        <p>Verificando tu acceso...</p>
      </main>
    );
  }

  return (
    <main className="tasks-page">
      <header className="dashboard-header tasks-header">
        <Link href="/dashboard" className="brand">
          <span className="brand-mark">T</span>
          <span>TaskFlow</span>
        </Link>

        <div className="tasks-header-actions">
          <span className="tasks-user-name">{user.name}</span>

          <button
            type="button"
            className="button button-secondary"
            onClick={handleLogout}
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <section className="tasks-container">
        <div className="tasks-heading">
          <div>
            <span className="auth-label">GESTIÓN PERSONAL</span>
            <h1>Mis tareas</h1>
            <p>
              Organiza tus actividades y lleva el control de tu progreso.
            </p>
          </div>

          <Link href="/dashboard" className="button button-secondary">
            ← Volver al panel
          </Link>
        </div>

        <div className="task-stat-grid">
          <article className="task-stat-card">
            <span>Total de tareas</span>
            <strong>{tasks.length}</strong>
          </article>

          <article className="task-stat-card">
            <span>Pendientes</span>
            <strong>{pendingCount}</strong>
          </article>

          <article className="task-stat-card">
            <span>Completadas</span>
            <strong>{completedCount}</strong>
          </article>
        </div>

        <section className="task-form-card">
          <div className="task-section-heading">
            <div>
              <span className="auth-label">
                {editingTask ? "ACTUALIZAR ACTIVIDAD" : "NUEVA ACTIVIDAD"}
              </span>
              <h2>
                {editingTask ? "Editar tarea" : "Crear una tarea"}
              </h2>
            </div>
          </div>

          <form className="task-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="task-title">Título</label>
              <input
                id="task-title"
                type="text"
                placeholder="Ejemplo: Terminar el trabajo final"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={120}
                required
              />
              <small>{title.length}/120 caracteres</small>
            </div>

            <div className="form-field">
              <label htmlFor="task-description">
                Descripción
              </label>
              <textarea
                id="task-description"
                placeholder="Agrega detalles de tu actividad (opcional)"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={1000}
                rows={4}
              />
              <small>{description.length}/1000 caracteres</small>
            </div>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            {notice && (
              <div className="task-notice" role="status">
                {notice}
              </div>
            )}

            <div className="task-form-actions">
              <button
                type="submit"
                className="button button-primary"
                disabled={submitting}
              >
                {submitting
                  ? "Guardando..."
                  : editingTask
                    ? "Guardar cambios"
                    : "Crear tarea"}
              </button>

              {editingTask && (
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={resetForm}
                  disabled={submitting}
                >
                  Cancelar edición
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="task-list-section">
          <div className="task-list-heading">
            <div>
              <span className="auth-label">ORGANIZACIÓN</span>
              <h2>Mis actividades</h2>
            </div>

            <div className="task-filters" aria-label="Filtrar tareas">
              <button
                type="button"
                className={filter === "all" ? "active" : ""}
                onClick={() => setFilter("all")}
              >
                Todas
              </button>

              <button
                type="button"
                className={filter === "pending" ? "active" : ""}
                onClick={() => setFilter("pending")}
              >
                Pendientes
              </button>

              <button
                type="button"
                className={filter === "completed" ? "active" : ""}
                onClick={() => setFilter("completed")}
              >
                Completadas
              </button>
            </div>
          </div>

          {tasksLoading ? (
            <div className="task-empty-state">
              Cargando tus tareas...
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="task-empty-state">
              <div className="feature-icon">✓</div>

              <h3>
                {tasks.length === 0
                  ? "Todavía no tienes tareas"
                  : "No hay tareas en esta categoría"}
              </h3>

              <p>
                {tasks.length === 0
                  ? "Crea tu primera actividad utilizando el formulario."
                  : "Prueba seleccionando otro filtro."}
              </p>
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <article className="task-card" key={task.id}>
                  <div className="task-card-main">
                    <div className="task-card-title-row">
                      <h3
                        className={
                          task.status === "completed"
                            ? "task-title completed"
                            : "task-title"
                        }
                      >
                        {task.title}
                      </h3>

                      <span
                        className={`task-status ${
                          task.status === "completed"
                            ? "completed"
                            : "pending"
                        }`}
                      >
                        {task.status === "completed"
                          ? "Completada"
                          : "Pendiente"}
                      </span>
                    </div>

                    <p className="task-description">
                      {task.description || "Sin descripción adicional."}
                    </p>

                    <small className="task-date">
                      Creada el{" "}
                      {new Date(task.createdAt).toLocaleDateString("es-PE", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </small>
                  </div>

                  <div className="task-card-actions">
                    <button
                      type="button"
                      onClick={() => handleEdit(task)}
                      disabled={actionTaskId === task.id}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleStatus(task)}
                      disabled={actionTaskId === task.id}
                    >
                      {task.status === "pending"
                        ? "Completar"
                        : "Pendiente"}
                    </button>

                    <button
                      type="button"
                      className="task-delete-button"
                      onClick={() => handleDelete(task)}
                      disabled={actionTaskId === task.id}
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}