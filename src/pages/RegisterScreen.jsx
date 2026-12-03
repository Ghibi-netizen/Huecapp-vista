import { useState } from "react";
import { api, setSession } from "../services/api";

export default function RegisterScreen({ onSuccess, onGoLogin }) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [rol, setRol] = useState("ESTUDIANTE");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    if (password !== confirmPassword) {
      setErrorMsg("Las contraseñas no coinciden.");
      return;
    }

    setLoading(true);
    try {
      const cleanNombre = nombre.trim();
      const cleanCorreo = correo.trim();
      const data = await api.register({
        nombre: cleanNombre,
        correo: cleanCorreo,
        password,
        rol,
      });

      const backendUser = data.usuario || data.user || data;
      const userObj = {
        id: backendUser?.id ?? data.id ?? null,
        nombre: backendUser?.nombre || data.nombre || cleanNombre,
        correo: backendUser?.correo || data.correo || cleanCorreo,
        rol: String(backendUser?.rol || data.rol || rol || "ESTUDIANTE")
          .toUpperCase()
          .replace(/^ROLE_/, ""),
      };

      setSession(data.token, userObj);
      if (onSuccess) onSuccess(userObj);
    } catch {
      setErrorMsg("No se pudo crear la cuenta. Revisa los datos o intenta con otro correo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="register-screen">
      {/* Manchas orgánicas superiores (#65A668) */}
      <svg
        className="register-top-blobs"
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
        className="register-bottom-rings"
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

      <div className="register-content">
        <header className="register-brand">
          <h1 className="register-logo">
            <span className="logo-green">HUEC</span>
            <span className="logo-dark">APP</span>
          </h1>
          <h2 className="register-heading">Crear cuenta</h2>
          <p className="register-subtitle">Únete a nuestra comunidad</p>
        </header>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-field">
            <input
              type="text"
              placeholder="Nombre completo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

          <div className="register-field with-icon">
            <span className="field-glyph" aria-hidden="true">@</span>
            <input
              type="email"
              placeholder="Correo electrónico"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
          </div>

          <div className="register-field with-icon">
            <span className="field-glyph" aria-hidden="true">🔒</span>
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="register-field with-icon">
            <span className="field-glyph" aria-hidden="true">🔒</span>
            <input
              type="password"
              placeholder="Confirmar contraseña"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <select
            className="register-role-select"
            value={rol}
            onChange={(e) => setRol(e.target.value)}
            aria-label="Tipo de cuenta"
          >
            <option value="ESTUDIANTE">Cuenta: Estudiante UG</option>
            <option value="DUENO">Cuenta: Dueño de local</option>
          </select>

          {errorMsg && <p className="register-error">{errorMsg}</p>}

          <button type="submit" className="register-submit-btn" disabled={loading}>
            {loading ? "Registrando..." : "Registrarse"}
          </button>

          <div className="register-footer">
            <span className="has-account-text">¿Ya tienes cuenta?</span>
            {onGoLogin && (
              <button type="button" className="register-login-link" onClick={onGoLogin}>
                Iniciar sesión
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}