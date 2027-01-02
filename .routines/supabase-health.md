---
title: Check the database
when: monthly 8
runs: here
order: 3
needs: Supabase
---

Read only. Everything here comes from the Supabase Management API and `select` queries.

1. `advisors/security` and `advisors/performance`: what is new since last month. An `ERROR`, or a table
   with row level security off, goes first in the report.
2. The newest backup is from the last day or two.
3. Each file in `supabase/migrations/` is applied: check its tables, columns and functions exist. This
   project keeps no migration table.
4. Table sizes and row growth, and the connection count, against the plan's limits.
5. Write a migration for a clear fix, in a pull request. Applying it is the maintainer's.

**Done when** each of the four has an answer.
