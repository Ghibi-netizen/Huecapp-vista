import { useState } from "react";
import { api, setSession } from "../services/api";

export default function LoginScreen({ onSuccess, onGoRegister, onBack }) {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const cleanCorreo = correo.trim();
      const data = await api.login(cleanCorreo, password);
      const backendUser = data.usuario || data.user || data;
      const userObj = {
        id: backendUser?.id ?? data.id ?? null,
        nombre:
          backendUser?.nombre ||
          data.nombre ||
          cleanCorreo.split("@")[0] ||
          "Usuario",
        correo: backendUser?.correo || data.correo || cleanCorreo,
        rol: String(backendUser?.rol || data.rol || "ESTUDIANTE")
          .toUpperCase()
          .replace(/^ROLE_/, ""),
      };

      setSession(data.token, userObj);
      if (onSuccess) onSuccess(userObj);
    } catch {
      setErrorMsg("Correo o contraseña incorrectos.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="login-screen">
      {/* Manchas orgánicas superiores (#65A668) */}
      <svg
        className="login-top-blobs"
        viewBox="0 0 430 330"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-25,-15 L265,-15 C255,25 225,45 245,85 C262,118 220,135 165,135 C120,135 105,180 75,215 C45,248 -5,245 -25,235 Z"
          fill="#65A668"
          opacity="0.88"
        />
        <path
          d="M455,35 C395,25 370,68 382,108 C392,140 315,152 255,172 C195,192 215,245 295,255 C375,265 425,260 455,260 Z"
          fill="#65A668"
          opacity="0.72"
        />
      </svg>

      {/* Aros verdes inferiores (#2FD037, #25982B, #65A668) */}
      <svg
        className="login-bottom-rings"
        viewBox="0 0 430 370"
        preserveAspectRatio="xMaxYMax slice"
        aria-hidden="true"
      >
        <circle cx="435" cy="185" r="108" fill="none" stroke="#2FD037" strokeWidth="42" />
        <path
          d="M320,285 A98,98 0 0,1 450,235 L450,370 L320,370 Z"
          fill="#65A668"
          opacity="0.78"
        />
        <circle cx="225" cy="375" r="118" fill="none" stroke="#25982B" strokeWidth="46" />
        <circle cx="348" cy="365" r="88" fill="none" stroke="#65A668" strokeWidth="26" />
      </svg>

      <div className="login-content">
        <header className="login-brand">
          <h1 className="login-logo">
            <span className="logo-green">HUEC</span>
            <span className="logo-dark">APP</span>
          </h1>
          <h2 className="login-heading">Iniciar sesión</h2>
          <p className="login-subtitle">Bienvenido de nuevo</p>
        </header>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            className="login-input"
            placeholder="Correo electrónico"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />

          <input
            type="password"
            className="login-input"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            className="login-forgot"
            onClick={() => alert("Contacta al administrador para restablecer tu contraseña.")}
          >
            ¿Olvidaste tu contraseña ?
          </button>

          {errorMsg && <p className="login-error">{errorMsg}</p>}

          <button type="submit" className="login-submit-btn" disabled={loading}>
            {loading ? "Ingresando..." : "Ingresar"}
          </button>

          <div className="login-divider">
            <span className="divider-line" />
            <span className="divider-dot" aria-hidden="true" />
            <span className="divider-line" />
          </div>

          <div className="login-footer-actions">
            <button
              type="button"
              className="login-link-blue"
              onClick={() => {
                if (onBack) onBack();
              }}
            >
              Volver al inicio
            </button>

            {onGoRegister && (
              <button type="button" className="login-create-hint" onClick={onGoRegister}>
                ¿No tienes cuenta? Crear cuenta
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}