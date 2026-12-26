# Daily Study-Plan Email

An opt-in daily email that lists the concepts the [study plan](study-plan-generation.md) has scheduled for the day, so students start each day knowing exactly what to practice — before they open the app.

## User experience

- **Pro only**: the email is today's study plan, and the study plan is a Pro feature, so the email is too. A free account's **Daily email** row opens the same popup, which says the email comes with Pro and links to Upgrade in place of the switch, and the sender checks `user_subscriptions` (the same active-Pro rule as `useSubscription.ts`) and skips any account that isn't Pro — an opt-in left over from a lapsed subscription stays stored and resumes if the account subscribes again.
- **Opt in**: the **Daily email** row in Settings, under Studying (signed-in only — the email goes to the account address); the row shows the hour it is sent, or Off. A switch turns the email on, and a picker chooses the local send hour (default 8:00 AM). The browser's IANA timezone is stored alongside the hour and refreshed on every save, so the send time follows whichever device last touched the setting.
- **The email**: drawn by the shared template (`docs/communications.md` §5; words in `daily-plan-email/email.ts`). The subject, which is also the heading, is "Today's Exam 5 Study Plan is ready" (`dailySubject`), beside a calendar tile with the reader's own date. One section per exam the reader is studying (`status = 'in_progress'`, the exams the Dashboard shows) that has a cached study plan, each with a sentence on where the plan stands (`pacingSentence`: day number, pacing status, days to the ready date), the day's concepts as Today's card divides them: the New ones under *You'll learn* and the rest under *You'll review* (each capped at 12, "and N more in the app" beyond that; `emailConceptLists`). Each section with a question bank ends in a *Start today's quiz* button: `/quiz?exam=<bank label>&concepts=<today's concepts>&plan=1&from=email` (`planQuizPath` in `quiz/src/lib/dailyEmail.ts`, mirrored and held to it by `duplicationContracts.test.ts`). The concepts ride the URL, so the link works signed out; `plan=1` has the quiz draw the fewest questions that cover them, as the app's own Today's Plan quiz does (`selectQuestionsForCoverage`, with each syllabus name resolved to its page by `planConceptTargets`), not every question on them; and `from=email` has a signed-out reader offered a sign-in (`components/QuizSignInPrompt.tsx`) once they start the quiz, returning to the same quiz, or the choice to carry on as a guest. An email with no bank behind any section falls back to one *Open today's session* button to the Dashboard, where Start runs today's session. Every link carries UTM parameters — see *Measuring it*; the footer links to `/dashboard?reminders=1`, which opens the same popup over Today, to change the time or turn it off.
- **Quiet days**: if no exam has anything scheduled or worth reviewing, no email is sent.
- **Listen**: a section whose concepts are recorded for the [daily podcast](daily-podcast.md) gets a *Listen to today's plan · N min* button, linking to `/dashboard?episode=<exam key>` (the Dashboard opens that exam's episode). The function reads the podcast bucket's `index.json` once per run and times the episode with `planEpisode`, mirrored from `quiz/src/lib/podcast.ts` and held to it by `duplicationContracts.test.ts`; no recordings, no button.

## Architecture

The app builds the study plan when the reader opens it and caches it to `exam_progress.study_plan_cache` (see [study-plan-generation.md](study-plan-generation.md), "Caching and Cross-Device Sync"). The email goes out *before* that, so the cache is usually a day (or more) old, and its schedule doesn't know what was studied since it was made.

**So the function builds the day's plan itself, and the app opens on it** (`planToMail`, since 2026-12-25). For each exam:

- **Cached today** and still fitting the reader's settings (`cachedPlanFits`): that is the plan.
- **From an earlier day**: the plan is built again from the reader's levels now, by the app's own planner, in the reader's time zone, and written to `study_plan_cache`. Today finds a plan that fits and opens on it. The write goes only over the plan that was read; if the app built today's in between, that one is mailed.
- **Can't be built** (the plan data didn't load, or was written by a build with another `PLAN_CACHE_VERSION`): the list is read off the old schedule, as it always was before (`deriveTodaysConcepts`: every assignment after the generation day up to today), and the email says it added what was planned since the last visit.

Until then every email from an old cache was that last list. On 2026-12-25 one listed seven concepts under *You'll learn* that an afternoon quiz had already moved to Level 2, and Today, building its plan four hours later, listed six others.

The planner reaches the function in two parts:

