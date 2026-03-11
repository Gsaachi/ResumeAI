// ─── EDUCATION ────────────────────────────────────────────────────────────────
import { Field, FormHeading, ItemCard, AddButton } from "../components/SharedUI";

export default function EducationPage({ resume, addItem, removeItem, updateItem }) {
  return (
    <div>
      <FormHeading>🎓 Education</FormHeading>
      {resume.education.length === 0 && (
        <p style={{ color: "#94a3b8", fontSize: 13, textAlign: "center", padding: "28px 0" }}>No education added yet.</p>
      )}
      {resume.education.map((edu, i) => (
        <ItemCard key={edu.id} label={`Education ${i + 1}`} onRemove={() => removeItem("education", edu.id)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
            <Field label="Degree *"        value={edu.degree}    onChange={v => updateItem("education", edu.id, "degree", v)}    placeholder="Bachelor of Science" />
            <Field label="Field of Study"  value={edu.field}     onChange={v => updateItem("education", edu.id, "field", v)}     placeholder="Computer Science" />
            <Field label="School *"        value={edu.school}    onChange={v => updateItem("education", edu.id, "school", v)}    placeholder="MIT" />
            <Field label="GPA (optional)"  value={edu.gpa}       onChange={v => updateItem("education", edu.id, "gpa", v)}       placeholder="3.8 / 4.0" />
            <Field label="Start Date"      value={edu.startDate} onChange={v => updateItem("education", edu.id, "startDate", v)} placeholder="Sep 2018" />
            <Field label="End Date"        value={edu.endDate}   onChange={v => updateItem("education", edu.id, "endDate", v)}   placeholder="May 2022" />
          </div>
        </ItemCard>
      ))}
      <AddButton onClick={() => addItem("education", { degree:"", field:"", school:"", startDate:"", endDate:"", gpa:"" })} label="Add Education" />
    </div>
  );
}
