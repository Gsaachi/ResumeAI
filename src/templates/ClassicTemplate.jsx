// ─── CLASSIC TEMPLATE ─────────────────────────────────────────────────────────
// Dark navy sidebar + two-column layout

export default function ClassicTemplate({ resume: r }) {
  return (
    <div style={{ display: "flex", minHeight: "1122px", fontFamily: "Georgia, serif", background: "#fff", width: "210mm" }}>

      {/* ── SIDEBAR ── */}
      <div style={{ width: "280px", background: "#1e2d3d", color: "#fff", padding: "40px 22px", flexShrink: 0, display: "flex", flexDirection: "column", gap: 24 }}>

        {/* Avatar */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg,#3b6ea5,#1a3a5c)", border: "3px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 700 }}>
            {r.name ? r.name[0].toUpperCase() : "?"}
          </div>
        </div>

        {/* Contact */}
        {(r.phone || r.email || r.location || r.linkedin || r.website) && (
          <Block title="Contact">
            {r.phone    && <Info label="Phone"    val={r.phone} />}
            {r.email    && <Info label="Email"    val={r.email} />}
            {r.location && <Info label="Address"  val={r.location} />}
            {r.linkedin && <Info label="LinkedIn" val={r.linkedin} />}
            {r.website  && <Info label="Website"  val={r.website} />}
          </Block>
        )}

        {/* Education */}
        {r.education.length > 0 && (
          <Block title="Education">
            {r.education.map((e, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <p style={{ margin: "0 0 1px", fontSize: 10, color: "#8fa8c8" }}>{[e.startDate, e.endDate].filter(Boolean).join(" – ")}</p>
                <p style={{ margin: "0 0 1px", fontSize: 12, fontWeight: 700, lineHeight: 1.3 }}>{e.degree}{e.field ? ` of ${e.field}` : ""}</p>
                <p style={{ margin: 0, fontSize: 11, color: "#b0c4de" }}>{e.school}</p>
                {e.gpa && <p style={{ margin: "1px 0 0", fontSize: 10, color: "#8fa8c8" }}>GPA: {e.gpa}</p>}
              </div>
            ))}
          </Block>
        )}

        {/* Skills */}
        {r.skills.length > 0 && (
          <Block title="Expertise">
            {r.skills.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 7 }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#5b9bd5", flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: "#d0e3f5" }}>{s}</span>
              </div>
            ))}
          </Block>
        )}

        {/* Certifications */}
        {r.certifications.length > 0 && (
          <Block title="Certifications">
            {r.certifications.map((c, i) => (
              <div key={i} style={{ marginBottom: 9 }}>
                <p style={{ margin: "0 0 1px", fontSize: 12, fontWeight: 600 }}>{c.name}</p>
                {c.issuer && <p style={{ margin: "0 0 1px", fontSize: 10, color: "#8fa8c8" }}>{c.issuer}</p>}
                {c.date   && <p style={{ margin: 0, fontSize: 10, color: "#64748b" }}>{c.date}</p>}
              </div>
            ))}
          </Block>
        )}
      </div>

      {/* ── MAIN ── */}
      <div style={{ flex: 1, padding: "40px 32px" }}>

        {/* Name + role */}
        <div style={{ borderBottom: "3px solid #1e2d3d", paddingBottom: 14, marginBottom: 22 }}>
          <h1 style={{ margin: "0 0 5px", fontSize: 32, fontWeight: 700, color: "#1e2d3d", lineHeight: 1 }}>
            {r.name || "Your Full Name"}
          </h1>
          {r.experience[0]?.role && (
            <p style={{ margin: 0, fontSize: 12, color: "#3b6ea5", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              {r.experience[0].role}
            </p>
          )}
        </div>

        {/* Summary */}
        {r.summary && <p style={{ margin: "0 0 22px", fontSize: 12.5, lineHeight: 1.85, color: "#374151", textAlign: "justify" }}>{r.summary}</p>}

        {/* Experience */}
        {r.experience.length > 0 && (
          <MainBlock title="Experience">
            {r.experience.map((e, i) => (
              <div key={i} style={{ display: "flex", gap: 14, marginBottom: 18 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#1e2d3d", marginTop: 4, flexShrink: 0 }} />
                  {i < r.experience.length - 1 && <div style={{ width: 2, flex: 1, background: "#e5e7eb", marginTop: 3, minHeight: 20 }} />}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: "0 0 2px", fontSize: 10.5, color: "#9ca3af" }}>
                    {e.startDate}{e.startDate ? " – " : ""}{e.current ? "Present" : e.endDate}
                    {e.company ? `  ·  ${e.company}` : ""}{e.location ? `, ${e.location}` : ""}
                  </p>
                  <h3 style={{ margin: "0 0 5px", fontSize: 13.5, fontWeight: 700, color: "#1e2d3d" }}>{e.role}</h3>
                  {e.description && <div style={{ fontSize: 12, color: "#4b5563", lineHeight: 1.75, whiteSpace: "pre-line" }}>{e.description}</div>}
                </div>
              </div>
            ))}
          </MainBlock>
        )}

        {/* Projects */}
        {r.projects.length > 0 && (
          <MainBlock title="Projects">
            {r.projects.map((p, i) => (
              <div key={i} style={{ marginBottom: 12, paddingLeft: 12, borderLeft: "3px solid #dbeafe" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <h3 style={{ margin: "0 0 3px", fontSize: 13, fontWeight: 700, color: "#1e2d3d" }}>{p.name}</h3>
                  {p.tech && <span style={{ fontSize: 10, color: "#3b6ea5", fontStyle: "italic" }}>{p.tech}</span>}
                </div>
                {p.description && <p style={{ margin: 0, fontSize: 12, color: "#4b5563", lineHeight: 1.65 }}>{p.description}</p>}
              </div>
            ))}
          </MainBlock>
        )}
      </div>
    </div>
  );
}

function Block({ title, children }) {
  return (
    <div>
      <h2 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 700, color: "#fff", borderBottom: "1.5px solid rgba(255,255,255,0.15)", paddingBottom: 6 }}>{title}</h2>
      {children}
    </div>
  );
}
function Info({ label, val }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <p style={{ margin: "0 0 1px", fontSize: 9.5, fontWeight: 700, color: "#8fa8c8", textTransform: "uppercase", letterSpacing: "0.07em" }}>{label}</p>
      <p style={{ margin: 0, fontSize: 11.5, color: "#d0e3f5", wordBreak: "break-all", lineHeight: 1.4 }}>{val}</p>
    </div>
  );
}
function MainBlock({ title, children }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <h2 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 700, color: "#1e2d3d", borderBottom: "2px solid #1e2d3d", paddingBottom: 5 }}>{title}</h2>
      {children}
    </div>
  );
}
