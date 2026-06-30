# CourseCompass Nigeria

AI-powered Nigerian university course intelligence platform. Type any course and get careers,
salaries, skills, software, and certifications — fact-checked live with Google Search (via Gemini)
and written into a polished report by Claude.

## How the dual-AI pipeline works

1. **Gemini 2.0 Flash + Google Search grounding** researches real, current facts: salaries, employers,
   certifications, job market trends for the course.
2. **Claude (Sonnet 4.6)** takes those grounded facts and writes the final structured, encouraging report.
3. **Supabase (Postgres)** caches the result for 30 days so repeat searches are instant and don't
   re-spend API credits, and logs every search for a "trending courses" feed.

This means answers are grounded in real search results rather than the AI's training data alone —
the salary ranges, employer names, and certifications come from what Gemini actually found on the web.

## Project structure

```
app/
  page.tsx                  - main UI (search, results, assistant)
  layout.tsx                - root layout, loads Tabler icons
  globals.css
  api/
    course/route.ts         - main pipeline: Gemini grounds -> Claude writes -> Supabase caches
    assistant/route.ts       - floating AI chat assistant (Module 5)
    search-history/route.ts  - trending courses feed
components/                 - UI components (Hero, Landing, CourseReportView, panels/, AiAssistant)
lib/
  supabase.ts                - Supabase clients (public + service role)
  gemini.ts                  - Gemini grounding call
  claude.ts                  - Claude report-writing call
types/course.ts              - shared TypeScript types
supabase/schema.sql          - full database schema + Row Level Security policies
```

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project (free tier is fine).
2. Open **SQL Editor** in the Supabase dashboard, paste the contents of `supabase/schema.sql`, and run it.
3. Go to **Project Settings > API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key (under "Project API keys", click reveal) → `SUPABASE_SERVICE_ROLE_KEY`
   - **Never expose the service role key to the browser** — it's only used in API routes.

### 3. Get a Google AI Studio (Gemini) API key

1. Go to [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey).
2. Sign in with a Google account and click "Create API key".
3. Copy it into `GOOGLE_API_KEY`.
4. Google Search grounding is enabled automatically with `gemini-2.0-flash` — no extra setup needed,
   but note Google may bill per-grounded-query past the free tier; check current pricing at
   [ai.google.dev/pricing](https://ai.google.dev/pricing).

### 4. Get an Anthropic API key

1. Go to [console.anthropic.com](https://console.anthropic.com) and create an API key.
2. Copy it into `ANTHROPIC_API_KEY`.

### 5. Set environment variables

Copy `.env.example` to `.env.local` and fill in the four keys above:

```bash
cp .env.example .env.local
```

### 6. Run locally

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. In the import screen, expand **Environment Variables** and add all four variables from `.env.local`
   (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
   `ANTHROPIC_API_KEY`, `GOOGLE_API_KEY`).
4. Click **Deploy**. Vercel auto-detects Next.js — no build config needed.
5. Once deployed, your site is live at `your-project.vercel.app`. Add a custom domain under
   **Project Settings > Domains** if you have one.

### Notes on Vercel function limits

The course report route (`app/api/course/route.ts`) calls two AI APIs sequentially and can take
15-40 seconds. `maxDuration = 60` is set in that route, which requires at minimum the Vercel
**Pro** plan for durations beyond 10s on Hobby — check current limits at
[vercel.com/docs/functions/runtimes#max-duration](https://vercel.com/docs/functions/runtimes).
If you're on the Hobby plan and hit timeouts, either upgrade or reduce scope (e.g. have Gemini
return a shorter research summary).

## Extending it

- **Module 2 (Course Match Test)**, **Module 3 (Soft Skills Assessment)**, and **Module 4
  (Counsellor Booking)** from the original spec aren't built yet — this delivers Module 1 (course
  intelligence), Module 5 (AI assistant), and Module 6's groundwork (Supabase + auth-ready schema).
  The `profiles` table and Supabase Auth are already wired into the schema for when you add user
  accounts.
- To add Google sign-in, enable the Google provider under **Supabase > Authentication > Providers**
  and use `supabase.auth.signInWithOAuth({ provider: 'google' })` on the client.
- To reduce AI cost, lower `CACHE_MAX_AGE_DAYS` in `app/api/course/route.ts` only if you need fresher
  data more often — most course facts don't change month to month.
