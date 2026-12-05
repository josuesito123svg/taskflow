"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";

import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login, user, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/dashboard");
    }
  }, [loading, user, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(email.trim(), password);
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
          "No se pudo iniciar sesión. Revisa tus datos."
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
          <span className="auth-label">BIENVENIDO DE NUEVO</span>
          <h1>Retoma el control de tus tareas.</h1>
          <p>
            Ingresa a tu espacio personal y continúa avanzando con tus
            actividades, metas y pendientes.
          </p>

          <div className="auth-benefit">
            <span>✓</span>
            Organiza tus actividades en un solo lugar.
          </div>
          <div className="auth-benefit">
            <span>✓</span>
            Consulta tu progreso cuando lo necesites.
          </div>
          <div className="auth-benefit">
            <span>✓</span>
            Mantén tus tareas protegidas.
          </div>
        </div>

        <p className="auth-intro-footer">
          TaskFlow · Organiza tu día, alcanza tus metas.
        </p>
      </section>

      <section className="auth-form-section">
        <div className="auth-form-container">
          <Link href="/" className="auth-mobile-brand">
            <span className="brand-mark">T</span>
            TaskFlow
          </Link>

          <span className="auth-label">TU ESPACIO PERSONAL</span>
          <h2>Iniciar sesión</h2>
          <p className="auth-subtitle">
            Ingresa tus datos para acceder a tu cuenta.
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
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
              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Ingresa tu contraseña"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  maxLength={72}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                >
                  {showPassword ? "Ocultar" : "Mostrar"}
                </button>
              </div>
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
              {submitting ? "Ingresando..." : "Ingresar a mi cuenta"}
            </button>
          </form>

          <p className="auth-switch">
            ¿Todavía no tienes una cuenta?{" "}
            <Link href="/registro">Regístrate aquí</Link>
          </p>

          <Link href="/" className="auth-back">
            ← Volver al inicio
          </Link>
        </div>
      </section>
    </main>
  );
}