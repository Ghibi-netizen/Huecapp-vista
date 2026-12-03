import { useEffect, useState } from "react";
import { api, clearSession, getSavedUser, getToken } from "./services/api";
import BottomNav from "./components/BottomNav";
import ToastBanner from "./components/ToastBanner";

import WelcomeScreen from "./pages/WelcomeScreen";
import LoginScreen from "./pages/LoginScreen";
import RegisterScreen from "./pages/RegisterScreen";
import HomeScreen from "./pages/HomeScreen";
import SearchScreen from "./pages/SearchScreen";
import MapScreen from "./pages/MapScreen";
import LocalDetailScreen from "./pages/LocalDetailScreen";
import ReviewsScreen from "./pages/ReviewsScreen";
import WriteReviewScreen from "./pages/WriteReviewScreen";
import StudentProfileScreen from "./pages/StudentProfileScreen";
import OwnerScreen from "./pages/OwnerScreen";
import ManageMenuScreen from "./pages/ManageMenuScreen";
import DevPanelScreen from "./pages/DevPanelScreen";

import "./styles/welcome.css";
import "./styles/login.css";
import "./styles/register.css";
import "./styles/home.css";
import "./styles/search.css";
import "./styles/map.css";
import "./styles/localDetail.css";
import "./styles/reviews.css";
import "./styles/writeReview.css";
import "./styles/studentProfile.css";
import "./styles/owner.css";
import "./styles/manageMenu.css";
import "./styles/devPanel.css";
import "./styles/ux-enhancements.css";
import "./styles/medium-priority.css";
import "./styles/low-priority.css";

function normalizeRole(currentUser) {
  return String(currentUser?.rol || currentUser?.role || "")
    .toUpperCase()
    .replace(/^ROLE_/, "");
}

function isOwnerRole(currentUser) {
  const role = normalizeRole(currentUser);
  return role === "DUENO" || role === "OWNER" || role === "ADMIN";
}

