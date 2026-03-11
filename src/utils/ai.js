// ─── AI HELPER — Groq + Llama3 ───────────────────────────────────────────────
// Paste your Groq API key below (get free at console.groq.com)

const API_KEY  = "API-KEY"; // ← paste your gsk_... key here
const BASE_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL    = "llama-3.1-8b-instant";

async function callAI(prompt) {
  if (API_KEY === "YOUR_GROQ_API_KEY_HERE") {
    throw new Error("Paste your Groq API key in src/utils/ai.js — get free key at console.groq.com");
  }

  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 600,
      temperature: 0.7,
      messages: [
        {
          role: "system",
          content: "You are a professional resume writing assistant. Be concise and impactful. Return only the content requested, no extra labels or explanations.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    }),
  });

  const data = await res.json();
  if (data.error) throw new Error(data.error.message);

  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("AI returned empty response — check your API key.");
  return text;
}

// ── Generate a professional summary ──
export async function generateSummary(resume) {
  const role      = resume.experience?.[0]?.role || "professional";
  const skills    = (resume.skills || []).slice(0, 6).join(", ") || "various skills";
  const companies = (resume.experience || []).map(e => e.company).filter(Boolean).join(", ");

  return callAI(
    `Write a 3-sentence professional resume summary for ${resume.name || "a professional"}, ` +
    `a ${role}${companies ? ` who worked at ${companies}` : ""}. ` +
    `Skills include: ${skills}. Use strong action verbs. Return only the paragraph, no headers or labels.`
  );
}

// ── Improve a work experience description ──
export async function improveExperience(role, company, description) {
  return callAI(
    `Rewrite this job description for a resume. Role: ${role} at ${company}. ` +
    `Original: "${description}". ` +
    `Rewrite as 3-4 bullet points starting with •, strong action verbs, quantify results where possible. ` +
    `Return only the bullet points, nothing else.`
  );
}

// ── Suggest skills for a role ──
export async function suggestSkills(role) {
  const result = await callAI(
    `List 8 professional skills for a ${role || "developer"}. ` +
    `Return ONLY a comma-separated list, nothing else.`
  );
  return result
    .split(",")
    .map(s => s.trim().replace(/^[-•*\d.)\s]+/, ""))
    .filter(Boolean)
    .slice(0, 8);
}
