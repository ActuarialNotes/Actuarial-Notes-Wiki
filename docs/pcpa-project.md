# The PCPA project simulator

PCPA — Property & Casualty Predictive Analytics — is two parts: a computer-based exam, and a
**project**. The project is the part no question bank can practice: the CAS opens a 16-day
window, hands the candidate a business problem, one or two data sets, scope parameters and
submission guidelines, and the candidate builds a GLM in R, Python or SAS and submits a
technical report of at most 1,250 words (appendices included), up to five tables or graphics,
their code, answers to questions about their analysis, and an attestation. It is human-scored
pass/fail against a published rubric, six to eight weeks later.

The simulator reproduces that whole loop in the browser. It lives on the **Projects** tab
(`/project`), the first card of Apply — a project is its own kind of study,
a brief and a data set and a deadline rather than a bank of questions. The PCPA study guide's
**Project** button (`components/wiki/ExamProjectButton.tsx`) leads there too.

**Working a project is a Pro feature; reading a brief is not** (decided 2026-11-23,
`docs/redesign-spec.md` §8, Phase I).
`pages/Project/index.tsx` checks `useSubscription().isPro`: a reader without Pro finds the
briefs at `/project` (`BriefsCatalogue` in `ProjectsHome.tsx`, each brief a row of one outlined tile) and reads any of them on its
own page, `/project/brief/<case id>` (`BriefPage.tsx`: the brief view with no attempt behind
it, so no deadline and no files), whose one button is **Upgrade to start**. A link to an
attempt is sent back to `/project`, and nothing of an attempt runs for them: no sync, no
attempt store. With Pro the same page's button is **Start this project**, and the start
sheet's second step links to it (**Read the brief**).

The Projects row leads to **Apply's home** (`/apply`, `pages/Apply.tsx`), whose first card is
Projects: how many attempts are in progress, and the one worked on last with its four steps.

```
Projects tab ──► + ──► Start sheet ──► Brief ──► Workspace ──► Report ──► Submit ──► Results
(your attempts)  (pick a brief · mode · language · data)  (materials)  (R · Python · sheet)  (≤1,250 words)  (questions · attestation · clean run)  (assessment data · rubric · examiner's notes)
```

## The Projects tab and the start sheet

`pages/Project/ProjectsHome.tsx` is the candidate's own work: the attempts still open
(**Continue**), then the submitted ones, whose results are kept. The catalogue is not on the
page. A **+** in the title row (and, before there is any attempt, a dashed *Start a project*
card in its place) opens the start sheet, `components/project/NewProjectDialog.tsx` — one
dialog, two steps, so Back is a step and not a second scrim.

The first step lists every brief, grouped by the exam it is a project for. The groups come
from `data/projects.ts` (`PROJECT_PROGRAMMES`): an exam's key, its published rules as a row of
facts, where they come from, the next real window, and its briefs. Three programmes so far,
in ladder order: **Exam P** and **Exam FM** (three figures briefs each; see "Exam P projects"
and "Exam FM projects" below), **MAS-I** (three figures briefs; see "MAS-I projects") and
**PCPA**; another exam's project is an entry there with its briefs authored the way
`data/pcpaProjects.ts`, `data/examPProjects.ts` or `data/masIProjects.ts` authors theirs. **Each group wears its exam's colour** —
`examAccentStyle(programme.examKey)` scopes the group, so the exam logo, the brief tiles
(`components/project/BriefTile.tsx`, the line-of-business icon on an `--exam-accent-vivid`
fill) and the hover wash are all that exam's hue. PCPA's hue sits halfway between Exam 5's and
Exam 6's (`BETWEEN_RUNGS` in `lib/examColors.ts`, `docs/style-guide.md` §2.3). The same tile
leads each attempt's row on the page.

**A brief is chosen, not assigned.** The real project hands each candidate one case from a
pool, but someone practicing for it wants the case that exercises what they are weak at.
Choosing one moves the sheet to its second step, which asks only what changes the attempt:

