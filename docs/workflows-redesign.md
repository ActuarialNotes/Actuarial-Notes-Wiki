# Workflows redesign: the build plan

Roadmap **A13**. Written 2026-11-28 from four rounds of design review with the maintainer. The
screens are on the design page, *Workflows Redrawn*
(<https://claude.ai/artifact/JWtDtuahrzfwJBR7RpANms>, round 4 at the top; private to the
maintainer). `docs/workflows.md` describes what is built today and stays true until each phase
here lands; the phase that changes a behaviour updates that doc in the same PR.

**Where this sits (2026-11-29, roadmap A14).** Workflows is the product for practising
actuaries, and this build is its first step. Two later pieces are named there and are not in
the five phases here: workflows saved on the account, and the **workpaper**, the record of a
run (each input and where it came from, each tool and its version, each judgment). Before
this build lands, every reader is shown Workflows as *In Development* with a sign-up for
updates (A15).

## 1. What changes, in one page

Today a workflow is a free board of cards joined by lines. A board has five kinds of step and
four kinds of line, and only one kind of line moves numbers. Two of the three templates draw
lines that carry nothing, a partly linked step looks finished, and on a phone the step's sheet
covers the board.

After this build:

1. **A workflow is a numbered list of steps**, in run order, on a line down the left. The board
   is gone, on a phone and on a wide screen.
2. **A step says what it uses, by name.** "Uses claims.csv and Development to Ultimate" on the
   closed step; "from Development to Ultimate" under each input of the open one.
3. **A value is connected from the input that needs it.** Tap the input, choose where it comes
   from. Nobody draws a line.
4. **A new step fills itself in** from the steps already there, and lists what it filled in,
   with Undo.
5. **Only two things are marked**: **Default** (a number that is still the tool's own, not the
   reader's) and **Missing**. A result that rests on a Default is grey. **Still to do** lists
   both.
6. **Concepts and documents are not steps.** A step's concept is its **Learn the method** row; a
   published figure sits on its input with where it was read.
7. **A custom formula is a tool**, Formula, with named inputs, one line of arithmetic and one
   named result.

## 2. Decisions

Made by the maintainer in the review. Don't re-open without a new reason.

| # | Decision |
|---|---|
| W1 | The Worksheet design: a list of steps, no board. A new step fills itself in (the self-wiring idea from the rejected board alternative). |
| W2 | A custom formula is its own tool. An input never holds a formula. |
| W3 | Steps are numbered in run order. Numbers move when a step is added or deleted. |
| W4 | The mark for a number that isn't the reader's is **Default**, the word the tool pages already use (`ValueSource` `default`). Not "Example". |
| W5 | No "confirm your defaults" step. A choice left as the tool set it has no mark in a workflow. *Run in Claude*'s brief still names it as the reader's call. |
| W6 | Formula takes single numbers and `+ − × ÷` with brackets. No columns, no functions. |
| W7 | A pair with no hand-off is not refused. The reader may pick any number of the right kind from an earlier step. |

## 3. The words

One name per thing. These go into the `app-copy` skill's glossary in the phase that first
prints them.

| Thing | Say | Not |
|---|---|---|
| The whole thing, and one item | **Workflow**, **step** | Worksheet, exhibit, board, card, node |
| Where an input's value comes from | "from **Development to Ultimate**" | linked, piped, hand-off, feeds |
| What a closed step draws on | "Uses claims.csv and Development to Ultimate" | from ① ③, Takes |
| A value still the tool's own | **Default** | Example, sample, placeholder |
| An input with nothing in it | **Missing** | blank, none, Needs input |
| The list of both | **Still to do**, in two groups: Missing, Default numbers | To finish, To confirm |
| A step filling itself in | "Benktander filled in 2 inputs" | connected itself, auto-wired |
| A CSV's columns | "Period uses the **Quarter** column." | Period ← Quarter, mapping |
| A step's concept | **Learn the method** (the tool page's row) | Rests on, informs, applies |
| A step's result | the tile's own label and value ("IBNR 1,204") | Gives, output |
| The formula tool | **Formula**, shown as "Formula: Loss & LAE ratio" | custom calculation, expression |
| Buttons | what they do: "Use AIRB's 7.8%", "Add Expense Ratios", "Change it back" | Apply, Link, Reset |

