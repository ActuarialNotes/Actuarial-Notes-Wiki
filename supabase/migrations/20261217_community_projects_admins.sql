-- Community Projects admins (docs/team-projects.md, "Community Projects admins").
--
-- Access to Community Projects is cohort membership (20261215_team_projects.sql),
-- and every rule there already gives a cohort's program admin full rights. An
-- admin of the whole feature is therefore a program admin in every cohort: this
-- list names them by email, and their memberships are made for them, so no rule,
-- policy or screen needs a second idea of "admin".
--
--   - claim_team_admin(): called by the app when it loads (hooks/useTeamProjects.ts).
--     For an account on the list, adds a program-admin membership in each cohort
--     it isn't already one in. Does nothing for anyone else.
--   - A new cohort gives every listed admin with an account its membership at once.
--
-- The list is written by the service role only; nobody reads it from the app.

CREATE TABLE IF NOT EXISTS team_admins (
  email      text PRIMARY KEY CHECK (email = lower(email)),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE team_admins ENABLE ROW LEVEL SECURITY;
-- No policy: only the service role and the functions below read it.

INSERT INTO team_admins (email) VALUES ('jordan@actuarialnotes.com')
ON CONFLICT (email) DO NOTHING;

-- One account into every cohort as a program admin.
CREATE OR REPLACE FUNCTION team_admin_memberships(p_user uuid) RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_name  text;
  v_count integer;
BEGIN
  SELECT coalesce(nullif(raw_user_meta_data->>'display_name', ''), split_part(email, '@', 1))
    INTO v_name FROM auth.users WHERE id = p_user;

  INSERT INTO team_memberships (user_id, cohort_id, role, display_name)
  SELECT p_user, c.id, 'program-admin', coalesce(v_name, '')
  FROM team_cohorts c
  ON CONFLICT (user_id, cohort_id, role) DO NOTHING;
  GET DIAGNOSTICS v_count = ROW_COUNT;
  RETURN v_count;
END
$$;

REVOKE ALL ON FUNCTION team_admin_memberships(uuid) FROM PUBLIC;

-- The signed-in account claims its admin memberships, if it is on the list.
-- Returns whether it is an admin.
CREATE OR REPLACE FUNCTION claim_team_admin() RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_email text;
BEGIN
  IF auth.uid() IS NULL THEN RETURN false; END IF;
  SELECT lower(email) INTO v_email FROM auth.users WHERE id = auth.uid();
  IF v_email IS NULL OR NOT EXISTS (SELECT 1 FROM team_admins WHERE email = v_email) THEN
    RETURN false;
  END IF;
  PERFORM team_admin_memberships(auth.uid());
  RETURN true;
END
$$;

REVOKE ALL ON FUNCTION claim_team_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION claim_team_admin() TO authenticated;

-- A new cohort: every listed admin with an account is its program admin.
CREATE OR REPLACE FUNCTION team_cohort_admins() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO team_memberships (user_id, cohort_id, role, display_name)
  SELECT u.id, NEW.id, 'program-admin',
         coalesce(nullif(u.raw_user_meta_data->>'display_name', ''), split_part(u.email, '@', 1), '')
  FROM auth.users u
  JOIN team_admins a ON a.email = lower(u.email)
  ON CONFLICT (user_id, cohort_id, role) DO NOTHING;
  RETURN NEW;
END
$$;

DROP TRIGGER IF EXISTS team_cohort_admins ON team_cohorts;
CREATE TRIGGER team_cohort_admins AFTER INSERT ON team_cohorts
  FOR EACH ROW EXECUTE FUNCTION team_cohort_admins();

-- The cohorts that exist already.
INSERT INTO team_memberships (user_id, cohort_id, role, display_name)
SELECT u.id, c.id, 'program-admin',
       coalesce(nullif(u.raw_user_meta_data->>'display_name', ''), split_part(u.email, '@', 1), '')
FROM auth.users u
JOIN team_admins a ON a.email = lower(u.email)
CROSS JOIN team_cohorts c
ON CONFLICT (user_id, cohort_id, role) DO NOTHING;
