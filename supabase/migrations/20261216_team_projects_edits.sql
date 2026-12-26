-- Team projects, Phase 2 (docs/team-projects.md): the team edits its own
-- records from the app. The tables and the "editors write" policies are
-- 20261215's; this adds the rules a write must also keep, as triggers and
-- checks, so the database still decides who can do what:
--
--   - Tasks: who changed one and when is recorded by the database, and an
--     assignee must be on the project's team.
--   - Weekly updates: one a project a week (the Monday it starts), named by
--     the author's membership, never by a name the browser sends.
--   - Deliverables: a mentor (the project's team mentor, the lead mentor or a
--     program admin) marks one mentor reviewed; a changed link after a review
--     goes back to draft unless the lead mentor changes it.
--   - Data requests: dates in order, and a status read off them.
--   - Milestones: only the cohort's lead mentor or a program admin records the
--     partner's review, or takes it back; who and when are recorded.

-- ---------------------------------------------------------------------------
-- Helpers

-- The project's own team mentor, or the cohort's lead mentor or a program admin.
CREATE OR REPLACE FUNCTION team_is_project_mentor(p_project text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT team_is_cohort_admin(team_project_cohort(p_project)) OR EXISTS (
    SELECT 1 FROM team_memberships m
    WHERE m.user_id = auth.uid()
      AND m.cohort_id = team_project_cohort(p_project)
      AND m.role = 'team-mentor'
      AND m.project_id = p_project
  )
$$;

-- ---------------------------------------------------------------------------
-- Tasks

CREATE OR REPLACE FUNCTION team_task_state_guard() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM unnest(NEW.assignees) AS a(id)
    WHERE NOT EXISTS (
      SELECT 1 FROM team_memberships m
      WHERE m.user_id::text = a.id AND m.project_id = NEW.project_id
    )
  ) THEN
    RAISE EXCEPTION 'An assignee must be on the project''s team.';
  END IF;
  NEW.updated_by := auth.uid();
  NEW.updated_at := now();
  RETURN NEW;
END
$$;

DROP TRIGGER IF EXISTS team_task_state_guard ON team_task_state;
CREATE TRIGGER team_task_state_guard BEFORE INSERT OR UPDATE ON team_task_state
  FOR EACH ROW EXECUTE FUNCTION team_task_state_guard();

-- ---------------------------------------------------------------------------
-- Weekly updates

ALTER TABLE team_updates ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

DO $$ BEGIN
  ALTER TABLE team_updates ADD CONSTRAINT team_updates_one_a_week UNIQUE (project_id, week_of);
EXCEPTION WHEN duplicate_object OR duplicate_table THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE team_updates ADD CONSTRAINT team_updates_monday CHECK (extract(isodow FROM week_of) = 1);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE OR REPLACE FUNCTION team_updates_guard() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF TG_OP = 'UPDATE' THEN
    -- An update stays where it was posted, by whom it was posted.
    NEW.project_id := OLD.project_id;
    NEW.week_of := OLD.week_of;
    NEW.author_id := OLD.author_id;
    NEW.created_at := OLD.created_at;
  END IF;
  IF NEW.author_id IS NOT NULL THEN
    SELECT m.display_name INTO NEW.author FROM team_memberships m
    WHERE m.user_id = NEW.author_id AND m.cohort_id = team_project_cohort(NEW.project_id)
    ORDER BY (m.project_id = NEW.project_id) DESC NULLS LAST
    LIMIT 1;
    NEW.author := coalesce(NEW.author, '');
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END
$$;

DROP TRIGGER IF EXISTS team_updates_guard ON team_updates;
CREATE TRIGGER team_updates_guard BEFORE INSERT OR UPDATE ON team_updates
  FOR EACH ROW EXECUTE FUNCTION team_updates_guard();

-- ---------------------------------------------------------------------------
-- Deliverables: replaces 20261215's guard with the mentor's step and the
-- link rule added.

CREATE OR REPLACE FUNCTION team_deliverables_guard() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_admin boolean := auth.uid() IS NULL OR team_is_cohort_admin(team_project_cohort(NEW.project_id));
  v_reset boolean := false;
