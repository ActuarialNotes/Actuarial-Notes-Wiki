---
title: Review dependency updates
when: weekly Wed
runs: here
order: 4
---

1. Dependabot's open pull requests: for each, whether CI passed and what the release notes say could
   affect this app. Recommend merge or wait. Never merge.
2. `npm audit --omit=dev` in `quiz/`, against the figure in roadmap §2. A new high or critical one with a
   fix: `npm audit fix` (never `--force`), then lint, tests and build.
3. `@supabase/supabase-js` stays pinned (roadmap E4).
4. No Dependabot pull request for three weeks is itself a finding: look at the repository's Dependabot
   log and `.github/dependabot.yml`.

**Done when** each update has a recommendation, and no high vulnerability with a fix is left.
