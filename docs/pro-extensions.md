# Pro extensions

The maintainer can give an account more Pro time by hand, most often "through
your next exam sitting", and the reader is told: one email, a notice on Today,
and the date on Settings' Pro row.

## Giving one

```bash
cd quiz
SUPABASE_URL=https://<project ref>.supabase.co PRO_GRANT_SECRET=<secret> \
  node scripts/extend-pro.mjs --email reader@example.com --note "Good luck in February."
```

Without `--yes` it is a dry run: it prints the account's Pro row, the exam dates
it has set, the sitting it found and the new end, and asks the function what it
would do. Add `--yes` to extend. `--through YYYY-MM-DD` chooses the last day
yourself; `--no-email` records it and shows the notice but sends nothing.

**Through the next sitting** (`planSittingExtension` in
`quiz/src/lib/proExtension.ts`): the nearest exam the reader is studying whose
date is today or later, and the window in `data/examSittings.ts` that holds that
date. Pro runs through the window's last day, so a reader who moves their day
inside the window keeps it. With no window on file, Pro runs through the date
itself. The script imports the app's own sittings table and that module
straight into Node 22.18+, which strips their types, so the plan is the tested
one.

**The end.** `current_period_end` is the end of the last day anywhere on earth
(UTC-12), so no reader loses the day. Because that timestamp lands on the next
day in most time zones, the last day is also stored as a calendar date
(`pro_extensions.through_date`), and every screen and the email print that.

## The pieces

- `supabase/migrations/20261218_pro_extensions.sql`: `pro_extensions`, one row
  per grant (previous end, new end, last day, exam and sitting, an optional
  note of up to 280 characters, `emailed_at`, `seen_at`). A reader reads their
  own rows; `mark_pro_extension_seen(id)` is the one write they may make.
- `supabase/functions/extend-pro/`: `lookup` (an email to the account, its Pro
  row and exam dates) and `grant` (writes `user_subscriptions`, records the
  row, emails through Resend). Called with `x-admin-secret: PRO_GRANT_SECRET`,
  deployed `--no-verify-jwt`. It only ever adds time, and it refuses an account
  billed through Stripe: the webhook owns that row and would overwrite the
  extension. If the record can't be written, the subscription is put back.
- The reader's **notifications** (`docs/notifications.md`): every extension is an
  item there (`pro:<row id>`), read once its row's `seen_at` is set. While it is
  the newest unread item it is the notice on Today (`NotificationNotice`); the ✕,
  or opening it on `/you/notifications`, marks it seen on the account, so it shows
  on Today once and stays on the notifications page to read again.
- The words are one set, in `lib/proExtension.ts` (`extensionNotice`,
  `extensionCovers`, `extensionSheetLine`), mirrored in the email: "Congratulations!
  Your Pro subscription has been extended to February 15, 2027.", "We’ve extended
  your Actuarial Notes Pro to cover your Exam FM sitting, February 4 to 15, 2027.
  You can see the expiry date any time in Settings." and "Thank you for your
  support." The exam is named as the email names it (`extensionExamName`).
- Settings: Pro from a code or an extension says when it ends on its row
  ("Until Feb 15, 2027", `proRowText` in `lib/you.ts`), and the Pro sheet says
  "Expires February 15, 2027." and what the extension was for.

## Setting it up (once)

1. Apply the migration (Supabase SQL editor, or `supabase db push`).
2. `supabase secrets set PRO_GRANT_SECRET=<a long random string>`. Keep it out
   of the repo. `RESEND_API_KEY` is the daily email's, already set.
3. Merge to `main`: `deploy-functions.yml` deploys `extend-pro`.
