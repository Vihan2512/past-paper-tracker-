# Papertrail

An all-in-one analytics platform for tracking IGCSE, GCSE, International AS & A Level, and
UK A Level past papers — log paper attempts, track performance trends, monitor syllabus
coverage, and plan revision.

## Tech stack

- React 19 + TypeScript, built with Vite
- Tailwind CSS v4 for styling
- React Router for navigation
- Recharts for charts
- lucide-react for icons
- Self-hosted "Baloo 2" (display/headings) and "Inter" (body) fonts via `@fontsource`

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check + production build
npm run lint       # oxlint
```

## App structure

- `/` — marketing landing page
- `/register`, `/login` — account creation / sign-in (email or a mocked "Continue with Google")
- `/onboarding/subjects`, `/onboarding/papers` — post-registration onboarding: pick your
  IGCSE subjects, then which papers and exam years you're preparing for
- `/app/*` — the product, behind a shared sidebar layout (`AppLayout`), reachable only once
  registration + onboarding are complete:
  - `performance` — filterable score-trend dashboard
  - `log-paper` — log a new past paper attempt (with an optional timer)
  - `subjects` — manage subjects, papers, and target scores
  - `syllabus` — nested, cascading topic checklist with per-subject progress
  - `history` — full paper history with filters, per-subject progress charts, and a detail view
  - `planner` — Day / Week / Month calendar with tasks, priorities, and quick-add
  - `feedback` — a simple feedback form
  - `profile` — profile details and account stats

## Auth & onboarding

There's no backend yet, so `AuthContext` (`src/context/AuthContext.tsx`) mocks accounts
entirely client-side: "Continue with Google" and email registration both just create a local
account record in `localStorage`, and "login" resumes whichever account was last registered on
that device. Wiring up real Google OAuth and a real accounts backend is a follow-up.

Registering routes into a two-step onboarding flow (`src/pages/onboarding/`): step 1 lets you
search/select from a curated Cambridge IGCSE subject catalogue (`src/lib/igcseSubjects.ts`, with
a "add a custom subject" escape hatch), step 2 lets you pick which papers and exam years you're
preparing for each chosen subject. Finishing onboarding writes the result into `AppDataContext`
as the user's subject list and unlocks `/app/*`.

## Data

All app data (subjects, logged papers, syllabus progress, planner tasks, profile) is persisted
to `localStorage` via `AppDataContext` (`src/context/AppDataContext.tsx`). This keeps the whole
app fully functional standalone and makes it straightforward to swap in a real backend/auth
layer later without touching the UI.

Syllabus topic trees are currently generic placeholders (`Topic 1`, `Subtopic 1.1`, ...) pending
real syllabus content.

## Known gaps / next steps

- **Real Google OAuth + accounts backend** — registration/login are currently mocked
  client-side (see above).
- **Real syllabus content** (topics/subtopics per subject) still needs to be wired in to
  replace the placeholder topic trees.
- The onboarding subject catalogue and its syllabus codes are a curated list, not pulled from
  an authoritative source — worth double-checking codes for subjects you rely on.