A step's number is only its place in the order. It is never used in place of a name.

## 4. The model

`lib/workflow.ts` keeps its name and its place. The shape changes; `parseWorkflow` reads the
old shape and returns the new one, so nothing a reader has saved is lost (localStorage key
`actuarial_workflows_v1` unchanged, `version: 3` in place of `grid: 2`).

```ts
interface Workflow {
  id: string; title: string; goal: string; updatedAt: number
  version: 3
  steps: WorkflowStep[]          // was nodes; no col/row
}

interface WorkflowStep {
  id: string
  kind: 'data' | 'tool' | 'workflow'   // was + 'source' | 'concept'
  ref: string                    // tool id, 'csv', 'custom', a document's id, a workflow's id
  label?: string; note?: string; data?: string; csv?: CsvTable
  input?: ToolInput              // the reader's own values, as today (stepOwnInput)
  links?: Record<string, Link>   // by field key, or `field.column` for a table's column
  changed?: Record<string, FieldValue>  // a linked value the reader typed over, by `field` or `field.column.rowLabel`
  concepts?: string[]            // added by the reader, beside the tool's own method.concepts
  documents?: string[]           // source documents with no table, by resource id
}

type Link =
  | { from: string; via: 'source'; source: string }           // a registered source (§5.1)
  | { from: string; via: 'pick'; tile: string }               // a number the reader picked (§5.3)
  | { from: string; via: 'csv'; map: CsvFieldMapping }        // a CSV's or a document table's columns or cell
```

