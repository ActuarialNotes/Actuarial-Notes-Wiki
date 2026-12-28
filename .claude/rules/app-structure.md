---
paths:
  - "quiz/src/App.tsx"
  - "quiz/src/main.tsx"
  - "quiz/src/data/*.ts"
---

# How the app's source is laid out

## What this project is

A two-part product for people studying for actuarial exams (CAS/SOA):

The app is **four places**, in the order of the path a learner walks: **Today**
(`/dashboard`), **Learn** (`/wiki`), **Practice** (`/`) and **Apply** (`/apply`), a bar at the
bottom of a phone and a rail down the left of a wide screen, with **You** behind the profile
button (`components/nav/Places.tsx`, `lib/places.ts` below; `docs/redesign-spec.md` §8, Phase
F). There is no sidebar and no hamburger. What was **Cowork** — a second mode behind a
Study / Cowork pill until 2026-11-14 — is part of Apply: **Workflows** (`/workflows`, one of
its three cards) and **Data Sources** (`/data-sources`: one catalogue of
values, tables and documents, the row at the foot of Tools). Workflows is open only to approved accounts, and so (since 2026-12-19) are Tools and Data Sources (`TOOLS_APPROVED_EMAILS` in `lib/toolsAccess.ts`; anyone else is sent to Apply) and Projects (`lib/projectsAccess.ts`)
(`PREVIEW_APPROVED_EMAILS` in `lib/workflowsAccess.ts`) — see "Workflows and Data Sources" in `.claude/rules/` and
`docs/cowork.md`. "Study Mode" below means the study product (guides, quizzes, flashcards).

Across Study Mode floats the **Tutor** — the reader's own Gem Shop character, in the corner of
every page, walking an Exam 5 candidate through the exam, purely algorithmically (no model).
Preview, no approved account since 2026-12-15, so off for everyone (`lib/tutor/access.ts`); see "The Tutor" in `.claude/rules/`
and `docs/tutor.md`.

1. **Content vault** (repo root) — an Obsidian-style markdown wiki: exam syllabus pages
   (`Exam *.md` for an exam; `VEE-MS (SOA).md`, `DISC-DA (CAS).md`, `PC-M1 (CIA).md` — the code
   alone — for a requirement that isn't one), concept pages (`Concepts/*.md`), resource/timeline pages
   (`Resources/{Books,Regulation,Events,Benchmarks,Data}/*.md`), and a practice-question
   bank (`questions/<exam-id>/*.md`).
2. **Quiz app** (`quiz/`) — a React + Vite + TypeScript SPA that reads the markdown content
   at build time, renders the wiki, runs quizzes/flashcards (a concept's card is
   collected when it first reaches Level 1), tracks per-concept mastery, generates personalized study plans, and layers on
   gamification (gems, cosmetics, avatars, a Gem Shop), and a **Store** of the real
   products a candidate buys — registration, study materials, calculators, textbooks — each
   linked to the seller who sells it (`docs/store.md`). Backed by Supabase (auth, sync,
   payments). A **Research** tab (Canadian P&C research corpus + AI "Ask") is fully built
   but currently **disabled behind feature flags** — see "Feature flags & the Research tab".

The vault also reaches **Claude and ChatGPT** directly: the app deploys an MCP server
(`quiz/api/mcp.js`, `https://quiz.actuarialnotes.com/api/mcp`) that a reader adds as a custom
connector, backed by a build-time export of the whole vault and paired with an uploadable Agent
Skill — see "The AI connector" in `.claude/rules/` and `docs/ai-connector.md`.

Almost all day-to-day development work happens inside `quiz/`. The markdown content at
the repo root is the "database" the app is built on top of.

- `pages/` — route-level views (Quiz, Review, Dashboard, `PracticeHome.tsx` — Practice's home, `/`:
  Quiz and Flashcards as cards — `Landing.tsx` — the Quiz screen, `/practice/quiz` —
  `PastPapers.tsx` — `/papers` — `Flashcards.tsx` — one card at a time under Practice, the exam
  in focus's deck or all of it, its deck in `components/flashcards/DeckPopup.tsx` and adding in
  `components/flashcards/AddCardsSheet.tsx` — `Search.tsx` — the one search — `You.tsx`, `League.tsx` and Settings — the profile, the league and Settings, `/you`, `/you/league`, `/settings`, lazy —
  `Store.tsx` — the Store, `/store`, lazy — `WorkflowBuilder.tsx` — Workflows: the library
  at `/workflows` and a workflow's steps at `/workflows/:id`, lazy — `GemShop.tsx` — the gem cosmetics, `/store/gems` —
  Upgrade, `Apply.tsx` — Apply's home, `/apply`, lazy: Tools and Workflows as
  cards — wiki/*, `Battle.tsx` — Quiz Battle, `/battle`, lazy — `Craft.tsx` — Concept Craft,
  `/craft` (one board; `/craft/:topicId` adds that pack and redirects), lazy — `Project/` — the Projects tab and the PCPA project simulator, `DataSources/` — Data Sources, `/data-sources`: the catalogue of values, tables and documents, a publisher's page (the catalogue narrowed to it) and a table's page —
  and `Research/`, which is
  flag-gated)

- `lib/` — core logic, mostly pure/testable modules (this is where the interesting algorithms live)

- `data/` — authored static tables bundled into the app: `comprehensionChecks.ts` (parses the
  retired comprehension checks from `comprehension-checks/<exam-id>/*.md` via the
  `virtual:comprehension-checks` vite module — nothing imports it, so it isn't bundled; see
  `docs/flashcard-collection.md`), `examSittings.ts` / `examPdfLinks.ts` (sitting dates, examiner reports, and each
  exam's published syllabus — the PDF an exam page's header button opens), `examSittingDetails.ts`
  (what the examining body publishes about each sitting — registration opening and closing, PCPA's exam and
  submission deadlines, results release — transcribed with its source page, never extrapolated; the
  study guide's info button reads it), `examFees.ts` (each exam's fee, transcribed from the
  SOA's and CAS's fee pages — the info panel's "Fee" row and the Store's registration
  price), `storeCatalog.ts` (the Store's sellers, study materials and calculators — see
  `docs/store.md`),
  `stickers.ts` (the sticker
  book), `examGuides.ts` (the exam-page orientation guide — the tip
  pages themselves live in the vault under `Guides/`, see below), `tracks.ts`

- `hooks/` — React hooks wrapping lib logic + Supabase queries

- `stores/` — Zustand stores: `quizStore.ts` (active quiz session), `researchStore.ts` (flag-gated)

- `contexts/` — Auth, ExamProgress providers
