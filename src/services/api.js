const RAW_API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const API_URL = `${String(RAW_API_URL).replace(/\/+$/, "")}${
  String(RAW_API_URL).replace(/\/+$/, "").endsWith("/api") ? "" : "/api"
}`;

export function getToken() {
  return localStorage.getItem("huecapp_token");
}

export function getUser() {
  try {
    const raw = localStorage.getItem("huecapp_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function getSavedUser() {
  return getUser();
}

export function setSession(token, user) {
  if (token) localStorage.setItem("huecapp_token", token);
  if (user) localStorage.setItem("huecapp_user", JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem("huecapp_token");
  localStorage.removeItem("huecapp_user");
}

async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Error HTTP ${response.status}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  login: (correo, password) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ correo, password }),
    }),

  register: (payload) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getLocales: ({ nombre = "", presupuestoMax = "" } = {}) => {
    const params = new URLSearchParams();
    if (nombre) params.set("nombre", nombre);
    if (presupuestoMax) params.set("presupuestoMax", presupuestoMax);
    const qs = params.toString();
    return request(`/locales${qs ? `?${qs}` : ""}`);
  },

  getLocalById: (id) => request(`/locales/${id}`),

  createLocal: (payload) =>
    request("/locales", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getPlatos: (localId) => request(`/locales/${localId}/platos`),

  createPlato: (localId, payload) =>
    request(`/locales/${localId}/platos`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  updatePlato: (platoId, payload) =>
    request(`/platos/${platoId}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),

  deletePlato: (platoId) =>
    request(`/platos/${platoId}`, {
      method: "DELETE",
    }),

  getResenas: (localId) => request(`/locales/${localId}/resenas`),

  createResena: (localId, payload) =>
    request(`/locales/${localId}/resenas`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  responderResena: (localId, resenaId, respuesta) =>
    request(`/locales/${localId}/resenas/${resenaId}/respuesta`, {
      method: "PUT",
      body: JSON.stringify({ respuesta }),
    }),

  getFavoritos: () => request("/favoritos"),

  addFavorito: (localId) =>
    request(`/favoritos/${localId}`, { method: "POST" }),

  removeFavorito: (localId) =>
    request(`/favoritos/${localId}`, { method: "DELETE" }),
};