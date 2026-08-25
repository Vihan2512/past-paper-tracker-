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
  - `paper-tracker` — a year × session × paper/variant grid per subject (tabs across the
    top) for browsing and logging past papers at a glance, with a question paper / mark
    scheme popover and a full log-entry modal (marks, auto-computed %/grade against
    per-paper grade thresholds, wrong questions, notes, time taken)
  - `log-paper` — log a new past paper attempt (with an optional timer)
  - `subjects` — manage subjects, papers, and target scores
  - `syllabus` — nested topic/sub-topic checklist with per-subject progress and cascading
    parent/child checking (checking a topic checks all its sub-topics)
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

Syllabus topics and sub-topics (`src/lib/syllabusContent.ts`) are keyed by syllabus code, for
all 35 subjects in the onboarding catalogue. Top-level topics were transcribed from a
Cambridge-International-based syllabus overview supplied by the user; sub-topics were compiled
from general knowledge of the Cambridge IGCSE syllabuses and spot-checked against web search
snippets, **not** copied verbatim from an official PDF — every syllabus/revision site tested
from this sandbox (cambridgeinternational.org, Wikipedia, Save My Exams, ZNotes,
PhysicsAndMathsTutor, aiisgambia.org, and others) is blocked by the network egress policy, so
nothing here has been checked line-by-line against a live official document. Verify against the
current syllabus for your exact exam session before relying on the exact wording. A subject with
no code match (e.g. a custom subject added during onboarding) falls back to a generic
`Topic 1 / Subtopic 1.1` placeholder (`src/lib/seed.ts`, `buildSyllabusTopics`).

Papers/components (`src/lib/paperStructures.ts`) are also real per subject, keyed by syllabus
code, for all 35 subjects — e.g. the three single sciences get their actual 6-paper Core/
Extended/Practical structure (Papers 1–4 MCQ/Theory split by tier, Paper 5 Practical Test,
Paper 6 Alternative to Practical) instead of a generic placeholder, and foreign languages get
their real 4-skill Listening/Reading/Speaking/Writing papers. Same sourcing caveat as the
syllabus content above: compiled from general knowledge and spot-checked against web search
snippets (e.g. Business 0450's Paper 1/2 split, Geography 0460 and History 0470's Core/
Extended + coursework-or-alternative structure), not verified against an official document. A
subject with no code match falls back to a generic Paper 1/2/Component 3/Paper 4 placeholder
(`genericPaperSeeds`).

Paper Tracker's grid columns are the subject's *selected* papers (`gridPapersFor` in
`src/lib/pastPapersGrid.ts`) × 3 regional variants, using the same paper+variant numbering
convention as the rest of the app (e.g. "22" = Paper 2 Variant 2); Feb/March only offers
variant 2, matching real Cambridge session availability. Grade thresholds are entered manually
per paper (no external boundary-fetch source is connected; "Re-fetch" just restores the last
saved values) and persist to `localStorage` via `AppDataContext`'s `gradeThresholds`.

**Real documents — Physics (0625) only, 2022–2026.** Question Paper / Mark Scheme links in the
cell popover are backed by real files for Physics: `public/papers/0625/<year>/*.pdf` (256 PDFs
supplied by the user, Feb/March, May/June and Oct/Nov sessions 2022–2025, plus 2026 up to
May/June since Oct/Nov 2026 hasn't happened yet) served as-is by Vite as static assets.
`src/lib/paperDocuments.generated.ts` is a generated lookup table (`code -> year -> session ->
variantCode -> {qp, ms}`) built by scanning that folder and parsing filenames like
`0625_22_Summer_2024_QP.pdf`; `src/lib/paperDocuments.ts` wraps it with `getPaperDocuments()`.
`PaperCellModal` renders a real clickable link when a document exists for that cell, and a
muted "not available" state otherwise (every other subject, and Physics years/sessions outside
2022–2026, currently fall into the latter). To add more subjects or years, drop PDFs into
`public/papers/<code>/<year>/` following the same `<code>_<variant><zone>_<Spring|Summer|
Winter>_<year>_<QP|MS>.pdf` naming convention, then re-run the same scan-and-generate script
used to build `paperDocuments.generated.ts`.

## Known gaps / next steps

- **Real Google OAuth + accounts backend** — registration/login are currently mocked
  client-side (see above).
- **Paper Tracker documents** — real for Physics (0625) 2022–2026 only; every other subject
  (and Physics outside that range) still shows the "not available" placeholder state until
  more PDFs are supplied.
- **Grade thresholds** — manually entered per paper; there's no real source to auto-fetch
  official grade boundaries from.
- **Syllabus sub-topic and paper-structure accuracy** — both compiled from general knowledge +
  partial web search validation rather than an official document (see above); worth checking
  against the current syllabus for subjects you rely on, especially the less common electives.
- The onboarding subject catalogue and its syllabus codes are a curated list, not pulled from
  an authoritative source — worth double-checking codes for subjects you rely on.
