# Team projects

Student teams working a partner's real project inside **Apply**: a program
(CARE, the Community Actuarial Real-World Experience), its cohorts (Winter
2027), and each cohort's projects, one team each. Phase 1, a read-only hub with
the team's shared code, is built. The first project is Hamilton Flood Insurance
Coverage and Affordability.

Behind `TEAM_PROJECTS_ENABLED` (`lib/featureFlags.ts`, on with
`VITE_TEAM_PROJECTS_PREVIEW=on`; the e2e build sets it). **Access comes from
cohort membership, not Pro.** An account with no membership sees nothing: no
card on Apply, no cohort, no project.

## The screens

| Address | What it is |
| --- | --- |
| Apply, `TeamProjectsCard` | Only for a member: the cohort, the reader's project, its next milestone and progress. |
| `/apply/team` | Redirects to the reader's cohort, or the join screen. |
| `/apply/team/join?code=…` | The invite code (prefilled from the link the lead mentor sends); signs in first if needed. |
| `/apply/team/<cohort>` | The term as one line with today marked, the reader's project first, the others tagged *Read only*. |
| `/apply/team/<cohort>/<project>?view=…` | A project's views: Overview, Tasks, **Code**, Data, Deliverables, Team, Brief. One history entry, so Back leaves the project. |

One lazy chunk, `pages/Team/index.tsx`. The views are `components/team/TeamViews.tsx`,
the shared pieces `TeamParts.tsx`. Rules and figures are `lib/teamProjects.ts` (pure, tested);
reads are `hooks/useTeamProjects.ts`.

A task's concepts are chips that open the concept page over the project, with the
reader's level square, so the project leads back into Learn.

## Who can do what

The roles are student (with project-lead and data-lead flags), team mentor, lead
mentor, faculty lead and program admin. `canEditProject` and the SQL's
`team_can_edit_project` are the same rule: a project's own students and team
mentor, and the cohort's lead mentor and program admins. Everyone in the cohort
reads every project's progress. Row-level security enforces all of it
(`supabase/migrations/20261215_team_projects.sql`, tested by
`supabase/tests/team_projects.sql`):

- A restricted project's deliverable links are for its own team and the
  cohort-wide roles only.
- Only the lead mentor or a program admin moves a deliverable to *partner
  reviewed* or *releasable*, and the trigger records who and when.
- Joining is `redeem_team_invite`, never an insert. The lead mentor then puts a
  student on a project.

## The workspace (the Code view)

The PCPA simulator's R, Python and spreadsheet workspace (`WorkspaceView`), one
shared set of files per project. Only those who can edit the project have the
view; the cohort's faculty leads can read the files; other teams never see them.

- **Sync.** The workspace id is `team:<project id>`. `lib/project/projectSync.ts`
  reads and writes such a workspace in `team_files`, keyed by project, instead of
  the account's `user_project_files`. Last writer wins per file, deletions are
  tombstones, and a teammate's changes arrive when the Code view is next opened.
- **Import** (`lib/teamWorkspace.ts`, `components/team/TeamImportDialog.tsx`).
  Scripts and notes (R, Python, Markdown) go straight into `code/`. Anything else
  is data: it must be filed under one of the project's **public** sources, or as
  the team's own work, and lands in `public/<source>/` with a row in
  `public/SOURCES.md` (file, source, who, date). Shared-agreement, City and
  to-confirm sources are never offered; the dialog names them and says they stay
  on the team's own machines. A file too large to sync is refused.
- The database refuses any path under `data/` or one that climbs out.

## Partner data

Apply never holds partner data. A data source is a name and a status, and a
deliverable is a link. The workspace's import is the one way files come in, and
it takes only public data and the team's own work. Code repositories hold code
and summary outputs only. Partner names and contacts are visible only to cohort
members.

## Content and the seed

The repository is public, so **no brief or seed is committed**. The program,
cohorts, projects (each brief as JSON in `parseBrief`'s shape), invite codes and
mentors are loaded from a JSON file kept elsewhere:

```bash
SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… node quiz/scripts/team-seed.mjs <seed.json>
node quiz/scripts/team-seed.mjs <seed.json> --dry-run   # checks it, writes nothing
```

The script checks the seed first (every reference resolves, every brief has
objectives, no non-public source carries a link), upserts every row, and adds
mentors by email among existing accounts. Tests use a made-up cohort
(`lib/teamProjects.test.ts`, `e2e/team-projects.spec.ts`).

## Not built yet

Phase 2: the team's edits from the app (task status and assignees, weekly
updates, deliverable links, data request dates, milestone review). The tables
and policies are in place; the views read them. Phase 3: a toolkit of the
Tools a project uses.
