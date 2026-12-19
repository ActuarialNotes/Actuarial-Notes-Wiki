-- Community Projects: who someone joins as, and how to reach them
-- (docs/team-projects.md, "Joining" and "Contact details").
--
-- 1. A new cohort-wide role, the steering committee: volunteers who read every
--    project's progress and deliverables and change nothing (no edit rule names
--    them, so team_can_edit_project already refuses them).
-- 2. An invite may be a volunteer's: whoever redeems it says whether they are a
--    mentor or on the steering committee. A student's code admits a student
--    only, and a volunteer's code a volunteer only, so choosing a role on the
--    join screen never gives more than the code allows.
-- 3. Each membership carries the contact details its member chose to give the
--    cohort (email, phone, a link). Memberships are already read only by the
--    cohort; the details are written only through set_team_contact, which
--    touches the caller's own rows and nothing else on them.

-- ---------------------------------------------------------------------------
-- The roles

ALTER TABLE team_memberships DROP CONSTRAINT IF EXISTS team_memberships_role;
ALTER TABLE team_memberships ADD CONSTRAINT team_memberships_role
  CHECK (role IN ('student', 'team-mentor', 'lead-mentor', 'faculty-lead', 'program-admin', 'steering-committee'));

ALTER TABLE team_invites DROP CONSTRAINT IF EXISTS team_invites_role;
ALTER TABLE team_invites ADD CONSTRAINT team_invites_role
  CHECK (role IN ('student', 'team-mentor', 'faculty-lead', 'steering-committee', 'volunteer'));

-- The steering committee reads a restricted project's deliverables, as the
-- cohort's other overseers do.
CREATE OR REPLACE FUNCTION team_can_see_deliverables(p_project text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE
    WHEN (SELECT release_level FROM team_projects WHERE id = p_project) = 'restricted' THEN EXISTS (
      SELECT 1 FROM team_memberships m
      WHERE m.user_id = auth.uid()
        AND m.cohort_id = team_project_cohort(p_project)
        AND (m.project_id = p_project OR m.role IN ('lead-mentor', 'faculty-lead', 'program-admin', 'steering-committee'))
    )
    ELSE team_is_member(team_project_cohort(p_project))
  END
$$;

-- ---------------------------------------------------------------------------
-- Contact details

ALTER TABLE team_memberships ADD COLUMN IF NOT EXISTS contact_email text;
ALTER TABLE team_memberships ADD COLUMN IF NOT EXISTS contact_phone text;
ALTER TABLE team_memberships ADD COLUMN IF NOT EXISTS contact_link  text;

ALTER TABLE team_memberships DROP CONSTRAINT IF EXISTS team_memberships_contact;
ALTER TABLE team_memberships ADD CONSTRAINT team_memberships_contact CHECK (
  (contact_email IS NULL OR (char_length(contact_email) <= 254 AND contact_email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'))
  AND (contact_phone IS NULL OR (char_length(contact_phone) <= 40 AND contact_phone ~ '^[0-9+().\s-]+$'))
  AND (contact_link IS NULL OR (char_length(contact_link) <= 300 AND contact_link ~ '^https://'))
);

-- The caller's contact details in one cohort (every membership they hold there).
-- A blank clears a field. Returns whether any membership was changed.
CREATE OR REPLACE FUNCTION set_team_contact(p_cohort text, p_email text, p_phone text, p_link text)
RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_count integer;
BEGIN
  IF auth.uid() IS NULL THEN RETURN false; END IF;
  UPDATE team_memberships SET
    contact_email = nullif(lower(trim(coalesce(p_email, ''))), ''),
    contact_phone = nullif(trim(coalesce(p_phone, '')), ''),
    contact_link  = nullif(trim(coalesce(p_link, '')), '')
  WHERE user_id = auth.uid() AND cohort_id = p_cohort;
  GET DIAGNOSTICS v_count = ROW_COUNT;
  RETURN v_count > 0;
END
$$;

REVOKE ALL ON FUNCTION set_team_contact(text, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION set_team_contact(text, text, text, text) TO authenticated;

-- ---------------------------------------------------------------------------
-- Joining as someone

-- Join with a code as the role the reader chose. Returns the cohort id, or null
-- for a code that is unknown, used up or expired (the same answer for each, so a
-- code can't be probed). A working code chosen with the wrong role is refused in
-- words, since the reader then only has to change their choice.
CREATE OR REPLACE FUNCTION redeem_team_invite(p_code text, p_role text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_invite team_invites%ROWTYPE;
  v_name   text;
BEGIN
  IF auth.uid() IS NULL THEN RETURN NULL; END IF;

  SELECT * INTO v_invite FROM team_invites
  WHERE code = upper(trim(p_code)) AND uses_left > 0 AND expires_at > now()
  FOR UPDATE;
  IF NOT FOUND THEN RETURN NULL; END IF;

  IF NOT (p_role = v_invite.role
          OR (v_invite.role = 'volunteer' AND p_role IN ('team-mentor', 'steering-committee'))) THEN
    IF v_invite.role = 'student' THEN
      RAISE EXCEPTION 'This code is for students. Choose Student, or ask your lead mentor for a volunteer''s code.';
    ELSE
      RAISE EXCEPTION 'This code is for volunteers. Choose Volunteer, or ask your lead mentor for a student''s code.';
    END IF;
  END IF;

  SELECT coalesce(nullif(raw_user_meta_data->>'display_name', ''), split_part(email, '@', 1))
    INTO v_name FROM auth.users WHERE id = auth.uid();

  INSERT INTO team_memberships (user_id, cohort_id, role, display_name)
  VALUES (auth.uid(), v_invite.cohort_id, p_role, coalesce(v_name, ''))
  ON CONFLICT (user_id, cohort_id, role) DO NOTHING;

  IF FOUND THEN
    UPDATE team_invites SET uses_left = uses_left - 1 WHERE code = v_invite.code;
  END IF;
  RETURN v_invite.cohort_id;
END
$$;

REVOKE ALL ON FUNCTION redeem_team_invite(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION redeem_team_invite(text, text) TO authenticated;

-- The one-argument form, for an app that hasn't loaded the join screen's new
-- steps: it joins as the code's own role, and a volunteer's code (which needs a
-- choice) joins nobody.
CREATE OR REPLACE FUNCTION redeem_team_invite(p_code text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_role text;
BEGIN
  SELECT role INTO v_role FROM team_invites WHERE code = upper(trim(p_code));
  IF v_role IS NULL OR v_role = 'volunteer' THEN RETURN NULL; END IF;
  RETURN redeem_team_invite(p_code, v_role);
END
$$;

REVOKE ALL ON FUNCTION redeem_team_invite(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION redeem_team_invite(text) TO authenticated;
