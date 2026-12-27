# The exam countdown email

One email, sent once per exam date, to an **early planner**: an account that set its exam date
more than 60 days before the exam and hasn't practiced since the day it signed up. It goes out
when the exam comes within 60 days and links to Today on that exam (roadmap G12).

## Why

On 2026-12-14, eight accounts had set an exam date more than two months ahead and answered no
question on any day after signing up (`exam_progress.target_date` against `auth.users.created_at`
and `question_responses`). None had turned on the daily email, and seven of the eight are free,
so nothing else reaches them. Five of them were already within 60 days of their exam that day;
the other three reach it on 2026-12-20, 2027-01-22 and 2027-02-12.

The premise that early planners come back near the 60-day mark is thin so far: three early
planners have practiced again, and at least two of those look like the team's own accounts
(Pro, the daily email on). The email's `reminder_opened` and `reminder_session` events are what
will say whether it works.

## Who gets it

`countdownExams` in `quiz/src/lib/examCountdown.ts` is the rule, tested there and mirrored in the
edge function (`duplicationContracts.test.ts` runs both on the same vectors). An exam is named when:

- the reader is studying it (`status = 'in_progress'`) and it has an exam date;
- that date was more than 60 days after the account's sign-up date (`EARLY_LEAD_DAYS`);
- it is now between 7 and 60 days away (`LAST_SEND_DAYS`, `COUNTDOWN_DAYS`; nothing in the last
  week, when a plan has little left to pace);
- no email has gone out for that exam and date (a new date is a new email).

An account gets none when it has answered a question on any day after its sign-up day, when its
address isn't confirmed, or when it turned the email off. Several exams in the window go in one
email, nearest first. Days are counted in UTC: most of these accounts have no stored time zone.

## The email

The subject names the exam and the days: "You have 52 days until Exam FM" (`countdownSubject`). It is
drawn by the shared template (`docs/communications.md` §5; words in `exam-countdown-email/email.ts`).
Each exam gets its date (in a card of its own when there are several) and one button to `/dashboard?exam=<key>` (Today puts that exam in
focus, `pages/Dashboard.tsx`): **Open Today's Study Plan** for a Pro account, **Start today's
session** otherwise. The footer says why it came and links to **Stop these emails**.

## Pieces

| Piece | Where |
|---|---|
| The rule and the subject line | `quiz/src/lib/examCountdown.ts` / `.test.ts` |
| Sender, mirrored rule, unsubscribe | `supabase/functions/exam-countdown-email/index.ts` |
| Opt-out column, send log, daily cron (15:17 UTC) | `supabase/migrations/20261214_exam_countdown_email.sql` |
| `utm_source=exam-countdown-email` | `REMINDER_SOURCES` in `quiz/src/lib/learningSignals.ts` |

`exam_countdown_emails (user_id, exam_id, target_date)` is the send log: RLS on and no policy, so
only the function writes it. Each exam date is claimed before the send and given back if Resend
refuses, so an overlapping run sends once and a failed one is tried again the next day.
`user_email_prefs.exam_countdown_email` (default true) is the opt-out; an account with no prefs
row gets the email.

**Unsubscribe.** The footer link and the `List-Unsubscribe` header point at the function itself,
`?unsubscribe=<user id>&sig=<HMAC>`, keyed with the cron secret, so a link can't be made for
another account. A GET or the one-click POST sets the opt-out and answers in plain text. There is
no Settings row for it yet.

**Measuring it.** Every link carries `utm_source=exam-countdown-email`, so the app fires
`reminder_opened` on the visit and `reminder_session` for a quiz finished within six hours, as
it does for the daily email (`docs/daily-plan-email.md`, *Measuring it*).

## Going live

It reuses the daily email's setup: `RESEND_API_KEY`, `DAILY_PLAN_EMAIL_CRON_SECRET`,
`DAILY_PLAN_EMAIL_FROM` and the vault's `daily_plan_email_cron_secret` and `supabase_project_url`.

1. Merge: the deploy workflow deploys the function with `--no-verify-jwt`.
2. Apply `20261214_exam_countdown_email.sql`. The cron job starts the next day.
3. Read a dry run. Until step 4 every run is one; its response lists the accounts it would email
   (id prefixes, exams and days, never an address):
   ```sql
   SELECT net.http_post(
     url     := (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'supabase_project_url') || '/functions/v1/exam-countdown-email',
     headers := jsonb_build_object('Content-Type', 'application/json',
                  'x-cron-secret', (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'daily_plan_email_cron_secret')),
     body    := '{"dry_run": true}'::jsonb);
   SELECT status_code, content FROM net._http_response ORDER BY created DESC LIMIT 1;
   ```
4. Settle D47 (roadmap §6.1), then `supabase secrets set EXAM_COUNTDOWN_EMAIL_LIVE=on`.

## Consent (D47)

These readers never asked for email. The message is about a date the reader set in the app and
sent once per date, with a one-click opt-out, but whether it may go to an account that hasn't
opted in (Canada's CASL, the US's CAN-SPAM) is the maintainer's call. Until it is made, the
function only reports.
