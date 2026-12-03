import { useMemo, useState } from "react";

export default function ReviewsScreen({
  local,
  resenas = [],
  isFavorite = false,
  onToggleFavorite,
  onWriteReview,
  onBack,
}) {
  const [filterTab, setFilterTab] = useState("all");

  const stats = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    for (const r of resenas) {
      const star = Math.min(5, Math.max(1, Number(r.calificacion) || 5));
      counts[star] += 1;
    }
    const total = resenas.length;
    const avg =
      total > 0
        ? (
            resenas.reduce((acc, r) => acc + (Number(r.calificacion) || 0), 0) / total
          ).toFixed(1)
        : Number(local?.calificacionPromedio ?? 4.7).toFixed(1);

    const rows = [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: counts[star],
      percent: total > 0 ? Math.round((counts[star] / total) * 100) : 0,
    }));

    return { avg, total, rows };
  }, [resenas, local]);

  const visibleReviews = useMemo(() => {
    if (filterTab === "photos") {
      return resenas.filter((r) => Boolean(r.fotoUrl || r.imagenUrl));
    }
    return resenas;
  }, [resenas, filterTab]);

  if (!local) return null;

  return (
    <section className="reviews-screen">
      <div className="reviews-content">
        {/* Barra superior */}
        <header className="reviews-topbar">
          <button
            type="button"
            className="reviews-icon-btn"
            aria-label="Volver"
            onClick={onBack}
          >
            ←
          </button>

          <button
            type="button"
            className={`reviews-heart-btn ${isFavorite ? "saved" : ""}`}
            aria-label="Guardar en favoritos"
            onClick={() => onToggleFavorite && onToggleFavorite(local.id)}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </header>

        {/* Título y calificación general */}
        <div className="reviews-header-info">
          <h1 className="reviews-local-name">{local.nombre}</h1>
          <div className="reviews-summary-line">
            <span className="reviews-star-amber">★</span>
            <strong className="reviews-score-amber">{stats.avg}</strong>
            <span className="reviews-count-muted">
              ({stats.total} {stats.total === 1 ? "reseña" : "reseñas"})
            </span>
          </div>
        </div>

        {/* Desglose de puntuación 5 a 1 estrellas */}
        <div className="reviews-breakdown-box">
          <div className="reviews-big-score">
            <span className="big-score-number">{stats.avg}</span>
            <div className="big-score-stars" aria-hidden="true">
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </div>
          </div>

          <div className="reviews-bars-col">
            {stats.rows.map((row) => (
              <div key={row.star} className="rating-bar-row">
                <span className="bar-star-num">{row.star}</span>
                <span className="bar-star-ico" aria-hidden="true">
                  ★
                </span>
                <div className="rating-track">
                  <div
                    className={`rating-fill ${row.star === 5 ? "green-fill" : "gold-fill"}`}
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="bar-percent-label">{row.percent}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pestañas Todas / Con fotos */}
        <div className="reviews-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={filterTab === "all"}
            className={`reviews-tab-btn ${filterTab === "all" ? "active" : ""}`}
            onClick={() => setFilterTab("all")}
          >
            Todas ({stats.total})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filterTab === "photos"}
            className={`reviews-tab-btn ${filterTab === "photos" ? "active" : ""}`}
            onClick={() => setFilterTab("photos")}
          >
            Con fotos
          </button>
        </div>

        {/* Lista de reseñas */}
        <div className="reviews-feed">
          {visibleReviews.length === 0 ? (
            <div className="reviews-empty-state">
              <p>
                {filterTab === "photos"
                  ? "Aún no hay reseñas con foto en este local."
                  : "Todavía no hay reseñas registradas para esta hueca."}
              </p>
              {onWriteReview && (
                <button
                  type="button"
                  className="reviews-write-btn"
                  onClick={() => onWriteReview(local)}
                >
                  Escribir reseña
                </button>
              )}
            </div>
          ) : (
            visibleReviews.map((rev) => {
              const starCount = Math.min(5, Math.max(1, Number(rev.calificacion) || 5));
              return (
                <article key={rev.id} className="review-entry-card">
                  {/* Espacio izquierdo reservado para avatar del usuario */}
                  <div className="review-avatar-slot">
                    {/*
                      ESPACIO RESERVADO PARA FOTO DE PERFIL:
                      Guarda avatares en public/img/avatars/ o usa rev.avatarUrl
                    */}
                    <span className="avatar-placeholder-txt">Foto</span>
                  </div>

                  <div className="review-entry-body">
                    <div className="review-entry-top">
                      <strong className="review-author-name">
                        {rev.nombreUsuario || "Estudiante UG"}
                      </strong>
                      <span className="review-date-muted">
                        {rev.fechaRelativa || "Reciente"}
                      </span>
                    </div>

                    <div className="review-entry-stars" aria-label={`${starCount} de 5 estrellas`}>
                      {"★".repeat(starCount)}
                      {"☆".repeat(5 - starCount)}
                    </div>

                    {rev.comentario && (
                      <p className="review-entry-comment">{rev.comentario}</p>
                    )}

                    {rev.respuestaDueno && (
                      <p className="review-owner-reply">
                        <strong>Respuesta del local:</strong> {rev.respuestaDueno}
                      </p>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}