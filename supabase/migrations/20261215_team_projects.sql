-- Team projects (docs/team-projects.md): student teams working a partner's
-- real project inside Apply. Program → cohort → project, each project's brief
-- as JSONB (quiz/src/lib/teamProjects.ts reads it), and the team's own state.
--
-- Two rules hold the design up, and every policy below serves them:
--   1. A cohort is invisible to anyone without a membership in it. Briefs name
--      partner staff and are unsigned partner documents, so nothing here is
--      readable by an account that hasn't joined.
--   2. Partner data never lands here. A data source is a name and a status,
--      and a deliverable is a link. The one place files are kept is the team's
--      code workspace (team_files): scripts, notes and data imported from a
--      public source, which the app files under public/<source>/ and logs in
--      public/SOURCES.md (quiz/src/lib/teamWorkspace.ts). The import dialog
--      never offers a shared-agreement or City source.
--
-- The authored content (programs, cohorts, projects) is written only by the
-- service role, from a seed file kept outside the public repository
-- (quiz/scripts/team-seed.mjs). Students join with an invite code
-- (redeem_team_invite); the lead mentor then assigns them to a project.

-- ---------------------------------------------------------------------------
-- Authored content

CREATE TABLE IF NOT EXISTS team_programs (
  id          text PRIMARY KEY,
  name        text NOT NULL,
  full_name   text NOT NULL DEFAULT '',
  host        text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS team_cohorts (
  id                text PRIMARY KEY,
  program_id        text NOT NULL REFERENCES team_programs(id) ON DELETE CASCADE,
  term              text NOT NULL,
  starts_on         date NOT NULL,
  ends_on           date NOT NULL,
  team_size         text,
  hours_per_student integer,
  -- [{ id, date, title, reviews?, attendees?, week?, tentative? }]
  milestones        jsonb NOT NULL DEFAULT '[]'::jsonb,
  CONSTRAINT team_cohorts_dates CHECK (ends_on >= starts_on)
);

CREATE TABLE IF NOT EXISTS team_projects (
  id            text PRIMARY KEY,
  cohort_id     text NOT NULL REFERENCES team_cohorts(id) ON DELETE CASCADE,
  title         text NOT NULL,
  partner       text NOT NULL DEFAULT '',
  -- 'restricted': another team never sees its deliverable links.
  release_level text NOT NULL DEFAULT 'partner-review',
  sort          integer NOT NULL DEFAULT 0,
  brief         jsonb NOT NULL,
  CONSTRAINT team_projects_release CHECK (release_level IN ('partner-review', 'restricted'))
);

-- ---------------------------------------------------------------------------
-- Who is in a cohort

CREATE TABLE IF NOT EXISTS team_memberships (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  cohort_id       text NOT NULL REFERENCES team_cohorts(id) ON DELETE CASCADE,
  -- Null for a cohort-wide role, and for a student not yet assigned.
  project_id      text REFERENCES team_projects(id) ON DELETE SET NULL,
  role            text NOT NULL,
  is_project_lead boolean NOT NULL DEFAULT false,
  is_data_lead    boolean NOT NULL DEFAULT false,
  -- The name teammates see, taken from the account when it joins.
  display_name    text NOT NULL DEFAULT '',
  created_at      timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT team_memberships_role CHECK (role IN ('student', 'team-mentor', 'lead-mentor', 'faculty-lead', 'program-admin')),
  CONSTRAINT team_memberships_leads CHECK ((NOT is_project_lead AND NOT is_data_lead) OR role = 'student'),
  UNIQUE (user_id, cohort_id, role)
);

CREATE INDEX IF NOT EXISTS team_memberships_user ON team_memberships(user_id);
CREATE INDEX IF NOT EXISTS team_memberships_cohort ON team_memberships(cohort_id);

CREATE TABLE IF NOT EXISTS team_invites (
  code       text PRIMARY KEY,
  cohort_id  text NOT NULL REFERENCES team_cohorts(id) ON DELETE CASCADE,
  role       text NOT NULL DEFAULT 'student',
  expires_at timestamptz NOT NULL,
  uses_left  integer NOT NULL DEFAULT 1,
  CONSTRAINT team_invites_role CHECK (role IN ('student', 'team-mentor', 'faculty-lead')),
  CONSTRAINT team_invites_uses CHECK (uses_left >= 0),
  CONSTRAINT team_invites_code CHECK (char_length(code) BETWEEN 6 AND 40)
);

-- ---------------------------------------------------------------------------
-- The team's state

CREATE TABLE IF NOT EXISTS team_task_state (
  project_id text NOT NULL REFERENCES team_projects(id) ON DELETE CASCADE,
  -- A task id from the brief: stable once a cohort starts.
  task_id    text NOT NULL,
  status     text NOT NULL DEFAULT 'not-started',
  assignees  text[] NOT NULL DEFAULT '{}',
  updated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (project_id, task_id),
  CONSTRAINT team_task_status CHECK (status IN ('not-started', 'in-progress', 'done', 'dropped'))
);

CREATE TABLE IF NOT EXISTS team_milestone_state (
  project_id   text NOT NULL REFERENCES team_projects(id) ON DELETE CASCADE,
  milestone_id text NOT NULL,
  status       text NOT NULL DEFAULT 'upcoming',
  notes_url    text,
  PRIMARY KEY (project_id, milestone_id),
  CONSTRAINT team_milestone_status CHECK (status IN ('upcoming', 'ready', 'reviewed'))
);

CREATE TABLE IF NOT EXISTS team_updates (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id text NOT NULL REFERENCES team_projects(id) ON DELETE CASCADE,
  author_id  uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  author     text NOT NULL DEFAULT '',
  week_of    date NOT NULL,
  done       text NOT NULL DEFAULT '',
  next       text NOT NULL DEFAULT '',
  blockers   text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT team_updates_length CHECK (char_length(done) + char_length(next) + char_length(blockers) <= 4000)
);

CREATE TABLE IF NOT EXISTS team_deliverables (
  project_id        text NOT NULL REFERENCES team_projects(id) ON DELETE CASCADE,
  deliverable_id    text NOT NULL,
  -- A link (GitHub, Drive, OneDrive). Never a file.
  url               text,
  status            text NOT NULL DEFAULT 'draft',
  partner_review_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  partner_review_at timestamptz,
  PRIMARY KEY (project_id, deliverable_id),
  CONSTRAINT team_deliverable_status CHECK (status IN ('draft', 'mentor-reviewed', 'partner-reviewed', 'releasable')),
  CONSTRAINT team_deliverable_url CHECK (url IS NULL OR url ~ '^https://')
);

CREATE TABLE IF NOT EXISTS team_data_requests (
  project_id   text NOT NULL REFERENCES team_projects(id) ON DELETE CASCADE,
  source_id    text NOT NULL,
  status       text NOT NULL DEFAULT 'requested',
  requested_on date,
  received_on  date,
  deleted_on   date,
  PRIMARY KEY (project_id, source_id),
  CONSTRAINT team_data_status CHECK (status IN ('requested', 'received', 'deleted'))
);

-- ---------------------------------------------------------------------------
-- The rules, as functions the policies call. SECURITY DEFINER so a policy on
-- team_memberships can ask about team_memberships without recursing.

CREATE OR REPLACE FUNCTION team_is_member(p_cohort text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM team_memberships WHERE user_id = auth.uid() AND cohort_id = p_cohort)
$$;

CREATE OR REPLACE FUNCTION team_is_cohort_admin(p_cohort text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM team_memberships
    WHERE user_id = auth.uid() AND cohort_id = p_cohort AND role IN ('lead-mentor', 'program-admin')
  )
$$;

CREATE OR REPLACE FUNCTION team_project_cohort(p_project text) RETURNS text
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT cohort_id FROM team_projects WHERE id = p_project
$$;

-- Its own students and team mentors, and the cohort's lead mentor and program
-- admins (lib/teamProjects.ts canEditProject is the same rule).
CREATE OR REPLACE FUNCTION team_can_edit_project(p_project text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM team_memberships m
    WHERE m.user_id = auth.uid()
      AND m.cohort_id = team_project_cohort(p_project)
      AND (m.role IN ('lead-mentor', 'program-admin')
           OR (m.role IN ('student', 'team-mentor') AND m.project_id = p_project))
  )
$$;

-- A restricted project's deliverable links are for its own team and the
-- cohort-wide roles; any other project's are for the whole cohort.
CREATE OR REPLACE FUNCTION team_can_see_deliverables(p_project text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE
    WHEN (SELECT release_level FROM team_projects WHERE id = p_project) = 'restricted' THEN EXISTS (
      SELECT 1 FROM team_memberships m
      WHERE m.user_id = auth.uid()
        AND m.cohort_id = team_project_cohort(p_project)
        AND (m.project_id = p_project OR m.role IN ('lead-mentor', 'faculty-lead', 'program-admin'))
    )
    ELSE team_is_member(team_project_cohort(p_project))
  END
$$;

-- ---------------------------------------------------------------------------
-- Row-level security. Every table on; no policy means no access.

ALTER TABLE team_programs        ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_cohorts         ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_projects        ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_memberships     ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_invites         ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_task_state      ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_milestone_state ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_updates         ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_deliverables    ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_data_requests   ENABLE ROW LEVEL SECURITY;

-- Authored content: read by members, written by the service role only.
DROP POLICY IF EXISTS "members read programs" ON team_programs;
CREATE POLICY "members read programs" ON team_programs FOR SELECT
  USING (EXISTS (SELECT 1 FROM team_cohorts c WHERE c.program_id = team_programs.id AND team_is_member(c.id)));

DROP POLICY IF EXISTS "members read cohorts" ON team_cohorts;
CREATE POLICY "members read cohorts" ON team_cohorts FOR SELECT USING (team_is_member(id));

DROP POLICY IF EXISTS "members read projects" ON team_projects;
CREATE POLICY "members read projects" ON team_projects FOR SELECT USING (team_is_member(cohort_id));

-- Memberships: the cohort sees who is in it; the lead mentor and program
-- admins assign projects and lead flags, and remove members. Joining is
-- redeem_team_invite, never a direct insert.
DROP POLICY IF EXISTS "members read memberships" ON team_memberships;
CREATE POLICY "members read memberships" ON team_memberships FOR SELECT USING (team_is_member(cohort_id));

DROP POLICY IF EXISTS "admins update memberships" ON team_memberships;
CREATE POLICY "admins update memberships" ON team_memberships FOR UPDATE
  USING (team_is_cohort_admin(cohort_id)) WITH CHECK (team_is_cohort_admin(cohort_id));

DROP POLICY IF EXISTS "admins delete memberships" ON team_memberships;
CREATE POLICY "admins delete memberships" ON team_memberships FOR DELETE USING (team_is_cohort_admin(cohort_id));

-- Invites: read and written by the cohort's admins.
DROP POLICY IF EXISTS "admins manage invites" ON team_invites;
CREATE POLICY "admins manage invites" ON team_invites FOR ALL
  USING (team_is_cohort_admin(cohort_id)) WITH CHECK (team_is_cohort_admin(cohort_id));

-- The team's state: read by the cohort, written by those who can edit the project.
DROP POLICY IF EXISTS "members read task state" ON team_task_state;
CREATE POLICY "members read task state" ON team_task_state FOR SELECT USING (team_is_member(team_project_cohort(project_id)));
DROP POLICY IF EXISTS "editors write task state" ON team_task_state;
CREATE POLICY "editors write task state" ON team_task_state FOR ALL
  USING (team_can_edit_project(project_id)) WITH CHECK (team_can_edit_project(project_id));

DROP POLICY IF EXISTS "members read milestone state" ON team_milestone_state;
CREATE POLICY "members read milestone state" ON team_milestone_state FOR SELECT USING (team_is_member(team_project_cohort(project_id)));
DROP POLICY IF EXISTS "editors write milestone state" ON team_milestone_state;
CREATE POLICY "editors write milestone state" ON team_milestone_state FOR ALL
  USING (team_can_edit_project(project_id)) WITH CHECK (team_can_edit_project(project_id));

DROP POLICY IF EXISTS "members read updates" ON team_updates;
CREATE POLICY "members read updates" ON team_updates FOR SELECT USING (team_is_member(team_project_cohort(project_id)));
DROP POLICY IF EXISTS "editors post updates" ON team_updates;
CREATE POLICY "editors post updates" ON team_updates FOR INSERT
  WITH CHECK (team_can_edit_project(project_id) AND author_id = auth.uid());
DROP POLICY IF EXISTS "authors edit updates" ON team_updates;
CREATE POLICY "authors edit updates" ON team_updates FOR UPDATE
  USING (author_id = auth.uid() AND team_can_edit_project(project_id))
  WITH CHECK (author_id = auth.uid() AND team_can_edit_project(project_id));

DROP POLICY IF EXISTS "members read deliverables" ON team_deliverables;
CREATE POLICY "members read deliverables" ON team_deliverables FOR SELECT USING (team_can_see_deliverables(project_id));
DROP POLICY IF EXISTS "editors write deliverables" ON team_deliverables;
CREATE POLICY "editors write deliverables" ON team_deliverables FOR ALL
  USING (team_can_edit_project(project_id)) WITH CHECK (team_can_edit_project(project_id));

DROP POLICY IF EXISTS "members read data requests" ON team_data_requests;
CREATE POLICY "members read data requests" ON team_data_requests FOR SELECT USING (team_is_member(team_project_cohort(project_id)));
DROP POLICY IF EXISTS "editors write data requests" ON team_data_requests;
CREATE POLICY "editors write data requests" ON team_data_requests FOR ALL
  USING (team_can_edit_project(project_id)) WITH CHECK (team_can_edit_project(project_id));

-- Review comes before release: only the cohort's lead mentor or a program
-- admin moves a deliverable to partner reviewed or releasable, and that
-- records who did it and when.
CREATE OR REPLACE FUNCTION team_deliverables_guard() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NEW.status IN ('partner-reviewed', 'releasable')
     AND (TG_OP = 'INSERT' OR OLD.status IS DISTINCT FROM NEW.status) THEN
    IF auth.uid() IS NOT NULL AND NOT team_is_cohort_admin(team_project_cohort(NEW.project_id)) THEN
      RAISE EXCEPTION 'Only the lead mentor records a partner review.';
    END IF;
    NEW.partner_review_by := auth.uid();
    NEW.partner_review_at := now();
  END IF;
  RETURN NEW;
END
$$;

DROP TRIGGER IF EXISTS team_deliverables_guard ON team_deliverables;
CREATE TRIGGER team_deliverables_guard BEFORE INSERT OR UPDATE ON team_deliverables
  FOR EACH ROW EXECUTE FUNCTION team_deliverables_guard();

-- ---------------------------------------------------------------------------
-- Joining: an invite code makes the account a member of the code's cohort,
-- in the code's role, with no project yet. Returns the cohort id, or null for
-- a code that is unknown, used up or expired (the same answer for each, so a
-- code can't be probed).

CREATE OR REPLACE FUNCTION redeem_team_invite(p_code text) RETURNS text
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

  SELECT coalesce(nullif(raw_user_meta_data->>'display_name', ''), split_part(email, '@', 1))
    INTO v_name FROM auth.users WHERE id = auth.uid();

  INSERT INTO team_memberships (user_id, cohort_id, role, display_name)
  VALUES (auth.uid(), v_invite.cohort_id, v_invite.role, coalesce(v_name, ''))
  ON CONFLICT (user_id, cohort_id, role) DO NOTHING;

  IF FOUND THEN
    UPDATE team_invites SET uses_left = uses_left - 1 WHERE code = v_invite.code;
  END IF;
  RETURN v_invite.cohort_id;
END
$$;

REVOKE ALL ON FUNCTION redeem_team_invite(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION redeem_team_invite(text) TO authenticated;

-- ---------------------------------------------------------------------------
-- The team's code workspace: one shared set of files per project, synced the
-- way a PCPA attempt's are (quiz/src/lib/project/projectSync.ts: last writer
-- wins per file, deletions as tombstones). Read and written by those who can
-- edit the project; read by the cohort's faculty leads. Other teams never see
-- it.

CREATE TABLE IF NOT EXISTS team_files (
  project_id  text NOT NULL REFERENCES team_projects(id) ON DELETE CASCADE,
  path        text NOT NULL CHECK (length(path) BETWEEN 1 AND 300 AND path NOT LIKE 'data/%' AND path NOT LIKE '/%' AND position('..' in path) = 0),
  content     text CHECK (content IS NULL OR length(content) <= 2000000),
  encoding    text NOT NULL DEFAULT 'text' CHECK (encoding IN ('text', 'base64')),
  read_only   boolean NOT NULL DEFAULT false,
  size        integer NOT NULL DEFAULT 0,
  deleted     boolean NOT NULL DEFAULT false,
  updated_at  timestamptz NOT NULL DEFAULT now(),
  updated_by  uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  PRIMARY KEY (project_id, path)
);

CREATE OR REPLACE FUNCTION team_can_read_files(p_project text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT team_can_edit_project(p_project) OR EXISTS (
    SELECT 1 FROM team_memberships m
    WHERE m.user_id = auth.uid()
      AND m.cohort_id = team_project_cohort(p_project)
      AND m.role = 'faculty-lead'
  )
$$;

ALTER TABLE team_files ENABLE ROW LEVEL SECURITY;

CREATE POLICY team_files_read ON team_files FOR SELECT
  USING (team_can_read_files(project_id));
CREATE POLICY team_files_insert ON team_files FOR INSERT
  WITH CHECK (team_can_edit_project(project_id) AND updated_by = auth.uid());
CREATE POLICY team_files_update ON team_files FOR UPDATE
  USING (team_can_edit_project(project_id))
  WITH CHECK (team_can_edit_project(project_id) AND updated_by = auth.uid());
