// ─── MINIMAL TEMPLATE ─────────────────────────────────────────────────────────
// Clean white, bold uppercase name, horizontal contact strip

export default function MinimalTemplate({ resume: r }) {
  return (
    <div style={{ fontFamily: "Arial, Helvetica, sans-serif", background: "#fff", padding: "52px 56px", minHeight: "1122px", width: "210mm" }}>

      {/* Header */}
      <h1 style={{ margin: "0 0 3px", fontSize: 30, fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase", color: "#000" }}>
        {r.name || "YOUR NAME"}
      </h1>
      {r.experience[0]?.role && <p style={{ margin: "0 0 12px", fontSize: 13, color: "#555" }}>{r.experience[0].role}</p>}

      {/* Contact strip */}
      {(r.phone || r.email || r.location) && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 20px", padding: "8px 0", borderTop: "2px solid #000", borderBottom: "2px solid #000", fontSize: 11.5, color: "#333", marginBottom: 22 }}>
          {r.phone    && <span>📞 {r.phone}</span>}
          {r.email    && <span>✉ {r.email}</span>}
          {r.location && <span>📍 {r.location}</span>}
          {r.linkedin && <span>🔗 {r.linkedin}</span>}
          {r.website  && <span>🌐 {r.website}</span>}
        </div>
      )}

      {r.summary && <Sec title="About Me"><p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.85, color: "#333" }}>{r.summary}</p></Sec>}

      {r.education.length > 0 && (
        <Sec title="Education">
          {r.education.map((e, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontSize: 12, color: "#555" }}>{e.school}</span>
                <span style={{ fontSize: 11, color: "#888" }}>{[e.startDate, e.endDate].filter(Boolean).join(" | ")}</span>
              </div>
              <p style={{ margin: "2px 0 0", fontSize: 12.5, fontWeight: 700 }}>{e.degree}{e.field ? ` — ${e.field}` : ""}</p>
              {e.gpa && <p style={{ margin: "2px 0 0", fontSize: 11, color: "#888" }}>GPA: {e.gpa}</p>}
            </div>
          ))}
        </Sec>
      )}

      {r.experience.length > 0 && (
        <Sec title="Work Experience">
          {r.experience.map((e, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontSize: 12, color: "#555" }}>{e.company}{e.location ? ` | ${e.location}` : ""}</span>
                <span style={{ fontSize: 11, color: "#888" }}>{e.startDate}{e.startDate ? " | " : ""}{e.current ? "Present" : e.endDate}</span>
              </div>
              <p style={{ margin: "2px 0 5px", fontSize: 12.5, fontWeight: 700 }}>{e.role}</p>
              {e.description && <div style={{ fontSize: 12, color: "#444", lineHeight: 1.75, whiteSpace: "pre-line" }}>{e.description}</div>}
            </div>
          ))}
        </Sec>
      )}

      {r.skills.length > 0 && (
        <Sec title="Skills">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "5px 0" }}>
            {r.skills.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#333" }}>
                <span style={{ fontSize: 8 }}>●</span> {s}
              </div>
            ))}
          </div>
        </Sec>
      )}

      {r.projects.length > 0 && (
        <Sec title="Projects">
          {r.projects.map((p, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <p style={{ margin: "0 0 2px", fontSize: 12.5, fontWeight: 700 }}>{p.name}</p>
                {p.tech && <span style={{ fontSize: 11, color: "#666", fontStyle: "italic" }}>{p.tech}</span>}
              </div>
              {p.description && <p style={{ margin: 0, fontSize: 12, color: "#444", lineHeight: 1.65 }}>{p.description}</p>}
            </div>
          ))}
        </Sec>
      )}

      {r.certifications.length > 0 && (
        <Sec title="Certifications">
          {r.certifications.map((c, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
              <span style={{ fontSize: 12.5, fontWeight: 600 }}>{c.name}{c.issuer ? <span style={{ fontWeight: 400, color: "#555" }}> — {c.issuer}</span> : ""}</span>
              {c.date && <span style={{ fontSize: 11, color: "#888" }}>{c.date}</span>}
            </div>
          ))}
        </Sec>
      )}
    </div>
  );
}

function Sec({ title, children }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <h2 style={{ margin: "0 0 10px", fontSize: 12.5, fontWeight: 900, letterSpacing: "0.12em", textTransform: "uppercase", color: "#000", borderBottom: "1.5px solid #ccc", paddingBottom: 5 }}>{title}</h2>
      {children}
    </div>
  );
}