- **How to work it** (`AttemptMode` in `lib/pcpaAttempt.ts`). A **rehearsal** is the real
  conditions: the 16-day window opens at once and closes at the end of its last day, and
  feedback waits for submission. **Practice** has no deadline, and the report is checked as it
  is written — the Report view's toolbar carries the count of `reviewReport` checks found and
  opens the list. The deadline follows from the mode and is never a question of its own.
  Attempts saved before modes existed carry `timing` instead; `savedMode` reads a timed one
  as a rehearsal and an untimed one as practice.
- **The language**, which writes the starter script. Both languages run in the workspace
  either way.
- **The data**, only for a brief attempted before: a new draw, or the same seed as the last
  attempt, to redo the analysis on the same sample and compare.

The candidate attestation is made once, at submission, as on the real project.

### The Exams menu on Apply

Apply's Projects card holds an **Exams** row (one per exam with projects, counted: "4 exams", 2026-12-19) for an
account Projects is open to, in the full card and the Coming soon one alike. It
opens a popup, *Choose an exam*: every exam with projects, its logo, name and
number of briefs. A choice goes to `/project?exam=<programme id>`
(`projectExamRoute` in `lib/apply.ts`), where the page shows only that exam's
briefs under a line naming it with **All exams** beside it, and **New project**
offers only its briefs. An id no programme has is ignored (`resolveProjectExam`).

## An attempt's views

