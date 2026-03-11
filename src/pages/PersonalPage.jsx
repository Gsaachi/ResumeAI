// ─── PERSONAL INFO ────────────────────────────────────────────────────────────
import { Field, FormHeading } from "../components/SharedUI";

export default function PersonalPage({ resume, updateField }) {
  return (
    <div>
      <FormHeading>👤 Personal Information</FormHeading>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
        <Field label="Full Name *"          value={resume.name}     onChange={v => updateField("name", v)}     placeholder="Jane Smith" />
        <Field label="Email *"              value={resume.email}    onChange={v => updateField("email", v)}    placeholder="jane@email.com" type="email" />
        <Field label="Phone"                value={resume.phone}    onChange={v => updateField("phone", v)}    placeholder="+1 555 000 0000" />
        <Field label="Location"             value={resume.location} onChange={v => updateField("location", v)} placeholder="New York, NY" />
        <Field label="LinkedIn"             value={resume.linkedin} onChange={v => updateField("linkedin", v)} placeholder="linkedin.com/in/jane" />
        <Field label="Website / Portfolio"  value={resume.website}  onChange={v => updateField("website", v)}  placeholder="janedoe.com" />
      </div>
    </div>
  );
}
