// ─── PROJECTS ─────────────────────────────────────────────────────────────────
import { Field, FormHeading, ItemCard, AddButton } from "../components/SharedUI";

export default function ProjectsPage({ resume, addItem, removeItem, updateItem }) {
  return (
    <div>
      <FormHeading>💻 Projects</FormHeading>
      {resume.projects.length === 0 && (
        <p style={{ color: "#94a3b8", fontSize: 13, textAlign: "center", padding: "28px 0" }}>No projects added yet.</p>
      )}
      {resume.projects.map((p, i) => (
        <ItemCard key={p.id} label={`Project ${i + 1}`} onRemove={() => removeItem("projects", p.id)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
            <Field label="Project Name *" value={p.name}        onChange={v => updateItem("projects", p.id, "name", v)}        placeholder="Portfolio Website" />
            <Field label="Tech Stack"     value={p.tech}        onChange={v => updateItem("projects", p.id, "tech", v)}        placeholder="React, Node.js" />
          </div>
          <Field label="URL (optional)"   value={p.url}         onChange={v => updateItem("projects", p.id, "url", v)}         placeholder="https://github.com/..." />
          <Field label="Description"      value={p.description} onChange={v => updateItem("projects", p.id, "description", v)} placeholder="Built a full-stack app that..." multi />
        </ItemCard>
      ))}
      <AddButton onClick={() => addItem("projects", { name:"", tech:"", url:"", description:"" })} label="Add Project" />
    </div>
  );
}
