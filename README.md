# PastPaperTracker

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
- `/app/*` — the product, behind a shared sidebar layout (`AppLayout`):
  - `performance` — filterable score-trend dashboard
  - `log-paper` — log a new past paper attempt (with an optional timer)
  - `subjects` — manage subjects, papers, and target scores
  - `syllabus` — nested, cascading topic checklist with per-subject progress
  - `history` — full paper history with filters, per-subject progress charts, and a detail view
  - `planner` — Day / Week / Month calendar with tasks, priorities, and quick-add
  - `feedback` — a simple feedback form
  - `profile` — profile details and account stats

## Data

There's no backend yet — all app data (subjects, logged papers, syllabus progress, planner
tasks, profile) is persisted to `localStorage` via `AppDataContext`
(`src/context/AppDataContext.tsx`). This keeps the whole app fully functional standalone and
makes it straightforward to swap in a real backend/auth layer later without touching the UI.

10 seed subjects with generic paper structures are provided in `src/lib/seed.ts` as a starting
point — swap these out once real syllabus/subject data is available. Syllabus topic trees are
currently generic placeholders (`Topic 1`, `Subtopic 1.1`, ...) pending real syllabus content.

## Known gaps / next steps

- **Login / register + subject-selection onboarding flow** is not built yet. `Login` and
  `Get Started` on the landing page currently route straight into `/app/performance`.
- **Real syllabus content** (topics/subtopics per subject) still needs to be wired in to
  replace the placeholder topic trees.
