// ─── EXECUTIVE TEMPLATE ───────────────────────────────────────────────────────
// Dark luxury premium design (paid)

export default function ExecutiveTemplate({ resume: r }) {
  return (
    <div style={{ fontFamily: "Georgia, serif", background: "#0a0a14", color: "#e2e8f0", minHeight: "1122px", display: "flex", width: "210mm" }}>
      <div style={{ width: 8, background: "linear-gradient(180deg,#7c3aed,#a855f7,#4f46e5)", flexShrink: 0 }} />

      {/* Sidebar */}
      <div style={{ width: 230, background: "#111124", padding: "36px 20px", borderRight: "1px solid rgba(124,58,237,0.2)", flexShrink: 0, display: "flex", flexDirection: "column", gap: 22 }}>
        <div>
          <div style={{ width: 68, height: 68, borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#4f46e5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 700, marginBottom: 12, boxShadow: "0 0 24px rgba(124,58,237,0.4)" }}>
            {r.name ? r.name[0].toUpperCase() : "?"}
          </div>
          <h1 style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 700, color: "#fff" }}>{r.name || "Your Name"}</h1>
          {r.experience[0]?.role && <p style={{ margin: 0, fontSize: 10, color: "#a855f7", letterSpacing: "0.08em", textTransform: "uppercase" }}>{r.experience[0].role}</p>}
        </div>

        {(r.phone || r.email || r.location) && (
          <ExSide title="Contact">
            {r.phone    && <p style={{ margin:"0 0 5px", fontSize:11, color:"#94a3b8" }}>{r.phone}</p>}
            {r.email    && <p style={{ margin:"0 0 5px", fontSize:11, color:"#94a3b8", wordBreak:"break-all" }}>{r.email}</p>}
            {r.location && <p style={{ margin:"0 0 5px", fontSize:11, color:"#94a3b8" }}>{r.location}</p>}
            {r.linkedin && <p style={{ margin:"0 0 5px", fontSize:11, color:"#818cf8" }}>{r.linkedin}</p>}
          </ExSide>
        )}

        {r.skills.length > 0 && (
          <ExSide title="Skills">
            {r.skills.map((s, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
                <div style={{ width:4, height:4, borderRadius:"50%", background:"#a855f7", flexShrink:0 }} />
                <span style={{ fontSize:11, color:"#cbd5e1" }}>{s}</span>
              </div>
            ))}
          </ExSide>
        )}

        {r.education.length > 0 && (
          <ExSide title="Education">
            {r.education.map((e, i) => (
              <div key={i} style={{ marginBottom:12 }}>
                <p style={{ margin:"0 0 1px", fontSize:11, fontWeight:700, color:"#e2e8f0" }}>{e.degree}{e.field ? ` · ${e.field}` : ""}</p>
                <p style={{ margin:"0 0 1px", fontSize:10, color:"#a855f7" }}>{e.school}</p>
                <p style={{ margin:0, fontSize:10, color:"#64748b" }}>{[e.startDate, e.endDate].filter(Boolean).join(" – ")}</p>
              </div>
            ))}
          </ExSide>
        )}

        {r.certifications.length > 0 && (
          <ExSide title="Certifications">
            {r.certifications.map((c, i) => (
              <div key={i} style={{ marginBottom:8, padding:"6px 8px", background:"rgba(124,58,237,0.1)", borderRadius:6 }}>
                <p style={{ margin:"0 0 1px", fontSize:11, fontWeight:600, color:"#e2e8f0" }}>{c.name}</p>
                {c.issuer && <p style={{ margin:0, fontSize:10, color:"#64748b" }}>{c.issuer}</p>}
              </div>
            ))}
          </ExSide>
        )}
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "36px 28px" }}>
        {r.summary && (
          <div style={{ marginBottom:24, padding:"14px 18px", background:"rgba(124,58,237,0.07)", border:"1px solid rgba(124,58,237,0.2)", borderRadius:10 }}>
            <p style={{ margin:0, fontSize:12, lineHeight:1.85, color:"#94a3b8", fontStyle:"italic" }}>{r.summary}</p>
          </div>
        )}

        {r.experience.length > 0 && (
          <ExMain title="Experience">
            {r.experience.map((e, i) => (
              <div key={i} style={{ marginBottom:18, paddingLeft:14, borderLeft:"2px solid rgba(124,58,237,0.3)", position:"relative" }}>
                <div style={{ position:"absolute", left:-5, top:4, width:8, height:8, borderRadius:"50%", background:"#a855f7" }} />
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <div>
                    <h3 style={{ margin:"0 0 2px", fontSize:13.5, fontWeight:700, color:"#f1f5f9" }}>{e.role}</h3>
                    <p style={{ margin:"0 0 4px", fontSize:11, color:"#a855f7" }}>{e.company}{e.location ? ` · ${e.location}` : ""}</p>
                  </div>
                  <span style={{ fontSize:10, color:"#64748b", whiteSpace:"nowrap", paddingTop:2 }}>{e.startDate}{e.startDate ? " – " : ""}{e.current ? "Present" : e.endDate}</span>
                </div>
                {e.description && <div style={{ fontSize:11.5, color:"#94a3b8", lineHeight:1.75, whiteSpace:"pre-line" }}>{e.description}</div>}
              </div>
            ))}
          </ExMain>
        )}

        {r.projects.length > 0 && (
          <ExMain title="Projects">
            {r.projects.map((p, i) => (
              <div key={i} style={{ marginBottom:12, padding:"10px 12px", background:"rgba(255,255,255,0.03)", borderRadius:8, border:"1px solid rgba(124,58,237,0.15)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline" }}>
                  <span style={{ fontSize:12.5, fontWeight:700, color:"#e2e8f0" }}>{p.name}</span>
                  {p.tech && <span style={{ fontSize:10, color:"#a855f7" }}>{p.tech}</span>}
                </div>
                {p.description && <p style={{ margin:"4px 0 0", fontSize:11.5, color:"#94a3b8", lineHeight:1.6 }}>{p.description}</p>}
              </div>
            ))}
          </ExMain>
        )}
      </div>
    </div>
  );
}

function ExSide({ title, children }) {
  return (
    <div>
      <h2 style={{ margin:"0 0 10px", fontSize:10, fontWeight:700, letterSpacing:"0.14em", textTransform:"uppercase", color:"#a855f7", borderBottom:"1px solid rgba(168,85,247,0.2)", paddingBottom:5 }}>{title}</h2>
      {children}
    </div>
  );
}
function ExMain({ title, children }) {
  return (
    <div style={{ marginBottom:24 }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
        <div style={{ height:1, flex:1, background:"linear-gradient(90deg,rgba(168,85,247,0.5),transparent)" }} />
        <h2 style={{ margin:0, fontSize:10, fontWeight:700, letterSpacing:"0.14em", textTransform:"uppercase", color:"#a855f7" }}>{title}</h2>
        <div style={{ height:1, flex:1, background:"linear-gradient(270deg,rgba(168,85,247,0.5),transparent)" }} />
      </div>
      {children}
    </div>
  );
}
