-- daily_email_session: the daily email is free, and sends Today's session.
--
-- next_session: the session Today builds for an exam, saved by the app
-- whenever Today shows that exam — today's as it stands and tomorrow's as it
-- would be built then (EmailSessionSnapshot in quiz/src/lib/dailyEmail.ts).
-- The server can't build a session itself (it is drawn from the syllabus
-- order, the reader's mastery and their missed questions in the browser), so
-- the daily-plan-email function reads this copy as it is. Written by the
-- owner under the existing exam_progress policies.
--
-- offered: the app offers the email once, after a finished session; set when
-- the reader answers (Turn on or No thanks), so it is never offered again.
--
-- See docs/daily-plan-email.md.

ALTER TABLE exam_progress ADD COLUMN IF NOT EXISTS next_session jsonb;

ALTER TABLE user_email_prefs ADD COLUMN IF NOT EXISTS offered boolean NOT NULL DEFAULT false;
