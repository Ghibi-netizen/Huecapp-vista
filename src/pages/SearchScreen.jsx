import { useState } from "react";

export default function SearchScreen({
  locales = [],
  favoritosIds = new Set(),
  searchText = "",
  onlyBudget = false,
  onlyFavs = false,
  onSearchChange,
  onToggleBudget,
  onToggleFavs,
  onToggleLocalFavorite,
  onSelectLocal,
  onNavigate,
}) {
  const [sortByRating, setSortByRating] = useState(true);
  const [paymentFilter, setPaymentFilter] = useState("");

  const filteredLocales = [...locales]
    .filter((loc) => (onlyFavs ? favoritosIds.has(loc.id) : true))
    .sort((a, b) =>
      sortByRating
        ? Number(b.calificacionPromedio ?? 0) - Number(a.calificacionPromedio ?? 0)
        : 0
    );

  return (
    <section className="search-screen">
      <div className="search-content">
        {/* Título superior */}
        <h1 className="search-title">Resultados de búsqueda</h1>

        {/* Barra de búsqueda */}
        <div className="search-bar-pill">
          <button
            type="button"
            className="search-bar-icon-btn"
            aria-label="Volver al inicio"
            onClick={() => onNavigate && onNavigate("home")}
          >
            ←
          </button>

          <input
            type="text"
            className="search-bar-input"
            placeholder="Buscar huecas..."
            value={searchText}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
          />

          {searchText && (
            <button
              type="button"
              className="search-bar-icon-btn"
              aria-label="Limpiar búsqueda"
              onClick={() => onSearchChange && onSearchChange("")}
            >
              ✕
            </button>
          )}
        </div>

        {/* Chips de filtro */}
        <div className="search-filters-wrap">
          <button
            type="button"
            className={`search-chip ${sortByRating ? "active" : ""}`}
            onClick={() => setSortByRating(!sortByRating)}
          >
            <span>Mejor valorados</span>
            <span className="chip-arrow">⌄</span>
          </button>

          <button
            type="button"
            className={`search-chip ${onlyFavs ? "active" : ""}`}
            onClick={() => onToggleFavs && onToggleFavs()}
          >
            <span>Favoritos</span>
            <span className="chip-arrow">⌄</span>
          </button>

          <button
            type="button"
            className={`search-chip ${onlyBudget ? "active" : ""}`}
            onClick={() => onToggleBudget && onToggleBudget()}
          >
            <span>{onlyBudget ? "Precio ≤ $3.50" : "Precio"}</span>
            <span className="chip-arrow">⌄</span>
          </button>

          <button
            type="button"
            className={`search-chip ${paymentFilter ? "active" : ""}`}
            onClick={() =>
              setPaymentFilter((prev) => (prev === "" ? "Efectivo/Transf." : ""))
            }
          >
            <span>{paymentFilter || "Métodos de pago"}</span>
            <span className="chip-arrow">⌄</span>
          </button>
        </div>

        {/* Lista de resultados */}
        <div className="search-results-panel">
          {filteredLocales.length === 0 ? (
            <p className="search-empty-msg">
              No se encontraron huecas con esos filtros.
            </p>
          ) : (
            <div className="search-cards-grid">
              {filteredLocales.map((local) => {
                const isFav = favoritosIds.has(local.id);
                const precio = Number(local.precioPromedio ?? 2);
                const rangoPrecio = `$${Math.max(1, Math.floor(precio))} - $${Math.ceil(
                  precio + 1
                )}`;

                return (
                  <article
                    key={local.id}
                    className="search-result-card"
                    onClick={() => onSelectLocal && onSelectLocal(local.id)}
                  >
                    {/* Espacio izquierdo reservado para imagen del local */}
                    <div className="result-img-slot">
                      {/*
                        ESPACIO RESERVADO PARA FOTO DE LA HUECA:
                        Cuando agregues imágenes en public/img/locales/local-{id}.png,
                        puedes renderizarlas aquí.
                      */}
                      <span className="result-img-hint">Foto local</span>
                    </div>

                    {/* Información central */}
                    <div className="result-card-body">
                      <div className="result-card-top">
                        <h2 className="result-local-name">{local.nombre}</h2>
                        <button
                          type="button"
                          className={`result-heart-btn ${isFav ? "saved" : ""}`}
                          aria-label="Guardar en favoritos"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleLocalFavorite && onToggleLocalFavorite(local.id);
                          }}
                        >
                          {isFav ? "♥" : "♡"}
                        </button>
                      </div>

                      <div className="result-rating-row">
                        <span className="result-star">★</span>
                        <span className="result-score">
                          {Number(local.calificacionPromedio ?? 4.7).toFixed(1)}
                        </span>
                        <span className="result-reviews-count">
                          ({local.totalResenas ?? "—"})
                        </span>
                      </div>

                      <div className="result-bottom-row">
                        <span className="result-price-range">{rangoPrecio}</span>
                        <span className="result-time">
                          🕒 {local.tiempoEstimado ?? "5 min"}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Barra de navegación inferior */}
      <nav className="search-bottom-nav" aria-label="Navegación principal">
        <button
          type="button"
          className="bottom-nav-btn"
          onClick={() => onNavigate && onNavigate("home")}
        >
          <span className="nav-ico">⌂</span>
          <span>Inicio</span>
        </button>

        <button
          type="button"
          className="bottom-nav-btn active"
          onClick={() => onNavigate && onNavigate("map")}
        >
          <span className="nav-ico">📍</span>
          <span>Mapa</span>
        </button>

        <button
          type="button"
          className="bottom-nav-btn"
          onClick={() => onNavigate && onNavigate("search")}
        >
          <span className="nav-ico">🔔</span>
          <span>Reseñas</span>
        </button>

        <button
          type="button"
          className="bottom-nav-btn"
          onClick={() => onNavigate && onNavigate("profile")}
        >
          <span className="nav-ico">👤</span>
          <span>Perfil</span>
        </button>
      </nav>
    </section>
  );
}