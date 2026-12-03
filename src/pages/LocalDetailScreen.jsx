import { useState } from "react";

export default function LocalDetailScreen({
  local,
  platos = [],
  resenas = [],
  isFavorite = false,
  onToggleFavorite,
  onOpenReviews,
  onWriteReview,
  onBack,
}) {
  const [activeTab, setActiveTab] = useState("menu");

  if (!local) return null;

  const avgScore =
    resenas.length > 0
      ? (
          resenas.reduce((acc, r) => acc + (Number(r.calificacion) || 0), 0) /
          resenas.length
        ).toFixed(1)
      : Number(local.calificacionPromedio ?? 4.7).toFixed(1);

  return (
    <section className="detail-screen">
      <svg
        className="detail-bottom-rings"
        viewBox="0 0 430 340"
        preserveAspectRatio="xMaxYMax slice"
        aria-hidden="true"
      >
        <circle cx="435" cy="175" r="102" fill="none" stroke="#2FD037" strokeWidth="42" />
        <path
          d="M325,270 A95,95 0 0,1 450,220 L450,340 L325,340 Z"
          fill="#65A668"
          opacity="0.78"
        />
        <circle cx="225" cy="345" r="115" fill="none" stroke="#25982B" strokeWidth="46" />
        <circle cx="345" cy="335" r="85" fill="none" stroke="#65A668" strokeWidth="26" />
      </svg>

      <div className="detail-content">
        <header className="detail-topbar">
          <button
            type="button"
            className="detail-icon-btn"
            aria-label="Volver"
            onClick={onBack}
          >
            ←
          </button>

          <button
            type="button"
            className={`detail-heart-btn ${isFavorite ? "saved" : ""}`}
            aria-label={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
            onClick={() => onToggleFavorite && onToggleFavorite(local.id)}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </header>

        <div className="detail-info">
          <h1 className="detail-local-name">{local.nombre}</h1>

          <div className="detail-rating-line">
            <span className="detail-star">★</span>
            <strong className="detail-score">{avgScore}</strong>
            <button
              type="button"
              className="detail-reviews-link"
              onClick={() => onOpenReviews && onOpenReviews()}
            >
              ({resenas.length} {resenas.length === 1 ? "reseña" : "reseñas"})
            </button>
          </div>

          <ul className="detail-meta-list">
            <li>
              <span className="detail-meta-ico" aria-hidden="true">🕒</span>
              <span>
                {local.horario ||
                  (local.estadoActual
                    ? `Estado: ${local.estadoActual}`
                    : "Lun - Dom: 08:00 - 22:00")}
              </span>
            </li>
            <li>
              <span className="detail-meta-ico" aria-hidden="true">📍</span>
              <span>{local.direccion || "Av. Kennedy, Guayaquil"}</span>
            </li>
            <li>
              <span className="detail-meta-ico" aria-hidden="true">💳</span>
              <span>
                {local.metodosPago ||
                  `Efectivo, Transferencia · Promedio $${Number(
                    local.precioPromedio ?? 2.5
                  ).toFixed(2)}`}
              </span>
            </li>
          </ul>
        </div>

        <div className="detail-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "menu"}
            className={`detail-tab-btn ${activeTab === "menu" ? "active" : ""}`}
            onClick={() => setActiveTab("menu")}
          >
            Menú
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "photos"}
            className={`detail-tab-btn ${activeTab === "photos" ? "active" : ""}`}
            onClick={() => setActiveTab("photos")}
          >
            Fotos
          </button>
        </div>

        {activeTab === "menu" ? (
          <div className="detail-menu-list">
            {platos.length === 0 ? (
              <p className="detail-empty-msg">
                Este local aún no tiene platos registrados en el menú.
              </p>
            ) : (
              platos.map((plato) => (
                <article key={plato.id} className="detail-plato-row">
                  <div className="plato-img-slot">
                    <span>Foto plato</span>
                  </div>

                  <div className="plato-row-main">
                    <div className="plato-row-text">
                      <h2 className="plato-row-name">{plato.nombre}</h2>
                      {plato.descripcion && (
                        <p className="plato-row-desc">{plato.descripcion}</p>
                      )}
                    </div>
                    <strong className="plato-row-price">
                      ${Number(plato.precio ?? 0).toFixed(2)}
                    </strong>
                  </div>
                </article>
              ))
            )}
          </div>
        ) : (
          <div className="detail-photos-slot">
            <p className="detail-empty-msg">
              Aún no se han agregado fotos adicionales para este local.
            </p>
          </div>
        )}

        <div className="detail-footer-action">
          <button
            type="button"
            className="detail-review-btn"
            onClick={() => onWriteReview && onWriteReview(local)}
          >
            Escribir reseña
          </button>
        </div>
      </div>
    </section>
  );
}