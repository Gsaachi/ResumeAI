// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
import { NAV_TABS } from "../utils/constants";

export default function Sidebar({ activeTab, setTab, resume, onGenerate, onReset, saving, userEmail, onLogout }) {
  const checks = [resume.name, resume.email, resume.summary, resume.experience.length > 0, resume.education.length > 0, resume.skills.length > 0];
  const pct = Math.round((checks.filter(Boolean).length / checks.length) * 100);
  const barColor = pct >= 80 ? "#10b981" : pct >= 50 ? "#f59e0b" : "#3b82f6";

  const handleReset = () => {
    if (window.confirm("Are you sure? This will clear all your resume data.")) onReset();
  };

  return (
    <div style={{ width: 210, background: "#0f172a", display: "flex", flexDirection: "column", flexShrink: 0, height: "100vh" }}>

      {/* Logo */}
      <div style={{ padding: "16px 14px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <div style={{ width: 28, height: 28, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>📄</div>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 15 }}>ResumeAI</span>
          {/* Save indicator */}
          <span style={{ marginLeft: "auto", fontSize: 10, color: saving ? "#f59e0b" : "#10b981", fontWeight: 600 }}>
            {saving ? "saving..." : "saved ✓"}
          </span>
        </div>

        {/* Completion bar */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
          <span style={{ fontSize: 10, color: "#64748b" }}>Completion</span>
          <span style={{ fontSize: 10, fontWeight: 700, color: barColor }}>{pct}%</span>
        </div>
        <div style={{ height: 4, background: "#1e293b", borderRadius: 3 }}>
          <div style={{ height: "100%", width: `${pct}%`, background: barColor, borderRadius: 3, transition: "width 0.4s" }} />
        </div>
      </div>

      {/* Nav tabs */}
      <nav style={{ flex: 1, padding: "10px 8px", overflowY: "auto" }}>
        {NAV_TABS.map(tab => {
          const active = activeTab === tab.id;
          return (
            <button key={tab.id} onClick={() => setTab(tab.id)}
              style={{ display: "flex", alignItems: "center", gap: 9, width: "100%", padding: "10px 12px", background: active ? "rgba(59,130,246,0.18)" : "transparent", color: active ? "#60a5fa" : "#64748b", border: "none", borderLeft: active ? "3px solid #3b82f6" : "3px solid transparent", borderRadius: 7, cursor: "pointer", fontSize: 13, fontWeight: active ? 600 : 400, textAlign: "left", marginBottom: 2, transition: "all 0.15s" }}>
              <span>{tab.icon}</span> {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div style={{ padding: "12px 10px", borderTop: "1px solid #1e293b", display: "flex", flexDirection: "column", gap: 7 }}>

        {/* User email */}
        {userEmail && (
          <div style={{ padding: "6px 10px", background: "#1e293b", borderRadius: 7, marginBottom: 2 }}>
            <p style={{ margin: 0, fontSize: 10, color: "#64748b", marginBottom: 1 }}>Logged in as</p>
            <p style={{ margin: 0, fontSize: 11, color: "#94a3b8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{userEmail}</p>
          </div>
        )}

        <button onClick={onGenerate}
          style={{ width: "100%", padding: "12px 8px", background: "linear-gradient(135deg,#2563eb,#3b82f6)", color: "#fff", border: "none", borderRadius: 9, cursor: "pointer", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 14px rgba(37,99,235,0.3)" }}>
          🚀 Generate Resume
        </button>
        <button onClick={handleReset}
          style={{ width: "100%", padding: "8px", background: "transparent", color: "#ef4444", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
          🗑 Reset
        </button>
        <button onClick={onLogout}
          style={{ width: "100%", padding: "8px", background: "transparent", color: "#64748b", border: "1px solid #1e293b", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>
          Logout
        </button>
      </div>
    </div>
  );
}
