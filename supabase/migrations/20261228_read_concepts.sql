-- Read marks: the concepts whose page the reader has marked read by getting
-- its Comprehension Check right (lib/comprehensionQuestions.ts). One row per
-- concept; lib/readConceptSync.ts is the client half.
--
-- A read mark is only ever added, so two devices converge by union: the client
-- upserts what it has and reads back the rest. Like user_collected_cards, the
-- client owns its rows under RLS; nothing here is spendable.
--
-- `concept_key` is the concept name lowercased, the identity the client compares
-- by; `concept_name` carries the display spelling.

CREATE TABLE IF NOT EXISTS user_read_concepts (
  user_id      uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  concept_key  text        NOT NULL,                    -- lower(concept_name)
  concept_name text        NOT NULL,                    -- display spelling
  read_at      timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, concept_key)
);

ALTER TABLE user_read_concepts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "users can manage their own read marks" ON user_read_concepts;
CREATE POLICY "users can manage their own read marks"
  ON user_read_concepts FOR ALL
  USING  (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
