// ─── TEMPLATE PICKER ──────────────────────────────────────────────────────────
import { TEMPLATES } from "../utils/constants";
import PaymentModal from "../components/PaymentModal";
import { useState } from "react";

export default function TemplatePage({ resume, updateField, unlockPro }) {
  const [showPayment, setShowPayment] = useState(false);

  const pick = (t) => {
    if (t.tier === "paid" && !resume.paid) { setShowPayment(true); return; }
    updateField("template", t.id);
  };

  return (
    <div>
      <h2 style={{ margin: "0 0 20px", fontSize: 17, fontWeight: 700, color: "#0f172a", paddingBottom: 10, borderBottom: "2px solid #e2e8f0" }}>🎨 Choose Template</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {TEMPLATES.map(t => {
          const locked  = t.tier === "paid" && !resume.paid;
          const active  = resume.template === t.id;
          return (
            <div key={t.id} onClick={() => pick(t)}
              style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 18px", border: `2px solid ${active ? "#2563eb" : "#e2e8f0"}`, borderRadius: 12, cursor: "pointer", background: active ? "#eff6ff" : "#fff", transition: "all 0.2s", position: "relative" }}>
              <div style={{ fontSize: 32, flexShrink: 0 }}>{t.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontWeight: 700, fontSize: 15, color: "#0f172a" }}>{t.name}</span>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 20, fontWeight: 700, background: t.tier === "paid" ? "#fef3c7" : "#dcfce7", color: t.tier === "paid" ? "#92400e" : "#166534" }}>
                    {t.tier === "paid" ? `PRO — ${t.price}` : "FREE"}
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>{t.desc}</p>
              </div>
              {locked  && <span style={{ fontSize: 20 }}>🔒</span>}
              {active  && <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700 }}>✓</div>}
            </div>
          );
        })}
      </div>

      {resume.paid && (
        <div style={{ marginTop: 14, padding: "10px 14px", background: "#dcfce7", borderRadius: 8, fontSize: 12, color: "#166534", fontWeight: 600 }}>
          ✓ Pro unlocked — all templates available!
        </div>
      )}

      {showPayment && (
        <PaymentModal
          onSuccess={() => { unlockPro(); setShowPayment(false); }}
          onClose={() => setShowPayment(false)}
        />
      )}
    </div>
  );
}
