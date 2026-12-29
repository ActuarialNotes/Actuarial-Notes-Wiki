---
paths:
  - "quiz/src/lib/{analytics,analyticsPolicy,learningSignals,errorMonitoring,funnel}.*"
  - "quiz/src/components/AnalyticsTracker.tsx"
  - "quiz/src/hooks/{usePageTracking,useSearchTracking}.ts"
  - "scripts/usage_report/**"
---

# Google Analytics and the usage reports

- `docs/analytics-and-monitoring.md` — **Google Analytics** and error capture. GA is not in
  `index.html`: `initAnalytics()` (`lib/analytics.ts`, from `main.tsx`) loads it only on a
  measured visit — the production host, not automation (`navigator.webdriver`, bot user
  agents), not opted out (Settings → Your data) — the rules being `lib/analyticsPolicy.ts`,
  pure and tested. The app sends its own page views (`usePageTracking`: one per settled
  address, never for a page rewriting its query in place, URL cleaned, `content_group`
  set), `user_id` + user properties (`components/AnalyticsTracker.tsx`), `content_view`
  for the concept popup and PDF reader (no URL of their own), `search` from every search
  box (`hooks/useSearchTracking.ts`) and `first_interaction`, the human signal. Every
  event is typed in `AnalyticsEventMap`; no personal data in a param. The doc ends with
  the GA4 property settings the code depends on. Read before adding an event.

- `docs/usage-report.md` — the **usage report**: real people's use of the app, from GA4 and
  Supabase with bots and the team taken out, in one command (`scripts/usage_report/run.py`,
  stdlib only). Who counts as a person (the human segment, `segments.py`; the headline is
  *engaged* people because a distributed bot passes every other filter), what each figure
  means, and the traps (GA4's cohort engine changes with the metrics requested, so returns
  come from a plain `firstSessionDate × date` report; one phone is many GA4 IDs; GA4 misses
  readers who block it). The team's emails and devices are a private config
  (`USAGE_REPORT_CONFIG` or the git-ignored `config.local.json`), never committed; outputs go
  to the git-ignored `usage-reports/`. Read before answering any question about usage.

- `docs/communications-report.md` — the **communications report**: the email the app sends, by
  type and by who got it, and the feedback and content reports readers send back
  (`scripts/usage_report/comms.py`, the usage report's config and privacy rules). Sign-up mail
  and the daily plan have no send log, so they are counted from Gmail message IDs (`--mail`).

- `learningSignals.ts` — the **learning instrumentation** (roadmap L1): whether studying
  *worked*, as pure functions `lib/analytics.ts` sends. `concept_retention` — a concept
  answered for the first time after its decay window (`decayIfStale` steps it down), with
  `retained` its first answer, once per decay episode (keyed by `last_correct_at`, the keys
  kept in localStorage), fired by `quizStore` before any mastery write; `reminder_opened` / `reminder_session` — a landing whose
  `utm_source` names a reminder (`REMINDER_SOURCES`; the daily email's CTA carries
  `daily-plan-email`, held to the edge function's source by the test) and the first quiz
  finished within six hours of it; and `mistake_reviewed` for each answer in the Fix mistakes
  step of Today's session (`mistakeReviews` in `quizStore`), which the Second Look sticker counts.
  Read `docs/analytics-and-monitoring.md`, "Reading the learning events", before using them.
