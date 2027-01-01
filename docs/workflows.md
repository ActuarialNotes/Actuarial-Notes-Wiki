# Workflows

`/workflows` — a row of the sidebar, with **Tools** and **Data Sources** under it
(docs/cowork.md). It was the *Workflow Builder* under the Tools tab, then Cowork's second
place at `/cowork/workflows`; `/tools/workflow`, `/cowork/workflows` and
`/cowork/deliverables` now redirect here. A reader lays out an actuarial workflow —
**sources** (documents from Data Sources' publishers, and the tables they publish), **data**
(published tables, or a **CSV** of their own), **calculations** and whole **sub-workflows** as
steps, each input **linked** to the step its value comes from, with the **concepts** it rests on — watches it run
live on the Actuarial Tools engine, finds every one they have built in the **library** it opens on, and
**runs it in Claude** by copying it as a brief for the Actuarial Notes connector.

It is in Preview: `WorkflowRoute` in `App.tsx` admits the accounts `lib/workflowsAccess.ts`
approves (`hooks/useWorkflowsAccess.ts`, which also needs `COWORK_ENABLED` and `TOOLS_ENABLED`,
since it runs the tools engine) and sends anyone else to the dashboard. The e2e build opens it
to every viewer with `VITE_COWORK_PREVIEW=on`.

Since 2026-11-29 Workflows is the product the roadmap builds for practising actuaries (A14).
Decided and not built: every reader will see it as *In Development* with a
sign-up for updates (A15).

A workflow is a procedure to be read, so its page is a numbered **list of steps** in the order
they run, on a phone and on a wide screen. Until 2026-12-27 it was a board of cards and lines.
Every phase of the redesign is built (`docs/workflows-redesign.md` §8); the Formula tool and
picking a number by hand are held.
Since Phase 4 a tool's own page is the same list, opening as one step (see *A tool's page*).

| Piece | Where |
| --- | --- |
| The model: steps and their links, edits, run order, live evaluation, status, a strict run, templates | `quiz/src/lib/workflow.ts` |
| Task and judgment steps: what they hold, what they still need, and when an answer or approval stops counting | `quiz/src/lib/workflowAsk.ts` |
| Where each input's value can come from: the one registry | `quiz/src/lib/workflowSources.ts` |
| What one input can be filled from, and the edits each choice makes | `quiz/src/lib/workflowConnect.ts` |
| A workflow saved as a board of nodes and edges, read into steps | `quiz/src/lib/workflowOld.ts` |
| An uploaded CSV: reading it, and mapping its columns onto a tool's inputs | `quiz/src/lib/workflowCsv.ts` |
| The brief *Copy for Claude* writes | `quiz/src/lib/workflowBrief.ts` |
| The reader's workflows (localStorage), and the sub-workflow resolver | `quiz/src/hooks/useWorkflows.ts` |
| The library: which workflows it lists, the steps a card names, copying one | `quiz/src/lib/workflowLibrary.ts` |
| The library page | `quiz/src/components/workflow/WorkflowLibrary.tsx` |
| The page: the library at `/workflows`, a workflow at `/workflows/:id` | `quiz/src/pages/WorkflowBuilder.tsx` |
| A source step's document and table | `SourceResource.table` in `quiz/src/lib/coworkSources.ts`, authored in `quiz/src/data/coworkSources.ts` |
| The numbered list, and Still to do | `quiz/src/components/workflow/WorkflowSteps.tsx` |
| A step, open | `quiz/src/components/workflow/WorkflowStepView.tsx` |
| A calculation's card: its answer, tables and inputs, and where each value comes from | `quiz/src/components/tools/StepCard.tsx` |
| **Add a step** | `quiz/src/components/workflow/WorkflowAddMenu.tsx` |
| An empty workflow: the box for a file, and the search behind it | `quiz/src/components/workflow/StartSheet.tsx` |
| What a file was read as, its questions, and the goals it can start | `quiz/src/components/workflow/DataRead.tsx`, over `quiz/src/lib/{workflowRead,triangleAges,workflowGoals}.ts` |
| A task or a judgment, open | `quiz/src/components/workflow/WorkflowAskView.tsx` |
| The popups an input is connected through: what a step filled in, where an input comes from, deleting a step others use | `quiz/src/components/workflow/ConnectSheets.tsx` |
| What a data, document or sub-workflow step holds, and the popup that maps a table's columns | `quiz/src/components/workflow/WorkflowPanels.tsx` |
| The *Run in Claude* popup | `quiz/src/components/workflow/WorkflowClaudePanel.tsx` |

