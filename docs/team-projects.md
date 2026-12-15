# Community Projects

**Community Projects** is the name on screen (2026-12-14); the code keeps its
`team*` names. Student teams working a partner's real project inside **Apply**: a program
(CARE, the Community Actuarial Real-World Experience), its cohorts (Winter
2027), and each cohort's projects, one team each. Phase 1, the hub with the
team's shared code, and Phase 2, the team's edits from the app, are built. The first project is Hamilton Flood Insurance
Coverage and Affordability.

Behind `TEAM_PROJECTS_ENABLED` (`lib/featureFlags.ts`, on since 2026-12-14).
**Access comes from
cohort membership, not Pro.** An account with no membership sees nothing: no
card on Apply, no cohort, no project.

## The screens

| Address | What it is |
| --- | --- |
| Apply, `TeamProjectsCard` | Only for a member: the cohort, the reader's project, its next milestone and progress. |
| `/apply/team` | Redirects to the reader's cohort, or the join screen. |
| `/apply/team/join?code=…` | The invite code (prefilled from the link the lead mentor sends); signs in first if needed. |
| `/apply/team/<cohort>` | The term as one line with today marked, the reader's project first, the others tagged *Read only*. |
| `/apply/team/<cohort>/<project>?view=…` | A project's five views, in the order of the work: **Brief** (where the project stands, then every part of the brief as a folded card in PCPA's order: `briefSections`), **Tasks**, Data, **Code** and Team, a row of icons with their names under the top bar (`components/team/TeamViewNav.tsx`). Overview was a view until 2026-12-15 (Deliverables until 2026-12-14); `?view=deliverables` opens the Brief at that card (`teamSection`), and `?view=overview` opens the Brief. Tasks was folded into the Brief on 2026-12-15 and given its tab back the same day. One history entry, so Back leaves the project. |

One lazy chunk, `pages/Team/index.tsx`. The views are `components/team/TeamViews.tsx`,
the shared pieces `TeamParts.tsx`. Rules and figures are `lib/teamProjects.ts` (pure, tested);
reads are `hooks/useTeamProjects.ts`.

The **Brief** is laid out as PCPA's project materials are (`components/project/BriefView.tsx`,
since 2026-12-15): one card of where the project stands — the next milestone (tapped, it opens
*What to hand in*) and status rows only for what lives in another view (the newest blocker, the
data, the handover: `overviewRows`) — then a sticky row of outline chips that marks the part
being read and opens the one chosen, then each part of the brief as a **folded card** that names
it and says in one line what is inside (`briefSections`, in PCPA's order): The problem (the
research question and figure, the problem, objectives, what success looks like, the photos),
Background, Scope, Data sets (each source's status and Open Data), What to hand in (the
deliverables and the milestones) and Risks and agreement. Every card starts folded; what is open
is kept per project for the session. `?view=deliverables` opens its card (`BriefView`'s
`section`).

The **tasks**, a view of their own (`TasksView`), are a workshop, not a queue (2026-12-15): one
open list, and the app suggests nothing. Each objective is a heading with its count and due
date, and each task a roomy row: its ring (the status), its name (the brief's `short`, else its
`title`) and the initials of who is on it. A second line appears only for what needs saying:
what the task waits on, a due date within a week or past, or Stretch / Cut first. Three filters
narrow the list (`taskMatchesFilter`): **All**, **Mine** (for someone on the team) and **No one
on it** (open tasks with nobody).

For the team **the ring is a button**: a tap moves the task on a status (`nextTaskStatus`: not
started, in progress, done, and round again), and starting a task no one is on puts the reader
on it. The rest of the row opens the task's popup (`TaskPopup`): the full title, the gate, the
due date and what it waits on, **Status** and **Who's on it** (anyone on the team can be put on
or taken off, and each tap is saved at once: there is no Save), then the concepts it draws on.
Anyone else reads the same popup with no controls. What a task waits on is a note and never a
lock: a student may start early. There is no "up next" on screen and no foot; `upNextTask`
remains only for the weekly update's draft. The team's data is read again when the reader
comes back to the tab (`sync` in `hooks/useTeamProjects.ts`), so teammates see each other's
changes.

**Due dates and blockers** (2026-12-15, from the project-management review). The brief may give
an objective or a task `dueAt`, a milestone's id (the cohort's or the brief's own; a task's wins
over its objective's), and a task `needs`, the ids of tasks or data sources it waits on. Nothing
is stored: `taskDueState` reads the date off the milestone (a week milestone is due at the end of
its week), and `taskBlockers` lists what an open task still waits on — a task not done or dropped,
or a shared, City or to-confirm source not yet received (a public source never blocks). A row
says only what needs attention, under its name: *Waiting on Flood calls* in amber with a dashed
ring, *Due Steering Committee 1 · in 4 days* within a week (`DUE_SOON_DAYS`), or *… · 2 days late*
in red; the task's popup gives the due date always. `team-seed.mjs` refuses a `dueAt` that names no
milestone and a `needs` that names no task or source.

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

## Community Projects admins

An admin of the whole feature is a **program admin in every cohort**, so every
rule above already applies to them. `team_admins` lists them by email (service
role only; today `jordan@actuarialnotes.com`). The app calls `claim_team_admin()`
before it loads (`fetchTeamData` in `hooks/useTeamProjects.ts`), which gives a
listed account its program-admin membership in each cohort, and a new cohort
gives every listed admin theirs at once (a trigger). Another admin is one row:
`INSERT INTO team_admins (email) VALUES ('<lower-case email>')`.
`supabase/migrations/20261217_community_projects_admins.sql`, tested in
`supabase/tests/team_projects.sql`.