An attempt is one page, `pages/Project/ProjectAttempt.tsx`. While it is open it is entered
through its **overview** (`components/project/AttemptOverviewView.tsx`, the default view):
the brief's title and company, Rehearsal or Practice as a tag, the four steps as one bar with
the current one dashed, the submission checklist with its figures (Brief read, Code runs
clean, Report words against 1,250, Appendices against 5, Submission questions), each row a
button to the view where it is done, a row to read the brief, and one filled button,
**Continue in <step>**. What each row and step says is `lib/attemptOverview.ts`, held to the
Submit view's own rules; two fields on the attempt's record feed it, `briefReadAt` (set the
first time the brief is on screen) and `cleanRun` (the last clean run's result, set by the
Submit view's check). A view's top-bar arrow leads back to the overview; a submitted attempt
has none and opens on its results.

Under the overview are four views chosen by the
`view` search parameter: **Brief**, **Workspace**, **Report** and **Submit** — **Results** in
Submit's place once the attempt is submitted. The switcher in the attempt's top bar lists
them, from `lib/attemptViews.ts` — which views an attempt offers, which one a `?view=`
opens, their names and icons.
Switching views replaces the history entry: the views are windows of one project,
not pages of it.

The navigation lists the four places and nothing under them, so an attempt's views are
reached from its overview and the switcher in its top bar alone. `lib/attemptViews.ts`
imports nothing from `lib/pcpaAttempt.ts` but a type.

## The brief

`components/project/BriefView.tsx` is the project portal's materials — the memo, the
stakeholder notes, the scope, the data sets and their dictionaries, what to submit, the
attestation — laid out as **papers on a desk** (2026-12-20, chosen from two designs over the
email thread it had been that morning):

- **The memo** is a sheet with the company's letterhead (its monogram), a To / From / Date / Re
  block (Date only in an attempt: its start), the body signed by the sender and the data sets
  as the email attachments it came with: a tile each, previewing its first columns, with Open,
  Download and its Dictionary (the table opens under the tiles). The body is prose, so its
  dollar amounts are escaped (`escapeCurrency` in `lib/vaultMath.ts`): unescaped,
  "$250 … $1,000" was typeset as math.
- **The colleagues' notes are slips** the reader sorts, Relevant or Doubtful
  (`lib/briefWeights.ts`, kept in the browser per attempt, or per brief when read before
  starting). An unsorted slip lies at a slight tilt; a sorted one lies straight and is stamped.
  They sit beside the papers from `lg`, and right under the memo on a phone.
- **Scope** is the memo's second page, with **What to submit** and the **attestation** under it.
- This is PCPA's brief. A figures brief is an email inside a Community Project's layout (below).
- Nothing folds and there is no outline: the whole brief is on the page.

## Sources

Everything the CAS publishes about the project is **transcribed** into
`quiz/src/data/pcpaProjects.ts` with its source named, never paraphrased into new rules:

- **PCPA Content Outline v.8** (effective September 2026) — the four windows a year, what the
  portal hands out, the 1,250-word and five-appendix limits, the Performance Evaluation
  Criteria (`RUBRIC`), the domain weights for the project (30 / 30 / 40), the attestation and AI
  use policy, and the graders' security practices (questions at submission, running the code).
- **PCPA Post-Project Summary** (Winter 2026) — the common mistakes (`COMMON_MISTAKES`), which
  drive the report checks.
- **PCPA FAQ** — the 20-hour effort estimate, the two-week window.

Change any of those only against a newer edition of the document.

The **cases** are invented and say so: fictional insurers, fictional stakeholders, data drawn by
a generator. Each is written to the outline's framework — a memo stating the business problem,
notes from stakeholders to weigh for relevance (Task A-1: some are red herrings), scope
parameters, a data dictionary, point-of-submission questions and the examiner's
"what a passing report does".

| Case | Line | Target | What it exercises |
|---|---|---|---|
| `bop-frequency` | Small commercial BOP | claim count, exposure offset | joining a claims file to a policy file; NAICS codes too thin to fit (the post-project summary's own example); Poisson vs negative binomial; a variable decided after the term |
| `auto-severity` | Personal auto collision | gross loss per claim | decimal-shift errors vs real large losses; total losses capped at ACV; exact aliasing (model year = accident year − vehicle age); gamma vs inverse Gaussian; post-accident variables |
| `ho-water` | Homeowners non-weather water | pure premium | Tweedie and its power; heavy tails and capping; a non-linear age curve; collinear size measures; a specific business question (a shut-off device discount) |

The real project assigns "a specific project selected from a pool"; here the candidate picks
the brief (see above).

## The data — `lib/pcpaData.ts`

Every attempt draws its own sample from a seed, so a second attempt is new data. Each case is
generated from an explicit model — GLM-shaped effects plus the frictions real data has (a
latent risk multiplier that prior claims partly reveal, total losses settling at ACV, a Pareto
large-loss tail) — and then **made dirty on purpose**: duplicates, placeholder codes, invalid
exposures, impossible ages, blanks that are more likely for some risks than others, leaking
and spurious variables. Every planted problem is **counted** (`GeneratedCase.issues`), and
`pcpaData.test.ts` checks the counts against the tables, so the examiner's notes can tell a
candidate exactly what was there to find.

Because the truth is known, `generateAssessment` draws fresh rows from the same model — with
missing values, without errors — plus each row's simulated outcome and its **true expectation**.
After submission the candidate scores those rows with their model and gets a Gini and a lift
chart beside the true model's, which is the ceiling no model can pass on that sample. That is
the rubric's "performs reasonably well on an assessment data set", made measurable.

The generator was checked by fitting the planted structure back out with statsmodels: Poisson
dispersion near 1 for the BOP case (so the notes say the Poisson/NB choice is about evidence,
not a foregone conclusion), gamma beating inverse Gaussian for auto, holdout Ginis close to the
true model's.

## The workspace — no new runtimes

Nothing is interpreted by the app. Both languages are their official WebAssembly builds, loaded
from their own CDNs at a pinned version (`lib/project/runtimeVersions.ts`) the first time a
candidate runs code:

- **R** — [webR](https://docs.r-wasm.org/webr/) (`lib/project/rRuntime.ts`). Base `glm()` covers
  every family the project needs; `library(x)` for a missing package installs its Wasm build
  first. Code runs as `source(file, echo = TRUE)`, RStudio's *Source with Echo*, and plots are
  captured from webR's canvas device.
- **Python** — [Pyodide](https://pyodide.org) in a module worker (`lib/project/pythonWorker.ts`)
  with numpy, pandas, statsmodels, scipy, scikit-learn and matplotlib; an import Pyodide doesn't
  ship is fetched from PyPI with micropip. `plt.show()` and figures left open at the end of a run
  land in the Plots pane, as in a notebook.
- **Spreadsheet** — [Fortune-sheet](https://github.com/ruilisi/fortune-sheet) (MIT), an
  Excel-style grid with a formula engine (`components/project/SpreadsheetEditor.tsx`, its own
  lazy chunk). Workbooks are `.sheet` files in a compact format (`lib/project/sheetFile.ts`);
  a sheet exports to `output/` as CSV (appendix-ready) or downloads as `.xlsx` through the
  existing `lib/xlsx.ts` writer.
- **Editor** — CodeMirror 6 with RStudio's keys: Ctrl/⌘+Enter runs the line or selection and
  steps down, Ctrl/⌘+Shift+Enter runs the file.

Neither runtime can be interrupted without cross-origin isolation (the app has none, on
purpose), so **Stop** restarts the session: variables go, files stay.

### One project folder

`hooks/usePcpaWorkspace.ts` holds the attempt's files — persisted to IndexedDB
(`lib/project/fileStore.ts`) because a workspace is megabytes — and `hooks/useProjectRuntime.ts`
keeps each runtime's file system the same as it, mounted at `/project` in both so relative
paths agree:

- **before a run**, every file the runtime hasn't seen at its current version is written in;
- **after a run**, every file the runtime created or changed is read back — so
  `png("output/lift.png")` or `plt.savefig(...)` appears in the file tree, persists, and can be
  attached to the report. A second-granular clock can't tell two writes in one second apart, so
  anything touched since the run began is compared by content.

The data sets are the CAS's: **read-only**. A run that overwrites one is told so and the original
is restored before the next run.

### Tools and workflows in the workspace

The workspace's **+** also adds Apply's own apps beside the files (2026-12-19):
a **Calculator** or a **Data Source** from Tools, and a saved **Workflow**, each
offered only to an account that can open it there (`useToolsAccess`,
`useWorkflowsAccess`). An app opens as a tab in the editor's strip — its path is
`tool:<slug>` or `workflow:<id>`, which no file can have — and is listed under
the folders as *apps*, removed from its ✕. A calculator draws the tool's own card
(`ToolCard`, the same engine as `/tools`); a workflow lists its calculations in
run order with their figures (`evaluateWorkflow`) and a link to its board.

Nothing an app computes enters the project until the candidate saves it: **Save
result to output** writes the tool's table (or its headline figures as
`result,value` rows) to `output/<name>.csv`, and a workflow's figures go one row
a figure as `step,result,value`, so R's `read.csv` or pandas reads them like any
other table. The logic is `lib/project/workspaceApps.ts` (pure, tested); the
panes are `components/project/WorkspaceApps.tsx`. The list of apps is kept per
attempt in the browser (`pcpa.apps.<attempt>`). A team's Code view is the same
workspace, so it has them too.

## Where an attempt is kept

The attempt's *record* — report, answers, ratings, timings — is small and lives in localStorage
(`hooks/usePcpaAttempts.ts`); its files live in IndexedDB. Both are written first, always, so
the workspace never waits on the network.

**Signed in, an attempt is also kept with the account**, and opens on any device the
candidate signs in on. `lib/project/projectSync.ts` is the client half; the tables are
`user_project_attempts` (one row per attempt, the record as JSON) and `user_project_files`
(one row per file, text as text and anything else as base64), in
`supabase/migrations/20260927_project_sync.sql`.

- **Last writer wins, row by row.** Each attempt and each file carries an `updatedAt`, and the
  later copy is kept, whichever side it is on. A deletion is a row too — a tombstone — so a
  file or attempt deleted on one device goes from the next one, rather than being put back by
  its older copy. The merges are pure and tested (`planAttemptSync`, `planFileSync`).
- **Writes** are queued by the stores on every change and sent debounced and coalesced (a
  keystroke is a local write; a pause is a remote one), and when the tab is hidden or closed.
- **Reads**: `hooks/useProjectSync.ts`, mounted by the tab itself (`pages/Project/index.tsx`),
  folds the account's attempts in on arrival and whenever the tab comes back into view; the
  workspace takes in an attempt's files when it opens it. A link straight to an attempt made
  on another device waits for the account before deciding there is no such attempt.
- **The data sets never leave the browser**: they are a function of the seed, so a new device
  draws them again, and they are the CAS's. The starter script is seeded only into a workspace
  that has never held a file, here or in the account, and every seeded file is dated to the
  attempt's start so any real edit is newer than it.
- **Ownership.** An attempt records the account it belongs to (`owner`). Signed in, a reader
  sees their account's attempts and any started signed out in this browser — which signing in
  takes into the account, files and all. Signed out, they see only the latter: an account's
  attempts stay with the account rather than being left to whoever uses the browser next.
  `visibleTo` in `lib/pcpaAttempt.ts` is the rule.
- A file past 2,000,000 characters in its stored form stays in the browser that made it.

**Signed out**, attempts are this browser's alone, and the Projects page says so — not
permanent, gone with the site data, not on another device — with the way to sign in and keep
them. Since the tab became Pro-only a signed-out reader never reaches that page; the rule is
kept because `visibleTo` still decides what a signed-in Pro reader sees of attempts this
browser made before.

## Submission and grading

- **Words** (`lib/pcpaReport.ts`) are counted the way a word processor counts them, body plus
  every appendix caption plus every cell of an appendix table. Over 1,250, or more than five
  appendices, is an automatic fail on the real project, so the Submit button stays disabled.
- **Clean run** (`cleanRun`) — "graders may run the code submitted with the project to evaluate
  whether it produces the outputs included in the summary report". A fresh runtime with only the
  data and the selected scripts runs them in order and reports which appendices it rebuilt.
- **Questions at submission** are cross-checked against the report after submission: a number
  the candidate gave should be a number the report contains (`crossCheckAnswers`).
- **Results** (`components/project/ResultsView.tsx`): the assessment data, the cross-check, the
  report checks against the post-project summary's common mistakes, the rubric with the
  evidence beside each criterion for the candidate to rate themselves, and the examiner's notes
  (planted issues with counts, the true effects, a passing report's shape). The CAS publishes no
  pass mark; the simulator's rule of thumb — 70% weighted, no domain under half — is labelled
  as its own.

On submission the code is snapshotted to `submission/` (read-only) and the report locks. A
rehearsal whose window closes unsubmitted can't be submitted, as on the real project.

## Exam P projects

Built 2026-12-19, from a brainstorm of a hundred Exam P projects cut to three, one per part of
the syllabus. They are **figures briefs** (`ProjectCase.kind = 'figures'`): the candidate
works a few figures out of invented data and delivers them with a short note, in place of
PCPA's GLM and report. They reuse everything an attempt has (the record, the sync, the
workspace with R, Python and the spreadsheet, the brief's page, Pro to start one); what
differs is its views, which are a Community Project's less the team, and how it is graded.

| Brief | Company | Syllabus | The figures | Planted in the data |
|---|---|---|---|---|
| The Fraud Flag | Northgate Auto Insurance | General probability | P(fraud \| flagged), P(fraud \| cleared), P(fraud \| flagged by the model and the checklist) | Fraud cases written back twice since September; open reviews (mostly flagged claims) with no outcome; an audit that is half fraud by design |
| The Deductible Menu | Pawsure Pet Insurance | Univariate | Expected payment per bill at a $250 and a $1,000 deductible, and per payment at $250, a year on | Only bills over $250 recorded (truncation); declined bills at $0; 6% inflation |
| The Dental Fund | Riverbend School District | Multivariate | The 95% fund treating everyone as independent, what the couples add to it, P(the largest cost passes the $3,000 stop-loss) | People who rejoined the plan listed twice; each couple listed from both sides; the one-sided 1.645 |

- **The material** is `data/examPProjects.ts` (`EXAM_P_CASES`): memo, colleagues' notes that
  point at the planted problems (and one that is simply wrong, like the board member who reads
  "catches 85%" as "85% of what it flags is fraud"), scope, dictionary, the questions (each
  figure with its `unit` and relative `tolerance`), what a strong answer does, and the concept
  pages it puts to work (`concepts`, on the brief and on each figure), which a figure's task lists.
- **The data** is `lib/examPData.ts`, reached through `generateCase` like PCPA's. Each case is
  drawn per attempt from a known model, seeded, and returns `figures`: per question, the value
  the data give read the way the scope says (the truth), the model's population value (for the
  examiner's notes), and **traps**, the value a candidate gets by missing a planted problem
  (`duplicates`, or two at once, `duplicates+open-reviews`). The truths are computed from the
  rounded rows actually written. `examPData.test.ts` holds every planted problem to moving some
  figure by more than twice its tolerance on every seed it tries, so missing one can't still
  score.
- **Grading** is `lib/figureGrade.ts`: a figure as typed (`$1,234.50`, `0.247`, `24.7%`) is right
  within its tolerance of the truth or of an `accepted` alternative (another sound method), close
  within five times it, else wrong; a wrong figure within tolerance of a trap names that problem.
  Under each field Deliver prints how the figure was read (`readAs`: "Reads as 52.0%"), and a
  chance over 100% or a negative amount is refused. **The grade is worked out once, at delivery,
  and kept on the attempt** (`attempt.grade`), so a later fix to a generator can't change a score.
  `caseDataVersion` in `lib/pcpaAttempt.ts` is raised when a generator's files change: an open
  attempt on an older one has its data drawn again and says so. The results
  (`components/project/FiguresResultsView.tsx`) show each figure with what the data give and the
  trap named in words, then the note beside a strong answer's points as boxes the reader ticks
  (`noteChecks`; no score), then **About your data** (what was planted, and the model's own figures). There is no fresh assessment draw
  (`generateAssessment` throws for these cases).
- **The views** are **Brief, Tasks, Data, Code and Deliver** (then Results): a Community Project's
  (`docs/team-projects.md`) without Team, since these are worked alone. The two draw the same parts:
  `components/project/ProjectViewNav.tsx` (the row of views), `ProjectParts.tsx` (the lead, the
  standing rows) and `FoldedBrief.tsx` (the outline of chips over folded sections). `attemptViews(phase,
  kind)` and `attemptRoute` are `lib/attemptViews.ts`. **Brief** (`FiguresBrief.tsx`) opens the
  attempt: the question, what is next, then Ask, Background, Scope, Data and Deliverables. **Ask is an
  email** (restored 2026-12-24): subject, sender with initials and role, when it came (the attempt's
  start), the body signed with a first name, and the files as attachments, each opening its columns;
  **Background** is the colleagues' notes as replies, sorted Relevant or Doubtful (`EmailMessage` and
  `EmailReply` in `BriefPapers.tsx`). PCPA's brief keeps its letterhead memo and slips. **Tasks**
  (`FiguresTasks.tsx` over `lib/figuresTasks.ts`) is derived from the work, never ticked by hand.
  **Data** (`FiguresData.tsx`) is each file with its columns. **Code** is the workspace.
  **Deliver** (`FiguresDeliverView.tsx`) is the figures, the note and Deliver, once every figure
  reads as a number and the note says something. An attempt is always Practice (no window): the start
  sheet hides the Rehearsal choice.
- **Opening a programme.** Exam P and FM have been open to everyone since 2026-12-24, tagged Preview (`PreviewTag`), with starting one Pro's; MAS-I and PCPA are still the approved accounts'. `OPEN_PROGRAMMES` in `lib/projectsAccess.ts` is
  the launch switch, one exam at a time (`docs/projects-launch-plan.md`).
- **Tests.** `lib/examProjectSolve.test.ts` solves every Exam P and FM brief a second time from the
  CSV files alone, with the other methods the scope allows, and holds the prose to the draws and the
  concepts to the exam pages. `e2e/exam-projects.spec.ts` works all nine figures briefs in the app;
  `e2e/exam-projects-runtime.spec.ts` does it with real R and Python, nightly
  (`.github/workflows/project-runtime.yml`, `PROJECT_RUNTIME=on`).

## Exam FM projects

Built 2026-12-19, from a brainstorm of a hundred Exam FM projects cut to three. They are
figures briefs on Exam P's framework, everything above applying unchanged, with two differences: the
data are a client's own records rather than a sample, so a figure's `model` is its `value` and
the results show **Other figures you can check** (the facts) in place of the model behind the data; and two
more units, `rate` (typed as `5.812%`, `5.812` or `0.05812`, shown to three decimals of a
percent) and `years`.

| Brief | Client | Syllabus | The figures | Planted in the data |
|---|---|---|---|---|
| The Refinance | Ortega household | Loans, nominal and effective rates | The balance right after the latest payment, the new loan's monthly payment, its effective annual cost with the points and closing costs | One payment carried an extra prepayment of principal; the offer prints an APR that is not the rate charged; the points are paid in cash, so they raise the cost without raising the loan |
| Fund the Settlement | Halden Life Assurance | Annuities, duration and convexity, immunization | The present value and Macaulay duration of the payments still owed, the face of the shorter zero-coupon bond in a Redington match | The first payment was made at signing; the valuation rate is per half-year; the bond menu's best yield is callable |
| The Serial Bond Issue | City of Riverton | Yield curves, bonds | The five-year spot rate bootstrapped from the par curve, the one-year forward from year 4 to 5, what a buyer wanting the minimum yield pays for the callable five-year bond | Par yields are not spot rates; the bond is callable at par in year 4, so a premium price is the price to the call |

- **The material** is `data/examFMProjects.ts` (`EXAM_FM_CASES`), written the same way as
  Exam P's: a memo, colleagues' notes that point at the planted problems (and one that is
  simply wrong, like the broker reading the APR as the rate), scope, dictionary, questions,
  a strong answer and the concept pages.
- **The data** is `lib/examFMData.ts`: each case is drawn per attempt from a seed (loan
  terms and history, a settlement schedule and bond menu, a par curve and term sheet), with
  the interest-theory helpers it needs (annuities, a level payment, a rate by bisection, PV
  with duration and convexity, bootstrapped discount factors, a bond's price). The truths are
  worked from the rounded values the files print; a trap closer to the truth than twice its
  tolerance is dropped. `examFMData.test.ts` holds every figure to keeping a trap that grades
  wrong, the refinance to amortizing to zero, the settlement match to being immunized (value
  and duration matched, convexity greater) and the callable price to the price to the call.

## MAS-I projects

Built 2026-12-19, on Exam P's figures briefs, from a brainstorm of a hundred MAS-I projects
cut to three, one per section of the syllabus. Everything above about figures briefs holds:
the same views, grader, Deliver and results screens, always Practice. What MAS-I adds is the
`number` unit (`FigureUnit`: a relativity, a count, an α, read and printed as a plain number)
beside `probability`, `dollars`, `rate` and `years`.

| Brief | Syllabus | The figures | Planted in the data |
|---|---|---|---|
| Auto Rating Plan | C, extended linear models | Relativities for a driver under 25, urban territory and a sports car, from a Poisson GLM | Short policies, mostly young drivers' (no offset reads them as safe); glass claims, mostly urban, in the claims file |
| Storm-Season Staffing | A, probability models | Expected property claims in a week of the busiest month, its 95th percentile, adjusters at 25 claims each | Auto reports in the same feed (thinning); a week of web reports sent twice; the season (one rate for the year) |
| The Excess Layer | B, statistics | A single-parameter Pareto α, P(a loss over $50K reaches $1M), the expected $1M xs $1M cost per loss over $50K | Losses seen only above each policy's deductible (truncation); losses stopped at their limit (censoring) |

- **The material** is `data/masIProjects.ts` (`MAS_I_CASES`), written like Exam P's: every
  company (Northfield Mutual), person and row is invented, and each brief has one colleague
  who suggests the mistake (claims per policy as frequency, the yearly average, fitting from
  $10,000 up).
- **The data** is `lib/masIData.ts`, through `generateCase`. The GLM is fitted in the app
  (`fitPoissonGlm`, Newton's method on the rating cells, which is the same fit as one row per
  policy), the busiest month and its Poisson percentile by `stormFigures` and
  `poissonQuantile`, and the Pareto in closed form (`paretoAlpha`: given X > d, X/d is Pareto
  with the same α, so α̂ = known losses / Σ ln(x/d)). A trap that doesn't move a figure on that
  sample by more than three tolerances is left off it (the offset doesn't move the urban
  relativity, since exposure doesn't depend on territory). `masIData.test.ts` reads every
  figure again from the CSV rows a candidate is handed, the way the scope says, and holds
  every planted problem to a trap on every seed it tries.

## Where things are

| | |
|---|---|
| The Projects tab's catalogue | `quiz/src/data/projects.ts` |
| Authored material & published rules | `quiz/src/data/pcpaProjects.ts` (Exam P's: `examPProjects.ts`; Exam FM's: `examFMProjects.ts`) |
| Exam P's and FM's data and figures; grading a figure | `quiz/src/lib/examPData.ts`, `quiz/src/lib/examFMData.ts`, `quiz/src/lib/figureGrade.ts` |
| MAS-I's briefs, data and figures | `quiz/src/data/masIProjects.ts`, `quiz/src/lib/masIData.ts` |
| Data generator | `quiz/src/lib/pcpaData.ts` |
| Attempts, modes, windows, paths, who sees what | `quiz/src/lib/pcpaAttempt.ts` |
| An attempt's views (the top-bar switcher) | `quiz/src/lib/attemptViews.ts` |
| Keeping attempts with the account | `quiz/src/lib/project/projectSync.ts`, `quiz/src/hooks/useProjectSync.ts`, `supabase/migrations/20260927_project_sync.sql` |
| The brief's outline | `quiz/src/lib/scrollSpy.ts` |
| Words, form rules, report checks | `quiz/src/lib/pcpaReport.ts` |
| Gini, lift, cross-check, rubric score | `quiz/src/lib/pcpaAssessment.ts` |
| CSV in/out | `quiz/src/lib/csv.ts` |
| Runtimes, file store, sheet files | `quiz/src/lib/project/` |
| Stores | `quiz/src/hooks/usePcpaAttempts.ts`, `usePcpaWorkspace.ts`, `useProjectRuntime.ts` |
| UI | `quiz/src/components/project/`, `quiz/src/pages/Project/` |
| E2E | `quiz/e2e/exam-projects.spec.ts`, `quiz/e2e/exam-projects-runtime.spec.ts` and `quiz/e2e/pcpa-project.spec.ts` (the lock signed out and without Pro; the rest signed in on Pro, `signIn(page, { pro: true })`; stops short of running code — the runtimes come from CDNs) |

To add a case: its material to `PROJECT_CASES`, a generator and an assessment draw to
`pcpaData.ts` (`CaseId`, `generateCase`, `generateAssessment`), and its checks to `CASE_CHECKS`
in `pcpaReport.ts`, and a tile icon to `components/project/BriefTile.tsx`. The tests hold the
dictionary and the generated columns together.