The `lib/` modules are pure and tested (`workflow*.test.ts`); the flows are
`e2e/workflow.spec.ts`.

## Steps

A workflow is `{ version: 3, steps }`, in the reader's order. Five things are steps:

| Kind | What it is | `ref` |
| --- | --- | --- |
| `data` | A Data Sources tool (life table, price index, yield curve), a **CSV** the reader uploaded, a **document's table**, or their **own data** described or pasted in | the tool id, `csv`, the document's id, or `custom` |
| `tool` | Any other Actuarial Tool | the tool id (`reserving.chain_ladder`) |
| `workflow` | A whole workflow as one step: one from the reader's library, or a template | the workflow's id, or `template:<id>` |
| `task` | Something for a person or their assistant to do, with the form its answer takes | `task` |
| `judgment` | A choice somebody makes, gives a reason for and approves | `judgment` |

A **concept**, and a **document with no table**, is not a step. It sits on the steps that rest on
it (`step.concepts`, `step.documents`; `attach`, `detach`).

A tool may be in a workflow more than once (Bornhuetter-Ferguson on two priors). A tool step
stores only its **own** input, the fields the reader moved off their defaults (`stepOwnInput`), so
a judgment never touched still reads as *left at its default* in the result.

## Links

**A link is held by the input it fills.** `step.links` is keyed by the input, a field (`trend`) or
a column of a table (`rows.cdf`), and each entry names the step the value comes from. There is no
list of connections anywhere: what a step uses (`uses`), what uses it (`usedBy`) and the run order
(`runOrder`) are read off the links. Every link moves a value.

**One registry says where a value can come from**: `workflowSources.ts`. It gathers the hand-offs
the engine defines (`ToolSpec.next`) and the column and scalar sources of `lib/toolColumns.ts`, one
entry per input and giving tool, each with a stable id that a link stores. A new source goes in
`toolColumns.ts`; `workflowSources.test.ts` checks every tool. A CSV or a document's table is
linked through a mapping instead (`via: 'table'`).

