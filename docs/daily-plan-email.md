# Daily Email

An opt-in email, every morning, with Today's session for each exam the reader is studying, so they start the day knowing what is waiting, before they open the app. **Free** for every account since 2026-11-29; a Pro reader's session is their study plan, so it adds the plan's pacing line and the Listen button.

## User experience

- **Offered once**: under Today's session, once it is finished, a signed-in reader who hasn't turned the email on sees *Get tomorrow's session by email* with **Turn it on** and **No thanks** (`components/today/EmailOffer.tsx`). Either answer sets `user_email_prefs.offered`, so it is never offered again. It is never turned on without the reader's say.
- **Settings**: the **Daily email** row in Settings, under Studying (signed-in only — the email goes to the account address) shows the hour it is sent, or Off. A switch turns the email on, and a picker chooses the local send hour (default 8:00 am). The browser's IANA timezone is stored alongside the hour and refreshed on every save, so the send time follows whichever device last touched the setting.
- **The subject** says what the first exam's session holds ("Exam P today: 25 minutes, 4 new concepts, and Exam 5" — `emailSubject`), and the preview line what it asks ("Fix 2 mistakes, learn Sample Space and 3 more and review 3").
- **The email**: black and white, one section per exam the reader is studying (`status = 'in_progress'`), the exam last shown on Today first. Each section: the exam and the session's length, the days to the exam date, a Pro reader's pacing (Day 16 of 66 · On track), then the session's rows as Today draws them: **Fix mistakes** (how many, and the concepts behind them), **Learn** and **Review** (every concept a link to its page, 12 at most, "and N more"). Then one filled **Start <exam>** button, `/dashboard?start=<exam key>`: Today puts that exam in focus and presses Start once its session is built, so the email's Start is Today's Start (a reader signed out on that device signs in first and comes back). A Pro section whose concepts are recorded for the [daily podcast](daily-podcast.md) adds *Listen to today's plan · N min*, `/dashboard?episode=<exam key>`.
- **Footer**: *Change the time* (`/dashboard?reminders=1`, the Daily email popup over Today) and *Turn it off* (`/dashboard?email-off=1&u=<account>&t=<token>`, which turns it off with the link's signed token, signed in or not — `EmailOffNotice`). The email also carries `List-Unsubscribe` and `List-Unsubscribe-Post` headers (RFC 8058), so the mail client's own unsubscribe button works in one tap.
- **Quiet days**: an exam whose session is finished today, or empty, is left out; with nothing in any exam, no email is sent.

## Architecture

Today's session is built **in the browser** (`lib/todaySession.ts`, `hooks/useTodaySession.ts`) from the syllabus order, the reader's mastery, their missed questions and the bank, none of which the server can rebuild alone. So whenever Today shows an exam, the hook saves a copy on `exam_progress.next_session` (`EmailSessionSnapshot` in `quiz/src/lib/dailyEmail.ts`): today's session as it stands (and whether it is finished), and **tomorrow's** as it would be built then — at the length kept for every day, with the review list due by tomorrow and, on a paid plan, tomorrow's assignments after whatever today's plan leaves unlearned. It is saved again whenever the session changes, so learning something today moves tomorrow's on. The email reads the copy as it is (`emailSessionFor`): the day's own entry, or the latest earlier one for a reader who has been away ("Saved on your last visit").

The limit: a copy exists only for an exam the reader has had on Today since 2026-11-29. A Pro reader's exam with no copy falls back to the cached study plan (`deriveTodaysConcepts` over `study_plan_cache`, as the email worked before); a free reader's is left out until they open it on Today.

The snapshot's reader (`parseEmailSession`, `emailSessionFor`, `emailSubject`), `deriveTodaysConcepts`, the pacing phrasing and the timezone maths live in `quiz/src/lib/dailyEmail.ts` as the pure, **tested** source of truth, and are **mirrored verbatim** in the edge function (which cannot import from `quiz/src`) — the same duplication contract as the league math mirrored into SQL ([leagues.md](leagues.md)). `quiz/src/lib/duplicationContracts.test.ts` cuts the mirror's functions out of the edge function, runs them against the same vectors as the originals, and fails when they disagree.

### Pieces

| Piece | Where |
|---|---|
| Prefs table `user_email_prefs` + hourly pg_cron job | `supabase/migrations/20260721_daily_plan_email.sql` |
| `exam_progress.next_session`, `user_email_prefs.offered` | `supabase/migrations/20261129_daily_email_session.sql` |
| Saving the session for the email | `quiz/src/hooks/useTodaySession.ts` |
| The offer, and the Turn it off page | `quiz/src/components/today/EmailOffer.tsx` |
| Sender edge function | `supabase/functions/daily-plan-email/index.ts` |
| Pure derivation core + tests | `quiz/src/lib/dailyEmail.ts` / `.test.ts` |
| The Daily email popup + hook | `quiz/src/components/you/DailyEmailSheet.tsx`, `quiz/src/hooks/useEmailPrefs.ts` |
| Feature flag `DAILY_PLAN_EMAIL_ENABLED` | `quiz/src/lib/featureFlags.ts` |
| The episode's length on the Listen button (mirrored) | `quiz/src/lib/podcast.ts` — see [daily-podcast.md](daily-podcast.md) |

### Send loop

pg_cron fires the edge function **hourly** (on the hour) with an `x-cron-secret` header. Each run:

1. Loads all `user_email_prefs` rows with `daily_plan_email = true`.
2. For each row, computes the user's current local date and hour from the stored timezone (invalid timezones fall back to UTC rather than failing the run). Skips unless the local hour equals `send_hour_local`.
3. Skips if `last_sent_date` already equals the local date — this makes retried or double-fired runs idempotent.
4. Reads whether the account is Pro (`user_subscriptions`): Pro adds the pacing line and Listen, nothing else depends on it.
5. Loads the user's `exam_progress` rows that are `in_progress` (a removed or passed exam keeps its saved session, so the status is what keeps it out), builds each exam's section from `next_session` (or, for Pro, `study_plan_cache`), and skips the user if every section is empty.
6. Fetches the account email via the admin auth API, sends through Resend with the unsubscribe headers, then stamps `last_sent_date`.

Per-user failures are collected and reported in the response JSON (`{ checked, sent, skipped, errors }`) without aborting the run. A `{ "force": true }` body (still behind the cron secret) bypasses the hour match and the `last_sent_date` dedupe for manual testing; add `"user_id": "<uuid>"` to limit the run to one account, or a smoke test emails every opted-in user.

**Unsubscribe**: a POST carrying `u` (the account) and `t` — HMAC-SHA256 of `daily-plan-email:<account>` keyed by `DAILY_PLAN_EMAIL_UNSUBSCRIBE_SECRET`, or the cron secret when that is unset — in the query (the mail client's one-click POST) or a JSON body (the app's Turn it off page) turns the email off. It needs no cron secret: the token is the proof, and all it can do is turn the email off. Changing the key invalidates every link already sent.

The function is deployed with **`--no-verify-jwt`** (`.github/workflows/deploy-functions.yml`). pg_cron sends no user JWT, and with the gateway's JWT check on, every hourly call is refused with `401 UNAUTHORIZED_NO_AUTH_HEADER` before the function runs. The `x-cron-secret` check inside the function is the auth.

### Measuring it

Every link into the app carries `utm_source=daily-plan-email&utm_medium=email&utm_campaign=study-plan`.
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
| `sent: 0, skipped: 1` | No exam has a saved session with anything in it, or today's is finished — open Today once so the session is saved. |
| No row in `net._http_response` | The job isn't running, or the vault URL secret is missing (the post goes to a NULL url) — check the queries below. |

```sql
SELECT jobname, schedule, active FROM cron.job WHERE jobname = 'daily-plan-email-hourly';
SELECT status, return_message, start_time FROM cron.job_run_details
  WHERE jobid = (SELECT jobid FROM cron.job WHERE jobname = 'daily-plan-email-hourly')
  ORDER BY start_time DESC LIMIT 5;
SELECT name FROM vault.decrypted_secrets WHERE name IN ('supabase_project_url', 'daily_plan_email_cron_secret');
```
