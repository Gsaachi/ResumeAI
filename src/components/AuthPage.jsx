// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
// Simple login / signup screen using Supabase email auth.

import { useState } from "react";
import { supabase } from "../utils/supabase";

export default function AuthPage() {
  const [mode, setMode]       = useState("login"); // "login" | "signup"
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const [success, setSuccess] = useState("");

  const handle = async () => {
    if (!email || !password) return setError("Please enter email and password.");
    if (password.length < 6)  return setError("Password must be at least 6 characters.");
    setLoading(true);
    setError("");
    setSuccess("");

    if (mode === "signup") {
      const { error: err } = await supabase.auth.signUp({ email, password });
      if (err) setError(err.message);
      else setSuccess("Account created! Check your email to confirm, then log in.");
    } else {
      const { error: err } = await supabase.auth.signInWithPassword({ email, password });
      if (err) setError(err.message);
    }
    setLoading(false);
  };

  const inputStyle = {
    width: "100%", padding: "11px 14px",
    border: "1.5px solid #e2e8f0", borderRadius: 8,
    fontSize: 14, outline: "none", boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#fff", borderRadius: 16, padding: 40, width: 380, boxShadow: "0 24px 64px rgba(0,0,0,0.4)" }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ width: 48, height: 48, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, margin: "0 auto 12px" }}>📄</div>
          <h1 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 800, color: "#0f172a" }}>ResumeAI</h1>
          <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>
            {mode === "login" ? "Log in to your account" : "Create a free account"}
          </p>
        </div>

        {/* Error / Success */}
        {error   && <p style={{ margin: "0 0 14px", padding: "10px 14px", background: "#fef2f2", color: "#ef4444", borderRadius: 8, fontSize: 13, fontWeight: 500 }}>⚠ {error}</p>}
        {success && <p style={{ margin: "0 0 14px", padding: "10px 14px", background: "#f0fdf4", color: "#16a34a", borderRadius: 8, fontSize: 13, fontWeight: 500 }}>✓ {success}</p>}

        {/* Form */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#64748b", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="you@email.com" style={inputStyle}
              onFocus={e => e.target.style.borderColor = "#2563eb"}
              onBlur={e  => e.target.style.borderColor = "#e2e8f0"}
              onKeyDown={e => e.key === "Enter" && handle()}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#64748b", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              placeholder="Min. 6 characters" style={inputStyle}
              onFocus={e => e.target.style.borderColor = "#2563eb"}
              onBlur={e  => e.target.style.borderColor = "#e2e8f0"}
              onKeyDown={e => e.key === "Enter" && handle()}
            />
          </div>
        </div>

        {/* Submit */}
        <button onClick={handle} disabled={loading}
          style={{ width: "100%", marginTop: 20, padding: 13, background: loading ? "#93c5fd" : "linear-gradient(135deg,#2563eb,#3b82f6)", color: "#fff", border: "none", borderRadius: 9, cursor: loading ? "not-allowed" : "pointer", fontSize: 14, fontWeight: 700 }}>
          {loading ? "Please wait..." : mode === "login" ? "Log In" : "Create Account"}
        </button>

        {/* Switch mode */}
        <p style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "#64748b" }}>
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); setSuccess(""); }}
            style={{ background: "none", border: "none", color: "#2563eb", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>
            {mode === "login" ? "Sign Up" : "Log In"}
          </button>
        </p>
      </div>
    </div>
  );
}
