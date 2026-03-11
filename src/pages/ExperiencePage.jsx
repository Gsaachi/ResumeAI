// ─── EXPERIENCE ───────────────────────────────────────────────────────────────
import { useState } from "react";
import { Field, FormHeading, ItemCard, AddButton, AIButton } from "../components/SharedUI";
import { improveExperience } from "../utils/ai";

export default function ExperiencePage({ resume, addItem, removeItem, updateItem, showToast }) {
  const [loadingId, setLoadingId] = useState(null);

  const handleImprove = async (exp) => {
    if (!exp.description.trim()) return showToast("Write a description first.", "error");
    setLoadingId(exp.id);
    try {
      const result = await improveExperience(exp.role, exp.company, exp.description);
      updateItem("experience", exp.id, "description", result);
      showToast("Description improved!", "success");
    } catch (err) { showToast(err.message, "error"); }
    setLoadingId(null);
  };

  return (
    <div>
      <FormHeading>💼 Work Experience</FormHeading>
      {resume.experience.length === 0 && (
        <p style={{ color: "#94a3b8", fontSize: 13, textAlign: "center", padding: "28px 0" }}>No experience added yet.</p>
      )}
      {resume.experience.map((exp, i) => (
        <ItemCard key={exp.id} label={`Position ${i + 1}`} onRemove={() => removeItem("experience", exp.id)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
            <Field label="Job Title *" value={exp.role}      onChange={v => updateItem("experience", exp.id, "role", v)}      placeholder="Software Engineer" />
            <Field label="Company *"   value={exp.company}   onChange={v => updateItem("experience", exp.id, "company", v)}   placeholder="Google" />
            <Field label="Location"    value={exp.location}  onChange={v => updateItem("experience", exp.id, "location", v)}  placeholder="New York, NY" />
            <div />
            <Field label="Start Date"  value={exp.startDate} onChange={v => updateItem("experience", exp.id, "startDate", v)} placeholder="Jan 2022" />
            <Field label="End Date"    value={exp.current ? "Present" : exp.endDate} onChange={v => updateItem("experience", exp.id, "endDate", v)} placeholder="Dec 2024" />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <input type="checkbox" id={`c-${exp.id}`} checked={exp.current} onChange={e => updateItem("experience", exp.id, "current", e.target.checked)} />
            <label htmlFor={`c-${exp.id}`} style={{ fontSize: 12, color: "#64748b", cursor: "pointer" }}>Currently working here</label>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
            <AIButton onClick={() => handleImprove(exp)} loading={loadingId === exp.id} label="Improve with AI" />
          </div>
          <Field label="Description" value={exp.description} onChange={v => updateItem("experience", exp.id, "description", v)} placeholder="• Led a team of engineers...&#10;• Reduced load time by 40%..." multi />
        </ItemCard>
      ))}
      <AddButton onClick={() => addItem("experience", { role:"", company:"", location:"", startDate:"", endDate:"", current:false, description:"" })} label="Add Experience" />
    </div>
  );
}
