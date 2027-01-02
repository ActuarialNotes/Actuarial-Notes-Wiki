---
title: Review security and access
when: quarterly 02-15
runs: session
order: 2
needs: Supabase
---

1. Who can open what: the lists in `quiz/src/lib/*Access.ts` and `access.ts`, and `report_admins` and
   `community_moderators` in Supabase. Anyone who no longer should be there is reported.
2. Every table in `public` has row level security and policies that match its purpose. Every edge function
   deployed without a JWT check makes its own (`.github/workflows/deploy-functions.yml`).
3. Functions in `api/` and `quiz/api/`: who can call each, what it fetches, and its limits.
4. No key, address or reader's data in the repository or its recent history.
5. `npm audit --omit=dev`, and GitHub's secret scanning alerts.

The repository is public. A hole that is still open is told to the maintainer in the chat and fixed
quietly: never describe it in a pull request, a commit or the log.

**Done when** each of the five is checked and fixes are in a pull request.
