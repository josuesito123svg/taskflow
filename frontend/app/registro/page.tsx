"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";

import { useAuth } from "../../context/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { register, user, loading } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/dashboard");
    }
  }, [loading, user, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setSubmitting(true);

    try {
      await register(name.trim(), email.trim(), password);
      router.replace("/dashboard");
    } catch (err: unknown) {
      if (isAxiosError(err)) {
        const data = err.response?.data as {
          message?: string;
          errors?: { msg?: string }[];
        } | undefined;

        setError(
          data?.message ||
          data?.errors?.[0]?.msg ||
          "No se pudo crear la cuenta. Inténtalo nuevamente."
        );
      } else {
        setError("Ocurrió un error inesperado. Inténtalo nuevamente.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || user) {
    return (
      <main className="auth-loading">
        <p>Cargando tu sesión...</p>
      </main>
    );
  }

  return (
    <main className="auth-page">
      <section className="auth-intro">
        <Link href="/" className="auth-brand">
          <span className="brand-mark">T</span>
          <span>TaskFlow</span>
        </Link>

        <div className="auth-intro-content">
          <span className="auth-label">EMPIEZA HOY</span>
          <h1>Un paso a la vez. Una tarea a la vez.</h1>
          <p>
            Crea tu cuenta y empieza a organizar tus actividades en un
            espacio diseñado para ayudarte a avanzar.
          </p>

          <div className="auth-benefit">
            <span>✓</span>
            Crea tu espacio personal.
          </div>
          <div className="auth-benefit">
            <span>✓</span>
            Administra tus tareas fácilmente.
          </div>
          <div className="auth-benefit">
            <span>✓</span>
            Sigue tus actividades pendientes y completadas.
          </div>
        </div>

        <p className="auth-intro-footer">
          TaskFlow · Tu organización comienza aquí.
        </p>
      </section>

      <section className="auth-form-section">
        <div className="auth-form-container">
          <Link href="/" className="auth-mobile-brand">
            <span className="brand-mark">T</span>
            TaskFlow
          </Link>

          <span className="auth-label">CREA TU CUENTA</span>
          <h2>Regístrate</h2>
          <p className="auth-subtitle">
            Completa los siguientes datos para comenzar.
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="name">Nombre completo</label>
              <input
                id="name"
                type="text"
                placeholder="Tu nombre"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                minLength={2}
                maxLength={80}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                type="email"
                placeholder="ejemplo@correo.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                maxLength={254}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                type="password"
                placeholder="Mínimo 8 caracteres"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                maxLength={72}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="confirmPassword">Confirmar contraseña</label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Escribe nuevamente tu contraseña"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                maxLength={72}
                required
              />
            </div>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="button button-primary auth-submit"
              disabled={submitting}
            >
              {submitting ? "Creando cuenta..." : "Crear mi cuenta"}
            </button>
          </form>

          <p className="auth-switch">
            ¿Ya tienes una cuenta?{" "}
            <Link href="/login">Inicia sesión</Link>
          </p>

          <Link href="/" className="auth-back">
            ← Volver al inicio
          </Link>
        </div>
      </section>
    </main>
  );
}