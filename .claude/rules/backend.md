---
paths:
  - "supabase/**"
  - ".github/workflows/**"
  - "**/vercel.json"
  - "api/**"
  - "quiz/api/*.js"
---

# Supabase and deployment

- `supabase/migrations/` — SQL migrations, dated filenames (`YYYYMMDD_description.sql`).
  They cover: concept mastery, quiz sessions, exam progress, study plan config/cache,
  user subscriptions/gems/cosmetics, beta codes, daily completions, store expansion,
  flashcard sync (collected cards + deck), project sync (PCPA attempts + workspace files), and
  (most of the recent additions) the flag-gated **research** feature — `research_documents`,
  full-text search, ontology, projects, project questions/sections, cron.
- `supabase/functions/` — Deno edge functions: Stripe checkout/portal/webhook/sync,
  account deletion, beta code redemption, Google Cloud TTS proxy, `research-ingest-url`,
  and `daily-plan-email` (the pg_cron-driven study-plan email sender).
- `20261111_drop_actuaria.sql` — removed **Actuaria Online**, the game layer that the four
  `*_actuaria*.sql` migrations before it added: every `actuaria_*` table and function is
  dropped and `award_gems` is back to its plain form (no risk-pool multiplier).
  `supabase/tests/run.sh` runs `supabase/tests/drop_actuaria.sql` against a throwaway local
  Postgres (the Actuaria migrations, then the drop); CI doesn't.
- `content_reports` (`20260823_content_reports.sql`) — the reader-report inbox behind VERIFY's
  "Report an issue". Insert/select own rows only; **no** UPDATE or DELETE policy, so only the
  service-role `scripts/sync_reports.py` can mark a report synced.
- `.github/workflows/deploy-functions.yml` — auto-deploys edge functions to Supabase on
  push to `main` when `supabase/functions/**` changes.
- `.github/workflows/jobs-snapshot.yml` — the Jobs page's daily list (`docs/jobs.md`, "The daily list").
- `.github/workflows/verify-check.yml` — the VERIFY gate on every PR (fails on a false
  verification claim or an edited log entry; repairs and commits back what is merely stale).
- `.github/workflows/validate-sweep.yml` — the VALIDATE sweep, run by hand (no schedule —
  roadmap D19). Opens a PR, never pushes to `main`.

Both the root site and `quiz/` have their own `vercel.json` (root handles `/api/*` CORS
headers for the serverless functions — `chat.js` and the flag-gated `research*.js`; `quiz/`
rewrites all routes to `index.html` for the SPA). Deploys to Vercel; Supabase edge functions
deploy via the GitHub Action above. Functions that must share the app's origin live in
`quiz/api/` (`exam-pdf.js`, `amazon-price.js`, `mcp.js` — the AI connector, which reads
the knowledge-base export from its own deployment); `quiz/api/_mcp/` and `quiz/api/_tools/` are
`_`-prefixed so Vercel doesn't route them.
