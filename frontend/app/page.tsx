import Link from "next/link";

export default function Home() {
  return (
    <main className="landing-page">
      <header className="site-header">
        <Link href="/" className="brand">
          <span className="brand-mark">T</span>
          <span>TaskFlow</span>
        </Link>

        <nav className="header-actions">
          <Link href="/login" className="button button-secondary">
            Iniciar sesión
          </Link>

          <Link href="/registro" className="button button-primary">
            Crear cuenta
          </Link>
        </nav>
      </header>

      <section className="hero">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            ORGANIZA TU DÍA, ALCANZA TUS METAS
          </div>

          <h1>
            Tus tareas,
            <br />
            tu ritmo,
            <br />
            <span>tu progreso.</span>
          </h1>

          <p className="hero-description">
            Organiza tus pendientes en un solo lugar. Crea tareas, establece
            prioridades y sigue tu progreso con una herramienta sencilla y
            fácil de usar.
          </p>

          <div className="hero-actions">
            <Link href="/registro" className="button button-primary">
              Comenzar gratis →
            </Link>

            <Link href="/login" className="button button-secondary">
              Ya tengo una cuenta
            </Link>
          </div>

          <p className="hero-note">
            Un espacio personal para mantener todo bajo control.
          </p>
        </div>

        <div className="preview-card">
          <div className="preview-heading">
            <div>
              <h2>Mi resumen</h2>
              <p>Tu progreso de hoy</p>
            </div>

            <div className="preview-avatar">T</div>
          </div>

          <div className="preview-progress">
            <div className="progress-label">
              <span>Tareas completadas</span>
              <span>68%</span>
            </div>

            <div className="progress-track">
              <div className="progress-value" />
            </div>
          </div>

          <div className="preview-task">
            <span className="task-check done">✓</span>
            <div>
              <p>Revisar actividades del día</p>
              <small>Completada</small>
            </div>
          </div>

          <div className="preview-task">
            <span className="task-check" />
            <div>
              <p>Preparar el trabajo pendiente</p>
              <small>Por completar</small>
            </div>
          </div>

          <div className="preview-task">
            <span className="task-check" />
            <div>
              <p>Organizar próximas actividades</p>
              <small>Por completar</small>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <article className="feature-card">
          <div className="feature-icon">✓</div>
          <h3>Gestiona tus tareas</h3>
          <p>
            Registra, consulta, edita y elimina tus actividades desde un solo
            espacio.
          </p>
        </article>

        <article className="feature-card">
          <div className="feature-icon">◷</div>
          <h3>Controla tu progreso</h3>
          <p>
            Identifica las tareas pendientes y las que ya has completado.
          </p>
        </article>

        <article className="feature-card">
          <div className="feature-icon">⌑</div>
          <h3>Tu espacio personal</h3>
          <p>
            Accede a tus propias tareas mediante una cuenta protegida.
          </p>
        </article>
      </section>

      <footer className="site-footer">
        TaskFlow © 2026. Organiza tus tareas, avanza a tu manera.
      </footer>
    </main>
  );
}