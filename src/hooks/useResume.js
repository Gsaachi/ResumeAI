// ─── useResume HOOK ───────────────────────────────────────────────────────────
// Manages resume state.
// Saves to Supabase (primary) + localStorage (fallback/cache).

import { useState, useEffect, useCallback } from "react";
import { EMPTY_RESUME } from "../utils/constants";
import { supabase } from "../utils/supabase";

export function useResume(userId) {
  const [resume, setResume] = useState(() => {
    // Load from localStorage immediately so UI is not blank on load
    try {
      const cached = localStorage.getItem("resume_v3");
      return cached ? { ...EMPTY_RESUME, ...JSON.parse(cached) } : { ...EMPTY_RESUME };
    } catch { return { ...EMPTY_RESUME }; }
  });

  const [saving, setSaving] = useState(false);

  // ── On mount: load from Supabase (overrides localStorage) ──
  useEffect(() => {
    if (!userId) return;
    const load = async () => {
      const { data, error } = await supabase
        .from("resumes")
        .select("data")
        .eq("user_id", userId)
        .single();

      if (!error && data?.data) {
        const loaded = { ...EMPTY_RESUME, ...data.data };
        setResume(loaded);
        localStorage.setItem("resume_v3", JSON.stringify(loaded));
      }
    };
    load();
  }, [userId]);

  // ── Save to Supabase + localStorage on every change ──
  useEffect(() => {
    localStorage.setItem("resume_v3", JSON.stringify(resume));

    if (!userId) return;

    // Debounce — wait 1s after last change before saving to Supabase
    const timer = setTimeout(async () => {
      setSaving(true);
      await supabase
        .from("resumes")
        .upsert({ user_id: userId, data: resume, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
      setSaving(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resume, userId]);

  const updateField = (field, value) =>
    setResume(prev => ({ ...prev, [field]: value }));

  const addItem = (field, blank) =>
    setResume(prev => ({ ...prev, [field]: [...prev[field], { id: Date.now(), ...blank }] }));

  const removeItem = (field, id) =>
    setResume(prev => ({ ...prev, [field]: prev[field].filter(x => x.id !== id) }));

  const updateItem = (field, id, key, value) =>
    setResume(prev => ({
      ...prev,
      [field]: prev[field].map(x => x.id === id ? { ...x, [key]: value } : x),
    }));

  const resetResume = useCallback(async () => {
    const empty = { ...EMPTY_RESUME };
    setResume(empty);
    localStorage.removeItem("resume_v3");
    if (userId) {
      await supabase
        .from("resumes")
        .upsert({ user_id: userId, data: empty, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
    }
  }, [userId]);

  const unlockPro = () =>
    setResume(prev => ({ ...prev, paid: true, template: "executive" }));

  return { resume, updateField, addItem, removeItem, updateItem, unlockPro, resetResume, saving };
}
