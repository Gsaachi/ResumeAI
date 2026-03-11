// ─── SHARED UI COMPONENTS ─────────────────────────────────────────────────────

export function Field({ label, value, onChange, placeholder = "", multi = false, type = "text" }) {
  const style = {
    width: "100%", padding: "9px 12px", border: "1.5px solid #e2e8f0",
    borderRadius: 8, fontSize: 13, fontFamily: "inherit",
    outline: "none", boxSizing: "border-box", transition: "border-color 0.2s",
  };
  return (
    <div style={{ marginBottom: 13 }}>
      {label && <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#64748b", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>}
      {multi
        ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={3}
            style={{ ...style, resize: "vertical", lineHeight: 1.6 }}
            onFocus={e => e.target.style.borderColor = "#2563eb"} onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
            style={style}
            onFocus={e => e.target.style.borderColor = "#2563eb"} onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
      }
    </div>
  );
}

export function FormHeading({ children }) {
  return <h2 style={{ margin: "0 0 20px", fontSize: 17, fontWeight: 700, color: "#0f172a", paddingBottom: 10, borderBottom: "2px solid #e2e8f0" }}>{children}</h2>;
}

export function ItemCard({ label, onRemove, children }) {
  return (
    <div style={{ border: "1.5px solid #e2e8f0", borderRadius: 10, padding: 16, marginBottom: 14, background: "#f8fafc" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</span>
        <button onClick={onRemove} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 20, lineHeight: 1, padding: 0 }}>×</button>
      </div>
      {children}
    </div>
  );
}

export function AddButton({ onClick, label }) {
  return (
    <button onClick={onClick}
      style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, width: "100%", padding: 11, background: "#eff6ff", color: "#2563eb", border: "2px dashed #bfdbfe", borderRadius: 9, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
      + {label}
    </button>
  );
}

export function AIButton({ onClick, loading, label }) {
  return (
    <button onClick={onClick} disabled={loading}
      style={{ padding: "7px 14px", background: loading ? "#6d28d9" : "linear-gradient(135deg,#7c3aed,#a855f7)", color: "#fff", border: "none", borderRadius: 7, cursor: loading ? "not-allowed" : "pointer", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}>
      {loading ? "⏳ Generating..." : `✦ ${label}`}
    </button>
  );
}

export function Toast({ message, type }) {
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9999, background: type === "error" ? "#ef4444" : "#10b981", color: "#fff", padding: "12px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600, boxShadow: "0 8px 24px rgba(0,0,0,0.25)", display: "flex", alignItems: "center", gap: 8 }}>
      {type === "error" ? "❌" : "✅"} {message}
    </div>
  );
}
