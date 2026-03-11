// ─── PAYMENT MODAL ────────────────────────────────────────────────────────────
import { useState } from "react";

export default function PaymentModal({ onSuccess, onClose }) {
  const [stage, setStage] = useState("form");
  const [card, setCard] = useState({ name: "", number: "", expiry: "", cvv: "" });
  const [error, setError] = useState("");

  const fmtCard   = v => v.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
  const fmtExpiry = v => { const d=v.replace(/\D/g,"").slice(0,4); return d.length>2?d.slice(0,2)+"/"+d.slice(2):d; };

  const pay = () => {
    if (!card.name.trim())                           return setError("Enter cardholder name");
    if (card.number.replace(/\s/g,"").length < 16)   return setError("Enter valid 16-digit card number");
    if (!card.expiry.match(/^\d{2}\/\d{2}$/))        return setError("Enter expiry as MM/YY");
    if (card.cvv.length < 3)                         return setError("Enter 3-digit CVV");
    setError(""); setStage("processing");
    setTimeout(() => { setStage("success"); setTimeout(onSuccess, 1500); }, 2000);
  };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.7)", zIndex:9999, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:"#fff", borderRadius:16, padding:36, width:400, boxShadow:"0 24px 64px rgba(0,0,0,0.35)", position:"relative" }}>
        <button onClick={onClose} style={{ position:"absolute", top:12, right:16, background:"none", border:"none", fontSize:24, cursor:"pointer", color:"#94a3b8" }}>×</button>

        {stage === "form" && <>
          <div style={{ textAlign:"center", marginBottom:22 }}>
            <div style={{ fontSize:40, marginBottom:8 }}>👑</div>
            <h2 style={{ margin:"0 0 4px", fontSize:20, fontWeight:800, color:"#0f172a" }}>Upgrade to Executive</h2>
            <p style={{ margin:"0 0 10px", fontSize:13, color:"#64748b" }}>One-time · Lifetime access</p>
            <div style={{ display:"inline-block", background:"#0f172a", color:"#fff", padding:"6px 22px", borderRadius:8, fontSize:22, fontWeight:800 }}>$9.99</div>
          </div>
          <div style={{ background:"#f8fafc", borderRadius:10, padding:"10px 14px", marginBottom:20 }}>
            {["Executive dark luxury template","AI resume generation","Unlimited PDF downloads"].map(f=>(
              <div key={f} style={{ display:"flex", gap:8, padding:"4px 0", fontSize:12, color:"#334155" }}>
                <span style={{ color:"#2563eb", fontWeight:700 }}>✓</span> {f}
              </div>
            ))}
          </div>
          {error && <p style={{ color:"#ef4444", fontSize:12, margin:"0 0 12px", textAlign:"center", fontWeight:600 }}>⚠ {error}</p>}
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            <input placeholder="Cardholder Name" value={card.name} onChange={e=>setCard({...card,name:e.target.value})}
              style={{ padding:"10px 12px", border:"1.5px solid #e2e8f0", borderRadius:8, fontSize:13, outline:"none", width:"100%", boxSizing:"border-box" }} />
            <input placeholder="1234 5678 9012 3456" value={card.number} onChange={e=>setCard({...card,number:fmtCard(e.target.value)})}
              style={{ padding:"10px 12px", border:"1.5px solid #e2e8f0", borderRadius:8, fontSize:13, outline:"none", width:"100%", boxSizing:"border-box" }} />
            <div style={{ display:"flex", gap:10 }}>
              <input placeholder="MM/YY" value={card.expiry} onChange={e=>setCard({...card,expiry:fmtExpiry(e.target.value)})}
                style={{ flex:1, padding:"10px 12px", border:"1.5px solid #e2e8f0", borderRadius:8, fontSize:13, outline:"none" }} />
              <input placeholder="CVV" value={card.cvv} onChange={e=>setCard({...card,cvv:e.target.value.replace(/\D/g,"").slice(0,3)})}
                style={{ flex:1, padding:"10px 12px", border:"1.5px solid #e2e8f0", borderRadius:8, fontSize:13, outline:"none" }} />
            </div>
          </div>
          <button onClick={pay} style={{ width:"100%", marginTop:18, padding:13, background:"#0f172a", color:"#fff", border:"none", borderRadius:10, fontWeight:800, fontSize:15, cursor:"pointer" }}>
            Pay $9.99
          </button>
          <p style={{ textAlign:"center", fontSize:10, color:"#94a3b8", marginTop:8 }}>🔒 Demo only — no real charge</p>
        </>}

        {stage === "processing" && (
          <div style={{ textAlign:"center", padding:"50px 0" }}>
            <div style={{ fontSize:50, marginBottom:16 }}>⏳</div>
            <p style={{ fontSize:16, fontWeight:700, color:"#0f172a" }}>Processing payment...</p>
          </div>
        )}

        {stage === "success" && (
          <div style={{ textAlign:"center", padding:"50px 0" }}>
            <div style={{ fontSize:56, marginBottom:14 }}>🎉</div>
            <p style={{ fontSize:20, fontWeight:800, color:"#10b981", margin:"0 0 8px" }}>Payment Successful!</p>
            <p style={{ fontSize:13, color:"#64748b" }}>Unlocking Executive template...</p>
          </div>
        )}
      </div>
    </div>
  );
}
