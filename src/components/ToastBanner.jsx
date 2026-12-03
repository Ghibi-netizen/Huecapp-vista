export default function ToastBanner({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div
      className={`huecapp-toast ${toast.type || "info"}`}
      role="status"
      aria-live="polite"
    >
      <span className="huecapp-toast-msg">{toast.message}</span>
      <button
        type="button"
        className="huecapp-toast-close"
        aria-label="Cerrar notificación"
        onClick={onClose}
      >
        ✕
      </button>
    </div>
  );
}