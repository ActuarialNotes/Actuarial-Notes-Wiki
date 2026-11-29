# Projects for every exam (plan)

Roadmap X13, proposed 2026-11-29. **Nothing here is built.** Until a phase lands,
`docs/pcpa-project.md` is what the code does. This plan is written iteratively with the
maintainer: each round adds decisions to §1 and narrows the open questions in §9.

## 0. The idea

Today a project is the PCPA simulator: a brief, data drawn from a known model, a workspace
(R, Python, a spreadsheet), a report, and grading against the truth the generator knows. The
plan is to offer a project for **every exam** a Pro reader studies, not only the one exam sat
as a project, and to give projects more places to work in than R, Python and a sheet.

What carries over unchanged: the attempt and its two modes (Rehearsal, Practice), the overview
and its checklist, the views switcher, the account sync (`projectSync.ts`), the IndexedDB file
store, the `/project` folder every environment shares, read-only data sets and the clean run.

What has to be generalized: `CaseId` is a closed union of three cases, `ProjectCase` assumes a
GLM (a target, a dictionary, a Gini assessment), `Language` is `'r' | 'python'`, the report's
limits are PCPA's constants, the results assume a model's predictions, and Practice draws the
Projects card only for an exam sat as a project (`PracticeHome.tsx`, `hasProject`).

## 1. Decisions

| # | Decision | Decided |
|---|---|---|
| P1 | Working a project stays **Pro**; reading a brief stays free, for every exam. | 2026-11-29 |
| P2 | The first new kind is the **engagement** (§3.2): figures graded against the truth. | 2026-11-29 |
| P3 | The pilot exam is **Exam 5**. | 2026-11-29 |
| P4 | New environments wanted: the **Tools canvas**, the **Notebook**, the **Triangle workbench**, and the **Inbox**, **SQL** and **Calculator** (§5). Order in §8. | 2026-11-29 |
| P5 | The plan lives in this file, with X13 in roadmap §3.4. | 2026-11-29 |
| P6 | An app-format engagement's window is **7 days**, about 6 to 8 hours, labelled as ours. | 2026-11-29 |
| P7 | Every engagement asks for a **short report**: 500 words, 3 exhibits. | 2026-11-29 |
| P8 | **Everything inside a project is Pro**, every environment included. | 2026-11-29 |
| P9 | Project grades feed **no mastery and no Analytics** for now; revisited after the pilot. | 2026-11-29 |
| P10 | The exam page gets a **foot row**, "Projects for this exam", beside Readings. | 2026-11-29 |

Rules kept from the vault and the PCPA simulator, which no phase may break:

- **Only PCPA's project is a real exam format.** Every other exam's project is the app's own
  practice format, and its page says so: the time budget, limits and rubric are ours, not the
  examining body's. A brief's facts row reads "Actuarial Notes project", never a transcribed rule.
- **The cases are invented and say so.** Published figures a brief uses (a life table, a yield
  curve, an OSFI filing, a bank assumption) come from Data Sources or the Assumptions Bank with
  their source, never typed in.
- **The app calls no model.** Every grade is computed: a tolerance, a planted issue found, a
  checklist ticked, a self-rating beside its evidence.
- **The truth is computed by the engine people use.** Where a brief's answer is a calculation
  the Tools engine performs (`lib/tools/`), the grader runs that tool on the true data rather
  than a second implementation.

## 2. The framework (Phase 0)

A **brief** becomes data the views read, not a PCPA case:

```ts
interface ProjectBrief {
  id: string                       // was CaseId; now an open string
  programme: string                // 'pcpa', 'cas-5', ...
  kind: ProjectKind                // 'model' | 'engagement' | 'audit' | 'simulation' | 'memo'
  title; company; line; question; memo; stakeholders; scope  // as today
  dictionary: DataFile[]           // as today
  environments: EnvironmentId[]    // which workspaces it offers, first is the default
  deliverables: Deliverable[]      // §4
  questions: SubmissionQuestion[]  // as today
  strongReport: string[]           // the examiner's notes
}
```

Each kind is one module behind one interface, so a new brief is data plus, at most, a
generator:

```ts
interface ProjectKindModule {
  generate(brief, seed): GeneratedCase       // data sets + the truth + counted issues
  grade(brief, generated, submission): Grade  // one section per deliverable
  checklist(brief, attempt): ChecklistRow[]   // what the overview lists
}
```

A **programme** (`data/projects.ts`) gains its own limits (`wordLimit`, `appendixLimit`,
`windowDays`, `estimatedHours`) and a `format: 'exam' | 'app'` that decides whether its facts
are labelled as the body's or ours.

Moves, in order, each with PCPA's tests and `e2e/pcpa-project.spec.ts` green:

1. `CaseId` → `string`; `PROJECT_CASES` keyed through a registry.
2. `Language` → `EnvironmentId` (`'r' | 'python' | 'sheet'` to start); `starterScript` per
   environment.
