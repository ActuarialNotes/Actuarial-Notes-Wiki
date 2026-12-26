# Workflows

`/workflows` — a row of the sidebar, with **Tools** and **Data Sources** under it
(docs/cowork.md). It was the *Workflow Builder* under the Tools tab, then Cowork's second
place at `/cowork/workflows`; `/tools/workflow`, `/cowork/workflows` and
`/cowork/deliverables` now redirect here. A reader lays out an actuarial workflow —
**sources** (documents from Data Sources' publishers, and the tables they publish), **data**
(published tables, or a **CSV** of their own), **calculations**, **concepts** and whole
**sub-workflows** as steps on a grid, joined by **directed connections** — watches it run
live on the Actuarial Tools engine, finds every one they have built in the **library** it opens on, and
**runs it in Claude** by copying it as a brief for the Actuarial Notes connector.

It is in Preview: `WorkflowRoute` in `App.tsx` admits the accounts `lib/workflowsAccess.ts`
approves (`hooks/useWorkflowsAccess.ts`, which also needs `COWORK_ENABLED` and `TOOLS_ENABLED`,
since it runs the tools engine) and sends anyone else to the dashboard. The e2e build opens it
to every viewer with `VITE_COWORK_PREVIEW=on`.

Since 2026-11-29 Workflows is the product the roadmap builds for practising actuaries (A14).
Two things are decided and not built: every reader will see it as *In Development* with a
sign-up for updates (A15), and its redesign as a list of steps (`docs/workflows-redesign.md`,
A13).

It is Concept Craft's board (docs/concept-craft.md) with the physics taken out. Concept
Craft is a map to be discovered, so its cards float on a force simulation; a workflow is a
procedure to be read, so every step **stays where it was put** — snapped to a fine grid,
anywhere on an unbounded board.

| Piece | Where |
| --- | --- |
| The model: steps, connections, edits, run order, live evaluation, templates | `quiz/src/lib/workflow.ts` |
| The grid: snapping, the gutter between cards, placement, the line between two cards | `quiz/src/lib/workflowGrid.ts` |
| An uploaded CSV: reading it, and mapping its columns onto a tool's inputs | `quiz/src/lib/workflowCsv.ts` |
| The brief *Copy for Claude* writes | `quiz/src/lib/workflowBrief.ts` |
| The reader's workflows (localStorage), and the sub-workflow resolver | `quiz/src/hooks/useWorkflows.ts` |
| The library: which workflows it lists, a card's drawing of its board, copying one | `quiz/src/lib/workflowLibrary.ts` |
| The library page | `quiz/src/components/workflow/WorkflowLibrary.tsx` |
| The page: the library at `/workflows`, a board at `/workflows/:id` | `quiz/src/pages/WorkflowBuilder.tsx` |
| A source step's document and table | `SourceResource.table` in `quiz/src/lib/coworkSources.ts`, authored in `quiz/src/data/coworkSources.ts` |
| The board | `quiz/src/components/workflow/WorkflowBoard.tsx` |
| The **+** menu | `quiz/src/components/workflow/WorkflowAddMenu.tsx` |
| A step's and a connection's panel | `quiz/src/components/workflow/WorkflowPanels.tsx` |
| The *Run in Claude* panel | `quiz/src/components/workflow/WorkflowClaudePanel.tsx` |
| A linked field, on the primary colour | `ToolCard`'s and `EditableTable`'s / `TriangleGrid`'s `linked` |
| Shared with Concept Craft | `components/craft/CraftControls.tsx` (the map buttons), `lib/craftLayout.ts` (the camera), the `.craft-floor`, `.craft-drawer-in` / `.craft-sheet-in` classes, the concept popup |

All four `lib/` modules are pure and tested (`workflow*.test.ts`); the flows are
`e2e/workflow.spec.ts`.

## Steps

| Kind | What it is | `ref` |
| --- | --- | --- |
| **Source** | A document from a publisher under Data Sources — and, when it publishes one, its table as data | the resource's id (`fsra-ppa-loss-trend-benchmarks`) |
| **Data** | A Data Sources tool (life table, price index, yield curve), a **CSV** the reader uploaded, or their **own data** named and described or pasted in | the tool id, `csv`, or `custom` |
| **Calculation** | Any other Actuarial Tool | the tool id (`reserving.chain_ladder`) |
| **Concept** | A vault concept page: the method, definition or judgment a step rests on | the page name |
| **Workflow** | A whole workflow as one step — one from the reader's library, or a template | the workflow's id, or `template:<id>` |

A tool may be on the board more than once (Bornhuetter-Ferguson on two priors); a concept
only once. A tool step stores only its **own** input — the fields the reader moved off their
defaults (`stepOwnInput`) — so a judgment never touched still reads as *left at its default*
in the result, exactly as on the tool's own card.

## Connections

A connection runs one way, out of a card's right edge (its **port**) into the next card's
left edge. A workflow never loops (`connectReason` refuses a step to itself, a duplicate and
a cycle), so it always has a run order (`runOrder`: every step after the steps that lead into
it, otherwise column by column, top to bottom).

What a connection *does* is read off its two ends (`edgeKind`):

- **a link** (`handoff`) — tool to tool along a hand-off the engine already defines
  (`ToolSpec.next`, the card's *Send to…*). The values flow: `evaluateWorkflow` runs every
  tool step live and lays the hand-off's fields over the next step's input, so a chain reads
  the way one card does.
- **feeds** — any other step to a tool. Descriptive: no tool wires these two, so the reader
  says what passes along it (the connection's note), and Claude carries the values across.
- **informs** — a concept to a step; **applies** — a step to a concept.

**The reader's triangle reaches the method.** Development to Ultimate hands on CDFs, which name
no origin, so a method fed by it (Chain Ladder, Bornhuetter-Ferguson, Benktander, Cape Cod) also
takes its rows from the Age-to-Age Factors step behind the CDFs: one row per origin of the
triangle, at its latest diagonal (`triangleSeed` in `lib/workflow.ts`, `triangleRows` in
`lib/toolColumns.ts`). The run records it in `piped` as `rows.origin` and `rows.latest` from the
triangle's step. A method whose rows the reader typed keeps them. A column the triangle can't
supply (Bornhuetter-Ferguson's expected claims) keeps the example's figures only while the
triangle is the example; otherwise it is blank and the step says so. The tool pages do the same
on *Use in* (`intoFor` in `components/tools/useToolCard.ts`).

**A value typed over a linked one is kept.** A step stores it under `changed`, keyed by the field
(`trend`) or the cell (`rows.cdf.2023`, the row named by its first text column), and
`evaluateWorkflow` lays it over what the connection carries (`withChanged`). The step's panel
says so in one line, with the linked value and **Change it back** (`changedEntries`). Adding or
deleting a row makes the whole table the reader's. Removing the connection or the step it came
from drops the entries with it. `StepRun.linked` is what the connections alone would have given.

**Remove can be undone.** Removing a step or a connection shows one line with **Undo** for eight
seconds, or until the next change; Undo puts back the step, its place and its connections.

Only a concept's connection carries a word on the board (`edgeLabel`): values moving from
one step to the next are the line itself, solid and heavier for a link. Every line is its own
way into the connection's panel — a wide, unseen stroke under it takes the tap.

### Colour is a link

A linked value wears the **primary colour** everywhere it shows. With a step's panel open,
each field a link fills is drawn on it in the step's own card (`ToolCard`'s `linked` — the
value of a number, date or choice, every cell of a table or triangle), and on the board the
upstream card shows the figure that field came from on it too (`carriedTile` finds which of
its headline figures the hand-off carried; a table hand-off marks the card's figure without
claiming one). Above the card, one line on a tint of the same colour says it:
"**Annual trend** linked to **Trend Fit**" — the field name brings the field into view on the
card, the step's name opens that step's panel. A linked value is shown to four places (it
arrives at full precision), and a change made to it gives way to the link.

## The board

Drag a card anywhere: it snaps to the nearest point of a 24 px lattice (the floor's dots), on
an unbounded board — negative positions included. Two cards never overlap and always keep a
gutter for a line between them (`overlaps`): a card dropped on another lands in the nearest
place it fits (`nearestFit`), and a dashed outline shows where while it is dragged, so a move
is never refused. Drag from a card's port onto another card to connect them, or tap the port
and then the card. Tap a card for its panel, a line for its own. Drag the empty board to pan;
pinch or wheel to zoom — the same camera as Concept Craft's. The board is always dark, like
Concept Craft's.

New steps are laid a `STEP` apart (a card and a gutter), so a chain built by adding step after
step comes out evenly spaced; templates are written in `STEP`s. A workflow saved on the first,
coarse grid (one card per cell) has no `grid: 2` and is spread onto the fine one as it is read.

The **+** opens a menu of pages: *what kind of step?* → Data (the Data Sources and *Your own
data*), Calculation (a practice area → its tools), Concept (an exam → its sections' concepts,
read off the exam pages as Concept Craft's starter packs are, or search every concept page).
A step added while another is selected goes **after** it — a `STEP` to its right, connected
from it — so a chain is built by adding step after step; a second step after the same one is a
branch, laid under the first. With nothing selected it goes beside the board's right edge.

A tool step's panel holds the tool's own `ToolCard` (embedded: no sources, no *Send to…*),
so its inputs are set exactly as on `/tools/<slug>`.

## Running it in Claude

The header's **Run in Claude** opens a panel with the workflow's goal, **Copy for Claude**, and
the two steps: add the Actuarial Notes connector to Claude or ChatGPT once (its address, with a
copy button, and a link to Settings → AI assistants), then paste the workflow into a new chat.
The panel shows what Claude is given.

**The app calls no model and holds no key.** An earlier version deployed the workflow from the
browser on the reader's own Anthropic API key; it was taken out — a secret key typed into a
web page and kept in its storage is a key any script on the page can read. The reader's own
assistant runs the workflow instead, through the connector's tools on the same engine as the
cards (docs/ai-connector.md).

**The brief** (`describeWorkflow` in `lib/workflowBrief.ts`) is the goal, then how to run it
(`HOW_TO_RUN`: the connector's contract as instructions — every figure from `run_tool`, never
the arithmetic; `describe_tool` before changing a tool's input; `get_concept` for each concept
step; judgments left at their defaults named as the reader's call; nothing invented when a step
lacks data; warnings quoted; a short report to finish), then every step in run order: its kind,
the question it answers, the reader's note, what leads into it and out of it — a link with the
fields it carries, a *feeds* connection with its note — and for a tool the input it currently
runs on, its result, the judgments left at their defaults and its warnings. The reader's own
data is included verbatim.

## The library

Workflows opens on the **library** (`/workflows`), the way a design tool opens on its files
rather than on a blank canvas. First **Start a workflow**: a **New workflow** tile and a tile
per template, each drawn as its board. A template opened is a **draft**: it is drawn from its
address (`/workflows/<id>?template=<template>`, so a reload keeps it) and saved to the library at
the reader's first change to it (`draft` and `keep` in `hooks/useWorkflows.ts`). Then **Your workflows**: every workflow the reader has
built, as a grid of cards, the most recently edited first (`libraryWorkflows`). A card is a
drawing of the board — each step a block where it sits, in its kind's colour, each connection a
line (`workflowThumbnail`, read off the saved layout, never a screenshot) — then the title, the
number of steps and when it was last edited (`editedLabel`). Its ⋯ menu renames it in place,
duplicates it (`duplicateWorkflow`, the copy leading the grid as the newest edit) or deletes it
(a second tap confirms). Past eight workflows the header offers a search over titles and goals.

**There is no Save.** Every change is kept as it is made, so every workflow with a step is in
the library and is what the + menu's *Workflow* page offers as a sub-workflow
(`subWorkflowChoices`). A workflow started and left empty is let go the next time the library
opens — on arriving there rather than on leaving a board, so a board is never pulled out from
under the reader. The old `Workflow.saved` mark is still read from storage and decides nothing.

**Each workflow is an address**, `/workflows/<id>`: the board takes its workflow from the URL
(`BoardPage`, which makes it the store's open one), an id that names none goes back to the
library, and the header's back arrow goes back to wherever the board was opened from
(`useBack`, falling back to the library). The title's menu renames, duplicates or deletes the
workflow; opening another one is the library's job.

## Sub-workflows

A workflow from the library, or a template, goes on another workflow's board as **one step**
(kind `workflow`), so a workflow can be built and read at whichever level of detail suits: a
rate indication as one card in a pricing review, or opened up into its six steps.

- **What links into it** goes into its **first calculations** — the ones nothing inside it
  leads into (`sourceSteps`, `entrySteps`) — along the engine's hand-offs, as overrides on
  those inner steps' inputs; **what it hands on** is its **last calculations'** results
  (`sinkSteps`, `exitSpecs`; a sub-workflow inside a sub-workflow hands on through its own).
  So `edgeKind` reads a line into or out of one as a link when any of those hand-offs exists.
  A link only ever enters at a first step: a hand-off into a step inside, already fed from
  within, would have two sources for one value.
- `evaluateWorkflow(wf, resolve)` runs the sub-workflow whole on its own steps' inputs
  (`StepRun.inner`), and its card shows its last calculation's headline figure (`StepRun.exits`),
  or how many of its steps need input (`innerErrors`). Its panel lists its steps in run order
  with their figures, and what links into it ("Trend Fit: points linked to cpi.csv").
- **Open this workflow** goes into it, at its own address, so the header's back arrow (or the
  browser's Back) comes back up to the workflow it is a step of. A **template** opens as a copy
  of the reader's own, added to their library, and the step is pointed at the copy — so what is changed inside
  is what the step runs. A sub-workflow is resolved by id each time (`resolverFor`, over the
  library and the templates), so editing a library workflow changes every board it is on, and
  its card reads under its current title (`withResolvedLabels`).
- **Never inside itself**: `canNest` refuses a workflow on its own board, or on the board of
  any workflow it holds at any depth; the + menu greys such a workflow out. A sub-workflow
  deleted from the library says so on its card. Evaluation stops nesting at six levels.

## Sources

The + menu's first page is **Source**: the documents the reader has taken first, then every
publisher's catalogue, or a search over document titles (`searchSources`). A source step is a
document the work rests on, named — its panel shows the publisher (a tap goes to their page in
Data Sources), the document's kind and date, **Read the document** (the concept popup, the same
reader Data Sources opens it in, walking the workflow's documents in run order), and what it
supplies (`SourceResource.assumptions`, each with its locator). A document goes on a board
once, and putting it there adds it to the reader's library in Data Sources, as **Add** does.

A document that **publishes a table** carries its shape in the catalogue
(`SourceResource.table`: the publisher's columns, its row labels, and a locator). On the board
that table becomes the step's data (`sourceStep` copies it onto `WorkflowNode.csv`), and from
there it is a CSV in everything but name: `stepTable` hands it to `link`, `edgeKind` and the
evaluator, so a connection maps its columns or one of its cells onto a calculation's inputs
exactly as an uploaded file's are, and the mapping editor offers a cell's row by its label
("Collision", not "Row 7").

**Nothing is invented.** A figure appears in a catalogue table only once it has been read off
the publisher; otherwise the cell is blank. The step's panel lets the reader fill the blanks in
from the document (and add a row, remove one, or start over from the publisher's shape); the
card counts the figures still to fill in, and a blank cell carries nothing down a link. The
brief for Claude carries the table as read and tells the assistant that a blank is a figure
not yet read — to ask for it, never to fill it in.

**FSRA's loss trend benchmarks** are the first such table:
`Resources/Benchmarks/FSRA Private Passenger Automobile Loss Trend Benchmarks (2025).md`, the
benchmark past trend and range of future trends by coverage that FSRA reviews an Ontario auto
rate filing against. FSRA's site refuses automated reads, so its figures are not transcribed;
the rows are its coverages and the cells are for the reader. Link a coverage's trend into
**Trend Factor** and the factor runs on it.

## Your data, as a CSV

The + menu's *Data* page takes a **CSV upload** (`parseCsv`: the header row, quoted cells,
comma, semicolon or tab, up to 2,000 rows, 60 columns and 300 KB — a larger file says so
rather than being cut). The step keeps the file as text, cell for cell, and its panel shows
its columns, what each holds (`columnKind`: dates and periods, values, or text) and its first
rows, with **Replace the file**.

Connected to a calculation, the CSV is **linked** once its columns are mapped onto the tool's
inputs, on the connection's panel (`CsvMapping`, one entry per field):

- a **table** input (Trend Fit's points, On-Level Factors' rate changes, a cash-flow list…)
  takes one CSV column per table column — the dates or periods into its text column, the
  values into its number columns — and every row of the file becomes a row of the table;
- a **triangle** input takes the whole file, origins down the first column and ages across the
  header, when the file has that shape (`triangleShaped`);
- a **date** or **number** input takes one cell: a column, and its last, first or n-th row.

Connecting a CSV starts from a guess (`guessMapping`, in `link`): a table's columns by name
first, then by kind; a triangle by shape; never a single cell, since which row is a judgment.
The mapped values travel as the file's own text and the engine reads them as it reads anything
typed, so a cell it can't read is named by the tool's own error. Nothing is computed from the
file — a mapping only moves cells. On the step's card the filled fields wear the primary
colour, and the note says "**Points** linked to **cpi.csv**". The brief for Claude carries the
file whole (up to 200 rows) and what each connection maps.

## Templates

`TEMPLATES` lays out three workflows a syllabus reading walks through — a reserve review
(chain ladder and Bornhuetter-Ferguson), a rate indication (the loss ratio method) and bond
pricing and risk. `workflow.test.ts` holds every template's tool ids to the engine and its
concepts to `Concepts/`, and runs each one cleanly.

## Storage

localStorage only (`actuarial_workflows_v1`), every workflow and which is open, read back
field by field (`parseWorkflow` drops a step it can't place and any connection that would
loop). Which is open follows the address; the store's `currentId` is what its `update`
edits.
