import { useState } from "react";
import { api } from "../services/api";

export default function ManageMenuScreen({
  localId,
  platos = [],
  onRefresh,
  onNotify,
  onBack,
}) {
  const [activeTab, setActiveTab] = useState("platos");
  const [formOpen, setFormOpen] = useState(false);
  const [editingPlato, setEditingPlato] = useState(null);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  function openCreateForm() {
    setEditingPlato(null);
    setNombre("");
    setPrecio("");
    setDescripcion("");
    setFormError("");
    setFormOpen(true);
  }

  function openEditForm(plato) {
    setEditingPlato(plato);
    setNombre(plato.nombre || "");
    setPrecio(String(plato.precio ?? ""));
    setDescripcion(plato.descripcion || "");
    setFormError("");
    setFormOpen(true);
  }

  async function handleSavePlato(e) {
    e.preventDefault();
    if (!localId || saving) return;

    const cleanName = nombre.trim();
    const numericPrice = Number(precio);

    if (cleanName.length < 2) {
      setFormError("Ingresa un nombre válido para el plato.");
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setFormError("El precio debe ser mayor a $0.00.");
      return;
    }

    setFormError("");
    setSaving(true);
    try {
      const payload = {
        nombre: cleanName,
        precio: numericPrice,
        descripcion: descripcion.trim(),
        disponible: true,
      };

      if (editingPlato) {
        await api.updatePlato(editingPlato.id, payload);
      } else {
        await api.createPlato(localId, payload);
      }

      setFormOpen(false);
      setEditingPlato(null);
      if (onRefresh) await onRefresh();
    } catch {
      setFormError("No se pudo guardar el plato. Verifica tu sesión de dueño.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(platoId) {
    if (!window.confirm("¿Eliminar este plato del menú?")) return;
    try {
      await api.deletePlato(platoId);
      if (onRefresh) await onRefresh();
    } catch {
      if (onNotify) onNotify("No se pudo eliminar el plato.", "error");
    }
  }

  return (
    <section className="menu-screen">
      <svg
        className="menu-bottom-rings"
        viewBox="0 0 430 340"
        preserveAspectRatio="xMaxYMax slice"
        aria-hidden="true"
      >
        <circle cx="435" cy="175" r="102" fill="none" stroke="#2FD037" strokeWidth="42" />
        <path
          d="M325,270 A95,95 0 0,1 450,220 L450,340 L325,340 Z"
          fill="#65A668"
          opacity="0.78"
        />
        <circle cx="225" cy="345" r="115" fill="none" stroke="#25982B" strokeWidth="46" />
        <circle cx="345" cy="335" r="85" fill="none" stroke="#65A668" strokeWidth="26" />
      </svg>

      <div className="menu-content">
        <header className="menu-header">
          <button
            type="button"
            className="menu-back-btn"
            aria-label="Volver"
            onClick={onBack}
          >
            ‹
          </button>

          <h1 className="menu-title">Gestionar menú</h1>

          <span className="menu-spacer" aria-hidden="true" />
        </header>

        <div className="menu-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "platos"}
            className={`menu-tab-btn ${activeTab === "platos" ? "active" : ""}`}
            onClick={() => setActiveTab("platos")}
          >
            Platos
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "promos"}
            className={`menu-tab-btn ${activeTab === "promos" ? "active" : ""}`}
            onClick={() => setActiveTab("promos")}
          >
            Promociones
          </button>
        </div>

        {formOpen && (
          <form className="menu-editor-form" onSubmit={handleSavePlato} noValidate>
            <h2 className="menu-editor-heading">
              {editingPlato ? "Editar plato" : "Nuevo plato"}
            </h2>
            <input
              type="text"
              placeholder="Nombre del plato (ej: Hamburguesa Clásica)"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            <input
              type="number"
              step="0.01"
              min="0.01"
              placeholder="Precio (ej: 2.50)"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
            />
            <input
              type="text"
              placeholder="Descripción breve (opcional)"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
            {formError && <p className="menu-form-error">{formError}</p>}
            <div className="menu-editor-actions">
              <button type="submit" className="menu-save-btn" disabled={saving}>
                {saving ? "Guardando..." : "Guardar"}
              </button>
              <button
                type="button"
                className="menu-cancel-btn"
                onClick={() => setFormOpen(false)}
              >
                Cancelar
              </button>
            </div>
          </form>
        )}

        {activeTab === "platos" ? (
          <div className="menu-items-list">
            {platos.length === 0 ? (
              <p className="menu-empty-msg">
                Aún no hay platos registrados. Usa <strong>+ Agregar plato</strong> para crear uno.
              </p>
            ) : (
              platos.map((plato) => (
                <article key={plato.id} className="menu-item-row">
                  <div className="menu-plato-img-slot">
                    <span>Foto</span>
                  </div>

                  <div className="menu-plato-info">
                    <h2 className="menu-plato-name">{plato.nombre}</h2>
                    <strong className="menu-plato-price">
                      ${Number(plato.precio ?? 0).toFixed(2)}
                    </strong>
                  </div>

                  <div className="menu-row-actions">
                    <button
                      type="button"
                      className="menu-edit-btn"
                      aria-label={`Editar ${plato.nombre}`}
                      onClick={() => openEditForm(plato)}
                    >
                      ✎
                    </button>

                    <button
                      type="button"
                      className="menu-delete-btn"
                      aria-label={`Eliminar ${plato.nombre}`}
                      onClick={() => handleDelete(plato.id)}
                    >
                      🗑
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        ) : (
          <div className="menu-promos-box">
            <p className="menu-empty-msg">
              Aquí podrás configurar combos estudiantiles y promociones de tu local.
            </p>
          </div>
        )}

        <div className="menu-footer-action">
          <button
            type="button"
            className="menu-add-btn"
            onClick={openCreateForm}
          >
            <span className="menu-plus" aria-hidden="true">+</span>
            <span>Agregar plato</span>
          </button>
        </div>
      </div>
    </section>
  );
}