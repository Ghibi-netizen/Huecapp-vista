import { useState } from "react";
import { api } from "../services/api";

export default function OwnerScreen({
  ownedLocales = [],
  selectedLocalId,
  platosCount = 0,
  resenasCount = 0,
  onSelectLocalId,
  onManageMenu,
  onLocalCreated,
  onNotify,
  onLogout,
  onBack,
}) {
  const [showNewLocal, setShowNewLocal] = useState(false);
  const [nombre, setNombre] = useState("");
  const [direccion, setDireccion] = useState("");
  const [precioPromedio, setPrecioPromedio] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [referencia, setReferencia] = useState("");
  const [telefono, setTelefono] = useState("");
  const [estadoActual, setEstadoActual] = useState("ABIERTO");
  const [saving, setSaving] = useState(false);

  const currentLocal =
    ownedLocales.find((l) => String(l.id) === String(selectedLocalId)) ||
    ownedLocales[0] ||
    null;

  async function handleCreateLocal(e) {
    e.preventDefault();
    if (saving) return;

    const cleanNombre = nombre.trim();
    const cleanDir = direccion.trim();
    const avgPrice = Number(precioPromedio);

    if (cleanNombre.length < 2 || cleanDir.length < 4) {
      if (onNotify) onNotify("Completa el nombre y la dirección del local.", "error");
      return;
    }
    if (!Number.isFinite(avgPrice) || avgPrice <= 0) {
      if (onNotify) onNotify("Ingresa un precio promedio mayor a $0.00.", "error");
      return;
    }

    setSaving(true);
    try {
      const created = await api.createLocal({
        nombre: cleanNombre,
        direccion: cleanDir,
        precioPromedio: avgPrice,
        descripcion: descripcion.trim() || null,
        referencia: referencia.trim() || null,
        telefono: telefono.trim() || null,
        estadoActual: estadoActual || "ABIERTO",
      });

      setNombre("");
      setDireccion("");
      setPrecioPromedio("");
      setDescripcion("");
      setReferencia("");
      setTelefono("");
      setEstadoActual("ABIERTO");
      setShowNewLocal(false);

      if (onLocalCreated) await onLocalCreated(created);
    } catch {
      if (onNotify) {
        onNotify(
          "No se pudo registrar el local. Verifica tu sesión de DUENO o el backend.",
          "error"
        );
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="owner-screen">
      <div className="owner-content">
        <header className="owner-header">
          <button
            type="button"
            className="owner-back-btn"
            aria-label="Volver"
            onClick={onBack}
          >
            ‹
          </button>

          <h1 className="owner-title">Mi local</h1>

          <span className="owner-spacer" aria-hidden="true" />
        </header>

        {currentLocal ? (
          <>
            <div className="owner-hero-card">
              <div className="owner-hero-img-slot">
                <span>Foto local</span>
              </div>

              <div className="owner-hero-info">
                <h2 className="owner-local-name">{currentLocal.nombre}</h2>
                <div className="owner-rating-row">
                  <span className="owner-star">★</span>
                  <strong>
                    {Number(currentLocal.calificacionPromedio ?? 0).toFixed(1)}
                  </strong>
                  <span className="owner-muted">({resenasCount})</span>
                </div>

                {ownedLocales.length > 1 && (
                  <select
                    className="owner-local-picker"
                    value={selectedLocalId || currentLocal.id || ""}
                    onChange={(e) => onSelectLocalId && onSelectLocalId(e.target.value)}
                    aria-label="Seleccionar mi local"
                  >
                    {ownedLocales.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.nombre}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            <div className="owner-metrics-row">
              <div className="owner-metric-col">
                <span className="owner-metric-label">Precio promedio</span>
                <strong className="owner-metric-val">
                  ${Number(currentLocal.precioPromedio ?? 0).toFixed(2)}
                </strong>
              </div>

              <div className="owner-metric-divider" aria-hidden="true" />

              <div className="owner-metric-col">
                <span className="owner-metric-label">Platos activos</span>
                <strong className="owner-metric-val">{platosCount}</strong>
              </div>
            </div>
          </>
        ) : (
          <div className="owner-hero-card">
            <div className="owner-hero-img-slot">
              <span>🏪</span>
            </div>
            <div className="owner-hero-info">
              <h2 className="owner-local-name">Sin local asignado</h2>
              <p className="owner-muted">
                Pulsa en <strong>Crear local</strong> abajo para registrar tu hueca.
              </p>
            </div>
          </div>
        )}

        <div className="owner-actions-card">
          {currentLocal && (
            <>
              <button
                type="button"
                className="owner-action-item"
                onClick={onManageMenu}
              >
                <span className="owner-action-left">
                  <span className="owner-action-ico" aria-hidden="true">📅</span>
                  <span>Gestionar menú</span>
                </span>
                <span className="owner-chevron">›</span>
              </button>

              <button
                type="button"
                className="owner-action-item"
                onClick={() =>
                  onNotify && onNotify("Las promociones estarán disponibles pronto.", "info")
                }
              >
                <span className="owner-action-left">
                  <span className="owner-action-ico" aria-hidden="true">🏷️</span>
                  <span>Promociones</span>
                </span>
                <span className="owner-chevron">›</span>
              </button>

              <button
                type="button"
                className="owner-action-item"
                onClick={() =>
                  onNotify &&
                  onNotify(
                    `${currentLocal.nombre}: ★ ${Number(
                      currentLocal.calificacionPromedio ?? 0
                    ).toFixed(1)} · ${platosCount} platos activos`,
                    "info"
                  )
                }
              >
                <span className="owner-action-left">
                  <span className="owner-action-ico" aria-hidden="true">📊</span>
                  <span>Estadísticas</span>
                </span>
                <span className="owner-chevron">›</span>
              </button>
            </>
          )}

          <button
            type="button"
            className="owner-action-item"
            onClick={() => setShowNewLocal(!showNewLocal)}
          >
            <span className="owner-action-left">
              <span className="owner-action-ico" aria-hidden="true">➕</span>
              <span>{currentLocal ? "Crear otro local" : "Crear local"}</span>
            </span>
            <span className="owner-chevron">{showNewLocal ? "⌄" : "›"}</span>
          </button>

          {onLogout && (
            <button
              type="button"
              className="owner-action-item"
              onClick={onLogout}
            >
              <span className="owner-action-left">
                <span className="owner-action-ico" aria-hidden="true">🚪</span>
                <span>Cerrar sesión</span>
              </span>
              <span className="owner-chevron">›</span>
            </button>
          )}
        </div>

        {showNewLocal && (
          <form className="owner-new-local-form" onSubmit={handleCreateLocal} noValidate>
            <input
              type="text"
              placeholder="Nombre del local (ej: Hueca de la UG)"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            <input
              type="text"
              placeholder="Dirección (ej: Cdla. Universitaria, Guayaquil)"
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
            />
            <input
              type="number"
              step="0.01"
              min="0.01"
              placeholder="Precio promedio (ej: 2.50)"
              value={precioPromedio}
              onChange={(e) => setPrecioPromedio(e.target.value)}
            />
            <input
              type="text"
              placeholder="Referencia (opcional)"
              value={referencia}
              onChange={(e) => setReferencia(e.target.value)}
            />
            <input
              type="tel"
              placeholder="Teléfono (opcional)"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
            />
            <input
              type="text"
              placeholder="Descripción breve (opcional)"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
            <select
              value={estadoActual}
              onChange={(e) => setEstadoActual(e.target.value)}
              aria-label="Estado inicial del local"
            >
              <option value="ABIERTO">Abierto</option>
              <option value="CERRADO">Cerrado</option>
            </select>
            <button type="submit" className="owner-save-btn" disabled={saving}>
              {saving ? "Guardando..." : "Guardar local"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}