function getOwnedLocales(locales = [], currentUser = null) {
  if (!currentUser) return [];
  if (normalizeRole(currentUser) === "ADMIN") return locales;

  const userId =
    currentUser?.id ?? currentUser?.usuarioId ?? currentUser?.userId ?? null;
  const userEmail = String(
    currentUser?.correo || currentUser?.email || ""
  )
    .trim()
    .toLowerCase();

  return locales.filter((loc) => {
    const ownerId =
      loc?.duenoId ??
      loc?.dueno_id ??
      loc?.propietarioId ??
      loc?.usuarioId ??
      loc?.dueno?.id ??
      null;

    const ownerEmail = String(
      loc?.duenoCorreo || loc?.correoDueno || loc?.dueno?.correo || ""
    )
      .trim()
      .toLowerCase();

    if (userId !== null && ownerId !== null) {
      return String(ownerId) === String(userId);
    }
    if (userEmail && ownerEmail) {
      return ownerEmail === userEmail;
    }
    return false;
  });
}

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [user, setUser] = useState(getSavedUser());
  const [toast, setToast] = useState(null);

  const [locales, setLocales] = useState([]);
  const [favoritosIds, setFavoritosIds] = useState(new Set());
  const [searchText, setSearchText] = useState("");
  const [onlyBudget, setOnlyBudget] = useState(false);
  const [onlyFavs, setOnlyFavs] = useState(false);

  const [currentLocal, setCurrentLocal] = useState(null);
  const [platos, setPlatos] = useState([]);
  const [resenas, setResenas] = useState([]);
  const [mapLocal, setMapLocal] = useState(null);

  const [ownerLocalId, setOwnerLocalId] = useState("");
  const [ownerPlatos, setOwnerPlatos] = useState([]);

  const activeUser = user || getSavedUser();
  const ownedLocales = getOwnedLocales(locales, activeUser);

  function notify(message, type = "info") {
    setToast({ message, type });
  }

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  async function loadLocales(nombre = searchText, budget = onlyBudget) {
    try {
      const data = await api.getLocales({
        nombre,
        presupuestoMax: budget ? "3.50" : "",
      });
      setLocales(data);
      if (data.length > 0 && !mapLocal) setMapLocal(data[0]);
    } catch {
      setLocales([]);
      notify("No se pudo conectar con el servidor en localhost:8080", "error");
    }
  }

  useEffect(() => {
    if (ownedLocales.length === 0) {
      setOwnerLocalId("");
      setOwnerPlatos([]);
      return;
    }
    const stillExists = ownedLocales.some(
      (l) => String(l.id) === String(ownerLocalId)
    );
    if (!stillExists) {
      setOwnerLocalId(String(ownedLocales[0].id));
    }
  }, [locales, activeUser, ownerLocalId]);

  async function loadFavoritos() {
    if (!getToken()) return;
    try {
      const favs = await api.getFavoritos();
      setFavoritosIds(new Set(favs.map((f) => f.localId)));
    } catch {
      // Token expirado o sin favoritos aún
    }
  }

  async function loadOwnerPlatos(localId = ownerLocalId) {
    if (!localId) {
      setOwnerPlatos([]);
      return;
    }
    try {
      const data = await api.getPlatos(localId);
      setOwnerPlatos(data);
    } catch {
      setOwnerPlatos([]);
    }
  }

  useEffect(() => {
    loadLocales("", false);
    loadFavoritos();
  }, []);

  useEffect(() => {
    if ((screen === "owner" || screen === "manage-menu") && ownerLocalId) {
      loadOwnerPlatos(ownerLocalId);
    }
  }, [screen, ownerLocalId]);

  async function openDetail(localId) {
    try {
      const [loc, menuData, revData] = await Promise.all([
        api.getLocalById(localId),
        api.getPlatos(localId),
        api.getResenas(localId),
      ]);
      setCurrentLocal(loc);
      setPlatos(menuData);
      setResenas(revData);
      setScreen("detail");
    } catch {
      notify("No se pudo cargar el detalle de esta hueca", "error");
    }
  }

  async function toggleFavorito(localId) {
    if (!getToken()) {
      notify("Inicia sesión para guardar tus huecas favoritas", "info");
      setScreen("login");
      return;
    }

    const isFav = favoritosIds.has(localId);
    try {
      if (isFav) {
        await api.removeFavorito(localId);
        const next = new Set(favoritosIds);
        next.delete(localId);
        setFavoritosIds(next);
        notify("Hueca eliminada de favoritos", "info");
      } else {
        await api.addFavorito(localId);
        const next = new Set(favoritosIds);
        next.add(localId);
        setFavoritosIds(next);
        notify("Hueca guardada en favoritos", "success");
      }
    } catch {
      notify("No se pudo actualizar favoritos", "error");
    }
  }

  function handleLogout() {
    clearSession();
    setUser(null);
    setFavoritosIds(new Set());
    setOwnerLocalId("");
    setOwnerPlatos([]);
    notify("Sesión cerrada correctamente", "info");
    setScreen("welcome");
  }

  function handleBottomNav(target) {
    if (target === "profile") {
      if (!getToken()) {
        notify("Inicia sesión para ver tu perfil", "info");
        setScreen("login");
        return;
      }
      if (isOwnerRole(activeUser)) {
        setScreen("owner");
      } else {
        setScreen("profile");
      }
      return;
    }
    setScreen(target);
  }

  const showMainNav = ["home", "map", "search", "owner", "profile"].includes(screen);

  return (
    <>
      <ToastBanner toast={toast} onClose={() => setToast(null)} />

      {screen === "welcome" && (
        <WelcomeScreen
          onLogin={() => setScreen("login")}
          onStart={() => setScreen("home")}
        />
      )}

      {screen === "login" && (
        <LoginScreen
          onSuccess={(loggedUser) => {
            setUser(loggedUser);
            loadFavoritos();
            notify(`¡Bienvenido de nuevo, ${loggedUser.nombre}!`, "success");
            setScreen("home");
          }}
          onGoRegister={() => setScreen("register")}
          onBack={() => setScreen("welcome")}
        />
      )}

      {screen === "register" && (
        <RegisterScreen
          onSuccess={(newUser) => {
            setUser(newUser);
            notify(`Cuenta creada para ${newUser.nombre}`, "success");
            setScreen("home");
          }}
          onGoLogin={() => setScreen("login")}
        />
      )}

      {screen === "home" && (
        <HomeScreen
          user={activeUser}
          locales={locales}
          favoritosIds={favoritosIds}
          searchText={searchText}
          onSearchChange={(val) => {
            setSearchText(val);
            loadLocales(val, onlyBudget);
          }}
          onSelectCategory={(catLabel) => {
            setSearchText(catLabel);
            setOnlyFavs(false);
            setScreen("search");
            loadLocales(catLabel, onlyBudget);
          }}
          onSeeAllCategories={() => {
            setSearchText("");
            setOnlyFavs(false);
            loadLocales("", onlyBudget);
            setScreen("search");
          }}
          onSeeAllLocales={() => {
            setOnlyFavs(false);
            setScreen("search");
          }}
          onSelectLocal={(localId) => openDetail(localId)}
          onOpenFavorites={() => {
            setOnlyFavs(true);
            setScreen("search");
          }}
          onOpenProfile={() => handleBottomNav("profile")}
          onOpenDev={() => setScreen("dev")}
        />
      )}

      {screen === "search" && (
        <SearchScreen
          locales={locales}
          favoritosIds={favoritosIds}
          searchText={searchText}
          onlyBudget={onlyBudget}
          onlyFavs={onlyFavs}
          onSearchChange={(val) => {
            setSearchText(val);
            loadLocales(val, onlyBudget);
          }}
          onToggleBudget={() => {
            const next = !onlyBudget;
            setOnlyBudget(next);
            loadLocales(searchText, next);
          }}
          onToggleFavs={() => setOnlyFavs(!onlyFavs)}
          onToggleLocalFavorite={(localId) => toggleFavorito(localId)}
          onSelectLocal={(localId) => openDetail(localId)}
          onNavigate={handleBottomNav}
        />
      )}

      {screen === "map" && (
        <MapScreen
          locales={locales}
          selectedLocal={mapLocal}
          onSelectLocal={(loc) => setMapLocal(loc)}
          onOpenDetail={(localId) => openDetail(localId)}
          onRefresh={() => {
            loadLocales();
            notify("Ubicaciones actualizadas", "info");
          }}
          onNavigate={handleBottomNav}
        />
      )}

      {screen === "detail" && currentLocal && (
        <LocalDetailScreen
          local={currentLocal}
          platos={platos}
          resenas={resenas}
          isFavorite={favoritosIds.has(currentLocal.id)}
          onToggleFavorite={(localId) => toggleFavorito(localId)}
          onOpenReviews={() => setScreen("reviews")}
          onWriteReview={() => setScreen("write-review")}
          onBack={() => setScreen("search")}
        />
      )}

      {screen === "reviews" && currentLocal && (
        <ReviewsScreen
          local={currentLocal}
          resenas={resenas}
          isFavorite={favoritosIds.has(currentLocal.id)}
          onToggleFavorite={(localId) => toggleFavorito(localId)}
          onWriteReview={() => setScreen("write-review")}
          onBack={() => setScreen("detail")}
        />
      )}

      {screen === "write-review" && (
        <WriteReviewScreen
          local={currentLocal}
          onPublished={async (localId) => {
            notify("¡Reseña publicada con éxito!", "success");
            await openDetail(localId);
            await loadLocales();
          }}
          onBack={() => setScreen("detail")}
          onNeedLogin={() => {
            notify("Inicia sesión para publicar una reseña", "info");
            setScreen("login");
          }}
        />
      )}

      {screen === "profile" && (
        <StudentProfileScreen
          user={activeUser}
          favoritosCount={favoritosIds.size}
          onOpenFavorites={() => {
            setOnlyFavs(true);
            setScreen("search");
          }}
          onExplore={() => {
            setOnlyFavs(false);
            setScreen("search");
          }}
          onLogout={handleLogout}
          onBack={() => setScreen("home")}
        />
      )}

      {screen === "owner" && (
        <OwnerScreen
          user={activeUser}
          ownedLocales={ownedLocales}
          selectedLocalId={ownerLocalId}
          platosCount={ownerPlatos.length}
          resenasCount={resenas.length}
          onSelectLocalId={(id) => setOwnerLocalId(id)}
          onManageMenu={() => setScreen("manage-menu")}
          onLocalCreated={async (createdLocal) => {
            await loadLocales();
            if (createdLocal?.id) {
              setOwnerLocalId(String(createdLocal.id));
            }
            notify("Local registrado con éxito", "success");
          }}
          onNotify={notify}
          onLogout={handleLogout}
          onNavigate={handleBottomNav}
          onBack={() => setScreen("home")}
        />
      )}

      {screen === "manage-menu" && (
        <ManageMenuScreen
          localId={ownerLocalId}
          platos={ownerPlatos}
          onRefresh={async () => {
            await loadOwnerPlatos(ownerLocalId);
            notify("Menú actualizado", "success");
          }}
          onNotify={notify}
          onBack={() => setScreen("owner")}
        />
      )}

      {screen === "dev" && (
        <DevPanelScreen
          localesCount={locales.length}
          onNavigate={handleBottomNav}
          onBack={() => setScreen("home")}
        />
      )}

      {showMainNav && (
        <BottomNav
          activeScreen={screen}
          isAuthenticated={Boolean(getToken())}
          userRole={activeUser?.rol}
          onNavigate={handleBottomNav}
        />
      )}
    </>
  );
}