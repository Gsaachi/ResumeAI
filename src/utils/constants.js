// ─── CONSTANTS ────────────────────────────────────────────────────────────────

export const TEMPLATES = [
  { id: "classic",   name: "Classic",   tier: "free", icon: "🏛️", desc: "Dark sidebar, two-column layout" },
  { id: "minimal",   name: "Minimal",   tier: "free", icon: "📋", desc: "Clean white, ATS-friendly" },
  { id: "executive", name: "Executive", tier: "paid", price: "$9.99", icon: "👑", desc: "Dark luxury premium design" },
];

export const NAV_TABS = [
  { id: "personal",       label: "Personal",    icon: "👤" },
  { id: "summary",        label: "Summary",     icon: "📝" },
  { id: "experience",     label: "Experience",  icon: "💼" },
  { id: "education",      label: "Education",   icon: "🎓" },
  { id: "skills",         label: "Skills",      icon: "⚡" },
  { id: "projects",       label: "Projects",    icon: "💻" },
  { id: "certifications", label: "Certs",       icon: "🏆" },
  { id: "template",       label: "Template",    icon: "🎨" },
];

export const EMPTY_RESUME = {
  name: "", email: "", phone: "", location: "", linkedin: "", website: "",
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  template: "classic",
  paid: false,
};
