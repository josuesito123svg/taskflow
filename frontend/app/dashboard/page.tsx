"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";

import { useAuth } from "../../context/AuthContext";
import { getTasksSummary } from "../../lib/tasks";

import type { TaskSummary } from "../../types/task";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const [summary, setSummary] = useState<TaskSummary>({
    total: 0,
    pending: 0,
    completed: 0,
  });

  const [summaryLoading, setSummaryLoading] = useState(true);
  const [summaryError, setSummaryError] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (loading || !user) {
      return;
    }

    let active = true;

    const loadSummary = async () => {
      setSummaryLoading(true);
      setSummaryError("");

      try {
        const response = await getTasksSummary();

        if (active) {
          setSummary(response.summary);
        }
      } catch (error: unknown) {
        if (
          isAxiosError(error) &&
          error.response?.status === 401
        ) {
          logout();
          router.replace("/login");
          return;
        }

        if (active) {
          setSummaryError(
            "No se pudo cargar el resumen de tus tareas."
          );
        }
      } finally {
        if (active) {
          setSummaryLoading(false);
        }
      }
    };

    void loadSummary();

    return () => {
      active = false;
    };
  }, [loading, user, logout, router]);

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

  const progress =
    summary.total > 0
      ? Math.round((summary.completed / summary.total) * 100)
      : 0;

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link href="/" className="brand">
          <span className="brand-mark">T</span>
          <span>TaskFlow</span>
        </Link>

        <div className="dashboard-header-actions">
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

      <section className="dashboard-content">
        <span className="auth-label">PANEL PERSONAL</span>

        <h1>¡Hola, {user.name}!</h1>

        <p>
          Este es tu espacio personal. Organiza tus actividades y
          continúa avanzando con tus objetivos.
        </p>

        <div className="dashboard-info">
          <div className="dashboard-avatar">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
        </div>

        <div className="dashboard-summary-heading">
          <div>
            <span className="auth-label">TU ACTIVIDAD</span>
            <h2>Resumen de tareas</h2>
          </div>

          <Link href="/tareas" className="button button-primary">
            + Administrar tareas
          </Link>
        </div>

        {summaryError && (
          <div className="auth-error" role="alert">
            {summaryError}
          </div>
        )}

        <div className="dashboard-summary-grid">
          <article className="dashboard-summary-card">
            <span>Total de tareas</span>
            <strong>
              {summaryLoading ? "..." : summary.total}
            </strong>
            <small>Actividades registradas</small>
          </article>

          <article className="dashboard-summary-card pending">
            <span>Pendientes</span>
            <strong>
              {summaryLoading ? "..." : summary.pending}
            </strong>
            <small>Por realizar</small>
          </article>

          <article className="dashboard-summary-card completed">
            <span>Completadas</span>
            <strong>
              {summaryLoading ? "..." : summary.completed}
            </strong>
            <small>Actividades finalizadas</small>
          </article>
        </div>

        <section className="dashboard-progress-card">
          <div className="dashboard-progress-heading">
            <div>
              <h2>Tu progreso</h2>
              <p>Porcentaje de tareas completadas</p>
            </div>

            <strong>
              {summaryLoading ? "..." : `${progress}%`}
            </strong>
          </div>

          <div
            className="progress-track dashboard-progress-track"
            role="progressbar"
            aria-label="Progreso de tareas completadas"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-value"
              style={{ width: `${progress}%` }}
            />
          </div>

          <Link href="/tareas" className="dashboard-manage-link">
            Ir a mis tareas →
          </Link>
        </section>
      </section>
    </main>
  );
}