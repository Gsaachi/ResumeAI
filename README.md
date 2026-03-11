# ResumeAI — AI-Powered Resume Builder

## Tech Stack
- React 18, inline CSS
- Supabase (PostgreSQL database + authentication)
- Groq API (Llama 3) for AI features
- localStorage for caching
- Browser Print API for PDF export

## Setup

### 1. Create React app
```bash
npx create-react-app resume-app
cd resume-app
npm install @supabase/supabase-js
```
Delete the `src/` folder, copy in the provided `src/` folder.

### 2. Set up Supabase (free)
1. Go to supabase.com → create a free account → new project
2. Go to **SQL Editor** → New Query → paste and run:

```sql
create table resumes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  data jsonb not null default '{}',
  updated_at timestamptz default now(),
  constraint resumes_user_id_key unique (user_id)
);

alter table resumes enable row level security;

create policy "select own resume" on resumes for select using (auth.uid() = user_id);
create policy "insert own resume" on resumes for insert with check (auth.uid() = user_id);
create policy "update own resume" on resumes for update using (auth.uid() = user_id);
```

3. Go to **Settings → API** → copy Project URL and anon key
4. Paste them in `src/utils/supabase.js`
5. Go to **Authentication → Providers → Email** → turn off "Confirm email"

### 3. Set up Groq API key (free AI)
1. Go to console.groq.com → sign up free
2. Create an API key
3. Paste it in `src/utils/ai.js`

### 4. Run
```bash
npm start
```
Opens at http://localhost:3000

## Features
- Email login / signup (Supabase Auth)
- Resume data saved to Supabase database per user
- Load your resume from any device after login
- 8-section resume editor (Personal, Summary, Experience, Education, Skills, Projects, Certifications, Template)
- AI summary generation, experience improvement, skill suggestions (Groq + Llama 3)
- 3 resume templates — Classic, Minimal (both free), Executive (paid $9.99)
- Payment modal simulation
- PDF download via browser print
- Auto-save as you type, Reset button, Logout

## Assumptions
- Payment is UI demo only — no real Stripe integration
- AI key is in the frontend — in production it should go through a backend proxy
- One resume per user account
- PDF export uses browser print — server-side generation (e.g. Puppeteer) would be more consistent in production

## File Structure
```
src/
├── App.jsx                          # Auth check, screen routing (auth → editor → preview)
├── index.js                         # React entry point
│
├── hooks/
│   └── useResume.js                 # Resume state, saves to Supabase + localStorage cache
│
├── utils/
│   ├── supabase.js                  # Supabase client setup
│   ├── ai.js                        # Groq API calls (summary, experience, skills)
│   └── constants.js                 # Templates config, nav tabs, empty resume shape
│
├── components/
│   ├── AuthPage.jsx                 # Login / signup screen
│   ├── Sidebar.jsx                  # Nav, completion bar, user email, logout, generate
│   ├── SharedUI.jsx                 # Reusable: Field, Button, Toast, ItemCard, AddButton
│   └── PaymentModal.jsx             # Card form UI with processing + success states
│
├── pages/
│   ├── PersonalPage.jsx
│   ├── SummaryPage.jsx              # AI generate summary
│   ├── ExperiencePage.jsx           # AI improve description
│   ├── EducationPage.jsx
│   ├── SkillsPage.jsx               # AI suggest skills
│   ├── ProjectsPage.jsx
│   ├── CertificationsPage.jsx
│   ├── TemplatePage.jsx             # Template picker + payment modal
│   └── PreviewPage.jsx              # Full resume preview + PDF download
│
└── templates/
    ├── ClassicTemplate.jsx          # Dark navy sidebar (free)
    ├── MinimalTemplate.jsx          # Clean white ATS-friendly (free)
    └── ExecutiveTemplate.jsx        # Dark luxury (paid — $9.99)
```