**A step fills itself in** (`autoFill`). Added after another, it takes each empty input from the
nearest step above it that can supply it, and a popup lists what it filled in (see *Connecting an
input*). Something the reader typed is left alone, and so is a
figure that fits more than one input of the tool (one fitted trend is a frequency's or a
severity's). A method in the reserve review takes its **CDF** from Development to Ultimate and its
**Latest** straight from Age-to-Age Factors, whose origins come with it.

**A value typed over a linked one is kept.** A step stores it under `changed`, keyed by the field
(`trend`) or the cell (`rows.cdf.2023`, the row named by its first text column), and
`evaluateWorkflow` lays it over what the link brings (`withChanged`). The open step says so in
one line, with the linked value and **Change it back** (`changedEntries`). Adding or deleting a
row makes the whole table the reader's. Removing the link drops the entries typed over it.
`StepRun.linked` is what the links alone would have given.

**Where each input stands** is derived, never stored (`stepStatus`): `linked`, `published` (a
figure from the Assumptions Bank or a filing), `yours`, `default` or `missing`. `stillToDo` is the
default and missing numbers over the whole workflow. An emptied number is stored as empty, so the
step stops handing on a result worked from the old one.

**Remove can be undone.** Removing a step shows one line with **Undo** for eight seconds, or until
the next change. `removeStep(wf, id, now, runs)` can also keep the values its steps were running
on, as the reader's own, which the popup that names the steps using it offers.

### Workflows saved before this

`parseWorkflow` reads the old shape (`nodes`, `edges`, with or without `grid: 2`) through
`workflowOld.ts`: each hand-off becomes links, a concept or a document with no table goes onto the
steps its lines led to, and a line that carried nothing is dropped.
`fixtures/workflowsV2.json` is seventeen old workflows with the inputs, answers and errors they
had, and `workflowOld.test.ts` holds every one to the same.

## Tasks and judgments

Two kinds of step are answered by a person, or by their assistant, and not by the engine
(`lib/workflowAsk.ts`, since 2026-12-28). The app still calls no model: an answer is typed or pasted in.

- **A task** holds what to do, the steps it **can use** (`step.sees`) and what to **answer as**: words,
  a number, or a table with named columns. It is Missing its answer until that form is met: a number
  reads as one, and a table has every cell filled. Its table is the step's `csv`, so a calculation
  takes its columns the way it takes an uploaded file's. A block copied from a chat or a spreadsheet
  can be pasted over the cells (`pasteCells`).
- **A judgment** holds a question, at least two options, the choice, the reason, and the approval with a
  name and a date. An option's number is typed, or is a step's own result (`option.from`), which is read
  live and never copied.
- **The number chosen can fill a later input** (`via: 'answer'` on the link), and so can a task's. It is
  offered under the input, and never filled in by itself. It is read as it would be typed there: `5` is
  5% in a percent input.
- **An answer and an approval are of what they rested on.** Each keeps a fingerprint (`basis`) of what
  was asked and what every step it uses held. When a figure behind it, the question, an option, the
  choice or the reason changes, the step is Missing again. The approval isn't deleted, so putting the
  figure back brings it back. A step's name isn't part of it.
- **The marks stay the two there were.** What is left to do is Missing, one thing at a time: the
  question and options, then the choice and reason, then the approval (`askToDo`). Until then the
  results that use it are grey, as they are for a default.
- What a step can use counts as using it (`uses`), so it runs after those steps, is never moved above
  them, and can't close a loop. A new one starts out using the step it was added after.
- **A copied workflow's judgments aren't approved** (`duplicateWorkflow`), so last quarter's approval
  isn't taken into the next one.
- In a sub-workflow, neither is a last step: what is handed on is still the calculations (`lastSteps`).
  What one still needs shows on the host's Still to do.
- The brief for Claude asks it to do the tasks, in the form given. For a judgment nobody has approved, it is
  told to say what it would choose and why, then wait. The approver's name is left out of the brief.

**The name is typed, not proven.** Workflows are kept in the browser, with no account behind them, so an
approval records what somebody said. It isn't a signature.

## A strict run

A plain run still works a result out from default numbers, and draws it grey. A **strict run** shows
no such result (since 2026-12-28). It is the workflow's own setting, `strict: true`, switched from the
title's menu (**Strict run**, On or Off), kept when the workflow is stored or copied, and off for a
template and on a tool's page.

- **What is held is what a plain run greys** (`heldBack`, the same steps as `restsOnDefault`): a step
  with an input Missing or still Default, a task with no answer, a judgment nobody approved, and every
  step that uses one, at any distance. Each is held with the steps it waits on. `heldIn` is that for a
  strict workflow, and for a plain one only what runs on an example beside the reader's file (below).
- **A held step's row has no result.** One with something of its own to do keeps its mark. One with
  nothing to do says "Waiting on Chain Ladder" where it said what it uses (`waitingOn`).
- **Open, it says why** in place of the answer (`heldReason`, `StepCard`'s `held`): "No result yet.
  Expected is still the tool’s default." Its working, warnings, figure and the answer's column of its
  table go with the answer. Its inputs stay, so the reader can fill them in.
- **A judgment can't be approved** while a step it uses is held, and shows no figure from one.
- **Still to do** says the run is strict. Nothing else about it changes.
- **The brief** (`STRICT_RUN`) tells the assistant to stop at the first such step, name the input and
  wait, and gives "No result:" with the reason where a plain brief gives the result.
- **`strictRun(wf, resolve)`** is the same run for a caller with no screen: `finished`, or `stopped`
  with the first step, in run order, that has something to do (`at`), everything still to do, and the
  results of the steps that aren't held.

**An example's answer isn't shown beside the reader's file** (since 2026-12-29), strict or not. Once a
workflow holds a CSV, a calculation whose whole table or triangle is still the tool's own, or that has
nothing but default numbers, is held in the same way (`onExample`), with every step that uses it. Open,
it says what it needs from the file: "This step uses nothing from long.csv yet. It needs Latest and
CDF, and no column there has those names." A single setting left at its default (a tail, how many
years) only greys the result. A sub-workflow, and a published data tool, aren't held.

Two things a strict run doesn't do yet. A held step still shows the values it takes from the held
steps above it, as inputs. **See the table** opens the tool's full card, which works its own answer out.

## The list

`WorkflowSteps` draws `runOrder` as an `ol` on one line down the left. A closed row is the step's
name, what it uses by name ("Uses Age-to-Age Factors and Development to Ultimate"), and its result
under the result's own label (`leadTile`). Numbers are places in the order: they move when a step
is added or deleted, and no sentence names a step by one. With a step open, the steps it uses are
filled on the line, and the line between them is lit.

**Two marks, and no others** (`InputMark`). **Default** is a number that is still the tool's own;
**Missing** is one the tool needs and doesn't have. A choice left as the tool set it has no mark
(`marksDefault`). A row carries the mark for its own inputs; a result that rests on a default at
any distance is grey (`restsOnDefault`). **Still to do**, above the list, names every one of them
(`stillToDo`, `toDoLabel`), folded when more than two steps have any; a line opens its step at
that input.

**The open step.** On a phone it is drawn in its place in the list, and its header closes it. From
`lg` it is beside the list, which keeps a fixed width, and the last step is open until another is
chosen. `WorkflowStepView` is both. A calculation is a `StepCard`:

- It takes a tool, an input, where each value comes from and what was changed, and knows nothing
  about workflows, so Phase 4 can make it the tool's own page.
- A number is a field to type in, or to drag sideways (style guide §13.17). A supplied one says "from **Trend Fit**" under it, the name
  opening where else it could come from; one typed over says what it was, with **Change it back**.
- A table fits its card at 390 px. Each column is as wide as its figures and its header's longest
  word, a computed column that doesn't fit is left out (the answer above has it), and whole numbers
  are shown where a column reads in them. The link under it opens every row and column in a popup:
  **See all 20 rows** when the card stops at 12, **See the table** otherwise.
- A percent box reads `5` and `5%` alike (`readTyped`). A pasted block fills from the cell it lands
  on (`pasteRows`, `pasteTriangle`).

- **More** (⋯, beside the answer) is the sheet a tool's page has (`ToolMoreSheet`): Show working,
  **Learn the method** with the reader's level, Tested against, the copies and the download. On a
  strict run it gives no result either. It has no Start again: a step has nowhere to undo one.

Under it: the concepts and documents put on the step, if any, a note, and **Delete step**. Until
2026-12-29 the table, the working, the method and each concept were four rows here, each drawn its
own way.

**An empty workflow** asks for the reader's data first (`StartSheet`; "Starting a workflow", below).

**Add a step** opens a popup of pages. The first is the same search, then **Can use what’s here**
(`canUseHere`: the tools not in the workflow that a step in it can fill something of, most inputs
first), then the kinds of step: Data, Calculation (a practice area →
its tools), Task, Judgment, Concept (an exam → its sections' concepts, or search), Source or Workflow. The step
goes after the open one, else at the end. A concept, or a document with no table, goes on that
same step.

## Starting a workflow

An empty workflow asks for the reader's data first (`StartSheet.tsx`, 2026-12-30): the box for a file
is the first and largest thing on the page, with Paste, and on a screen with no mouse it says nothing
of dropping. **Start without a file** is one tap to the search over every calculation, three common
places to start and **Add a step**, for work such as pricing a bond.

A file is checked (above), then **What do you want to work out?** lists the goals it can start
(`lib/workflowGoals.ts`):

| Goal | From | Adds |
|---|---|---|
| Ultimate claims | a triangle | Age-to-Age Factors, Development to Ultimate, Chain Ladder |
| Ultimate claims | a table with origins, latest claims and CDFs | Chain Ladder |
| Development factors | a triangle | Age-to-Age Factors |
| Annual trend | a table of periods and values | Trend Fit |

A goal is offered only when its first calculation takes the file by `guessMapping`. `addGoal` adds the
file and then each calculation after the last, filled in by `autoFill` as one added by hand is, with no
popup to close. **Choose the steps yourself** adds only the file. Without a triangle the screen says
that Ultimate claims needs one, and its shape.

## Connecting an input

An input is connected from the input, never by drawing a line. `lib/workflowConnect.ts` is what it
can be filled from and what each choice does; the card (`StepConnect` in `StepCard`) only draws it.

- **What a new step filled in.** Each time a step links something on being added, a popup lists the
  inputs and the step each comes from, with **Change** and **Undo** (`unlink` with exactly those keys;
  the step stays).
- **Where an input comes from.** The name in "from **Trend Fit**", or *Use another source*, opens
  `SourceSheet`: steps already here (`inputChoices().here`, leaving out any that rest on this one),
  tools that could be added for it, a CSV, typing it in, or the tool's own default. Typing in
  (`typeInput`) starts from the numbers there now.
- **Under an input that is Default or Missing**, one way (`fillers`), with **Use another source** beside
  it when there is a second. A whole table or triangle is offered the reader's own data first: *Use* a file here that
  fits it, else *Upload a CSV*, with a tool that could make it behind **Use another source** (since 2026-12-30). Any other input is
  offered *Use* the nearest step that can fill it, else *Add* a tool that could. A file of the reader's that no
  column could be matched in comes first, under the first number the table needs, as *Choose columns in long.csv*. Typing is not offered
  as a button (removed 2026-12-29, the maintainer's request): the box is there to type in. The
  published figures an input takes stand beside it.
- **A step added for an input** (`addStepFor`) goes straight above it, fills itself in, and is linked
  to that input.
- **A column is chosen by itself** where a tool can fill it alone, and otherwise with its whole table
  (`connectKey`). A file chosen for one column of a table that is already partly filled takes only
  that column and the one naming the rows (`guessFor`).
- **Deleting a step others use** names them first: *Delete and keep the numbers*, or go back to the
  defaults. One nothing uses goes at once. Both can be undone.
- **Move up** and **Move down** trade places with the next step, never past one it uses or one that
  uses it (`canMove`).

## A tool's page

Since 2026-12-28 `/tools/<slug>` and `/data-sources/<slug>` are a list of steps too
(`ToolPage` in `pages/Tools.tsx`, drawing `components/workflow/WorkflowEditor.tsx`, the editor a
workflow's page draws; `lib/toolSteps.ts` is the page's rules, pure and tested).

- **It opens as one step, drawn as the tool's own page** (`StepCard`'s `page.alone`): the answer
  large with its picture and **More** (⋯), then the inputs, each typed where it is printed. No
  number, no note, no way to delete it. One line under the answer says which numbers are still the
  tool's own ("Every number here is still the tool’s default.", `defaultsLine`) in place of a Default
  mark on each. An input a tool could fill names it as a link ("Add Trend Fit"), once per tool, with
  **Use another source** when there are others.
- ***Use in* adds the next tool below, on the same page** (`toolsToUseIn`: the tools that take the
  step's result and aren't on the page yet). The new step fills itself in and says what it filled in.
  The page is then the numbered list, with Default and Missing marks and Still to do, and every step
  offers its own *Use in*.
- **Learn the method** and **Practice** are rows at the end of a step (in a workflow the method is in More). There is no button held at the foot.
- **The steps are kept for the tab** (`sessionStorage`, with the run link they started from, so a
  different link starts again). The page's own tool still remembers its numbers on the device between visits.
- **A run link opens as before**, as one step on the link's numbers, which are the reader's own.
- **An account with Workflows sees Save as a workflow** once there are two steps: the steps go to the
  library as "<first> to <last>" (`adopt` in `hooks/useWorkflows.ts`) and open at `/workflows/:id`.
  **An account with only Tools is shown nothing of Workflows**: the title reads "<tool> + 1 more", Add a
  step offers data and calculations only, and no popup says *workflow*.
- **A figure is printed to two decimals, and with none when it is whole** (`shownValue` in
  `lib/toolTemplate.ts`), on a tool's page and in a workflow alike. A focused field shows every digit,
  and Show working, the whole table, the selection exhibit and a changed value's sentence keep the
  engine's precision.

## Running it in Claude

The header's **Run in Claude** opens a popup with the workflow's goal, **Copy for Claude**, and
the two steps: add the Actuarial Notes connector to Claude or ChatGPT once (its address, with a
copy button, and a link to Settings → AI assistants), then paste the workflow into a new chat.
The popup shows what Claude is given.

**The app calls no model and holds no key.** An earlier version deployed the workflow from the
browser on the reader's own Anthropic API key; it was taken out — a secret key typed into a
web page and kept in its storage is a key any script on the page can read. The reader's own
assistant runs the workflow instead, through the connector's tools on the same engine as the
cards (docs/ai-connector.md).

**The brief** (`describeWorkflow` in `lib/workflowBrief.ts`) is the goal, then how to run it
(`HOW_TO_RUN`, the connector's contract as instructions: every figure from `run_tool`, never the
arithmetic; `get_concept` for each concept a step rests on; nothing invented; warnings quoted; a
short report to finish), then every step in run order. A calculation says:

- **where each input comes from**, by the step's name and the key `run_tool` takes it under ("From
  step 2 (Development to Ultimate): CDF (`rows.cdf`)"), or a sentence for each column of a file
  ("Period uses the Quarter column.", `mappingSentences`). A link that brings nothing yet, such as
  one to a judgment nobody has approved, is said to be waited on;
- **what the reader typed over a linked value**, every one, with the linked value, and to keep theirs;
- **what is Missing**, and **what is still the tool's own**, its numbers and its choices apart;
- **the input to run, whole**, and what it gave with its warnings. It holds the defaults too and is
  never cut, because a calculator given no value for a field runs on its worked example's and
  doesn't warn. A published or filed figure stays a reference, so the assistant's run records its source.

At the foot, **Published figures** lists each document once with the figures taken from it, where it
prints them, whether they are fact checked, and the inputs that use them (`publishedIn`). The
reader's own data is included as it is, a file up to its first 200 rows.

`workflowBrief.test.ts` follows each template's brief through the connector's own `run_tool`, on
the inputs the brief prints, and holds every step to the same result.

## The library

Workflows opens on the **library** (`/workflows`), the way a design tool opens on its files
rather than on a blank canvas. Since 2026-12-29 it is also where everything a workflow is made from
is browsed (`components/workflow/WorkflowLibrary.tsx`):

- **A cover**, dark in both themes, with one search and **New workflow**. The search narrows
  everything below it at once: the reader's workflows (titles and goals), the templates and every
  tool (`toolsByArea`, over `searchTools`).
- **Tabs** under it, which stay at the top while the page scrolls: All, Yours, Templates,
  Calculations and Data, each with its count.
- **Your workflows**: every workflow the reader has built, as a grid of cards, the most recently
  edited first (`libraryWorkflows`). A card is its picture, its practice area's icon, the title,
  how many of its steps use the reader's numbers with a bar (`workflowProgress`: the steps that
  rest on no Default or Missing number), and when it was last edited (`editedLabel`). Its ⋯ menu
  renames it in place, duplicates it (`duplicateWorkflow`, the copy leading the grid as the newest
  edit) or deletes it (a second tap confirms).
- **Templates**: a tile per template with its picture, its goal in full and its steps by name,
  each with its tool's icon. A template opened is a **draft**: it is drawn from its address
  (`/workflows/<id>?template=<template>`, so a reload keeps it) and saved to the library at the
  reader's first change to it (`draft` and `keep` in `hooks/useWorkflows.ts`).
- **Browse by practice area** (All): a tile for each area with its count, which opens that area's
  tools under the tiles. Calculations and Data list every area's. A tool's row is its icon, its
  name and the question it answers; it opens a popup with **Start a workflow with <tool>**
  (`startWith` in `hooks/useWorkflows.ts`: a new workflow whose first step it is) and **Open
  <tool>** (the tool's own page).

**One colour and one cover design for each practice area** (`AREA_LOOK` in `lib/workflowLibrary.ts`).
The colour is the area's family hue (`lib/familyColor.ts`, style guide §14.2), worn by its tiles,
icons and progress bars. A workflow's card and a template's tile take the area most of their
calculations are in (`workflowArea`). The picture is the shared cover art (`components/ui/Cover.tsx`,
style guide §14.1), drawn from the workflow's title, so each title has its own. Each tool's icon is
in `components/workflow/toolIcons.ts`, which a test holds to the engine's list.

**A workflow's page wears the same colours** (2026-12-29; style guide §14). Its top bar is a strip of
the art on its card. Each step has an icon tile in its practice area's colour (`stepArea`,
`stepIcon`, `components/workflow/AreaTile.tsx`), as do the tools and areas in Add a step, and the
boxes a reader types in are shaded with the step's area. All of it is behind `colour`, which
`WorkflowEditor` turns off on a tool's page.

**There is no Save.** Every change is kept as it is made, so every workflow with a step is in
the library and is what the + menu's *Workflow* page offers as a sub-workflow
(`subWorkflowChoices`). A workflow started and left empty is let go the next time the library
opens — on arriving there rather than on leaving a workflow, so one is never pulled out from
under the reader. The old `Workflow.saved` mark is still read from storage and decides nothing.

**Each workflow is an address**, `/workflows/<id>`: the page takes its workflow from the URL
(`StepsPage`, which makes it the store's open one), an id that names none goes back to the
library, and the header's back arrow goes back to wherever the workflow was opened from
(`useBack`, falling back to the library). The title's menu renames, duplicates, empties or deletes the
workflow; opening another one is the library's job.

## Sub-workflows

A workflow from the library, or a template, goes in another workflow as **one step**
(kind `workflow`), so a workflow can be built and read at whichever level of detail suits: a
rate indication as one step in a pricing review, or opened up into its six steps.

- **What links into it** goes into the steps inside it that nothing inside feeds: the host step's
  `links` are keyed by the inner step and its input (`n1/points`). **What it hands on** is its
  **last calculations'** results (`lastSteps`), a link naming the inner step it reads (`from:
  'n2/n6'`). A sub-workflow inside a sub-workflow adds one more part to either path. Only an
  input nothing inside already fills can be linked, so no value has two sources.
- `evaluateWorkflow(wf, resolve)` runs the sub-workflow whole on its own steps' inputs
  (`StepRun.inner`), and its row shows its last calculation's headline figure (`headline`, off `StepRun.exits`),
  or how many of its steps need input (`innerErrors`). Open, it lists its steps in run order
  with their figures, and what links into it ("Trend Fit: Points from cpi.csv").
- **Open this workflow** goes into it, at its own address, so the header's back arrow (or the
  browser's Back) comes back up to the workflow it is a step of. A **template** opens as a copy
  of the reader's own, added to their library, and the step is pointed at the copy — so what is changed inside
  is what the step runs. A sub-workflow is resolved by id each time (`resolverFor`, over the
  library and the templates), so editing a library workflow changes every workflow it is in, and
  its row reads under its current title (`withResolvedLabels`).
- **Never inside itself**: `canNest` refuses a workflow in itself, or in
  any workflow it holds at any depth; the + menu greys such a workflow out. A sub-workflow
  deleted from the library says so on its row. Evaluation stops nesting at six levels.

## Sources

**Source**, in Add a step, is: the documents the reader has taken first, then every
publisher's catalogue, or a search over document titles (`searchSources`). A document with a table is a step; any
other goes on the step that rests on it. It shows the publisher (a tap goes to their page in
Data Sources), the document's kind and date, **Read the document** (the concept popup, the same
reader Data Sources opens it in, walking the workflow's documents in run order), and what it
supplies (`SourceResource.assumptions`, each with its locator). A document goes in a workflow
once, and putting it there adds it to the reader's library in Data Sources, as **Add** does.

A document that **publishes a table** carries its shape in the catalogue
(`SourceResource.table`: the publisher's columns, its row labels, and a locator). In a workflow
that table becomes the step's data (`documentStep` copies it onto the step's `csv`), and from
there it is a CSV in everything but name: `stepTable` hands it to `tableMap` and the
evaluator, so a link maps its columns or one of its cells onto a calculation's inputs
exactly as an uploaded file's are, and the mapping editor offers a cell's row by its label
("Collision", not "Row 7").

**Nothing is invented.** A figure appears in a catalogue table only once it has been read off
the publisher; otherwise the cell is blank. The step lets the reader fill the blanks in
from the document (and add a row, remove one, or start over from the publisher's shape); the
row counts the figures still to fill in, and a blank cell carries nothing down a link. The
brief for Claude carries the table as read and tells the assistant that a blank is a figure
not yet read — to ask for it, never to fill it in.

**FSRA's loss trend benchmarks** are the first such table:
`Resources/Benchmarks/FSRA Private Passenger Automobile Loss Trend Benchmarks (2025).md`, the
benchmark past trend and range of future trends by coverage that FSRA reviews an Ontario auto
rate filing against. FSRA's site refuses automated reads, so its figures are not transcribed;
the rows are its coverages and the cells are for the reader. Link a coverage's trend into
**Trend Factor** and the factor runs on it.

## Your data, as a CSV

Data comes in through **one box** (`components/workflow/DataDrop.tsx`, 2026-12-28), drawn on an
empty workflow, on the + menu's *Data* page and round a CSV's own step: a file **dropped** on it, a
file **chosen**, or cells copied from a spreadsheet and **pasted** (the Paste button, or the keyboard
while the box has focus). Pasted cells are read exactly as a file is and become a step named *Pasted
table*. `parseCsv` reads the header row, quoted cells, and comma, semicolon or tab, up to 2,000 rows,
60 columns and 300 KB; more than that says so and nothing is cut. **Title rows** over the headers are left
out (`headerRow`, `CsvTable.above`), as are columns with nothing in them. A row named Total, Grand total or
Sum (or All, in a triangle) is **left out**, so it isn't read as one more year (`CsvTable.left`). A spreadsheet file, or anything else that isn't text,
is refused with what to do instead (`readCsvFile`). The step keeps the file as text,
cell for cell, and shows its columns, what each holds (`columnKind`: dates and periods, values, or
text) and its first eight rows, numbers set right, with **Show all N rows** and **Replace the file**.

### What a file was read as

`lib/workflowRead.ts` (`readDataFile`, 2026-12-30) says what the table is and keeps what the reader
answers about it on the table itself, so every step that uses the file follows a changed answer:

- **Ages** (`lib/triangleAges.ts`): "12", "12 mo", "Age 12", "1 yr". Headers that only count periods
  ("Dev 1", "1, 2, 3") don't say how long one is, so the reader is asked (`CsvTable.period`, in
  months). Calendar years aren't ages. "Year 1" and "Q1" could head any table, so they are ages only
  over rows that get shorter going down.
- **A list** with a row for each year and age becomes a triangle (`CsvTable.list` keeps the rows), or
  stays a list with **Keep it as a list**. With several amounts the reader picks one. Two rows for one
  year and age leave no one amount to use, so it stays a list and says why; so does a list that is full
  to its last corner, which is a table by age and no triangle.
- **Running totals or not**: when an amount is below the one before it on its row, the reader says
  whether the row is running totals or each period's own amount, which is then added up
  (`CsvTable.amounts`). This is the one sum done on a file, and only when the reader asks for it.
- **Paid or reported** (`CsvTable.claims`): filled in when the amount's column, the title, the first
  header or the file's name says one and not the other ("The file says paid."), and asked otherwise.
  Every step that rests on the file and has the choice takes it (`claimsOf` in `lib/workflow.ts`),
  "from **q3.csv**" under it. It isn't a link: a choice made on the step wins, and two files that
  differ give nothing.

**The file is shown before anything is added** (`components/workflow/DataRead.tsx`): "A claims
triangle", "3 accident years, ages 12 to 36 months", a picture of it, what was left out with **Put it
back**, and the questions. The button that goes on waits for the answers. On an empty workflow it is a
screen of its own (`DataStart`), from Add a step a popup (`DataCheck`). A file uploaded for one input
goes straight in unless its ages or amounts are in question; paid or reported is then asked in the
popup that shows its columns. **Replace the file** keeps the answers given for the last one
(`carryAnswers`) and shows the new file only when it asks something new or is a different kind of table.

**A file's table is read, not typed in**, so none of its cells is a box (`style-guide.md` §13.17).
A figure is changed in the calculation it fills, where the change is said and can be put back, or by
replacing the file.

The CSV is **linked** to a calculation once its columns are mapped onto the tool's inputs: open
the file's step, choose the calculation under *Choose what it fills*, and pick the columns
(`CsvMapping`, one entry per field; `linkTable`):

- a **table** input (Trend Fit's points, On-Level Factors' rate changes, a cash-flow list…)
  takes one CSV column per table column — the dates or periods into its text column, the
  values into its number columns — and every row of the file becomes a row of the table;
- a **triangle** input takes the whole file, origins down the first column and ages across the
  header, when the file has that shape (`triangleShaped`);
- a **date** or **number** input takes one cell: a column, and its last, first or n-th row.

A calculation added after a CSV starts from a guess (`guessMapping`): a table's columns by name
(`matchColumns`), and only when every column the tool needs is found; a triangle by shape, and a file
with that shape is never taken for a table's columns; never a single cell, since which row is a judgment.
A number column is never taken only because it holds numbers: until 2026-12-29 a file of Accident
Year, Age and Paid went into Chain Ladder as claims and factors, and gave an ultimate of 88,800. The
exceptions are the column naming the rows, and tools that take any numbers (Trend Fit's Value,
Column Arithmetic's A and B) when the file has exactly as many as they need.
The mapped values travel as the file's own text and the engine reads them as it reads anything
typed, so a cell it can't read is named by the tool's own error. A linked
triangle is compared with the card's cell by cell, as numbers (`sameTriangle`), so it counts as
changed only when the reader changes it. Nothing is computed from the
file by a mapping: it only moves cells. Under the table the step says "Period and
Value from **cpi.csv**", and the file's own step says which column fills what, under each
calculation ("Period uses the Quarter column.").

## Templates

`TEMPLATES` lays out three workflows a syllabus reading walks through — a reserve review
(chain ladder and Bornhuetter-Ferguson), a rate indication (the loss ratio method) and bond
pricing and risk. `workflow.test.ts` holds every template's tool ids to the engine and its
concepts to `Concepts/`, and runs each one cleanly.

## Storage

localStorage only (`actuarial_workflows_v1`), every workflow and which is open, read back
field by field (`parseWorkflow` drops a step it can't read and any link that would close a loop). Which is open follows the address; the store's `currentId` is what its `update`
edits.
