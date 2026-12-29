---
paths:
  - "quiz/src/lib/{featureFlags,research}*"
  - "quiz/src/pages/Research/**"
  - "quiz/src/components/research/**"
  - "quiz/src/hooks/{useResearch,useProjectQuestions,useProjectSections}*"
  - "quiz/src/stores/researchStore.ts"
  - "api/research*.js"
  - "supabase/functions/research-ingest-url/**"
  - "quiz/src/hooks/useOnboardingTour.ts"
---

# Feature flags and the Research tab

`quiz/src/lib/featureFlags.ts` holds build-time flags (plain module constants, no env vars,
annotated `: boolean` so both branches stay type-checked). Two of them gate a large,
**currently-off** feature — the **Research tab**, a Canadian P&C insurance research corpus
with search, a resource timeline, source-collection "projects", and an AI "Ask" assistant:

- `RESEARCH_TAB_ENABLED = false` — hides the whole tab. The nav drops the Research entry and
  `/research` redirects to `/wiki` (see `App.tsx`; its row on Study Guides' home,
  `pages/wiki/WikiHome.tsx`, is drawn only while the flag is on).
- `RESEARCH_AI_ENABLED = false` — hides only the AI surfaces (the "Ask AI" search button +
  answer panel, and the project "Ask"/FAQ views) while leaving keyword search + source
  collection working.

**Nothing behind these flags is deleted** — the pages (`pages/Research/`), components
(`components/research/`), store (`stores/researchStore.ts`), `research*` lib modules and
hooks, the `api/research*.js` endpoints, and the `research_*` Supabase tables all remain.
Re-enabling is a one-line change per flag. Read `docs/research-ai-disabled.md` before
touching any of this. When making unrelated changes, remember the disabled branches still
compile — don't "clean up" the flagged code as dead.

- `featureFlags.ts` — build-time feature flags (`COWORK_ENABLED`, `TUTOR_ENABLED` and `TUTOR_OPEN_TO_ALL` (the Tutor; the e2e build's `VITE_TUTOR_PREVIEW=on` opens it only to a page that sets `actuarial_tutor_preview`), `RESEARCH_AI_ENABLED`, `RESEARCH_TAB_ENABLED`,
  `STREAK_ENABLED`, `XP_ENABLED`, `STICKERS_ENABLED`,
  `LEAGUES_ENABLED` and `LEAGUES_OPEN` (off: the League row and screen say *Coming soon*, with classes; `docs/community-strategy.md`; the e2e build sets `VITE_LEAGUES_PREVIEW=on`), `DAILY_PLAN_EMAIL_ENABLED`, `PODCAST_ENABLED`, `FACT_CHECK_UI_ENABLED`, `TOUR_ENABLED`, `GAMES_ENABLED` — off: the Quiz tab's Games row is hidden while Quiz Battle and Concept Craft are in development, their pages still open by address; the e2e build sets `VITE_GAMES_PREVIEW=on`). `TOUR_ENABLED` is
  **off**: the guided onboarding tour (`components/OnboardingTour.tsx` +
  `hooks/useOnboardingTour.ts`) is parked pending a simpler rebuild, so `App.tsx` doesn't
  mount it and Help, on You, hides the "Take the tour" row. The component, store and
  the `data-tour` markers across the app are left intact — re-enabling is a one-line change.

- `research*.ts` (researchOntology / researchMetrics / researchPeriods / researchProjectMeta) — Research-tab logic (flag-gated)

- `docs/research-ai-disabled.md` — what the two Research feature flags hide and the exact
  re-enable checklist (read before touching anything under `Research`/`research`).
