-- Workflows' sign-up for updates (roadmap A15, docs/cowork.md "Who sees what").
--
-- A reader who can't use Workflows yet sees it on Apply as In Development, and
-- its page at /workflows takes an address to tell when it is ready. This is
-- that list: one row per address, nothing else about the reader.
--
-- No client reads or writes the table directly. RLS is on with no policy, so
-- only the service role (the one that will send the announcement) can read it;
-- a reader joins, checks and leaves through the three functions below, which
-- see only their own row:
--
--   join_workflow_updates(p_email)  signed in: the account's own address
--                                   (p_email is ignored); signed out: p_email.
--                                   Returns { email, token }. The token is the
--                                   way a signed-out reader (and every email's
--                                   link) takes the address off again; it is
--                                   handed back only for a new row, so typing
--                                   someone else's address can't fetch theirs.
--   workflow_updates_status()       signed in: the address on the list, or null.
--   leave_workflow_updates(p_token) signed in: the account's rows; signed out:
--                                   the row with that token. Returns whether
--                                   anything was removed.
--
-- Deleting an account deletes its rows: by user_id (the foreign key) and by
-- address (the trigger), so an address given before signing in goes too.

CREATE TABLE IF NOT EXISTS public.workflow_updates (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email       text NOT NULL UNIQUE
              CHECK (email = lower(btrim(email)) AND char_length(email) BETWEEN 3 AND 254 AND email LIKE '_%@_%'),
  user_id     uuid REFERENCES auth.users (id) ON DELETE CASCADE,
  token       uuid NOT NULL UNIQUE DEFAULT gen_random_uuid(),
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS workflow_updates_user_idx ON public.workflow_updates (user_id);

ALTER TABLE public.workflow_updates ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.workflow_updates FROM anon, authenticated;

-- ── Join ────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.join_workflow_updates(p_email text DEFAULT NULL)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_uid   uuid := auth.uid();
  v_email text;
  v_token uuid;
BEGIN
  IF v_uid IS NOT NULL THEN
    SELECT lower(btrim(u.email)) INTO v_email FROM auth.users u WHERE u.id = v_uid;
  ELSE
    v_email := lower(btrim(coalesce(p_email, '')));
  END IF;

  IF v_email IS NULL OR char_length(v_email) NOT BETWEEN 3 AND 254
     OR v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
    RAISE EXCEPTION 'invalid email' USING ERRCODE = '22023';
  END IF;

  IF v_uid IS NOT NULL THEN
    INSERT INTO workflow_updates (email, user_id) VALUES (v_email, v_uid)
    ON CONFLICT (email) DO UPDATE SET user_id = v_uid
    RETURNING token INTO v_token;
  ELSE
    INSERT INTO workflow_updates (email) VALUES (v_email)
    ON CONFLICT (email) DO NOTHING
    RETURNING token INTO v_token;
  END IF;

  RETURN jsonb_build_object('email', v_email, 'token', v_token);
END;
$$;

-- ── Status (signed in) ──────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.workflow_updates_status()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT w.email
  FROM workflow_updates w
  WHERE auth.uid() IS NOT NULL
    AND (w.user_id = auth.uid()
         OR w.email = (SELECT lower(btrim(u.email)) FROM auth.users u WHERE u.id = auth.uid()))
  ORDER BY w.created_at
  LIMIT 1
$$;

-- ── Leave ───────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.leave_workflow_updates(p_token uuid DEFAULT NULL)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_uid   uuid := auth.uid();
  v_count integer;
BEGIN
  IF v_uid IS NOT NULL THEN
    DELETE FROM workflow_updates w
    WHERE w.user_id = v_uid
       OR w.email = (SELECT lower(btrim(u.email)) FROM auth.users u WHERE u.id = v_uid)
       OR (p_token IS NOT NULL AND w.token = p_token);
  ELSIF p_token IS NOT NULL THEN
    DELETE FROM workflow_updates w WHERE w.token = p_token;
  END IF;
  GET DIAGNOSTICS v_count = ROW_COUNT;
  RETURN v_count > 0;
END;
$$;

REVOKE ALL ON FUNCTION public.join_workflow_updates(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.workflow_updates_status() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.leave_workflow_updates(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.workflow_updates_status() FROM anon;
GRANT EXECUTE ON FUNCTION public.join_workflow_updates(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.workflow_updates_status() TO authenticated;
GRANT EXECUTE ON FUNCTION public.leave_workflow_updates(uuid) TO anon, authenticated;

-- ── Deleted with the account ────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.forget_workflow_updates()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF OLD.email IS NOT NULL THEN
    DELETE FROM public.workflow_updates WHERE email = lower(btrim(OLD.email));
  END IF;
  RETURN OLD;
END;
$$;

REVOKE ALL ON FUNCTION public.forget_workflow_updates() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS forget_workflow_updates ON auth.users;
CREATE TRIGGER forget_workflow_updates
  AFTER DELETE ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.forget_workflow_updates();
