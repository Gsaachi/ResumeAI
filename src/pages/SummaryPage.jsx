// ─── SUMMARY ──────────────────────────────────────────────────────────────────
import { useState } from "react";
import { FormHeading, AIButton } from "../components/SharedUI";
import { generateSummary } from "../utils/ai";

export default function SummaryPage({ resume, updateField, showToast }) {
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generateSummary(resume);
      updateField("summary", result);
      showToast("Summary generated!", "success");
    } catch (err) {
      showToast(err.message, "error");
    }
    setLoading(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <FormHeading>📝 Professional Summary</FormHeading>
        <AIButton onClick={handleGenerate} loading={loading} label="Generate with AI" />
      </div>
      <textarea
        value={resume.summary}
        onChange={e => updateField("summary", e.target.value)}
        placeholder="A results-driven professional with 5+ years of experience..."
        rows={6}
        style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 13, fontFamily: "inherit", resize: "vertical", outline: "none", lineHeight: 1.7, boxSizing: "border-box" }}
        onFocus={e => e.target.style.borderColor = "#2563eb"}
        onBlur={e  => e.target.style.borderColor = "#e2e8f0"}
      />
      <p style={{ margin: "6px 0 0", fontSize: 11, color: "#94a3b8" }}>💡 Fill Experience & Skills first for better AI results.</p>
    </div>
  );
}
