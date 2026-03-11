// ─── APP ──────────────────────────────────────────────────────────────────────
// Screens:
//   1. AuthPage  — login / signup (if not logged in)
//   2. Editor    — fill in all sections
//   3. Preview   — generated resume in chosen template

import { useState, useEffect } from "react";
import { supabase }          from "./utils/supabase";
import { useResume }         from "./hooks/useResume";
import AuthPage              from "./components/AuthPage";
import Sidebar               from "./components/Sidebar";
import { Toast }             from "./components/SharedUI";

import PersonalPage       from "./pages/PersonalPage";
import SummaryPage        from "./pages/SummaryPage";
import ExperiencePage     from "./pages/ExperiencePage";
import EducationPage      from "./pages/EducationPage";
import SkillsPage         from "./pages/SkillsPage";
import ProjectsPage       from "./pages/ProjectsPage";
import CertificationsPage from "./pages/CertificationsPage";
import TemplatePage       from "./pages/TemplatePage";
import PreviewPage        from "./pages/PreviewPage";

export default function App() {
  const [user, setUser]           = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("personal");
  const [showPreview, setShowPreview] = useState(false);
  const [toast, setToast]         = useState(null);

  // ── Listen for Supabase auth state ──
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setAuthLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const { resume, updateField, addItem, removeItem, updateItem, unlockPro, resetResume, saving } = useResume(user?.id);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("resume_v3");
  };

  // ── Loading screen ──
  if (authLoading) {
    return (
      <div style={{ minHeight: "100vh", background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: "#fff", fontSize: 16, fontWeight: 600 }}>Loading...</div>
      </div>
    );
  }

  // ── Not logged in → show auth ──
  if (!user) return <AuthPage />;

  // ── Preview screen ──
  if (showPreview) {
    return <PreviewPage resume={resume} onBack={() => setShowPreview(false)} />;
  }

  // ── Editor screen ──
  const renderPage = () => {
    const props = { resume, updateField, addItem, removeItem, updateItem, showToast };
    switch (activeTab) {
      case "personal":       return <PersonalPage       {...props} />;
      case "summary":        return <SummaryPage        {...props} />;
      case "experience":     return <ExperiencePage     {...props} />;
      case "education":      return <EducationPage      {...props} />;
      case "skills":         return <SkillsPage         {...props} />;
      case "projects":       return <ProjectsPage       {...props} />;
      case "certifications": return <CertificationsPage {...props} />;
      case "template":       return <TemplatePage resume={resume} updateField={updateField} unlockPro={unlockPro} />;
      default:               return <PersonalPage {...props} />;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#f1f5f9" }}>
      <style>{`
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
      `}</style>

      <Sidebar
        activeTab={activeTab}
        setTab={setActiveTab}
        resume={resume}
        onGenerate={() => setShowPreview(true)}
        onReset={resetResume}
        saving={saving}
        userEmail={user.email}
        onLogout={handleLogout}
      />

      <div style={{ flex: 1, overflow: "auto", padding: "32px 36px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          {renderPage()}
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