- **The code**: `quiz/src/lib/planForDay.ts`, bundled to `supabase/functions/daily-plan-email/planEngine.js`. **After any change to the study plan's logic, run `npm run plan:bundle`** in `quiz/`; `planForDay.test.ts` fails on a stale copy, and checks the bundle builds the app's plan for every exam and strategy.
- **The vault**: one file per exam, `/study-plan/<exam key>.json`, written by the app's build (`studyPlanDataPlugin`, `lib/planData.ts`): the syllabus cut to what the bank can ask, and its Recommended path. A content edit needs no redeploy of the function.

The app can still differ from the email on purpose: changing the plan's settings, or pressing Refresh plan, builds the day again, and Today adds **Fix mistakes**, which the email doesn't list.

`deriveTodaysConcepts`, `emailConceptLists` and the timezone math live in `quiz/src/lib/dailyEmail.ts` as the pure, **tested** source of truth, and are **mirrored verbatim** in the edge function (which cannot import from `quiz/src`), the same duplication contract as the league math mirrored into SQL ([leagues.md](leagues.md)). Change one, update the other: `quiz/src/lib/duplicationContracts.test.ts` cuts the mirror's functions out of the edge function, runs them against the same golden vectors as the originals, and fails when they disagree.

### Pieces

| Piece | Where |
|---|---|
| Prefs table `user_email_prefs` + hourly pg_cron job | `supabase/migrations/20260721_daily_plan_email.sql` |
| Sender edge function | `supabase/functions/daily-plan-email/index.ts`, its words in `email.ts` |
| The planner, and its bundle | `quiz/src/lib/planForDay.ts`, `planData.ts` / `planForDay.test.ts`; `supabase/functions/daily-plan-email/planEngine.js` (`npm run plan:bundle`) |
| Pure derivation core + tests | `quiz/src/lib/dailyEmail.ts` / `.test.ts` |
| The Daily email popup + hook | `quiz/src/components/you/DailyEmailSheet.tsx`, `quiz/src/hooks/useEmailPrefs.ts` |
| Feature flag `DAILY_PLAN_EMAIL_ENABLED` | `quiz/src/lib/featureFlags.ts` |
| The episode's length on the Listen button (mirrored) | `quiz/src/lib/podcast.ts` — see [daily-podcast.md](daily-podcast.md) |

### Send loop

pg_cron fires the edge function **hourly** (on the hour) with an `x-cron-secret` header. Each run:

1. Loads all `user_email_prefs` rows with `daily_plan_email = true`.
2. For each row, computes the user's current local date and hour from the stored timezone (invalid timezones fall back to UTC rather than failing the run). Skips unless the local hour equals `send_hour_local`.
3. Skips if `last_sent_date` already equals the local date — this makes retried or double-fired runs idempotent.
4. Loads the user's `exam_progress` rows that are `in_progress` and have a non-null `study_plan_cache` (a removed or passed exam keeps its cached plan, so the status is what keeps it out), settles each exam's plan for the day (above), derives its section, and skips the user if every section is empty.
5. Fetches the account email via the admin auth API, sends through Resend, then stamps `last_sent_date`.

Per-user failures are collected and reported in the response JSON (`{ checked, sent, skipped, errors }`) without aborting the run. A `{ "force": true }` body (still behind the cron secret) bypasses the hour match and the `last_sent_date` dedupe for manual testing; add `"user_id": "<uuid>"` to limit the run to one account, or a smoke test emails every opted-in user.

The function is deployed with **`--no-verify-jwt`** (`.github/workflows/deploy-functions.yml`). pg_cron sends no user JWT, and with the gateway's JWT check on, every hourly call is refused with `401 UNAUTHORIZED_NO_AUTH_HEADER` before the function runs. The `x-cron-secret` check inside the function is the auth.

### Measuring it

The CTA's link carries `utm_source=daily-plan-email&utm_medium=email&utm_campaign=study-plan`.
GA4 reads those for session attribution, and the app reads `utm_source` on boot
(`trackReminderOpenedOnBoot` in `main.tsx`) to fire **`reminder_opened`**, then
**`reminder_session`** for the first quiz finished within six hours of the open — the
§7 *Re-engagement* metric in `docs/roadmap.md` is `reminder_session ÷ reminder_opened`.
The rules are `quiz/src/lib/learningSignals.ts` (`REMINDER_SOURCES`), and
`learningSignals.test.ts` reads this function's source to hold its `utm_source` to that
table. The footer's preferences link carries none: a visit to change the time isn't a
study session.

