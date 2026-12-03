export default function MapScreen({
  locales = [],
  selectedLocal,
  onSelectLocal,
  onOpenDetail,
  onRefresh,
  onNavigate,
}) {
  const activeLocal = selectedLocal ||
    locales[0] || {
      id: null,
      nombre: "El Rinconcito",
      calificacionPromedio: 4.7,
      totalResenas: 248,
      direccion: "Guayaquil",
      distancia: "0.5 km",
    };

  const hasCoords = Boolean(activeLocal.latitud && activeLocal.longitud);
  const mapsQuery = hasCoords
    ? `${activeLocal.latitud},${activeLocal.longitud}`
    : encodeURIComponent(
        `${activeLocal.nombre} ${activeLocal.direccion ?? "Universidad de Guayaquil"}`
      );

  return (
    <section className="map-screen">
      <header className="map-header">
        <button
          type="button"
          className="map-circle-btn"
          aria-label="Volver al inicio"
          onClick={() => onNavigate && onNavigate("home")}
        >
          ←
        </button>

        <h1 className="map-title">Mapa de huecas</h1>

        <button
          type="button"
          className="map-circle-btn"
          aria-label="Actualizar ubicaciones"
          onClick={() => onRefresh && onRefresh()}
        >
          ⌖
        </button>
      </header>

      <div className="map-stage">
        <div className="map-canvas-slot">
          <div className="map-focus-summary">
            <span className="map-focus-badge">
              {hasCoords ? "Coordenadas registradas" : "Referencia por dirección"}
            </span>
            <p className="map-focus-address">
              📍 {activeLocal.direccion || "Sector Universidad de Guayaquil, Guayaquil"}
            </p>
            {hasCoords && (
              <p className="map-focus-coords">
                Lat: {activeLocal.latitud} · Lng: {activeLocal.longitud}
              </p>
            )}
          </div>

          {locales.length > 0 && (
            <div className="map-pins-list" aria-label="Huecas disponibles en el mapa">
              {locales.map((loc) => {
                const isSelected = activeLocal.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    className={`map-pin-chip ${isSelected ? "selected" : ""}`}
                    onClick={() => onSelectLocal && onSelectLocal(loc)}
                  >
                    📍 {loc.nombre}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <article
          className="map-floating-card"
          onClick={() => activeLocal.id && onOpenDetail && onOpenDetail(activeLocal.id)}
        >
          <div className="map-card-main">
            <div className="map-card-img-slot">
              <span>Foto local</span>
            </div>

            <div className="map-card-info">
              <h2 className="map-card-name">{activeLocal.nombre}</h2>

              <div className="map-card-meta">
                <span className="map-star">★</span>
                <span className="map-score">
                  {Number(activeLocal.calificacionPromedio ?? 4.7).toFixed(1)}
                </span>
                <span className="map-muted">
                  ({activeLocal.totalResenas ?? "—"})
                </span>
                <span className="map-muted">
                  🕒 {activeLocal.distancia ?? "0.5 km"}
                </span>
              </div>
            </div>
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="map-directions-btn"
            onClick={(e) => e.stopPropagation()}
          >
            <span aria-hidden="true">➤</span>
            <span>Cómo llegar</span>
          </a>
        </article>
      </div>
    </section>
  );
}