3. The limits read from the programme, not the constants.
4. `pcpaData` / `pcpaAssessment` / `pcpaReport` become the `model` kind's module. File names
   can stay; the registry is what changes.
5. `ResultsView` draws a list of grade sections the kind returns.
6. Practice's Projects card is drawn for any exam with briefs (`PROJECT_PROGRAMMES` lookup by
   exam key already exists; the condition stays, the data grows).

The attempt record gains `briefId` and `environment` (with `caseId` / `language` read as
before by `normalizeAttempt`), so no saved attempt breaks and no migration is needed:
`user_project_attempts` stores the record as JSON.

## 3. The kinds

| Kind | The candidate | Graded on | Fits |
|---|---|---|---|
| `model` (PCPA today) | cleans data, fits a model, writes a report | assessment data, planted issues, rubric | PCPA, MAS-I, MAS-II, SRM, PA, ATPA |
| `engagement` | produces figures and the exhibits behind them | each figure against the truth, required exhibits, report | 5, 7, 8, 9, FM, FAM, ALTAM, ASTAM, 6C |
| `audit` | finds and fixes planted errors in a colleague's work | errors found and fixed, of the counted plants | any; first 5, 6C, 7, FM |
| `simulation` | estimates by simulation, then checks it exactly | error against the exact value, convergence shown | P, MAS-I, ASTAM |
| `memo` | advises a stakeholder | key points ticked (`essayChecklist.ts`) | 6C/6U, 9, the DISCs, COP |

### 3.2 The engagement (the first new kind)

An engagement hands over data drawn from a known process and asks for **figures**: an
indicated rate change, an unpaid estimate, a premium, a reserve, a capital ratio. Each figure
is a deliverable with a tolerance band, and the results show the candidate's figure, the true
one, and how far each judgment moved it.

Because real work has no single right answer, a figure is graded two ways:

- **Against the truth** the generator knows (the true ultimate, the true trend), within a wide
  band. This is what the method can reach on that sample.
- **Against the candidate's own selections**: the grader reruns the method with the
  candidate's stated judgments (LDFs, trend, tail, credibility) through the Tools engine. A
  mismatch here is an arithmetic or mechanical error, which is the useful feedback; a match
  with a figure far from the truth is a judgment to discuss in the examiner's notes.

That second check is why judgments are deliverables too (a selected LDF per age, a selected
trend), entered on the Submit view or read from a named range in the sheet.

## 4. Deliverables

```ts
type Deliverable =
  | { kind: 'figure'; id; label; unit; tolerance: { truth: number; reproduce: number } }
  | { kind: 'selection'; id; label; shape: 'number' | 'vector' | 'choice' }  // a judgment
  | { kind: 'exhibit'; id; label; required: boolean }   // a table or chart file in output/
  | { kind: 'report'; wordLimit; appendixLimit }
  | { kind: 'predictions'; file }                       // the model kind's assessment scoring
  | { kind: 'findings'; file }                          // the audit kind's list of errors
```

The overview's checklist rows come from this list, so a brief with no report has no word-count
row.

## 5. The environments

R, Python and the spreadsheet stay. The new ones, each its own lazy chunk, each reading and
writing the shared `/project` folder so a candidate can mix them:

- **Exam-day sheet.** The spreadsheet under Pearson VUE's function list
  (`lib/sheetRules.ts`, `data/pearsonVueFunctions.json`): the sheet a CAS candidate sits with.
  Mostly built already; offered on CAS briefs.
- **Tools canvas.** No code: the candidate chains the app's calculators as steps, each judgment
  an explicit input, and the run is the deliverable. Built on the Workflows board and
  `ToolCard` (`docs/workflows.md`), and it waits on the Workflows redesign
  (`docs/workflows-redesign.md`) rather than building on the board that redesign replaces.
- **Notebook.** Markdown, R, Python and sheet cells in one document that is also the report,
  so the figures in the text are the figures the code made. The word count counts its prose.
- **Triangle workbench.** A reserving bench: a triangle drawn from the data, points excluded by
  a tap, averages picked per age, a tail chosen, ultimates and the unpaid figure updating as
  each is picked. Its selections are the engagement's `selection` deliverables. Built on Age-to-
  Age Factors' selection exhibit (`lib/toolColumns.ts`).
- **Inbox.** Scripted stakeholder messages that arrive during the window (a scope change, a
  question, a red herring), each with a reply the brief expects or one it should ignore. No
  model: the messages, their times and what each expects are authored in the brief. Works in a
  Rehearsal, where the window is a clock.
- **SQL.** A SQL console (DuckDB-Wasm or sql.js, decided in Phase 3) over the CSVs in `data/`,
  for joining policy and claims files as practitioners do; results save to `output/`.
- **Calculator.** For P and FM: a calculator of our own design with the functions the SOA's
  approved models offer, not a copy of any model's face, logging every keystroke so the results
  can show where a calculation went wrong.
- **Offline.** Download the data pack (`.xlsx` via `lib/xlsx.ts`, or CSVs), work in Excel or
  RStudio, upload the deliverables. Cheap, and offered on every brief.