### Privacy / access model

The client can only read and write its **own** prefs row (RLS on `user_email_prefs`). `last_sent_date` is only meaningfully written by the edge function's service role. Email addresses are never stored in app tables — the function resolves them from `auth.users` at send time. Deleting the account cascades the prefs row away.

## Setup checklist (one-time, per environment)

1. **Resend**: create an account, add and verify the sending domain (`actuarialnotes.com` — Resend gives the DNS records to add), and create an API key. Until the domain verifies, Resend's test sender `onboarding@resend.dev` works, but it only delivers to the Resend account's own address.
2. **Edge-function secrets** — Dashboard → Edge Functions → Secrets, or:
   ```
   supabase secrets set RESEND_API_KEY=re_...
   supabase secrets set DAILY_PLAN_EMAIL_CRON_SECRET=<random string>
   supabase secrets set DAILY_PLAN_EMAIL_FROM="Actuarial Notes <notifications@actuarialnotes.com>"   # optional; must be on the verified domain
   ```
3. **Vault secrets** (Supabase SQL editor). `supabase_project_url` already exists if the research cron was set up. The cron job reads the vault on every run, so creating these *after* the migration is fine — the next hour picks them up.
   ```sql
   SELECT vault.create_secret('https://<project-ref>.supabase.co', 'supabase_project_url', 'Supabase project base URL for pg_cron edge-function calls');
   SELECT vault.create_secret('<same random string as step 2>', 'daily_plan_email_cron_secret', 'Shared secret for daily-plan-email cron authentication');
   ```
4. Apply `20260721_daily_plan_email.sql` (creates the table and the hourly job).
5. **Deploy**: merging to `main` deploys the function through `.github/workflows/deploy-functions.yml` (with `--no-verify-jwt`); *Run workflow* on that action redeploys on demand. By hand: `supabase functions deploy daily-plan-email --no-verify-jwt --project-ref <project-ref>`.
6. **Smoke test** from the SQL editor, which also exercises the vault secrets the cron uses. Turn the email on from Settings → Daily email first, and open the app once so the study plan is cached:
   ```sql
   SELECT net.http_post(
     url     := (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'supabase_project_url') || '/functions/v1/daily-plan-email',
     headers := jsonb_build_object(
                  'Content-Type',  'application/json',
                  'x-cron-secret', (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'daily_plan_email_cron_secret')),
     body    := jsonb_build_object('force', true, 'user_id', (SELECT id FROM auth.users WHERE email = '<your email>'))
   );
   -- a few seconds later: expect 200 and {"checked":1,"sent":1,...}
   SELECT status_code, content FROM net._http_response ORDER BY created DESC LIMIT 1;
   ```

### Troubleshooting

What the smoke test (or `net._http_response` after an hourly run) returns says which step is missing:

| Response | Cause |
|---|---|
| `404 NOT_FOUND` "Requested function was not found" | The function isn't deployed — step 5. |
| `401 UNAUTHORIZED_NO_AUTH_HEADER` | Deployed with the gateway's JWT check on — redeploy with `--no-verify-jwt`. |
| `401 {"error":"Unauthorized"}` | `DAILY_PLAN_EMAIL_CRON_SECRET` is unset or differs from the vault's `daily_plan_email_cron_secret`. |
| `500 RESEND_API_KEY not configured` | Step 2. |
| `errors: ["…: Resend 403: …"]` | The From address isn't on a verified Resend domain — step 1. |
| `checked: 0` | No opted-in row for that account (or the `user_id` doesn't match). |
| `sent: 0, skipped: 1` | Nothing scheduled or worth a refresher in any cached plan — open the Dashboard to cache today's plan. |
| No row in `net._http_response` | The job isn't running, or the vault URL secret is missing (the post goes to a NULL url) — check the queries below. |

```sql
SELECT jobname, schedule, active FROM cron.job WHERE jobname = 'daily-plan-email-hourly';
SELECT status, return_message, start_time FROM cron.job_run_details
  WHERE jobid = (SELECT jobid FROM cron.job WHERE jobname = 'daily-plan-email-hourly')
  ORDER BY start_time DESC LIMIT 5;
SELECT name FROM vault.decrypted_secrets WHERE name IN ('supabase_project_url', 'daily_plan_email_cron_secret');
```
