import { useState } from "react";
import { api, getToken } from "../services/api";

export default function WriteReviewScreen({
  local,
  onPublished,
  onBack,
  onNeedLogin,
}) {
  const [stars, setStars] = useState(4);
  const [comentario, setComentario] = useState("");
  const [etiquetas, setEtiquetas] = useState("");
  const [fotoUrl, setFotoUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const trimmedComment = comentario.trim();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!local || submitting) return;

    if (!getToken()) {
      if (onNeedLogin) onNeedLogin();
      return;
    }

    if (trimmedComment.length < 5) {
      setErrorMsg("Escribe al menos 5 caracteres para describir tu experiencia.");
      return;
    }

    setErrorMsg("");
    setSubmitting(true);
    try {
      await api.createResena(local.id, {
        calificacion: stars,
        comentario: trimmedComment,
        etiquetas: etiquetas.trim(),
        fotoUrl: fotoUrl.trim() || null,
      });
      setComentario("");
      setEtiquetas("");
      setFotoUrl("");
      if (onPublished) await onPublished(local.id);
    } catch {
      setErrorMsg("No se pudo publicar la reseña. Revisa tu sesión o conexión con el servidor.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="write-review-screen">
      <div className="write-review-content">
        <header className="write-review-header">
          <button
            type="button"
            className="write-review-back-btn"
            aria-label="Volver"
            onClick={onBack}
          >
            ‹
          </button>

          <h1 className="write-review-title">Escribir reseña</h1>

          <span className="write-review-spacer" aria-hidden="true" />
        </header>

        {local && (
          <p className="write-review-local-subtitle">
            Local: <strong>{local.nombre}</strong>
          </p>
        )}

        <form className="write-review-form" onSubmit={handleSubmit} noValidate>
          <div className="write-stars-row" role="group" aria-label="Calificación en estrellas">
            {[1, 2, 3, 4, 5].map((value) => {
              const active = value <= stars;
              return (
                <button
                  key={value}
                  type="button"
                  className={`write-star-btn ${active ? "active" : ""}`}
                  aria-label={`${value} ${value === 1 ? "estrella" : "estrellas"}`}
                  onClick={() => setStars(value)}
                >
                  {active ? "★" : "☆"}
                </button>
              );
            })}
          </div>

          <textarea
            className="write-review-textarea"
            rows={5}
            maxLength={300}
            placeholder="Muy buena comida, excelente atención."
            value={comentario}
            onChange={(e) => {
              setComentario(e.target.value);
              if (errorMsg) setErrorMsg("");
            }}
          />

          <div className="write-review-helper-row">
            <span className="write-review-hint">Mínimo 5 caracteres</span>
            <span className="write-review-counter">{comentario.length}/300</span>
          </div>

          <input
            type="text"
            className="write-review-tags"
            placeholder="Etiquetas (ej: económico, rápido, buena sazón)"
            value={etiquetas}
            onChange={(e) => setEtiquetas(e.target.value)}
          />

          <div className="write-photo-box">
            <span className="write-photo-ico" aria-hidden="true">📷</span>
            <span className="write-photo-label">Agregar fotos (opcional)</span>
            <input
              type="url"
              className="write-photo-url-input"
              placeholder="URL de foto (opcional)"
              value={fotoUrl}
              onChange={(e) => setFotoUrl(e.target.value)}
            />
          </div>

          {errorMsg && <p className="write-review-error">{errorMsg}</p>}

          <button
            type="submit"
            className="write-review-submit-btn"
            disabled={submitting}
          >
            {submitting ? "Publicando..." : "Publicar reseña"}
          </button>
        </form>
      </div>
    </section>
  );
}