-- The exam countdown email (docs/exam-countdown-email.md): one email, once per
-- exam date, to an account that set its exam date more than 60 days ahead and
-- hasn't practiced since signing up, when the exam comes within 60 days.
-- Sent by the exam-countdown-email edge function.

-- The reader's opt-out. True by default: an account with no prefs row gets the
-- email, and the email's own link (or a later Settings row) turns it off.
ALTER TABLE user_email_prefs
  ADD COLUMN IF NOT EXISTS exam_countdown_email boolean NOT NULL DEFAULT true;

-- The send log: one row per account, exam and exam date. A new date is a new
-- email. Written only by the edge function (service role): RLS on, no policy.
CREATE TABLE IF NOT EXISTS exam_countdown_emails (
  user_id     uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  exam_id     text NOT NULL,
  target_date date NOT NULL,
  sent_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, exam_id, target_date)
);

ALTER TABLE exam_countdown_emails ENABLE ROW LEVEL SECURITY;

-- Daily at 15:17 UTC: morning in North America. The function sends nothing
-- until its EXAM_COUNTDOWN_EMAIL_LIVE secret is `on`; until then each run is a
-- dry run whose response lists whom it would email.
select cron.schedule(
  'exam-countdown-email-daily',
  '17 15 * * *',
  $$
  select net.http_post(
    url     := (select decrypted_secret from vault.decrypted_secrets where name = 'supabase_project_url')
               || '/functions/v1/exam-countdown-email',
    headers := jsonb_build_object(
                 'Content-Type',  'application/json',
                 'x-cron-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'daily_plan_email_cron_secret')
               ),
    body    := '{}'::jsonb
  );
  $$
);
