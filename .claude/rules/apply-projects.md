---
paths:
  - "quiz/src/pages/{Apply.tsx,Project/**,Team/**}"
  - "quiz/src/components/{apply,project,team}/**"
  - "quiz/src/components/practice/Project*"
  - "quiz/src/lib/{apply,attempt,pcpa,project,team,examPData,examFMData,masIData,figureGrade}*"
  - "quiz/src/lib/project/**"
  - "quiz/src/hooks/{usePcpa,useProject,useTeam}*"
  - "quiz/src/data/*{Projects,projects}.ts"
  - "quiz/scripts/team-seed.mjs"
  - "supabase/tests/team_projects.sql"
  - "quiz/e2e/{apply,*-project,team-projects}.spec.ts"
---

# Apply's home, Projects and team projects

- **Phase I, Apply, is built** (§7c and §8): **Apply's home** is
  `pages/Apply.tsx` at `/apply` (lazy), outlined cards in this order, each heading tapped
  into: **Projects** (the exam in focus's briefs and the attempt in progress; for an exam with no
  project yet, a card marked *Coming soon* whose popup previews the projects being built, with
  Upgrade to Pro — `components/practice/ProjectPreview.tsx`, `lib/projectPreview.ts`, roadmap
  X13; its four steps are a demo case for the exam in focus (a loan schedule for FM, a GLM for MAS-I, a memo for the DISCs; the audit for an exam with none), played a step at a time, each step a button —
  `ProjectDemo.tsx`, `lib/projectDemo.ts`; Projects moved to Practice with X12 and back the same day), **Tools** (how many the exam in focus covers, or the
  whole catalogue's count when it covers none, and the reader's recent tools as pills with the
  level square of each tool's concept) and **Workflows** (how many are saved and the latest;
  only for accounts that can use Workflows). What each card says is `lib/apply.ts`; a card never
  disappears and never counts nothing.

- An **attempt opens on its
  overview** (`components/project/AttemptOverviewView.tsx` over `lib/attemptOverview.ts`): title
  and company, Rehearsal or Practice as a tag, the four-step bar (`StepBar` in
  `components/apply/StepBar.tsx`), the submission checklist with its figures, each row a
  button to the view where it is done, **Continue in <step>** and a row to read the brief. The
  overview is a view of the attempt's page (`?view=overview`), so going into a view replaces the
  history entry; `briefReadAt` and `cleanRun` on the attempt's record feed it. **Anyone can read
  a brief** (`/project/brief/<case id>`, `pages/Project/BriefPage.tsx`); starting one is Pro's
  (**Upgrade to start**).

- `apply.ts` / `attemptOverview.ts` / `toolCatalogue.ts` — **Apply** (`docs/redesign-spec.md`
  §7c). `apply.ts` is what the home's cards say: the attempts still open
  (`openAttempts`), each card's count (`projectsCount`, `toolsCount`, `workflowsCount`), the
  recent tools still in the catalogue (`recentTools`) and which of the Tools screen's tabs a
  `?tab=` opens (`resolveToolsTab`). `attemptOverview.ts` is an attempt's overview: the four
  steps and which is current, and the checklist's rows with their figures, held to the Submit
  view's rules (`MIN_BODY_WORDS`, the word and appendix limits, the Tweedie power question
  never counted); `recordTally` counts the report off the record alone, for a surface with no
  workspace open. `toolCatalogue.ts` is the tools the Tools screen lists: every calculator,
  the published tables left to Data Sources. Pure and tested; the flows are
  `e2e/apply.spec.ts`, `e2e/tools.spec.ts` and `e2e/pcpa-project.spec.ts`.

