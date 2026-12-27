---
paths:
  - "supabase/functions/{daily-plan-email,exam-countdown-email,extend-pro,_shared}/**"
  - "supabase/templates/**"
  - "quiz/src/pages/{Notifications,Updates}.tsx"
  - "quiz/src/components/you/DailyEmailSheet.tsx"
  - "quiz/src/lib/{dailyEmail,planForDay,examCountdown,emailTemplate,proExtension,notifications,updates}*"
  - "quiz/src/data/announcements.ts"
  - "quiz/scripts/extend-pro.mjs"
  - "Updates/**"
  - "scripts/weekly_update.py"
  - "quiz/src/hooks/useEmailPrefs.ts"
  - "quiz/src/stores/notifications.ts"
---

# Email, notifications and Updates

- `docs/communications.md` — **the communications guide**: the overview of how the app speaks to a
  reader — voice, which channel a message goes in, tone by situation, phrases, the email standard
  (rules, one template, each email's words), recorded speech, and the type scale on screen and in
  email. It links to the detail docs and each wins on its own subject; what isn't built yet is
  marked **Proposed** and listed in its §9. **Every email is drawn by one template**
  (`supabase/functions/_shared/emailTemplate.ts`, each function's words in its `email.ts`, held by
  `quiz/src/lib/emailTemplate.test.ts`); Supabase Auth's two are its output in `supabase/templates/`,
  set in the auth settings by hand. Read before writing an email, a recorded line or a new
  kind of message.

- `docs/daily-plan-email.md` — the opt-in daily study-plan email: the sender builds the day's plan
  with the app's own planner and caches it, so Today opens on the plan that was mailed (**after any
  change to the study plan's logic, run `npm run plan:bundle`**; `lib/planForDay.ts`), the hourly
  pg_cron → edge-function send loop, and the one-time Resend/vault setup checklist.

- `dailyEmail.ts` — pure core of the opt-in daily study-plan email: the day's concepts as Today
  divides them (`emailConceptLists`), the fallback list off an earlier day's plan and the local
  send-time math. The
  actual sending happens server-side in the `daily-plan-email` edge function, which
  mirrors these helpers verbatim (it can't import from `quiz/src` — same duplication
  contract as the league SQL; `duplicationContracts.test.ts` runs both copies against
  golden vectors, and holds the SQL rollover to `leagues.ts` the same way). Prefs live in `user_email_prefs`
  (`hooks/useEmailPrefs.ts` + `components/you/DailyEmailSheet.tsx`, opened from Settings' Daily email row). Gated by
  `DAILY_PLAN_EMAIL_ENABLED`. See `docs/daily-plan-email.md`.

- `docs/exam-countdown-email.md` — the **exam countdown email** (roadmap G12): one email per
  exam date to an account that set its date more than 60 days ahead and hasn't practiced since
  signing up, when the exam is 7 to 60 days away, linking to Today on it (`/dashboard?exam=`). The
  rule is `lib/examCountdown.ts`, mirrored in `supabase/functions/exam-countdown-email/` and held to
  it by `duplicationContracts.test.ts`; a send log (`exam_countdown_emails`) and an opt-out
  (`user_email_prefs.exam_countdown_email`, signed one-click link). It only dry-runs until
  `EXAM_COUNTDOWN_EMAIL_LIVE=on`, which waits on D47 (consent).

- `docs/pro-extensions.md` — **Pro extended by hand**: `quiz/scripts/extend-pro.mjs --email …`
  gives an account Pro through its next exam sitting (`planSittingExtension` in
  `lib/proExtension.ts`, read off `data/examSittings.ts`), through the `extend-pro` edge function
  (`PRO_GRANT_SECRET`; only adds time, refuses a Stripe-billed account), which records a
  `pro_extensions` row and emails the reader. The extension is a notification
  (`docs/notifications.md`), Today's notice until it is read, and Settings' Pro row says the
  last day ("Until Feb 15, 2027").

- `docs/notifications.md` — **notifications**: what the app tells a reader it has done, at
  `/you/notifications` (`pages/Notifications.tsx`), newest first and kept to read again. Two
  sources: authored announcements of a change to the app (`data/announcements.ts`, an id never
  reused; `audience: 'existing'` only for a reader who started before its date — the account's
  creation, or a visitor's first answer in the browser) and the account's Pro extensions. The
  newest unread item is Today's notice (`components/today/NotificationNotice.tsx`, its ✕ marks it
  read), and while any is unread a dot sits on the character's ring (the profile button, the
  rail) with a count in the account menu and on You's Notifications row. Read marks are kept in
  the browser and `user_metadata.notifications_read` (`stores/notifications.ts`, joined on
  sign-in by `components/NotificationSync.tsx`); a Pro item read is also marked seen on its row.
  Logic `lib/notifications.ts`, pure and tested; the flows are in `e2e/you.spec.ts`. **A change a
  reader would notice in how their levels, plan or scores behave gets an announcement.**

- `docs/updates.md` — **Updates** (`/updates`, public, a row of the account menu and You): one post a
  week, `Updates/<Monday>.md` (the words) beside `Updates/<Monday>.json` (the figures, written by
  `scripts/weekly_update.py count` from git and the VERIFY logs; never hand-edit them), on what
  changed in the app and which study notes were corrected, added and fact checked. **The maintainer
  writes the `## Introduction` and Claude the rest; a post with none is a draft**, left out of a
  production build and marked Draft everywhere else. Reader `lib/updates.ts`, page
  `pages/Updates.tsx`, `virtual:updates`; the procedure is the `weekly-update` skill and `check` is
  a CI step. Say in a post only what a reader can open today.
