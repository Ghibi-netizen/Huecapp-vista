export default function BottomNav({
  activeScreen,
  isAuthenticated,
  userRole,
  onNavigate,
}) {
  const isOwner =
    isAuthenticated &&
    ["DUENO", "ADMIN"].includes(String(userRole || "").toUpperCase());

  const items = [
    { id: "home", label: "Inicio", icon: "⌂" },
    { id: "map", label: "Mapa", icon: "📍" },
    { id: "search", label: "Explorar", icon: "🔍" },
    {
      id: "profile",
      label: isOwner ? "Mi local" : "Perfil",
      icon: isOwner ? "🏪" : "👤",
    },
  ];

  return (
    <nav className="unified-bottom-nav" aria-label="Navegación principal">
      {items.map((item) => {
        const isActive =
          activeScreen === item.id ||
          (item.id === "profile" &&
            (activeScreen === "owner" || activeScreen === "profile"));

        return (
          <button
            key={item.id}
            type="button"
            className={`unified-nav-btn ${isActive ? "active" : ""}`}
            aria-current={isActive ? "page" : undefined}
            onClick={() => onNavigate(item.id)}
          >
            <span className="unified-nav-ico" aria-hidden="true">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}