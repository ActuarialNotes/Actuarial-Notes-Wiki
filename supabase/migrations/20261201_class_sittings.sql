-- Class sittings: where each exam's class got to, so it can outlive its room.
--
-- A class is on demand (docs/classes.md §6.1): it runs while someone is in its
-- Realtime room, and nothing about it was stored. Since 2026-12-01 a class
-- keeps going for ten minutes after the last reader leaves, then pauses, and
-- the next reader resumes it where it stopped (§11.1). That needs the one
-- thing presence can't give: a record of the sitting when nobody is present.
--
-- One row per exam: when its sitting started, what the room voted for, the
-- holds it stood still for, and when someone was last in it. The sitting's
-- leader writes it every 20 seconds while the class runs. Nothing anyone said
-- or answered is kept (rule 7): no chat, no answers, no names.

CREATE TABLE IF NOT EXISTS class_sittings (
  exam_key   text        PRIMARY KEY,
  start      bigint      NOT NULL,
  path       jsonb       NOT NULL DEFAULT '[]'::jsonb,
  holds      jsonb       NOT NULL DEFAULT '[]'::jsonb,
  last_seen  timestamptz NOT NULL DEFAULT now(),
  updated_by uuid        REFERENCES auth.users(id) ON DELETE SET NULL,

  CONSTRAINT class_sittings_exam_length CHECK (char_length(exam_key) BETWEEN 1 AND 40),
  CONSTRAINT class_sittings_path_array CHECK (jsonb_typeof(path) = 'array'),
  CONSTRAINT class_sittings_holds_array CHECK (jsonb_typeof(holds) = 'array'),
  CONSTRAINT class_sittings_path_size CHECK (octet_length(path::text) <= 20000),
  CONSTRAINT class_sittings_holds_size CHECK (octet_length(holds::text) <= 20000)
);

ALTER TABLE class_sittings ENABLE ROW LEVEL SECURITY;

-- Anyone signed in can see where a class is (it is what the next reader joins).
DROP POLICY IF EXISTS class_sittings_read ON class_sittings;
CREATE POLICY class_sittings_read ON class_sittings
  FOR SELECT TO authenticated USING (true);

-- Anyone signed in can move it on, under their own id. The app reads every
-- field back through the same validators as the room's messages.
DROP POLICY IF EXISTS class_sittings_insert ON class_sittings;
CREATE POLICY class_sittings_insert ON class_sittings
  FOR INSERT TO authenticated WITH CHECK (updated_by = auth.uid());

DROP POLICY IF EXISTS class_sittings_update ON class_sittings;
CREATE POLICY class_sittings_update ON class_sittings
  FOR UPDATE TO authenticated USING (true) WITH CHECK (updated_by = auth.uid());