## The team's edits (Phase 2)

Everything a team changes from the app is a popup over the view it belongs to
(`components/team/TeamEdits.tsx`), opened from the row it changes. Each popup
offers only what the viewer's role may do (`lib/teamProjects.ts` mirrors the
database's rules) and saves one row through `teamWrites` in
`hooks/useTeamProjects.ts`; the store changes only when the database takes the
row, and a refusal is shown in the popup in the database's own words. Another
team's project draws no edit control at all.

| Record | Where | Who writes it |
| --- | --- | --- |
| A task's status and who is on it | Tasks: the task's ring, or its popup | The project's team and the lead mentor. An assignee must be on the team. |
| This week's update (Done, Next, Blockers) | Team, *Post this week's update*, which opens drafted from the record (`draftUpdate`: tasks done since Monday, those under way and up next with their due dates, blocked and late core tasks, late data) for its author to correct | The team, once a week (dated by its Monday); only its author edits it. Mentors and the cohort read it; the cohort page tells a mentor whether each project's is in. |
| A deliverable's link | Brief, *Deliverables*, the row's chevron | The team. https only, never a file. A new link on a reviewed deliverable goes back to Draft. |
| A deliverable's status | the same popup | Mentor reviewed: the project's team mentor or the lead mentor. Partner reviewed and Releasable: the lead mentor only. |
| A shared source's dates | Data, the source's row | The team: requested, received, working copies deleted, in that order. The status is read off the dates. |
| A milestone's status | Brief, *Milestones* | The team marks one ready for review. Only the lead mentor (or a program admin) records the partner's review, with an optional link to its notes, and only they take it back. |

The rules are `supabase/migrations/20261216_team_projects_edits.sql`: triggers
that stamp who changed a task and who recorded a review, keep an update's week
and author, reset a reviewed deliverable's status when its link changes, read a
request's status off its dates and refuse a review from anyone but the lead
mentor. `supabase/tests/team_projects.sql` tests each record both ways (who can
write it and who can't); `e2e/team-projects.spec.ts` tests what each role is
offered.

## Pictures and icons

Nothing pictured is made for the project: every picture is one the vault already
has, and every icon is read off the brief's own words (`lib/teamMedia.ts`, pure and
tested; the drawing is `components/team/TeamMedia.tsx` and `teamPictures.ts`).

- **The project's picture** is a concept's generated figure (`Media/Figures`): the
  concept whose name shares most words with the project's title, else the first of
  its tasks' concepts with a figure (`projectFigure`). It heads the Brief's *The problem* card beside
  the research question (a tap opens the concept) and leads the project's card on
  the cohort page.
- **The project's photos**, when the brief names any, are real photographs of the
  project's place: `brief.photos` (and a single `brief.photo`, read first), each
  `{ url, alt, credit, source }` — an https image, its credit and the page its
  licence was read from (`parsePhotos`; one without a credit is dropped). They are
  kept in the brief, in the database, like the rest of a partner's project, and
  loaded by `quiz/scripts/team-seed.mjs`. The **first** leads the project's card:
  on the cohort page, where the reader's own project heads the page with the photo
  across its top and the credit on it, and on Apply's card, which is titled with
  the cohort's name ("CARE Winter 2027", `cohortName`). The **second** heads the
  Brief's *The problem* card (the first again when there is one, `overviewPhoto`), with
  every photo's credit under it linked to its source page and marked cropped, as
  a CC BY-SA licence asks. A photo that fails to load falls back to the figure.
- **An open task** shows its concepts' figures as small cards above their chips.
- **A public source** with a vault page shows the page's cover; any other source
  shows its tier's icon (agreement, City, public, to confirm).
- **Icons:** an objective's icon is read off its title (`iconFor`: premium,
  storms, affordability, who bears the loss, a home…), with its number on the
  tile's corner; each status row, deliverable (`deliverableIcon`), part of the
  brief (`BRIEF_ICON`) and the next milestone has one; people are initials in a
  disc, the partner's in an outline.

Which figures and covers exist is a build-time fact, `virtual:team-media` (the
figure file names and each resource page's first picture), read only by the
project chunk. A picture that fails to load is left out, never drawn broken.

## Status colours

Every status in a project is drawn in one of five tones (`StatusTone` in `lib/teamProjects.ts`,
the `--status-*` tokens in `index.css`): **to do** in ink, **under way** blue (a task in progress,
a draft deliverable), **waiting on a review** amber (a task blocked on another task or on data, a milestone marked Ready for review, a
deliverable reviewed by the mentor or the partner, data requested), **done** green (a task done, a
milestone reviewed, a deliverable releasable, data received) and **late** red (a milestone still
Upcoming after its day, or its week, has passed, whose pill then reads *Overdue*; data not in by
its needed-by date). A dropped task and deleted data are to do: there is nothing left to act on.
These are the only hues outside the answer states (style guide §13), and only on a project's views.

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
objectives, no non-public source carries a link or a vault page, every
`page` is a vault file that exists), upserts every row, and adds
mentors by email among existing accounts. A public source may name the vault
page that describes it (`"page": "Resources/Data/….md"`): its row on the Data
view then opens that page in the reader, over the project, instead of linking
out, and Previous / Next walk the other sources with a page. Tests use a made-up cohort
(`lib/teamProjects.test.ts`, `e2e/team-projects.spec.ts`).

## Not built yet

Phase 3: a toolkit of the Tools a project uses. Later: a teammate's edits shown
while a view is open (today they arrive when the page is next loaded).
