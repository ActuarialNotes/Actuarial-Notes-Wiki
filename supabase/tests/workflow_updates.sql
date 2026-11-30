-- 20261202_workflow_updates.sql, run by supabase/tests/run.sh: the sign-up
-- list for Workflows is read by nobody but the service role, a reader joins,
-- checks and leaves only their own row, and deleting an account clears it.

\set QUIET on
\pset tuples_only on
\pset format unaligned

\set ada '00000000-0000-0000-0000-00000000000a'
\set bob '00000000-0000-0000-0000-00000000000b'
INSERT INTO auth.users (id, email) VALUES (:'ada', 'Ada@Example.com'), (:'bob', 'bob@example.com');

SELECT test.ok(NOT has_table_privilege('anon', 'workflow_updates', 'SELECT'), 'a visitor cannot read the list');
SELECT test.ok(NOT has_table_privilege('authenticated', 'workflow_updates', 'SELECT'), 'nor can a signed-in reader');
SELECT test.ok(NOT has_table_privilege('authenticated', 'workflow_updates', 'INSERT'), 'nor write to it but through the functions');
SELECT test.ok(NOT has_function_privilege('authenticated', 'forget_workflow_updates()', 'EXECUTE'), 'the trigger function is not callable');

-- A visitor joins with an address and gets a token back.
SET ROLE anon;
SELECT set_config('request.jwt.claim.sub', '', false) \gset
SELECT test.fails($$SELECT join_workflow_updates('not an address')$$, 'an address must look like one');
SELECT test.fails($$SELECT join_workflow_updates(NULL)$$, 'a visitor must give one');
SELECT (join_workflow_updates('  Carol@Example.com ')) ->> 'token' AS carol_token \gset
SELECT test.ok(:'carol_token' <> '', 'a new address is handed its token');
SELECT test.ok((join_workflow_updates('carol@example.com')) ->> 'token' IS NULL, 'the same address again gets no token');
SELECT test.ok(join_workflow_updates('carol@example.com') ->> 'email' = 'carol@example.com', 'and is stored trimmed, in lower case');
SELECT test.fails($$SELECT workflow_updates_status()$$, 'a visitor cannot ask who is on the list');
SELECT test.ok(NOT leave_workflow_updates(NULL), 'a visitor with no token removes nothing');
RESET ROLE;
SELECT test.ok((SELECT count(*) FROM workflow_updates) = 1, 'one row for one address');

-- Ada signs in and joins: her account's own address, whatever she passes.
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
SELECT test.ok(workflow_updates_status() IS NULL, 'not on the list yet');
SELECT test.ok(join_workflow_updates('someone@else.com') ->> 'email' = 'ada@example.com', 'a signed-in reader joins with the account''s address');
SELECT test.ok(workflow_updates_status() = 'ada@example.com', 'and is told it is on the list');
-- Bob can't see Ada's row, and can't take Carol's address off without its token.
SELECT set_config('request.jwt.claim.sub', :'bob', false) \gset
SELECT test.ok(workflow_updates_status() IS NULL, 'another reader sees nothing of hers');
SELECT test.ok(NOT leave_workflow_updates(NULL), 'and removes nothing');
RESET ROLE;
SELECT test.ok((SELECT count(*) FROM workflow_updates) = 2, 'both addresses still listed');

-- Carol leaves with her token.
SET ROLE anon;
SELECT set_config('request.jwt.claim.sub', '', false) \gset
SELECT test.ok(leave_workflow_updates(:'carol_token'), 'the token takes the address off');
SELECT test.ok(NOT leave_workflow_updates(:'carol_token'), 'once');
RESET ROLE;

-- Ada leaves, then joins again; then her account is deleted.
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', :'ada', false) \gset
SELECT test.ok(leave_workflow_updates(NULL), 'a signed-in reader leaves by their account');
SELECT test.ok(workflow_updates_status() IS NULL, 'and is off the list');
SELECT join_workflow_updates(NULL) \gset
RESET ROLE;
-- An address Bob gave before he signed in, then his account.
SET ROLE anon;
SELECT set_config('request.jwt.claim.sub', '', false) \gset
SELECT join_workflow_updates('BOB@example.com') \gset
RESET ROLE;
SELECT test.ok((SELECT count(*) FROM workflow_updates) = 2, 'Ada and Bob listed');
DELETE FROM auth.users WHERE id = :'ada';
DELETE FROM auth.users WHERE id = :'bob';
SELECT test.ok((SELECT count(*) FROM workflow_updates) = 0, 'deleting an account deletes its address, even one given signed out');
