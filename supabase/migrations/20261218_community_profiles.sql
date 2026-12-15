-- Community profiles, Phase 1 (docs/community-makeover.md §4, docs/community-content-policy.md).
--
-- A reader's Community profile is OFF until they turn it on. Going live means a
-- handle, the fields they switch on, confirming they are 18 or older (D49) and
-- accepting the current community guidelines. Nothing about a reader is ever read
-- from these tables by another reader directly: every cross-reader read is one of
-- the SECURITY DEFINER functions below, which return only live, unhidden profiles
-- the viewer hasn't blocked (and that haven't blocked the viewer), and only the
-- fields each profile switched on. A count or face pile of readers is returned only
-- from three readers up.
--
-- The tables:
--   community_profiles       one row per reader who has saved a profile
--   community_rsvps          a reader's replies to catalogue events (private unless shown)
--   community_group_follows  the groups a reader follows (private unless shown)
--   community_reader_follows who follows whom (the follower's own rows only)
--   community_blocks         who blocked whom (the blocker's own rows only)
--   community_reports        reports on a profile, and a hidden reader's request to look again
--   community_mod_actions    append-only log of every moderation action
--   community_moderators     by email; the maintainer moderates alone (D50)
--   community_reserved_handles / community_blocked_terms  the handle word rules
--
-- Writes to a profile, a follow of a reader, a block and a report go through
-- functions too, so the rules (handle format, word rules, age, guidelines, a
-- report's daily limit) can't be skipped from the browser.

-- ---------------------------------------------------------------- moderators

CREATE TABLE IF NOT EXISTS community_moderators (
  email      text PRIMARY KEY CHECK (email = lower(email)),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE community_moderators ENABLE ROW LEVEL SECURITY;
-- No policy: read only by the functions below.

INSERT INTO community_moderators (email) VALUES ('jordan@actuarialnotes.com')
ON CONFLICT (email) DO NOTHING;

CREATE OR REPLACE FUNCTION is_community_moderator() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT auth.uid() IS NOT NULL AND EXISTS (
    SELECT 1 FROM community_moderators m JOIN auth.users u ON lower(u.email) = m.email
    WHERE u.id = auth.uid()
  )
$$;

-- The guidelines' version a live profile must have accepted
-- (GUIDELINES_VERSION in quiz/src/lib/community/guidelines.ts; a test holds them together).
CREATE OR REPLACE FUNCTION community_guidelines_version() RETURNS integer
LANGUAGE sql IMMUTABLE AS $$ SELECT 1 $$;

-- ---------------------------------------------------------------- word rules

-- A handle that is exactly one of these is refused (case aside).
CREATE TABLE IF NOT EXISTS community_reserved_handles (handle text PRIMARY KEY CHECK (handle = lower(handle)));
-- A handle containing one of these is refused. The list of slurs and the like is
-- loaded with the service role, not committed (the repository is public).
CREATE TABLE IF NOT EXISTS community_blocked_terms (term text PRIMARY KEY CHECK (term = lower(term)));
ALTER TABLE community_reserved_handles ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_blocked_terms ENABLE ROW LEVEL SECURITY;

INSERT INTO community_reserved_handles (handle) VALUES
  ('admin'), ('administrator'), ('moderator'), ('mod'), ('staff'), ('official'), ('support'),
  ('help'), ('system'), ('actuarialnotes'), ('actuarial_notes'), ('soa'), ('cas'), ('cia'),
  ('iaa'), ('ami'), ('tutor'), ('everyone'), ('anonymous')
ON CONFLICT DO NOTHING;
INSERT INTO community_blocked_terms (term) VALUES ('actuarialnotes'), ('moderator')
ON CONFLICT DO NOTHING;

-- Why a handle is refused, or null when it is fine. The format is
-- HANDLE_PATTERN in lib/community/profile.ts.
CREATE OR REPLACE FUNCTION community_handle_problem(p_handle text, p_user uuid) RETURNS text
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF p_handle IS NULL OR p_handle !~ '^[A-Za-z][A-Za-z0-9_]{2,23}$' THEN RETURN 'handle-format'; END IF;
  IF EXISTS (SELECT 1 FROM community_reserved_handles WHERE handle = lower(p_handle))
     OR EXISTS (SELECT 1 FROM community_blocked_terms WHERE position(term IN lower(p_handle)) > 0) THEN
    RETURN 'handle-blocked';
  END IF;
  IF EXISTS (SELECT 1 FROM community_profiles WHERE lower(handle) = lower(p_handle) AND user_id <> p_user) THEN
    RETURN 'handle-taken';
  END IF;
  RETURN NULL;
END
$$;

-- ---------------------------------------------------------------- profiles

CREATE TABLE IF NOT EXISTS community_profiles (
  user_id              uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  handle               text NOT NULL,
  -- The Gem Shop character only (lib/avatar.ts's animal shape): never a photo.
  avatar               jsonb NOT NULL DEFAULT '{"type":"animal","value":"fox"}'
                       CHECK (avatar->>'type' = 'animal' AND avatar->>'value' ~ '^[a-z]{2,20}$'),
  live                 boolean NOT NULL DEFAULT false,
  show_exams           boolean NOT NULL DEFAULT true,
  show_city            boolean NOT NULL DEFAULT false,
  show_path            boolean NOT NULL DEFAULT false,
  show_streak          boolean NOT NULL DEFAULT false,
  show_replies         boolean NOT NULL DEFAULT false,
  show_groups          boolean NOT NULL DEFAULT false,
  exam_key             text CHECK (length(exam_key) <= 24),
  sitting              text CHECK (length(sitting) <= 40),
  city                 text CHECK (length(city) <= 80),
  path                 jsonb NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(path) = 'array' AND jsonb_array_length(path) <= 40),
  streak               integer CHECK (streak >= 0),
  adult_confirmed_at   timestamptz,
  guidelines_version   integer,
  guidelines_agreed_at timestamptz,
  -- Set by a moderator. A hidden profile can't go live until it is restored.
  hidden_at            timestamptz,
  hidden_rule          smallint,
  created_at           timestamptz NOT NULL DEFAULT now(),
  updated_at           timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS community_profiles_handle ON community_profiles (lower(handle));
CREATE INDEX IF NOT EXISTS community_profiles_exam ON community_profiles (exam_key) WHERE live;

ALTER TABLE community_profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "read own community profile" ON community_profiles;
CREATE POLICY "read own community profile" ON community_profiles
  FOR SELECT TO authenticated USING (user_id = auth.uid());
-- No write policy: save_community_profile() and the functions after it are the only way in.

-- ---------------------------------------------------------------- replies and follows

CREATE TABLE IF NOT EXISTS community_rsvps (
  user_id    uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users (id) ON DELETE CASCADE,
  event_id   text NOT NULL CHECK (length(event_id) BETWEEN 1 AND 120),
  reply      text NOT NULL CHECK (reply IN ('going', 'interested', 'not-going')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, event_id)
);
CREATE TABLE IF NOT EXISTS community_group_follows (
  user_id    uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users (id) ON DELETE CASCADE,
  group_id   text NOT NULL CHECK (length(group_id) BETWEEN 1 AND 120),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, group_id)
);
ALTER TABLE community_rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_group_follows ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "own rsvps" ON community_rsvps;
CREATE POLICY "own rsvps" ON community_rsvps FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
DROP POLICY IF EXISTS "own group follows" ON community_group_follows;
CREATE POLICY "own group follows" ON community_group_follows FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

CREATE TABLE IF NOT EXISTS community_reader_follows (
  follower   uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  followee   uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (follower, followee),
  CHECK (follower <> followee)
);
CREATE TABLE IF NOT EXISTS community_blocks (
  blocker    uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  blocked    uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (blocker, blocked),
  CHECK (blocker <> blocked)
);
ALTER TABLE community_reader_follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_blocks ENABLE ROW LEVEL SECURITY;
-- Readable by their owner only, and only as ids; written through the functions.
DROP POLICY IF EXISTS "own reader follows" ON community_reader_follows;
CREATE POLICY "own reader follows" ON community_reader_follows FOR SELECT TO authenticated USING (follower = auth.uid());
DROP POLICY IF EXISTS "own blocks" ON community_blocks;
CREATE POLICY "own blocks" ON community_blocks FOR SELECT TO authenticated USING (blocker = auth.uid());

-- ---------------------------------------------------------------- reports and moderation

CREATE TABLE IF NOT EXISTS community_reports (
  id            bigserial PRIMARY KEY,
  kind          text NOT NULL DEFAULT 'report' CHECK (kind IN ('report', 'review')),
  reporter      uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  target        uuid REFERENCES auth.users (id) ON DELETE SET NULL,
  target_handle text NOT NULL,
  -- A guideline's number, 1 to 7, or 8 for "something else". A review request has none.
  rule          smallint CHECK (rule BETWEEN 1 AND 8),
  note          text NOT NULL DEFAULT '' CHECK (length(note) <= 1000),
  status        text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed')),
  created_at    timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE community_reports ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "read own community reports" ON community_reports;
CREATE POLICY "read own community reports" ON community_reports FOR SELECT TO authenticated USING (reporter = auth.uid());

CREATE TABLE IF NOT EXISTS community_mod_actions (
  id         bigserial PRIMARY KEY,
  moderator  uuid NOT NULL REFERENCES auth.users (id),
  target     uuid REFERENCES auth.users (id) ON DELETE SET NULL,
  report_id  bigint REFERENCES community_reports (id) ON DELETE SET NULL,
  action     text NOT NULL CHECK (action IN ('hide', 'restore', 'clear-handle', 'dismiss')),
  rule       smallint CHECK (rule BETWEEN 1 AND 8),
  note       text NOT NULL DEFAULT '' CHECK (length(note) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE community_mod_actions ENABLE ROW LEVEL SECURITY;
-- No policy. And no update or delete, by anyone: the log only grows.
CREATE OR REPLACE FUNCTION community_mod_actions_append_only() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'community_mod_actions is append-only';
END
$$;
DROP TRIGGER IF EXISTS community_mod_actions_append_only ON community_mod_actions;
CREATE TRIGGER community_mod_actions_append_only BEFORE UPDATE OR DELETE ON community_mod_actions
  FOR EACH ROW EXECUTE FUNCTION community_mod_actions_append_only();

-- ---------------------------------------------------------------- helpers

-- Whether the viewer may see the target's profile at all.
CREATE OR REPLACE FUNCTION community_visible(p_viewer uuid, p_target uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM community_profiles p
    WHERE p.user_id = p_target AND p.live AND p.hidden_at IS NULL
  )
  AND NOT EXISTS (
    SELECT 1 FROM community_blocks b
    WHERE (b.blocker = p_viewer AND b.blocked = p_target) OR (b.blocker = p_target AND b.blocked = p_viewer)
  )
$$;
REVOKE ALL ON FUNCTION community_visible(uuid, uuid) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION community_user_by_handle(p_handle text) RETURNS uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT user_id FROM community_profiles WHERE lower(handle) = lower(trim(p_handle))
$$;
REVOKE ALL ON FUNCTION community_user_by_handle(text) FROM PUBLIC, anon, authenticated;

-- The character, kept to the keys the avatar has (lib/avatar.ts), or null when it isn't an animal.
CREATE OR REPLACE FUNCTION community_clean_avatar(p jsonb) RETURNS jsonb
LANGUAGE sql IMMUTABLE AS $$
  SELECT CASE
    WHEN p IS NULL OR p->>'type' IS DISTINCT FROM 'animal' OR coalesce(p->>'value', '') !~ '^[a-z]{2,20}$' THEN NULL
    ELSE jsonb_strip_nulls(jsonb_build_object(
      'type', 'animal',
      'value', p->>'value',
      'variant', CASE WHEN p->>'variant' ~ '^[a-z0-9-]{1,30}$' THEN p->>'variant' END,
      'hat', CASE WHEN p->>'hat' ~ '^[a-z0-9-]{1,30}$' THEN p->>'hat' END,
      'glasses', CASE WHEN p->>'glasses' ~ '^[a-z0-9-]{1,30}$' THEN p->>'glasses' END,
      'necklace', CASE WHEN p->>'necklace' ~ '^[a-z0-9-]{1,30}$' THEN p->>'necklace' END))
  END
$$;

-- ---------------------------------------------------------------- the reader's own profile

-- Save the signed-in reader's profile. Returns 'saved', or why it wasn't:
-- 'signed-out', 'handle-format', 'handle-blocked', 'handle-taken', 'avatar',
-- 'not-adult', 'guidelines', 'hidden'. Only a live save needs the age and the
-- guidelines; a profile saved not live is just kept for later.
CREATE OR REPLACE FUNCTION save_community_profile(
  p_handle text,
  p_avatar jsonb,
  p_show jsonb,
  p_exam_key text,
  p_sitting text,
  p_city text,
  p_path jsonb,
  p_streak integer,
  p_live boolean,
  p_adult boolean,
  p_guidelines integer
) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid     uuid := auth.uid();
  v_problem text;
  v_avatar  jsonb := community_clean_avatar(p_avatar);
  v_old     community_profiles%ROWTYPE;
  v_adult   timestamptz;
  v_gv      integer;
  v_gat     timestamptz;
BEGIN
  IF v_uid IS NULL THEN RETURN 'signed-out'; END IF;
  v_problem := community_handle_problem(trim(p_handle), v_uid);
  IF v_problem IS NOT NULL THEN RETURN v_problem; END IF;
  IF v_avatar IS NULL THEN RETURN 'avatar'; END IF;

  SELECT * INTO v_old FROM community_profiles WHERE user_id = v_uid;
  v_adult := CASE WHEN coalesce(p_adult, false) THEN coalesce(v_old.adult_confirmed_at, now()) ELSE v_old.adult_confirmed_at END;
  IF p_guidelines IS NOT NULL AND p_guidelines = community_guidelines_version() THEN
    v_gv := p_guidelines;
    v_gat := CASE WHEN v_old.guidelines_version = p_guidelines THEN v_old.guidelines_agreed_at ELSE now() END;
  ELSE
    v_gv := v_old.guidelines_version;
    v_gat := v_old.guidelines_agreed_at;
  END IF;

  IF coalesce(p_live, false) THEN
    IF v_old.hidden_at IS NOT NULL THEN RETURN 'hidden'; END IF;
    IF v_adult IS NULL THEN RETURN 'not-adult'; END IF;
    IF v_gv IS DISTINCT FROM community_guidelines_version() THEN RETURN 'guidelines'; END IF;
  END IF;

  INSERT INTO community_profiles AS p (
    user_id, handle, avatar, live,
    show_exams, show_city, show_path, show_streak, show_replies, show_groups,
    exam_key, sitting, city, path, streak,
    adult_confirmed_at, guidelines_version, guidelines_agreed_at, updated_at
  ) VALUES (
    v_uid, trim(p_handle), v_avatar, coalesce(p_live, false),
    coalesce((p_show->>'exams')::boolean, true), coalesce((p_show->>'city')::boolean, false),
    coalesce((p_show->>'path')::boolean, false), coalesce((p_show->>'streak')::boolean, false),
    coalesce((p_show->>'replies')::boolean, false), coalesce((p_show->>'groups')::boolean, false),
    left(p_exam_key, 24), left(p_sitting, 40), left(p_city, 80),
    CASE WHEN jsonb_typeof(p_path) = 'array' AND jsonb_array_length(p_path) <= 40 THEN p_path ELSE '[]'::jsonb END,
    CASE WHEN p_streak >= 0 THEN p_streak END,
    v_adult, v_gv, v_gat, now()
  )
  ON CONFLICT (user_id) DO UPDATE SET
    handle = EXCLUDED.handle, avatar = EXCLUDED.avatar, live = EXCLUDED.live,
    show_exams = EXCLUDED.show_exams, show_city = EXCLUDED.show_city, show_path = EXCLUDED.show_path,
    show_streak = EXCLUDED.show_streak, show_replies = EXCLUDED.show_replies, show_groups = EXCLUDED.show_groups,
    exam_key = EXCLUDED.exam_key, sitting = EXCLUDED.sitting, city = EXCLUDED.city,
    path = EXCLUDED.path, streak = EXCLUDED.streak,
    adult_confirmed_at = EXCLUDED.adult_confirmed_at, guidelines_version = EXCLUDED.guidelines_version,
    guidelines_agreed_at = EXCLUDED.guidelines_agreed_at, updated_at = now();
  RETURN 'saved';
END
$$;
REVOKE ALL ON FUNCTION save_community_profile(text, jsonb, jsonb, text, text, text, jsonb, integer, boolean, boolean, integer) FROM PUBLIC, anon;

-- Pause: off for everyone at once. Nothing else changes.
CREATE OR REPLACE FUNCTION pause_community_profile() RETURNS void
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  UPDATE community_profiles SET live = false, updated_at = now() WHERE user_id = auth.uid()
$$;
REVOKE ALL ON FUNCTION pause_community_profile() FROM PUBLIC, anon;

-- Delete the profile and the follows to and from it. Replies and group follows stay
-- (they are the reader's own, and private without a live profile).
CREATE OR REPLACE FUNCTION delete_community_profile() RETURNS void
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  DELETE FROM community_reader_follows WHERE follower = auth.uid() OR followee = auth.uid();
  DELETE FROM community_profiles WHERE user_id = auth.uid();
$$;
REVOKE ALL ON FUNCTION delete_community_profile() FROM PUBLIC, anon;

-- ---------------------------------------------------------------- reading other readers

-- Live readers on one exam, newest first, the viewer's own sitting first.
CREATE OR REPLACE FUNCTION community_people(p_exam text, p_sitting text DEFAULT NULL)
RETURNS TABLE (handle text, avatar jsonb, sitting text, city text, path jsonb, streak integer, followed boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.handle, p.avatar, p.sitting,
         CASE WHEN p.show_city THEN p.city END,
         CASE WHEN p.show_path THEN p.path ELSE '[]'::jsonb END,
         CASE WHEN p.show_streak THEN p.streak END,
         EXISTS (SELECT 1 FROM community_reader_follows f WHERE f.follower = auth.uid() AND f.followee = p.user_id)
  FROM community_profiles p
  WHERE auth.uid() IS NOT NULL
    AND p.user_id <> auth.uid()
    AND p.show_exams AND p.exam_key = p_exam
    AND community_visible(auth.uid(), p.user_id)
  ORDER BY (p.sitting IS NOT DISTINCT FROM p_sitting) DESC, p.updated_at DESC
  LIMIT 200
$$;
REVOKE ALL ON FUNCTION community_people(text, text) FROM PUBLIC, anon;

-- One reader's profile, as far as they show it. The viewer's own is always returned.
CREATE OR REPLACE FUNCTION community_profile(p_handle text)
RETURNS TABLE (handle text, avatar jsonb, exam_key text, sitting text, city text, path jsonb, streak integer,
               groups text[], going text[], followed boolean, is_self boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.handle, p.avatar,
         CASE WHEN p.show_exams THEN p.exam_key END,
         CASE WHEN p.show_exams THEN p.sitting END,
         CASE WHEN p.show_city THEN p.city END,
         CASE WHEN p.show_path THEN p.path ELSE '[]'::jsonb END,
         CASE WHEN p.show_streak THEN p.streak END,
         CASE WHEN p.show_groups THEN (SELECT coalesce(array_agg(g.group_id ORDER BY g.created_at), '{}') FROM community_group_follows g WHERE g.user_id = p.user_id) ELSE '{}' END,
         CASE WHEN p.show_replies THEN (SELECT coalesce(array_agg(r.event_id ORDER BY r.event_id), '{}') FROM community_rsvps r WHERE r.user_id = p.user_id AND r.reply = 'going') ELSE '{}' END,
         EXISTS (SELECT 1 FROM community_reader_follows f WHERE f.follower = auth.uid() AND f.followee = p.user_id),
         p.user_id = auth.uid()
  FROM community_profiles p
  WHERE auth.uid() IS NOT NULL
    AND lower(p.handle) = lower(trim(p_handle))
    AND (p.user_id = auth.uid() OR community_visible(auth.uid(), p.user_id))
$$;
REVOKE ALL ON FUNCTION community_profile(text) FROM PUBLIC, anon;

-- The readers going to each event, from three up: how many, and the first five's faces.
CREATE OR REPLACE FUNCTION community_event_readers(p_ids text[])
RETURNS TABLE (event_id text, readers integer, faces jsonb)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH shown AS (
    SELECT r.event_id, p.handle, p.avatar, p.updated_at
    FROM community_rsvps r JOIN community_profiles p ON p.user_id = r.user_id
    WHERE auth.uid() IS NOT NULL AND r.event_id = ANY (p_ids) AND r.reply = 'going'
      AND p.show_replies
      AND (p.user_id = auth.uid() OR community_visible(auth.uid(), p.user_id))
      AND p.live AND p.hidden_at IS NULL
  )
  SELECT s.event_id, count(*)::integer,
         (SELECT jsonb_agg(jsonb_build_object('handle', x.handle, 'avatar', x.avatar))
          FROM (SELECT handle, avatar FROM shown y WHERE y.event_id = s.event_id ORDER BY y.updated_at DESC LIMIT 5) x)
  FROM shown s GROUP BY s.event_id HAVING count(*) >= 3
$$;
REVOKE ALL ON FUNCTION community_event_readers(text[]) FROM PUBLIC, anon;

-- The same for the readers who follow each group.
CREATE OR REPLACE FUNCTION community_group_readers(p_ids text[])
RETURNS TABLE (group_id text, readers integer, faces jsonb)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH shown AS (
    SELECT g.group_id, p.handle, p.avatar, g.created_at
    FROM community_group_follows g JOIN community_profiles p ON p.user_id = g.user_id
    WHERE auth.uid() IS NOT NULL AND g.group_id = ANY (p_ids)
      AND p.show_groups
      AND (p.user_id = auth.uid() OR community_visible(auth.uid(), p.user_id))
      AND p.live AND p.hidden_at IS NULL
  )
  SELECT s.group_id, count(*)::integer,
         (SELECT jsonb_agg(jsonb_build_object('handle', x.handle, 'avatar', x.avatar))
          FROM (SELECT handle, avatar FROM shown y WHERE y.group_id = s.group_id ORDER BY y.created_at DESC LIMIT 5) x)
  FROM shown s GROUP BY s.group_id HAVING count(*) >= 3
$$;
REVOKE ALL ON FUNCTION community_group_readers(text[]) FROM PUBLIC, anon;

-- ---------------------------------------------------------------- follow, block, report

CREATE OR REPLACE FUNCTION follow_community_reader(p_handle text, p_on boolean) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_target uuid := community_user_by_handle(p_handle);
BEGIN
  IF auth.uid() IS NULL OR v_target IS NULL OR v_target = auth.uid() THEN RETURN false; END IF;
  IF p_on THEN
    IF NOT community_visible(auth.uid(), v_target) THEN RETURN false; END IF;
    INSERT INTO community_reader_follows (follower, followee) VALUES (auth.uid(), v_target) ON CONFLICT DO NOTHING;
  ELSE
    DELETE FROM community_reader_follows WHERE follower = auth.uid() AND followee = v_target;
  END IF;
  RETURN true;
END
$$;
REVOKE ALL ON FUNCTION follow_community_reader(text, boolean) FROM PUBLIC, anon;

-- Block (or unblock) a reader by handle. A block removes the follows both ways.
CREATE OR REPLACE FUNCTION block_community_reader(p_handle text, p_on boolean) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_target uuid := community_user_by_handle(p_handle);
BEGIN
  IF auth.uid() IS NULL OR v_target IS NULL OR v_target = auth.uid() THEN RETURN false; END IF;
  IF p_on THEN
    INSERT INTO community_blocks (blocker, blocked) VALUES (auth.uid(), v_target) ON CONFLICT DO NOTHING;
    DELETE FROM community_reader_follows
      WHERE (follower = auth.uid() AND followee = v_target) OR (follower = v_target AND followee = auth.uid());
  ELSE
    DELETE FROM community_blocks WHERE blocker = auth.uid() AND blocked = v_target;
  END IF;
  RETURN true;
END
$$;
REVOKE ALL ON FUNCTION block_community_reader(text, boolean) FROM PUBLIC, anon;

-- The handles the viewer has blocked, to undo one from Settings.
CREATE OR REPLACE FUNCTION community_blocked_handles() RETURNS SETOF text
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.handle FROM community_blocks b JOIN community_profiles p ON p.user_id = b.blocked
  WHERE b.blocker = auth.uid() ORDER BY b.created_at DESC
$$;
REVOKE ALL ON FUNCTION community_blocked_handles() FROM PUBLIC, anon;

-- Report a profile: 'sent', 'limit' (20 a day), 'unknown' or 'signed-out'.
CREATE OR REPLACE FUNCTION report_community_reader(p_handle text, p_rule integer, p_note text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_target uuid := community_user_by_handle(p_handle);
BEGIN
  IF auth.uid() IS NULL THEN RETURN 'signed-out'; END IF;
  IF v_target IS NULL OR v_target = auth.uid() OR p_rule IS NULL OR p_rule NOT BETWEEN 1 AND 8 THEN RETURN 'unknown'; END IF;
  IF (SELECT count(*) FROM community_reports WHERE reporter = auth.uid() AND created_at > now() - interval '1 day') >= 20 THEN
    RETURN 'limit';
  END IF;
  INSERT INTO community_reports (kind, reporter, target, target_handle, rule, note)
  SELECT 'report', auth.uid(), v_target, p.handle, p_rule, left(coalesce(p_note, ''), 1000)
  FROM community_profiles p WHERE p.user_id = v_target;
  RETURN 'sent';
END
$$;
REVOKE ALL ON FUNCTION report_community_reader(text, integer, text) FROM PUBLIC, anon;

-- A hidden reader asks for another look: one open request at a time.
CREATE OR REPLACE FUNCTION request_community_review(p_note text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_p community_profiles%ROWTYPE;
BEGIN
  SELECT * INTO v_p FROM community_profiles WHERE user_id = auth.uid();
  IF NOT FOUND OR v_p.hidden_at IS NULL THEN RETURN 'not-hidden'; END IF;
  IF EXISTS (SELECT 1 FROM community_reports WHERE reporter = auth.uid() AND kind = 'review' AND status = 'open') THEN
    RETURN 'already';
  END IF;
  INSERT INTO community_reports (kind, reporter, target, target_handle, note)
  VALUES ('review', auth.uid(), auth.uid(), v_p.handle, left(coalesce(p_note, ''), 1000));
  RETURN 'sent';
END
$$;
REVOKE ALL ON FUNCTION request_community_review(text) FROM PUBLIC, anon;

-- ---------------------------------------------------------------- the moderator's side

-- Open reports and review requests, oldest first, with the profile they are about.
CREATE OR REPLACE FUNCTION community_mod_queue()
RETURNS TABLE (report_id bigint, kind text, created_at timestamptz, rule smallint, note text,
               reporter_handle text, target_handle text, avatar jsonb, live boolean, hidden boolean, hidden_rule smallint,
               reports_on_target integer)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT is_community_moderator() THEN RAISE EXCEPTION 'not a moderator'; END IF;
  RETURN QUERY
  SELECT r.id, r.kind, r.created_at, r.rule, r.note,
         (SELECT handle FROM community_profiles WHERE user_id = r.reporter),
         coalesce(p.handle, r.target_handle), p.avatar, coalesce(p.live, false), p.hidden_at IS NOT NULL, p.hidden_rule,
         (SELECT count(*)::integer FROM community_reports x WHERE x.target = r.target AND x.kind = 'report')
  FROM community_reports r LEFT JOIN community_profiles p ON p.user_id = r.target
  WHERE r.status = 'open'
  ORDER BY r.created_at;
END
$$;

-- Hidden profiles, to restore one.
CREATE OR REPLACE FUNCTION community_hidden_profiles()
RETURNS TABLE (handle text, avatar jsonb, hidden_at timestamptz, hidden_rule smallint)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT is_community_moderator() THEN RAISE EXCEPTION 'not a moderator'; END IF;
  RETURN QUERY SELECT p.handle, p.avatar, p.hidden_at, p.hidden_rule FROM community_profiles p
  WHERE p.hidden_at IS NOT NULL ORDER BY p.hidden_at DESC;
END
$$;

-- One moderation action, logged. 'hide' takes the profile down (and off live) under a
-- rule; 'restore' lifts that; 'clear-handle' replaces a handle that breaks the rules
-- with a plain one and takes the profile off live; 'dismiss' closes the report alone.
-- Every action closes the report it names.
CREATE OR REPLACE FUNCTION moderate_community(p_handle text, p_action text, p_rule integer, p_report bigint, p_note text)
RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_target uuid;
BEGIN
  IF NOT is_community_moderator() THEN RAISE EXCEPTION 'not a moderator'; END IF;
  IF p_action NOT IN ('hide', 'restore', 'clear-handle', 'dismiss') THEN RETURN 'unknown-action'; END IF;
  v_target := coalesce(community_user_by_handle(p_handle), (SELECT target FROM community_reports WHERE id = p_report));
  IF p_action = 'hide' THEN
    IF p_rule IS NULL OR p_rule NOT BETWEEN 1 AND 8 THEN RETURN 'rule-needed'; END IF;
    UPDATE community_profiles SET hidden_at = now(), hidden_rule = p_rule, live = false, updated_at = now() WHERE user_id = v_target;
  ELSIF p_action = 'restore' THEN
    UPDATE community_profiles SET hidden_at = NULL, hidden_rule = NULL, updated_at = now() WHERE user_id = v_target;
  ELSIF p_action = 'clear-handle' THEN
    UPDATE community_profiles SET handle = 'reader_' || substr(md5(user_id::text), 1, 8), live = false, updated_at = now()
    WHERE user_id = v_target;
  END IF;
  IF p_report IS NOT NULL THEN
    UPDATE community_reports SET status = 'closed' WHERE id = p_report;
  END IF;
  INSERT INTO community_mod_actions (moderator, target, report_id, action, rule, note)
  VALUES (auth.uid(), v_target, p_report, p_action, CASE WHEN p_rule BETWEEN 1 AND 8 THEN p_rule END, left(coalesce(p_note, ''), 1000));
  RETURN 'done';
END
$$;
REVOKE ALL ON FUNCTION community_mod_queue() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION community_hidden_profiles() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION moderate_community(text, text, integer, bigint, text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION community_handle_problem(text, uuid) FROM PUBLIC, anon;
