// ─── SKILLS ───────────────────────────────────────────────────────────────────
import { useState } from "react";
import { FormHeading, AIButton } from "../components/SharedUI";
import { suggestSkills } from "../utils/ai";

export default function SkillsPage({ resume, updateField, showToast }) {
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");

  const addSkill = () => {
    const newSkills = input.split(",").map(s => s.trim()).filter(s => s && !resume.skills.includes(s));
    if (newSkills.length) { updateField("skills", [...resume.skills, ...newSkills]); setInput(""); }
  };

  const removeSkill = (idx) => updateField("skills", resume.skills.filter((_, i) => i !== idx));

  const handleSuggest = async () => {
    const role = resume.experience[0]?.role;
    if (!role) return showToast("Add a job title in Experience first.", "error");
    setLoading(true);
    try {
      const suggested = await suggestSkills(role);
      const unique = suggested.filter(s => !resume.skills.includes(s));
      updateField("skills", [...resume.skills, ...unique]);
      showToast(`Added ${unique.length} skills!`, "success");
    } catch (err) { showToast(err.message, "error"); }
    setLoading(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <FormHeading>⚡ Skills</FormHeading>
        <AIButton onClick={handleSuggest} loading={loading} label="AI Suggest" />
      </div>

      {/* Input row */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addSkill()}
          placeholder="Type skills separated by commas, press Enter"
          style={{ flex: 1, padding: "9px 12px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 13, outline: "none" }}
          onFocus={e => e.target.style.borderColor = "#2563eb"}
          onBlur={e  => e.target.style.borderColor = "#e2e8f0"}
        />
        <button onClick={addSkill}
          style={{ padding: "9px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
          Add
        </button>
      </div>

      {/* Skill tags */}
      {resume.skills.length === 0 && (
        <p style={{ color: "#94a3b8", fontSize: 13, textAlign: "center", padding: "20px 0" }}>No skills added yet. Type above or use AI Suggest.</p>
      )}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {resume.skills.map((s, i) => (
          <span key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 12px", background: "#eff6ff", color: "#1d4ed8", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
            {s}
            <button onClick={() => removeSkill(i)} style={{ background: "none", border: "none", cursor: "pointer", color: "#1d4ed8", fontSize: 15, lineHeight: 1, padding: 0 }}>×</button>
          </span>
        ))}
      </div>
    </div>
  );
}
