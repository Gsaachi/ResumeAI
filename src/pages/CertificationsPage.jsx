// ─── CERTIFICATIONS ───────────────────────────────────────────────────────────
import { Field, FormHeading, ItemCard, AddButton } from "../components/SharedUI";

export default function CertificationsPage({ resume, addItem, removeItem, updateItem }) {
  return (
    <div>
      <FormHeading>🏆 Certifications</FormHeading>
      {resume.certifications.length === 0 && (
        <p style={{ color: "#94a3b8", fontSize: 13, textAlign: "center", padding: "28px 0" }}>No certifications added yet.</p>
      )}
      {resume.certifications.map((c, i) => (
        <ItemCard key={c.id} label={`Certification ${i + 1}`} onRemove={() => removeItem("certifications", c.id)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
            <Field label="Name *"  value={c.name}   onChange={v => updateItem("certifications", c.id, "name", v)}   placeholder="AWS Solutions Architect" />
            <Field label="Issuer"  value={c.issuer} onChange={v => updateItem("certifications", c.id, "issuer", v)} placeholder="Amazon" />
            <Field label="Date"    value={c.date}   onChange={v => updateItem("certifications", c.id, "date", v)}   placeholder="Mar 2023" />
            <Field label="URL"     value={c.url}    onChange={v => updateItem("certifications", c.id, "url", v)}    placeholder="https://..." />
          </div>
        </ItemCard>
      ))}
      <AddButton onClick={() => addItem("certifications", { name:"", issuer:"", date:"", url:"" })} label="Add Certification" />
    </div>
  );
}
