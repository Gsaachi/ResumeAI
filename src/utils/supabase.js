// ─── SUPABASE CLIENT ──────────────────────────────────────────────────────────
// 
// HOW TO SET UP SUPABASE (free, takes 3 minutes):
//
// 1. Go to https://supabase.com and sign up free
// 2. Click "New Project" — give it a name, set a password, click Create
// 3. Wait ~1 minute for it to set up
// 4. Go to Settings → API
//    - Copy "Project URL"     → paste as SUPABASE_URL below
//    - Copy "anon public" key → paste as SUPABASE_ANON_KEY below
//
// 5. Go to SQL Editor → click "New Query" → paste this SQL and click Run:
//
//    create table resumes (
//      id uuid default gen_random_uuid() primary key,
//      user_id uuid references auth.users(id) on delete cascade not null,
//      data jsonb not null default '{}',
//      updated_at timestamptz default now()
//    );
//
//    alter table resumes enable row level security;
//
//    create policy "Users can only access their own resume"
//    on resumes for all
//    using (auth.uid() = user_id);
//
// 6. Done! Now paste your URL and key below.

import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL      = "--";       // ← paste here
const SUPABASE_ANON_KEY = "--";  // ← paste here

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