BEGIN
  -- A new link on a reviewed deliverable is a new thing to review.
  IF TG_OP = 'UPDATE' AND NOT v_admin
     AND OLD.url IS DISTINCT FROM NEW.url AND OLD.status <> 'draft'
     AND NEW.status IS NOT DISTINCT FROM OLD.status THEN
    NEW.status := 'draft';
    v_reset := true;
  END IF;

  IF NOT v_reset AND (TG_OP = 'INSERT' OR OLD.status IS DISTINCT FROM NEW.status) THEN
    IF NEW.status IN ('partner-reviewed', 'releasable') AND NOT v_admin THEN
      RAISE EXCEPTION 'Only the lead mentor records a partner review.';
    END IF;
    IF NEW.status = 'mentor-reviewed' AND auth.uid() IS NOT NULL AND NOT team_is_project_mentor(NEW.project_id) THEN
      RAISE EXCEPTION 'Only a mentor marks a deliverable mentor reviewed.';
    END IF;
    -- Leaving a reviewed status: only the lead mentor takes a review back.
    IF TG_OP = 'UPDATE' AND OLD.status IN ('partner-reviewed', 'releasable') AND NOT v_admin THEN
      RAISE EXCEPTION 'Only the lead mentor takes back a partner review.';
    END IF;
  END IF;

  IF NEW.status IN ('partner-reviewed', 'releasable') THEN
    IF TG_OP = 'INSERT' OR OLD.status NOT IN ('partner-reviewed', 'releasable') THEN
      NEW.partner_review_by := auth.uid();
      NEW.partner_review_at := now();
    ELSE
      NEW.partner_review_by := OLD.partner_review_by;
      NEW.partner_review_at := OLD.partner_review_at;
    END IF;
  ELSE
    NEW.partner_review_by := NULL;
    NEW.partner_review_at := NULL;
  END IF;
  RETURN NEW;
END
$$;

-- ---------------------------------------------------------------------------
-- Data requests

DO $$ BEGIN
  ALTER TABLE team_data_requests ADD CONSTRAINT team_data_dates CHECK (
    (received_on IS NULL OR (requested_on IS NOT NULL AND received_on >= requested_on))
    AND (deleted_on IS NULL OR (received_on IS NOT NULL AND deleted_on >= received_on))
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- The status follows the dates: the app sends dates, never a status of its own.
CREATE OR REPLACE FUNCTION team_data_requests_status() RETURNS trigger
LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.status := CASE
    WHEN NEW.deleted_on IS NOT NULL THEN 'deleted'
    WHEN NEW.received_on IS NOT NULL THEN 'received'
    ELSE 'requested'
  END;
  RETURN NEW;
END
$$;

DROP TRIGGER IF EXISTS team_data_requests_status ON team_data_requests;
CREATE TRIGGER team_data_requests_status BEFORE INSERT OR UPDATE ON team_data_requests
  FOR EACH ROW EXECUTE FUNCTION team_data_requests_status();

-- ---------------------------------------------------------------------------
-- Milestones: the team marks one ready; the lead mentor records the review.

ALTER TABLE team_milestone_state ADD COLUMN IF NOT EXISTS reviewed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE team_milestone_state ADD COLUMN IF NOT EXISTS reviewed_at timestamptz;

DO $$ BEGIN
  ALTER TABLE team_milestone_state ADD CONSTRAINT team_milestone_notes_url CHECK (notes_url IS NULL OR notes_url ~ '^https://');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE OR REPLACE FUNCTION team_milestone_state_guard() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_admin boolean := auth.uid() IS NULL OR team_is_cohort_admin(team_project_cohort(NEW.project_id));
  v_was text := CASE WHEN TG_OP = 'UPDATE' THEN OLD.status ELSE NULL END;
BEGIN
  IF (NEW.status = 'reviewed' OR v_was = 'reviewed') AND NOT v_admin
     AND (TG_OP = 'INSERT' OR v_was IS DISTINCT FROM NEW.status OR OLD.notes_url IS DISTINCT FROM NEW.notes_url) THEN
    RAISE EXCEPTION 'Only the lead mentor records a partner review.';
  END IF;
  IF NEW.status = 'reviewed' THEN
    IF v_was IS DISTINCT FROM 'reviewed' THEN
      NEW.reviewed_by := auth.uid();
      NEW.reviewed_at := now();
    ELSE
      NEW.reviewed_by := OLD.reviewed_by;
      NEW.reviewed_at := OLD.reviewed_at;
    END IF;
  ELSE
    NEW.reviewed_by := NULL;
    NEW.reviewed_at := NULL;
  END IF;
  RETURN NEW;
END
$$;

DROP TRIGGER IF EXISTS team_milestone_state_guard ON team_milestone_state;
CREATE TRIGGER team_milestone_state_guard BEFORE INSERT OR UPDATE ON team_milestone_state
  FOR EACH ROW EXECUTE FUNCTION team_milestone_state_guard();