- `docs/pcpa-project.md` — the **Projects tab** (`/project`, the first card of Apply's home; Preview since 2026-12-19, open only to `PROJECTS_APPROVED_EMAILS` in `lib/projectsAccess.ts` — anyone else sees only the Coming soon card (its popup without *See the PCPA project*), no PCPA Project row and no search result, and `/project…` redirects to Apply; the e2e build opens it with `VITE_PROJECTS_PREVIEW=on` — working a project is a **Pro** feature, while anyone can read a brief on its own page; an attempt opens on its overview, with
  its Brief / Workspace / Report / Submit views in its top bar's switcher — `lib/attemptViews.ts`;
  the PCPA study guide's **Project** button leads there too) and the **PCPA project simulator**
  behind it: every brief is a card grouped by the exam it is a project for (`data/projects.ts`
  — Exam P's three *figures* briefs, `data/examPProjects.ts` over `lib/examPData.ts`, graded figure by figure by `lib/figureGrade.ts`, Exam FM's three on the same framework, `data/examFMProjects.ts` over `lib/examFMData.ts`, MAS-I's three, `data/masIProjects.ts` over `lib/masIData.ts`, and PCPA's), the reader *chooses* a brief from the sheet the page's **+** opens
  (each exam's briefs in that exam's colour), and its second step asks only what
  changes the attempt — **Rehearsal** (the real 16-day window, feedback after submission) or
  **Practice** (no deadline, the report checked as it is written), the language, and for a
  brief done before, fresh data or the same draw again. The briefs are `data/pcpaProjects.ts`
  (the CAS's published rules transcribed, the cases invented and labelled so), data drawn per attempt from a known model with every planted problem counted
  (`lib/pcpaData.ts`), a workspace running **webR** and **Pyodide** from their CDNs plus a
  Fortune-sheet spreadsheet, the 1,250-word / five-appendix report, submission with a clean run
  of the code, and grading on fresh assessment data against the true model. Signed in, attempts and
  their files are kept with the account (`lib/project/projectSync.ts`, last writer wins per row,
  tombstones for deletions; the data sets never leave the browser); signed out they are the
  browser's alone and the page says so. Read before touching
  anything named `pcpa*`, `project/` or `Project`. Two rules: nothing is interpreted by the app
  (the languages are their official Wasm builds), and the CAS's data sets are read-only in the
  workspace — a run can't overwrite them.

- `docs/team-projects.md` — **Community Projects** (the code's *team projects*; `TEAM_PROJECTS_ENABLED`, Phases 1 and 2; feature-wide admins are `team_admins`, made program admin in every cohort by `claim_team_admin()`): student teams
  working a partner's real project in Apply (CARE: program → cohort → project). Access is cohort
  membership, joined by invite code (`redeem_team_invite`), never Pro; a non-member sees nothing. In
  Preview since 2026-12-19, also only for `PROJECTS_APPROVED_EMAILS` (`lib/projectsAccess.ts`, Projects' rule):
  anyone else has no team card and `/apply/team…` redirects to Apply.
  `/apply/team/<cohort>` and `/apply/team/<cohort>/<project>?view=…` (`pages/Team/`), rules in
  `lib/teamProjects.ts`, RLS in `20261215_team_projects.sql` (tested by `supabase/tests/team_projects.sql`).
  The **Code** view is the PCPA workspace on the team's shared files (`team:<project>` →
  `team_files`, `lib/project/projectSync.ts`); its import (`lib/teamWorkspace.ts`) takes scripts
  straight in and data only under a public source, logged in `public/SOURCES.md`. **No brief or
  seed is committed** (the repo is public): `quiz/scripts/team-seed.mjs` loads one from a file kept
  elsewhere. The **Tasks** view is one open list that suggests nothing: a task's ring changes its
  status, the row opens its popup (status and who's on it, saved per tap), and three filters (All,
  Mine, No one on it). **Phase 2** is the team's edits (`components/team/TeamEdits.tsx`, `teamWrites` in
  `hooks/useTeamProjects.ts`): tasks, the weekly update, deliverable links, data request dates and
  milestones, only the lead mentor recording a partner's review; the rules are triggers in
  `20261216_team_projects_edits.sql`, tested both ways in `supabase/tests/team_projects.sql`. Read
  before touching anything named `team*`.
