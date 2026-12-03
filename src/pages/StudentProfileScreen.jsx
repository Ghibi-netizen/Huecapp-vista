export default function StudentProfileScreen({
  user,
  favoritosCount = 0,
  onOpenFavorites,
  onExplore,
  onLogout,
  onBack,
}) {
  const nombre = user?.nombre || "Estudiante UG";
  const correo = user?.correo || "Sin correo registrado";

  return (
    <section className="student-profile-screen">
      <div className="student-profile-content">
        <header className="student-profile-header">
          <button
            type="button"
            className="student-back-btn"
            aria-label="Volver"
            onClick={onBack}
          >
            ‹
          </button>

          <h1 className="student-profile-title">Mi perfil</h1>

          <span className="student-spacer" aria-hidden="true" />
        </header>

        {/* Tarjeta de datos del estudiante */}
        <div className="student-hero-card">
          <div className="student-avatar-slot" aria-hidden="true">
            <span>👤</span>
          </div>

          <div className="student-hero-info">
            <span className="student-role-badge">ESTUDIANTE</span>
            <h2 className="student-name">{nombre}</h2>
            <p className="student-email">{correo}</p>
          </div>
        </div>

        {/* Métricas del estudiante */}
        <div className="student-metrics-row">
          <div className="student-metric-col">
            <span className="student-metric-label">Huecas favoritas</span>
            <strong className="student-metric-val">{favoritosCount}</strong>
          </div>

          <div className="student-metric-divider" aria-hidden="true" />

          <div className="student-metric-col">
            <span className="student-metric-label">Comunidad</span>
            <strong className="student-metric-val">UG</strong>
          </div>
        </div>

        {/* Opciones exclusivas para estudiante */}
        <div className="student-actions-card">
          <button
            type="button"
            className="student-action-item"
            onClick={() => onOpenFavorites && onOpenFavorites()}
          >
            <span className="student-action-left">
              <span className="student-action-ico" aria-hidden="true">♥</span>
              <span>Mis huecas favoritas</span>
            </span>
            <span className="student-chevron">›</span>
          </button>

          <button
            type="button"
            className="student-action-item"
            onClick={() => onExplore && onExplore()}
          >
            <span className="student-action-left">
              <span className="student-action-ico" aria-hidden="true">🍽️</span>
              <span>Explorar y reseñar locales</span>
            </span>
            <span className="student-chevron">›</span>
          </button>

          <button
            type="button"
            className="student-action-item"
            onClick={() => onLogout && onLogout()}
          >
            <span className="student-action-left">
              <span className="student-action-ico" aria-hidden="true">🚪</span>
              <span>Cerrar sesión</span>
            </span>
            <span className="student-chevron">›</span>
          </button>
        </div>
      </div>
    </section>
  );
}