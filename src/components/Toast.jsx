export default function Toast({ toast }) {
  if (!toast) return null;

  const icons = {
    success: "✓",
    error: "✕",
    info: "ℹ",
  };

  return (
    <div className={`toast ${toast.type}`}>
      <span style={{ 
        color: toast.type === "success" ? "var(--success)" : 
               toast.type === "error" ? "var(--danger)" : "var(--accent2)",
        fontWeight: 700,
        fontSize: 16,
      }}>
        {icons[toast.type]}
      </span>
      {toast.message}
    </div>
  );
}