- **Order.** `runOrder` stays the one definition: every step after the steps it uses, and
  otherwise in the order the reader left them (the array's order replaces column-then-row). A
  reader may move a step up or down only where that keeps it after everything it uses.
- **A link belongs to the input**, not to a pair of steps. `edges` is gone; "what uses this
  step" is derived (`usedBy`).
- **Status is derived, never stored.** `stepStatus(step, run)` returns each input as `linked`,
  `yours`, `published`, `filed`, `default` or `missing`, reusing `scalarSource` and
  `columnSource` from `lib/toolTemplate.ts` so a workflow and a tool page cannot disagree.
  `stillToDo(wf, runs)` is the Missing and Default inputs in run order.

### 4.1 Reading an old workflow

| Old | Becomes |
|---|---|
| A `tool`, `data` or `workflow` node | A step, in today's `runOrder` |
| A `source` node with a table | A `data` step (`ref` the document's id, its `csv` kept) |
| A `source` node with no table | `documents` on every step it connected to; on the workflow's first step if it connected to none |
| A `concept` node | `concepts` on every step it connected to (either direction); dropped if it connected to none and the step's tool already names it |
| A `handoff` edge | The `source` links that hand-off fills (§5.1) |
| A CSV or table edge with a `map` | `csv` links, one per mapped field |
| A `feeds` edge | No link. Its note, if any, is appended to the target step's `note` so the reader's words are kept |
| `col`, `row`, `grid` | Dropped |

`workflow.test.ts` gets a fixture of each old shape and holds the conversion to it.

## 5. Where a value can come from

### 5.1 One registry

Today there are two lists of "this tool can fill that input", kept apart:

- `ToolSpec.next` in the engine: hand-offs, each an opaque `build()` that returns a partial
  input. Workflows read these. 18 of about 40 tools have one.
- `COLUMN_SOURCES` and `SCALAR_SOURCES` in `lib/toolColumns.ts`: per input, the tools that can
  give it, each with a one-line `how` and a `take()`. The tool page's From menu reads these.
  They already hold links the hand-offs lack (Chain Ladder's Latest from a triangle, a par
  yield converted to an effective rate, Loss Ratio Method's expense ratios).

The second list is the shape this design needs: it is keyed by the input, it has a sentence to
print, and it is what the tool page already shows. So:

- New `lib/workflowSources.ts`: `sourcesFor(toolId)` returns, per field (or table column), the
  source tools from **both** lists. A hand-off is read as sources by running it once on the two
  tools' defaults and seeing which fields it fills (`carried` in `lib/toolTemplate.ts` already
  does this); its `how` is "From <tool>".
- A link stores the source's id (`<tool>:<field>` on the receiving side plus the giving tool).
  `evaluateWorkflow` calls the source's `take()` or the hand-off's `build()` as today.
- New hand-offs and sources are added in `toolColumns.ts` from now on, not in `next`, since a
  source says which input it fills. `next` stays for the tool page's *Gives to* row and the
  connector. A test holds every `next` hand-off to having a matching source.

### 5.2 A step that fills itself in

`autoFill(wf, stepId)` in `lib/workflow.ts`, run when a step is added:

1. For each input of the new step with no link, list the earlier steps whose tool is a source
   for it.
2. One candidate: link it. Several: link the nearest one above and return the others as
   `choices`, which the "filled in" sheet offers under that input.
3. A CSV or a document's table above is offered for a table, triangle, date or number input by
   `guessMapping`, as today.
4. Return what was linked, so the sheet can list it and **Undo** can remove exactly those links.

It never replaces a link or a value the reader set. It runs once, on adding; a step added
*above* later does not rewire the steps below it (the reader is offered the new source on the
input instead).

### 5.3 A number picked by hand (W7)

For an input no source fills. The reader taps the input, chooses *A result in this workflow*,
and taps a number in an earlier step.

- What can be picked: a step's **tiles**. A tile is named by its `symbol`; a test holds symbols
  to being unique within each tool.
- What it can fill: a **number** input whose `unit` equals the tile's. Others are dimmed.
- Before it is used, one sheet: "Use 5.24% as Bond Price's yield? Both are percentages. Check
  they mean the same thing: <the tile's label, and the source field's description where the
  tool has one>."
- Afterwards the input reads "from Yield Curve" like any other. No second kind of mark.
- Tables and triangles are not picked this way. They come from a source, a CSV, or are typed.

### 5.4 Rows

A source that fills a table column keeps the matching rule it has today, and prints its `how`
sentence under the input ("Matched by origin", "The latest year takes the first age's CDF…").
Development to Ultimate's CDFs are matched **by position**, because Chain Ladder's rows carry
no age. The design page's "2019 has no CDF" screen needs the receiving rows to know their age;
that is engine work and is listed under §9, not built here. What is built: a row a source
returns `null` for shows **Missing** in that cell, the step still runs on the other rows where
the tool allows it, and the cell is on Still to do.

### 5.5 A value changed by hand

Typing over a linked value keeps the link and stores the reader's value in `changed`. The cell
is underlined; one line under the input says "You changed 2023's CDF to 1.8000. Development to
Ultimate has 1.6995." with **Change it back**. Today the typed value is discarded on the next
run; `stepOwnInput`'s `piped` argument goes away with that rule.

## 6. The Formula tool (W2, W6)

A tool in the engine, so it runs on the card, in a workflow and through the connector alike.

- `lib/tools/general/formula.ts`, id `general.formula`, a new practice area *General*.
- Fields: `name` (the result's name; this needs a new scalar `text` field kind, since today
  text exists only as a table column), `unit` (choice: plain, money, percent, factor),
  `terms` (a table: letter, label, value; 2 to 8 rows, letters A to H fixed by row), `formula`
  (text).
- `compute`: parse `formula` with a small recursive-descent parser over letters, numbers,
  `+ - * / × ÷` and brackets. No functions, no `^`, no names other than the letters in use. An
  unknown letter, a letter with no value, or division by zero is a `ToolInputError` naming the
  field. `evaluateArithmetic` in `lib/tools/input.ts` is the nearest thing today and is
  number-only; the parser is new and shares its tokeniser.
- Output: one tile (symbol the first letter of `name`, label `name`), a trace line with the
  values in place ("3,536 × 1.1576 ÷ 6,020"), and `values.result`.
- Each row of `terms` can be linked like any number input (a `pick`, or a source where the
  label matches nothing). In a workflow the step is titled "Formula: <name>".
- **Tested against** on its card reads "Your own formula. The other tools are checked against
  published examples. This one isn't." It has unit tests of the arithmetic and no published
  check, so `checks.ts` lists it as exempt and `actuarial-tools.md`'s rule (no tool leaves
  Preview without a published example) gets that one named exception.
- `npm run tools:bundle` after adding it; `list_tools` then offers it with no connector change.

## 7. Screens to code

| Screen (design page, round 4) | Code |
|---|---|
| The workflow: steps on a line, each with "Uses…" and a labelled result | New `components/workflow/WorkflowSteps.tsx`. Replaces `WorkflowBoard.tsx`. |
| A step, open: answer, inputs with "from …", See the table, Learn the method | New `components/workflow/StepCard.tsx`, drawing inputs with `LedgerParts` rows and `SourceTag` (kind `linked`, label the step's name). **See the table** opens the tool's own `ToolCard` (embedded) in a sheet. Replaces `StepPanel` in `WorkflowPanels.tsx`. |
| On the line, the steps the open step uses are filled | `usedBySteps(wf, id)` in `lib/workflow.ts`; a class on the rail. |
| An empty workflow: "What do you want to work out?" | New `components/workflow/StartSheet.tsx` over each tool's `answers` line and `lib/toolSearch.ts`. Replaces the root page of `WorkflowAddMenu.tsx`. |
| The first step, with ways to replace each Default under it | `fillers(wf, stepId, field)` in `lib/workflowSources.ts`: bank figures the field takes (`figuresOfKind` over its `bank:` kinds), then tools that are a source for it ("Add Expense Ratios"), then "Type it in", then "Work it out with a Formula" for a number. At most two are drawn on the step; the rest are in the sheet. |
| Adding a step: "Benktander filled in 2 inputs", Undo | `autoFill` (§5.2); new `components/workflow/FilledInSheet.tsx`. |
| Choosing by hand: "Where do the expected claims come from?" | New `components/workflow/SourceSheet.tsx` (not the tools' `SourceSheet`, which runs a tool in a sheet; rename on import). Replaces `EdgePanel` and `CsvMapEditor`'s frame; the column pickers inside are kept. |
| Picking a number | A mode of `WorkflowSteps` (`picking: { step, field }`): steps above open with their tiles as buttons. |
| The Formula tool | §6; drawn by `StepCard` like any tool, with the formula line above its terms. |
| A CSV: "Period uses the Quarter column." | `mappingSentences(table, spec, map)` in `lib/workflowCsv.ts`; **Change columns** opens the kept column pickers. |
| Published figures, and the list at the foot | The input's `published` source tag, as on the tool page. `publishedIn(wf)` lists each document once under the steps. |
| A table with a blank | `SourceTableEditor` (kept, from `WorkflowPanels.tsx`) behind **Fill it in**; the input's line names the row and column. |
| Still to do | New `components/workflow/StillToDo.tsx` over `stillToDo`. The notice at the top of the list is its first line and its count. |
| A number changed by hand | §5.5; drawn in `ToolGrid` through the existing `linked` prop plus a new `changed` set. |
| Deleting a step others use | `removeStep(wf, id, keep)`: `keep` writes each dependent's current linked values into its `input`; otherwise the links are removed and the inputs fall to Default or Missing. A `Popup` names the dependents. |
| A workflow as a step | `SubWorkflowView` (kept). Its Missing and Default inputs count in the parent's Still to do. |
| The library's cards | `workflowThumbnail` draws the step list (numbered names, first six) in place of the board. |

Wide screens (`lg` and up): the list on the left at a fixed width, the open step beside it.
Same components; no second layout to learn.

Removed when the last phase lands: `WorkflowBoard.tsx`, `lib/workflowGrid.ts` and its test,
`kindTint.ts`, the workflow's use of `lib/craftLayout.ts` and `CraftControls` (Concept Craft
keeps both), `edgeKind` / `edgeLabel` / `handoffFor` / `connect` / `link` / `disconnect` /
`connectReason` / `carriedTile` / `landingCell` / `moveStep`, and the `.craft-floor` use on the
workflow page. `/workflows/:id` stays the address; `showsPlaceBar` and `deskPlace` need no
change.

## 8. Phases

Each phase is one PR, leaves Workflows working for the approved accounts, and updates
`docs/workflows.md`, the e2e spec and the glossary for what it changed.

**Phase 1. The model, with no screen changed.**
`workflowSources.ts` (§5.1) and its test over every tool. The new `Workflow` shape,
`parseWorkflow`'s conversion (§4.1), `runOrder`, `usedBy`, `stepStatus`, `stillToDo`,
`autoFill`, `removeStep(…, keep)`, and `evaluateWorkflow` over `links`. A thin adapter keeps
the board drawing from the new shape for this one phase (links drawn as lines, no editing of
lines). Templates rewritten as steps and links; the two templates' lines that carried nothing
are dropped, which makes their inputs honestly Default.
*Done when:* every lib test passes, the three templates evaluate, and an old saved workflow of
each shape opens with the same results as before.

**Phase 2. The list.**
`WorkflowSteps`, `StepCard`, the rail, "Uses…", labelled results, Default and Missing marks,
the grey result, Still to do, the wide-screen layout, the new library thumbnail. The existing
CSV, source-table and sub-workflow views are opened from the step unchanged. Concepts and
documents show as rows on the step. The board and the adapter are deleted.
*Done when:* everything the board could do can be done from the list, on a 390 px phone and a
1280 px window, and `e2e/workflow.spec.ts` is rewritten against it.

**Phase 3. Connecting.**
`StartSheet`, `autoFill` on add with `FilledInSheet` and Undo, `SourceSheet`, `fillers` on the
step, picking a number (§5.3), the delete popup, a value changed by hand (§5.5), moving a step
up or down.
*Done when:* the Reserve review can be built from an empty workflow and a CSV without typing a
link, and Yield Curve's par yield can be picked as Bond Price's yield.

**Phase 4. Formula.**
The tool (§6), the bundle, its card, "Work it out with a Formula" as a filler. Rate indication
rebuilt with a Formula step for the Loss & LAE ratio, so the template links end to end.
*Done when:* `bundle.test.ts` is green, `run_tool` runs `general.formula` on the local
connector (`npm run mcp:local`), and the Rate indication template has no Default input that an
earlier step computes.

**Phase 5. The brief and the clean-up.**
`describeWorkflow` in `lib/workflowBrief.ts` written from steps and links: each input's source
by step name, picked numbers and changed values named as the reader's choices, Default inputs
named as not yet the reader's, Formula steps with their formula. The CSV mapping sentences on
the step. Published figures at the foot. Dead code from §7 removed. `docs/workflows.md`
rewritten as the description of what is built; `CLAUDE.md`'s Workflows paragraphs and
`docs/cowork.md`'s diagram updated; style guide §13 gets the step list's pieces.
*Done when:* a brief pasted into Claude with the connector reproduces the Reserve review's
figures, and `grep -r WorkflowBoard quiz/src` finds nothing.

## 9. Not in this build

- **Rows matched by their age.** Needs origin tables that carry an age or a valuation date, so
  a missing CDF can be named for the year it is missing from (§5.4).
- **An experience loss ratio tool.** The Formula step in Rate indication stands in for it. If
  that formula is what readers build most, the tool should exist and be tested against Werner
  & Modlin.
- **Side by side.** Two Bornhuetter-Ferguson steps read next to each other. The tools' batch
  comparison (`ToolSpec.compare`) is where it would start.
- **A picture of the flow.** If the list turns out to hide a wide fan-in, a read-only map can
  be drawn from `links` later. Nothing here blocks it.
- **Workflows over MCP** (`run_workflow`, roadmap A7). The new shape is simpler to send, and is
  not sent here.
- **Changing the tool pages.** They already say Default and already have the From menu. Their
  only change is reading sources through `workflowSources.ts` if that proves tidier.

## 10. Risks

- **Hand-offs read as sources by running them** (§5.1) depends on each `build()` filling the
  same fields whatever the values. The registry test asserts it for every hand-off on two
  different inputs; one that fails gets an explicit source written for it.
- **Auto-fill that surprises.** It only ever fills an input with no link and no reader value,
  only when a step is added, and always shows what it did with Undo. If the approved accounts
  still find it presumptuous, the fallback is the same sheet shown *before* linking.
- **A long workflow is a long scroll.** Closed steps are two lines. Sub-workflows are the
  answer for anything past a dozen steps, and they already work.
- **Old workflows with meaning in their layout** (a concept placed first as a heading) lose
  that placement. The concept is kept on a step; the reader's notes are kept.
