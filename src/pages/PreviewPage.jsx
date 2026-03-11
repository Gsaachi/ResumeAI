// ─── PREVIEW PAGE ─────────────────────────────────────────────────────────────
import ClassicTemplate   from "../templates/ClassicTemplate";
import MinimalTemplate   from "../templates/MinimalTemplate";
import ExecutiveTemplate from "../templates/ExecutiveTemplate";

export default function PreviewPage({ resume, onBack }) {

  const Template = resume.template === "minimal"   ? MinimalTemplate
                 : resume.template === "executive" ? ExecutiveTemplate
                 : ClassicTemplate;

  return (
    <div style={{ minHeight: "100vh", background: "#1e293b" }}>

      {/* Top bar - hidden on print */}
      <div className="no-print" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 24px", background: "#0f172a", borderBottom: "1px solid #334155" }}>
        <button onClick={onBack}
          style={{ padding: "8px 16px", background: "transparent", color: "#94a3b8", border: "1px solid #334155", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
          ← Back to Editor
        </button>
        <span style={{ color: "#10b981", fontSize: 12, fontWeight: 600 }}>✓ Resume ready</span>
        <button onClick={() => window.print()}
          style={{ padding: "9px 20px", background: "linear-gradient(135deg,#2563eb,#3b82f6)", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700 }}>
          ⬇ Download PDF
        </button>
      </div>

      {/* Resume - this prints */}
      <div className="print-area" style={{ display: "flex", justifyContent: "center", padding: "32px 24px" }}>
        <div style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Template resume={resume} />
        </div>
      </div>

      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          body {
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }

          .print-area {
            padding: 0 !important;
            display: block !important;
          }

          @page {
            size: A4;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}