## 6. The Exam 5 pilot

Two engagement briefs, both invented insurers, both drawn from a known process so the truth is
known:

1. **Reserve review.** A paid and reported triangle (10 × 10) and earned premium, drawn from a
   development pattern with a known tail and a planted change in case reserving adequacy.
   Figures: unpaid by accident year and in total. Selections: LDFs, tail, the BF a priori.
   Exercises chain ladder vs BF vs Cape Cod and spotting the reserving change (Friedland ch. 13).
2. **Rate indication.** Five years of premium, exposures, losses and rate changes, drawn from a
   known trend and with a planted rate change mid-year. Figures: the indicated change and the
   on-level premium. Selections: trend, development, the permissible loss ratio. Exercises the
   loss ratio method end to end (Werner & Modlin ch. 5–8).

Environments: the sheet (default), the exam-day sheet, R, Python, Offline. The Triangle
workbench joins brief 1 when Phase 3 builds it.

The grader reruns `reserving.chain_ladder`, `reserving.bornhuetter_ferguson`,
`reserving.cape_cod`, `ratemaking.on_level_factors`, `ratemaking.trend_factor` and
`ratemaking.loss_ratio_method` with the candidate's selections (§3.2), so the check is the same
code that reproduces Friedland's and Werner & Modlin's exhibits in CI.

## 7. Where it shows

- **Practice's home:** the Projects card for any exam in focus with briefs, saying how many.
- **The exam page:** a foot row, "Projects for this exam", beside Readings.
- **The start sheet:** groups by programme as today; the exam in focus's group first.
- **Today:** nothing. A project is the reader's choice, not the day's session.

## 8. Phases

| Phase | What | Done when |
|---|---|---|
| 0 | The framework (§2): PCPA moved onto it, nothing visible changes | PCPA's unit and e2e tests pass unchanged |
| 1 | The engagement kind, figure and selection deliverables, the Exam 5 pilot (§6), the card for every exam with briefs | two Exam 5 briefs graded both ways in tests over many seeds |
| 2 | Triangle workbench and the exam-day sheet as environments | brief 1 workable start to finish in the workbench |
| 3 | Notebook, SQL, Offline | one PCPA and one Exam 5 brief worked in each |
| 4 | Audit and simulation kinds; Inbox; Calculator | one brief each, on 5/FM and P |
| 5 | Fan out: one or two briefs for every ready and beta exam; the memo kind | every ready exam has a brief |
| — | Tools canvas | after the Workflows redesign (A13) lands |

## 9. Open questions (for the next round)

The first round's five (time budgets, reports, the Pro boundary, mastery, the exam page) were
decided as P6 to P10.

**The demo** (`docs/demos/project-desk.html`, built 2026-11-29) plays each environment's loop
on one page: nine short projects, each a brief, a workspace, Submit and a graded result, with
invented cases drawn from a seeded model so New data gives a fresh case. Its second pass (the same day) made the loop
readable while playing: every project states its job in one line, lists its steps above the
workspace, ticks each as the player does it, shows a tip for the next one and pulses the control
it needs; each move shows its effect at once (the estimate's change, the sender's reply, the
answer drawn on the chart); and a result short of three squares offers the same case again.
That goal strip is a candidate for the real attempt's overview checklist. A Bauhaus
pass was tried and mostly taken back the same day; what the maintainer kept from it, and decided
(2026-11-29):

- **The app's own look**: black and white, rounded, outlined cards, the system typeface.
- **One colour for Projects, a teal (hue 174, off the exam ladder's 221 to 360), and it only ever
  marks the next action**: the next step, the control to touch, the button that moves on. Results
  are ink (a filled, half-filled or empty circle), never green, amber and red.
- **Every project says what it is for in plain words**, in the brief and on screen: what you are
  trying to figure out, the idea behind it, what each thing on screen is, the steps, and how it
  is scored (the demo's `GUIDE` table). Panels carry a caption saying what they hold.
- **An i control explains whatever is touched** in full sentences; right-click or long-press does
  the same.
- **Information is a layer**: an explanation, the brief and the result open over a blurred page
  (the app's popup has no blur, style guide §13.5; the maintainer chose blur for these), and on a
  phone an explanation is a sheet from the foot with a Close button.
- **Each project has a diagram of how it works** (the demo's `DIAGRAMS`): in the brief, and behind
  a How it works button in the workspace.
- **No sideways scrolling on a phone**: the triangle shows one column at a time as a dot plot, each
  year's growth a dot against a dashed line at the selected average, so the odd ratio is seen
  rather than read; the audit is one card per year under a pinned inspector.

It is a prototype of
the feel, outside the app and its code; Phase 0 starts from `docs/pcpa-project.md`'s code, not
from it. What playing it should settle: which environments earn a place in Phase 2 and 3, and
whether the results screen's shape (score, three squares, a check per deliverable, examiner's
notes) is the one every kind should share.
