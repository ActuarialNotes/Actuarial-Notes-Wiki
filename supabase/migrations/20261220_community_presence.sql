-- Community, map first (docs/community.md, "The map screen"; docs/community-ux-review.md).
--
-- Three reads the map screen needs and the profile functions don't give:
--
--   community_presence          a reader's own choice to be counted on the map: the exam,
--                               the sitting and the city (a catalogue city key). Off until
--                               the reader turns it on in the city sheet; no profile needed,
--                               since no one is ever shown, only counted.
--   community_sitting_counts()  how many readers on one exam and sitting are counted in each
--                               city, from five up, and in all, from three up
--                               (docs/community-makeover.md §5.6, the floors).
--   community_event_going()     how many readers replied Going to each event, from three up.
--                               A count only, never who: the face piles stay with
--                               community_event_readers, which needs a live profile.
--   community_followed_readers() the readers the viewer follows, as far as each shows
--                               themselves: what the Following tab lists under People.

-- ---------------------------------------------------------------- presence

CREATE TABLE IF NOT EXISTS community_presence (
  user_id    uuid PRIMARY KEY DEFAULT auth.uid() REFERENCES auth.users (id) ON DELETE CASCADE,
  exam_key   text NOT NULL CHECK (length(exam_key) BETWEEN 1 AND 24),
  sitting    text CHECK (length(sitting) <= 40),
  city_key   text NOT NULL CHECK (length(city_key) BETWEEN 1 AND 80),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE community_presence ENABLE ROW LEVEL SECURITY;
-- The reader's own row only; another reader's is reached only as a count.
DROP POLICY IF EXISTS "own presence" ON community_presence;
CREATE POLICY "own presence" ON community_presence FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- Readers on one exam and sitting, by city: a city from five readers up, the total from three.
-- The total counts every city, so a reader in a city under five is still in it.
CREATE OR REPLACE FUNCTION community_sitting_counts(p_exam text, p_sitting text DEFAULT NULL)
RETURNS TABLE (city_key text, readers integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH counted AS (
    SELECT p.city_key FROM community_presence p
    WHERE auth.uid() IS NOT NULL AND p.exam_key = p_exam
      AND (p_sitting IS NULL OR p.sitting = p_sitting)
  ), by_city AS (
    SELECT c.city_key, count(*)::integer AS readers FROM counted c GROUP BY c.city_key HAVING count(*) >= 5
  ), total AS (
    SELECT NULL::text AS city_key, count(*)::integer AS readers FROM counted HAVING count(*) >= 3
  )
  SELECT * FROM by_city UNION ALL SELECT * FROM total
$$;
REVOKE ALL ON FUNCTION community_sitting_counts(text, text) FROM PUBLIC, anon;

-- ---------------------------------------------------------------- going counts

CREATE OR REPLACE FUNCTION community_event_going(p_ids text[])
RETURNS TABLE (event_id text, going integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT r.event_id, count(*)::integer
  FROM community_rsvps r
  WHERE auth.uid() IS NOT NULL AND r.event_id = ANY (p_ids) AND r.reply = 'going'
  GROUP BY r.event_id HAVING count(*) >= 3
$$;
REVOKE ALL ON FUNCTION community_event_going(text[]) FROM PUBLIC, anon;

-- ---------------------------------------------------------------- followed readers

-- The readers the viewer follows who are still live and visible, newest follow first.
-- A reader who went off, was hidden or blocked either way drops out of the list (the
-- follow row stays, so it comes back when they do).
CREATE OR REPLACE FUNCTION community_followed_readers()
RETURNS TABLE (handle text, avatar jsonb, exam_key text, sitting text, city text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.handle, p.avatar,
         CASE WHEN p.show_exams THEN p.exam_key END,
         CASE WHEN p.show_exams THEN p.sitting END,
         CASE WHEN p.show_city THEN p.city END
  FROM community_reader_follows f JOIN community_profiles p ON p.user_id = f.followee
  WHERE auth.uid() IS NOT NULL AND f.follower = auth.uid()
    AND community_visible(auth.uid(), p.user_id)
  ORDER BY f.created_at DESC
  LIMIT 500
$$;
REVOKE ALL ON FUNCTION community_followed_readers() FROM PUBLIC, anon;
