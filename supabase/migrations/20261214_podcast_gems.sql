-- Gems for listening to the daily podcast (docs/gem-economy.md, docs/daily-podcast.md).
--
-- A reader who hears today's episode to the end (nine tenths of it heard, not
-- skipped through: lib/podcastGems.ts) is paid a fixed amount, once a day per
-- exam. The amount lives here, not in the browser; quiz/src/lib/gemEconomy.ts
-- keeps a copy to print, held to the line below by gemEconomy.test.ts.
--
-- What is still trusted: the browser says the episode was heard. The bound is
-- one payment a day for each exam the reader has added (exam_progress).

ALTER TABLE gem_awards DROP CONSTRAINT IF EXISTS gem_awards_reason_check;
ALTER TABLE gem_awards ADD CONSTRAINT gem_awards_reason_check
  CHECK (reason IN ('session', 'quest', 'plan_bonus', 'podcast'));

-- A podcast row's ref is '<day>:<exam>' and its exam the exam_progress key
-- (CAS-5), not a bank label: claim_plan_bonus sums only 'session' and
-- 'plan_bonus' rows, so the two never meet.
CREATE OR REPLACE FUNCTION claim_podcast_gems(p_day date, p_exam text)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  podcast_gems constant integer := 20;
  v_user uuid := auth.uid();
  v_id   bigint;
BEGIN
  IF v_user IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;
  IF p_day IS NULL OR p_day < current_date - 1 OR p_day > current_date + 1 THEN
    RAISE EXCEPTION 'day out of range';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM exam_progress WHERE user_id = v_user AND exam_id = p_exam) THEN
    RETURN 0;
  END IF;

  INSERT INTO gem_awards (user_id, reason, ref, exam, amount)
  VALUES (v_user, 'podcast', p_day::text || ':' || p_exam, p_exam, podcast_gems)
  ON CONFLICT (user_id, reason, ref) DO NOTHING
  RETURNING id INTO v_id;
  IF v_id IS NULL THEN RETURN 0; END IF;

  PERFORM gem_credit(v_user, podcast_gems);
  RETURN podcast_gems;
END;
$$;

REVOKE ALL ON FUNCTION claim_podcast_gems(date, text) FROM public, anon;
GRANT EXECUTE ON FUNCTION claim_podcast_gems(date, text) TO authenticated;
