export default function HomeScreen({
  user,
  locales = [],
  favoritosIds = new Set(),
  searchText = "",
  onSearchChange,
  onSelectCategory,
  onSeeAllCategories,
  onSeeAllLocales,
  onSelectLocal,
  onOpenFavorites,
  onOpenProfile,
  onOpenDev,
}) {
  const categories = [
    { id: "pizza", label: "Pizza", imgPath: "/img/cat-pizza.png" },
    { id: "hamburguesa", label: "Hamburguesa", imgPath: "/img/cat-hamburguesa.png" },
    { id: "bebidas", label: "Bebidas", imgPath: "/img/cat-bebidas.png" },
    { id: "snacks", label: "Snacks", imgPath: "/img/cat-snacks.png" },
  ];

  return (
    <section className="home-screen">
      {/* Manchas verdes superiores estilo Figma */}
      <svg
        className="home-top-blobs"
        viewBox="0 0 430 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-25,-15 L220,-15 C195,25 145,45 110,95 C80,138 95,185 35,195 L-25,195 Z"
          fill="#25982B"
          opacity="0.72"
        />
        <path
          d="M145,-15 L455,-15 L455,145 C390,145 355,125 320,135 C270,150 235,115 215,65 C198,25 170,5 145,-15 Z"
          fill="#25982B"
          opacity="0.45"
        />
      </svg>

      <div className="home-content">
        {/* Barra superior */}
        <header className="home-topbar">
          <button
            type="button"
            className="home-menu-btn"
            aria-label="Abrir menú y panel"
            onClick={onOpenDev}
          >
            ☰
          </button>

          <div className="home-topbar-right">
            <button
              type="button"
              className="home-bell-btn"
              aria-label="Ver favoritos"
              onClick={onOpenFavorites}
            >
              🔔
            </button>

            <button
              type="button"
              className="home-avatar-btn"
              aria-label="Perfil o Mi local"
              onClick={onOpenProfile}
            />
          </div>
        </header>

        {/* Saludo */}
        <div className="home-greeting">
          <h1 className="home-hello">¡Hola, {user?.nombre || "Usuario"}!</h1>
          <p className="home-question">¿Qué quieres comer hoy?</p>
        </div>

        {/* Buscador */}
        <div className="home-search-box">
          <input
            type="search"
            className="home-search-input"
            placeholder="Buscar huecas..."
            value={searchText}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
          />
        </div>

        {/* Categorías */}
        <div className="home-section">
          <div className="home-section-header">
            <h2 className="home-section-title">Categorías</h2>
            <button
              type="button"
              className="home-see-all"
              onClick={onSeeAllCategories}
            >
              Ver todos &gt;
            </button>
          </div>

          <div className="home-categories-row">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="home-category-btn"
                onClick={() => onSelectCategory && onSelectCategory(cat.label)}
              >
                {/*
                  ESPACIO RESERVADO PARA ÍCONO DE CATEGORÍA:
                  Guarda tus íconos exportados en public/img/ (ej. cat-pizza.png).
                  Si aún no los colocas, queda limpio según tu diseño de Figma.
                */}
                <span className="cat-img-slot" data-img={cat.imgPath} />
                <span className="cat-label">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Huecas cercanas */}
        <div className="home-section home-nearby-section">
          <div className="home-section-header">
            <h2 className="home-section-title">Huecas cercanas</h2>
            <button
              type="button"
              className="home-see-all"
              onClick={onSeeAllLocales}
            >
              Ver todos &gt;
            </button>
          </div>

          <div className="home-nearby-box">
            {locales.length === 0 ? (
              <p className="home-empty-note">
                 <code>localhost:8080/api/locales</code> no hay huecas cercanas.
              </p>
            ) : (
              <div className="home-locales-grid">
                {locales.map((local) => (
                  <article
                    key={local.id}
                    className="home-local-card"
                    onClick={() => onSelectLocal && onSelectLocal(local.id)}
                  >
                    <div className="home-local-info">
                      <strong>{local.nombre}</strong>
                      <span>
                        ★ {local.calificacionPromedio ?? "0.0"} · {local.direccion ?? "Cerca de la UG"}
                      </span>
                    </div>
                    <div className="home-local-right">
                      <span className="home-local-price">
                        ${Number(local.precioPromedio ?? 0).toFixed(2)}
                      </span>
                      <span className="home-local-fav">
                        {favoritosIds.has(local.id) ? "♥" : "♡"}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}