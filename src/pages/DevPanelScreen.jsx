import { useState } from "react";
import { getToken } from "../services/api";

function readStoredUser() {
  try {
    const raw = localStorage.getItem("huecapp_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function DevPanelScreen({
  localesCount = 0,
  onNavigate,
  onBack,
}) {
  const [devMode, setDevMode] = useState(true);
  const [showLogs, setShowLogs] = useState(false);

  const token = getToken();
  const user = getUser();

  const sampleLogs = [
    `[INFO] API Base URL -> http://localhost:8080/api`,
    `[INFO] Sesión activa -> ${user ? `${user.nombre} (${user.rol})` : "Invitado"}`,
    `[INFO] Token JWT -> ${token ? "Presente en localStorage" : "No autenticado"}`,
    `[INFO] Locales cargados en estado -> ${localesCount}`,
  ];

  function handleSendReport() {
    alert(
      `Reporte generado — Versión 1.0.0 | Modo desarrollador: ${
        devMode ? "Activo" : "Inactivo"
      } | Locales en memoria: ${localesCount}`
    );
  }

  return (
    <section className="dev-screen">
      {/* Aro verde decorativo inferior derecho */}
      <svg
        className="dev-bottom-ring"
        viewBox="0 0 320 260"
        preserveAspectRatio="xMaxYMax slice"
        aria-hidden="true"
      >
        <circle
          cx="305"
          cy="215"
          r="118"
          fill="none"
          stroke="#65A668"
          strokeWidth="44"
          opacity="0.72"
        />
      </svg>

      <div className="dev-content">
        {/* Cabecera */}
        <header className="dev-header">
          <button
            type="button"
            className="dev-back-btn"
            aria-label="Volver"
            onClick={onBack}
          >
            ‹
          </button>

          <h1 className="dev-title">Panel de desarrollador</h1>

          <span className="dev-spacer" aria-hidden="true" />
        </header>

        {/* Ícono </> */}
        <div className="dev-code-mark" aria-hidden="true">
          &lt;/&gt;
        </div>

        {/* Información de la app */}
        <section className="dev-section">
          <h2 className="dev-section-title">Información de la app</h2>

          <div className="dev-info-card">
            <p className="dev-info-line">Versión: 1.0.0</p>
            <p className="dev-info-line">Desarrollador: HUECAPP Team</p>
          </div>
        </section>

        {/* Botones Ver logs y Enviar reporte */}
        <div className="dev-actions-row">
          <button
            type="button"
            className="dev-btn-solid"
            onClick={() => setShowLogs(!showLogs)}
          >
            {showLogs ? "Ocultar logs" : "Ver logs"}
          </button>

          <button
            type="button"
            className="dev-btn-outline"
            onClick={handleSendReport}
          >
            Enviar reporte
          </button>
        </div>

        {/* Consola de logs opcional */}
        {showLogs && (
          <div className="dev-logs-box">
            {sampleLogs.map((line, idx) => (
              <p key={idx} className="dev-log-line">
                {line}
              </p>
            ))}
          </div>
        )}

        <hr className="dev-divider" />

        {/* Switch Modo desarrollador */}
        <div className="dev-toggle-row">
          <span className="dev-toggle-label">Modo desarrollador</span>

          <button
            type="button"
            role="switch"
            aria-checked={devMode}
            aria-label="Alternar modo desarrollador"
            className={`dev-switch ${devMode ? "on" : ""}`}
            onClick={() => setDevMode(!devMode)}
          >
            <span className="dev-switch-thumb" />
          </button>
        </div>
      </div>

      {/* Barra de navegación inferior de 3 pestañas */}
      <nav className="dev-bottom-nav" aria-label="Navegación de desarrollador">
        <button
          type="button"
          className="dev-nav-btn active"
          onClick={() => onNavigate && onNavigate("home")}
        >
          <span className="dev-nav-ico">⌂</span>
          <span>Inicio</span>
        </button>

        <button
          type="button"
          className="dev-nav-btn"
          onClick={() => setShowLogs(true)}
        >
          <span className="dev-nav-ico">🕒</span>
          <span>Logs</span>
        </button>

        <button
          type="button"
          className="dev-nav-btn"
          onClick={() => setDevMode(!devMode)}
        >
          <span className="dev-nav-ico">⚙️</span>
          <span>Configuración</span>
        </button>
      </nav>
    </section>
  );
}