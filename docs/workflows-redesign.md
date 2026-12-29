# Workflows redesign: the build plan

Roadmap **A13**. Written 2026-11-28 from four rounds of design review with the maintainer. The
screens are on the design page, *Workflows Redrawn*
(<https://claude.ai/artifact/JWtDtuahrzfwJBR7RpANms>, round 4 at the top; private to the
maintainer). `docs/workflows.md` describes what is built today and stays true until each phase
here lands; the phase that changes a behaviour updates that doc in the same PR.

**Where this sits (2026-11-29, roadmap A14).** Workflows is the product for practising
actuaries, and this build is its first step. Two later pieces are named there and are not in
the phases here: workflows saved on the account, and the **workpaper**, the record of a
run (each input and where it came from, each tool and its version, each judgment). Before
this build lands, every reader is shown Workflows as *In Development* with a sign-up for
updates (A15).

**Revised 2026-12-26** after a review of Tools and Workflows as they stand, with a working
prototype: *Tools and Workflows review* (<https://claude.ai/artifact/RbTLhWUs8hg6CGX7vUsDLw>,
private to the maintainer). The direction is unchanged. What changed: a Phase 0 of wrong-answer
fixes comes first, a phase that brings the tool pages into the same list is added, and Formula and
picking a number by hand are held. Where this file and the prototype differ, this file wins.

## 0. Start here

1. Read this file, then `docs/workflows.md` (what is built), `docs/tool-template-v4.md` (the tool
   page) and the `app-copy` skill before writing any word a reader sees.
2. Look for unmerged work before starting: open pull requests, and branches without one that
   touch `quiz/src/lib/workflow*`, `components/workflow/` or `components/tools/`. §8.1 lists what
   was there on 2026-12-26.
3. Build **Phase 0** (§8) as one PR and stop for review. Then one phase a PR.
4. §2.1's three questions were answered yes on 2026-12-28, and Phase 4 built what they decide.
5. After any change under `quiz/src/lib/tools/`, run `npm run tools:bundle`.

**Phase 0 is built** (2026-12-26; what it does is in `docs/workflows.md`, under Links and The library).
**Phase 1 is built** (2026-12-27): the steps-and-links model, the one registry of sources, and old
workflows read into it.
**Phase 2 is built** (2026-12-27): the numbered list, the step's card, the marks, Still to do, the
wide screen and the library's cards. The board is deleted.
**Phase 3 is built** (2026-12-27): connecting from the input, what a new step filled in, the search on an
empty workflow, deleting a step others use, and moving one.
**Phase 4 is built** (2026-12-28): a tool's page is a list of steps that opens as one, *Use in* adds the
next tool below, and an account with Workflows can save the page (`docs/workflows.md`, "A tool's page").
**Phase 5 is built** (2026-12-28): the brief for Claude written from steps and links, and the code the
phases left behind taken out. Every phase is built. What is left is under *Held*, in §8.

## 1. What changes, in one page

Before this build a workflow was a free board of cards joined by lines. A board has five kinds of step and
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
   named result. (Held, §8.)
8. **A tool's page and a workflow's step are the same thing**, if the maintainer agrees (Q1): *Use
   in* adds a step below instead of opening another page.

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

W2, W6 and W7 still say how Formula and picking a number work. The 2026-12-26 review recommends
building them last, once people have used the list (§8, Held).

### 2.1 Open questions

Put to the maintainer on 2026-12-26. **All three were answered yes on 2026-12-28**, with one more
decision made the same day: a step prints a figure to two decimals, and with none when it is a whole
number (`shownValue` in `lib/toolTemplate.ts`). The *Until answered* column is what was built before.

| # | Question | Recommended | Until answered |
|---|---|---|---|
| Q1 | Should *Use in* on a tool's page add a step below, on the same page? | Yes. It replaces five ways of connecting two tools with one forward (*Use in*) and one back (where an input comes from). | Leave *Use in* opening the next tool. Phase 4 waits. |
| Q2 | Can Practice move from the foot of a tool's page to a row beside Learn the method? | Yes. It covers the bottom 82 px of a phone. | Leave it. The maintainer chose the foot on 2026-12-19 (`tool-template-v4.md` §3). |
| Q3 | May a tool's page say in one line that example figures are still in use? | Yes: one line, not a mark on every input. | Don't add it to tool pages. In a workflow, Default marks are already decided (W4). |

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
| A step's concept | **Learn the method** (in the step's **More** since 2026-12-29; a row on a tool's page) | Rests on, informs, applies |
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

### 5.3 A number picked by hand (W7; held, §8)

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

## 6. The Formula tool (W2, W6; held, §8)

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
| Picking a number (held) | A mode of `WorkflowSteps` (`picking: { step, field }`): steps above open with their tiles as buttons. |
| The Formula tool (held) | §6; drawn by `StepCard` like any tool, with the formula line above its terms. |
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

Removed with Phases 1 and 2: `WorkflowBoard.tsx`, `lib/workflowGrid.ts` and its test,
`kindTint.ts`, the workflow's use of `lib/craftLayout.ts` and `CraftControls` (Concept Craft
keeps both), `edgeKind` / `edgeLabel` / `handoffFor` / `connect` / `link` / `disconnect` /
`connectReason` / `carriedTile` / `landingCell` / `moveStep`, and the `.craft-floor` use on the
workflow page. `/workflows/:id` stays the address; `showsPlaceBar` and `deskPlace` need no
change.

## 8. Phases

Each phase is one PR, leaves Workflows working for the approved accounts, and updates
`docs/workflows.md`, the e2e spec and the glossary for what it changed.

| Phase | What | Waits on |
|---|---|---|
| 0 | Wrong answers, on today's board and tool pages | Nothing |
| 1 | The model, with no screen changed | 0 |
| 2 | The list replaces the board | 1 |
| 3 | Connecting | 2 |
| 4 | The tool pages join the list | 3, and Q1 |
| 5 | The brief and the clean-up | 3 (and 4, if it is built) |
| Held | Formula; picking a number | The maintainer |

### Phase 0. Stop the wrong answers

**0.1 The reader's triangle reaches the method.**

*Today.* In Age-to-Age Factors, change the last origin's 1,300 to 13,000, then *Use in*
Development to Ultimate, then *Use in* Chain Ladder. The answer stays 7,854.11. The same chain in
a workflow does the same.

*Why.* Development to Ultimate holds only factors, so its hand-off (`cdfHandoff` in
`lib/tools/reserving/handoffs.ts`) has no latest claims to give. `baseRows` then lays the CDFs over
Chain Ladder's example rows. A ten-year triangle ends up on the example's four rows. The fix
can't be made in the hand-off alone: the origins and latest values have to come from the Age-to-Age
Factors run behind it.

*Build.* One pure helper beside `FROM_TRIANGLE_LATEST` in `lib/toolColumns.ts`: an Age-to-Age
Factors result in, one row per origin out (`origin`, `latest`). It seeds the rows the CDFs are laid
over, for the four methods that take both (Chain Ladder, Bornhuetter-Ferguson, Benktander, Cape
Cod):

- **In a workflow** (`evaluateWorkflow` in `lib/workflow.ts`): when the step has no rows of its own
  and exactly one Age-to-Age Factors step is upstream of it, at any distance. With two upstream,
  seed nothing. Record those fields in `piped` as coming from the Age-to-Age step.
- **On a tool page** (`buildFor` in `components/tools/useToolCard.ts`): when Development to
  Ultimate's factors still hold their link to Age-to-Age Factors, seed from `lastRun` of it, run
  again through the engine.

Don't add the triangle to Development to Ultimate's fields: its inputs are public through the
connector, and Phase 1's sources make the pass-through unnecessary.

*Rules.*

- Rows the reader typed win over the triangle's.
- Rows that arrived from an earlier triangle are not the reader's. `receiverDraft` reads the draft
  kept on the device, so without this a second triangle would be ignored in favour of the first.
  The example's rows are not the reader's either.
- A column nothing fills (Bornhuetter-Ferguson's expected claims) keeps the example's values only
  while the triangle is still the example. Once the triangle is the reader's, it is left blank, and
  the tool names what is missing. The prototype keeps the example there under a Default mark; this
  is stricter, because these screens have no mark yet and a longer triangle has no example rows.

*Done when:*

| Triangle | Chain Ladder ultimate | IBNR |
|---|---|---|
| The example | 7,854.11 | 1,204.11 |
| Last origin 13,000 | 27,830.87 | 9,480.87 |

on the tool pages and in a workflow, and in the workflow with the Reserve review template. Tests
also cover a triangle with more origins than the example, a second triangle after a first, and rows
the reader typed.

**0.2 An edit over a linked value is kept.**

*Today.* In the Reserve review, type 5,000 over a Latest value in Chain Ladder. The panel shows a new answer, the
board keeps the old one, and the edit is gone when the step is opened again: `stepOwnInput` drops
every field a connection fills.

*Build.* §5.5's behaviour on today's model. Add `changed` to `WorkflowNode` in the shape §4 gives
it, so Phase 1 carries it over as it is. `StepPanel`'s `onResult` compares the card's input with
what the step ran on and stores the cells that differ; `evaluateWorkflow` lays them over what the
connection brought. `parseWorkflow` reads the field defensively. The panel says what was changed,
with **Change it back**. Adding or deleting a row of a linked table makes the whole table the
reader's, with the same way back.

*Done when:* the board and the panel show the same answer, it survives closing the step and
reloading the page, a changed value stays while the others follow a new triangle, and Change it back restores
the linked value.

**0.3 Answers are named.**

| Tool | Now | Change to |
|---|---|---|
| Chain Ladder, Bornhuetter-Ferguson, Benktander, Cape Cod | "Total" | "IBNR" on reported claims, "Unpaid claims" on paid |
| Expense Ratios | "Total" | "Total expense provision" |
| MCT Ratio | "Total" | "MCT ratio" |
| Expected Payment | "Per loss" | "Expected payment per loss" |
| Age-to-Age Factors | No headline figure | "Average factors": every interval's average in one row, none leading (`series`, 2026-12-29; it was the first interval's alone) |
| Development to Ultimate, On-Level Factors, Ratio Triangle | The first term of the answer | The same: a tool whose answer is a figure for each age or year names it once (`series`) and gives every term |
| Redington Immunization | "-0.00" | "0.00": `formatValue` never prints a negative zero, in any unit |

A table's own last row (its totals, or the averages under a triangle: `spec.foot`) is drawn at the
foot of the step's table, under the columns it is of, since 2026-12-29.

Those four tools already know which it is: the tile's symbol is `reserveLabel(input.basis)`
(`chainLadder.ts`), since paid claims leave the whole unpaid amount and not only IBNR. Test the
label on both bases. These labels also reach the connector, so bump each tool's `version` and
run the bundle.

**0.4 Remove can be undone.** Removing a step or a connection says so in the board's notice line
with **Undo**, which restores the step, its place and its connections exactly.

**0.5 Looking at a template doesn't save it.** `create(template)` in `hooks/useWorkflows.ts` saves
a copy on opening. Save it on the first change instead. Its address must still survive a reload.

### Phase 1. The model, with no screen changed

`workflowSources.ts` (§5.1) and its test over every tool. The new `Workflow` shape,
`parseWorkflow`'s conversion (§4.1, plus `changed` from 0.2), `runOrder`, `usedBy`, `stepStatus`,
`stillToDo`, `autoFill`, `removeStep(…, keep)`, and `evaluateWorkflow` over `links`. A thin adapter
keeps the board drawing from the new shape for this one phase (links drawn as lines, no editing of
lines). Templates rewritten as steps and links; the lines that carried nothing are dropped, which
makes their inputs honestly Default. In the Reserve review, each method's Latest is linked straight
to Age-to-Age Factors, which replaces 0.1's upstream search in workflows.

*Done when:* every lib test passes, the three templates evaluate, 0.1's figures still hold, and an
old saved workflow of each shape opens with the same results as before.

### Phase 2. The list

`WorkflowSteps`, `StepCard`, the rail, "Uses…", labelled results, Default and Missing marks, the
grey result, Still to do, the wide-screen layout, the new library thumbnail. The existing CSV,
source-table and sub-workflow views are opened from the step unchanged. Concepts and documents show
as rows on the step. The board and the adapter are deleted.

- **`StepCard` is built to be a tool's page too** (Phase 4): it takes a tool, an input and where
  each value comes from, and knows nothing about workflows. It follows template v4: no symbols, no
  slider track at rest. Today the tool inside a step still draws what the tool pages dropped.
- **Tables fit a phone.** At 390 px, ten of the 35 tool pages scroll a table sideways, and
  Expense Ratios hides five columns. A step shows whole numbers and leaves out columns its answer
  already gives. This is the "tables as phone rows" item left open in `tool-template-v4.md` §4.
- **One tap edits a number.** The value is a field you type in, with where else it can come from
  under it. Today, opening the value sheet on a computer and typing does nothing.

*Done when:* everything the board could do can be done from the list, on a 390 px phone and a
1280 px window, with nothing scrolling sideways, and `e2e/workflow.spec.ts` is rewritten against it.

### Phase 3. Connecting

**Built 2026-12-27**, as the maintainer approved it from a demo. Two things differ from §7: the three
popups are one file, `ConnectSheets.tsx`, and `fillers` is in `lib/workflowConnect.ts`, since it reads a
workflow and the registry doesn't. A new step now looks at every step above it, as §5.2 says, and not
only at those behind the one it was added after.

`StartSheet`, `autoFill` on add with `FilledInSheet` and Undo, `SourceSheet`, `fillers` on the step
(without *Work it out with a Formula*), the delete popup, a value changed by hand drawn as §5.5 has
it, moving a step up or down.

- **The search finds plain words.** "reserve", "net present value", "compound interest", "IELR" and
  "how many claims for full credibility" find nothing today. Add them as `aka` on the right specs, which the
  Tools search and the connector's `list_tools` share.

*Done when:* the Reserve review can be built from an empty workflow and a triangle without drawing
a connection, Undo removes exactly what auto-fill linked, and each of those searches finds its tool.

### Phase 4. The tool pages join the list (built 2026-12-28)

A tool's page becomes `StepCard` with one step. *Use in* adds the next tool below it, filled in,
and the page is then an unsaved workflow.

- `/tools/<slug>`, run links and `?from=` keep working and open as one step.
- Tools and Workflows have **separate approved lists** (`toolsAccess.ts`, `workflowsAccess.ts`).
  Anyone who can open a tool can add steps; only an account with Workflows sees **Save as a
  workflow**.
- Unsaved steps live in `sessionStorage`, so a reload keeps them.
- Data Sources' tables are tool pages too, and get the same treatment.
- The other ways of connecting go: Takes from, *Or take it from*, the column header's From arrow
  and the chain in More. What each could do must be reachable from *Use in* or from the input.
- Q2 and Q3 are built here if the answer is yes.

*Done when:* the triangle-to-Bornhuetter-Ferguson chain is worked on one page on a phone, with no
page change, and `e2e/tools.spec.ts` covers a shared run link opening as before.

*As built*, where it differs from the list above or adds to it:

- The editor that was inside `pages/WorkflowBuilder.tsx` is `components/workflow/WorkflowEditor.tsx`,
  drawn by the workflow page (the library's store) and by a tool's page (`ToolPage` in `pages/Tools.tsx`,
  which holds the steps in `sessionStorage`). `lib/toolSteps.ts` is the page's pure rules.
- `ToolTemplate.tsx` is deleted. With it went the sliders and the keypad sheet: a number is typed where
  it is printed, as on a workflow's step. The value sheet's *From your clips*, its recent values and its
  list of figures a document holds but the bank hasn't entered went with the sheet; the published
  figures themselves are still offered on the row.
- A tool alone names one step that would fill an input ("Add Trend Fit"), once per tool, with **Use
  another source** beside it when there are more. That is what *Or take it from* and the From arrow did.
- *Use selections in Development to Ultimate* adds the step with the selections as the reader's own
  factors, since they are a judgment and not what a link would bring.
- `?from=` on an old hand-off link is ignored: the numbers it carries arrive as the reader's own.
- Left for Phase 5 to take out: `lib/toolChains.ts`, `takesFrom`, `handoffPath` and the `sender` option
  of `useToolCard`.

### Phase 5. The brief and the clean-up (built 2026-12-28)

`describeWorkflow` in `lib/workflowBrief.ts` written from steps and links: each input's source by
step name, changed values named as the reader's choices, Default inputs named as not yet the
reader's. The CSV mapping sentences on the step. Published figures at the foot. Dead code from §7
removed. `docs/workflows.md` rewritten as the description of what is built; `CLAUDE.md`'s Workflows
paragraphs and `docs/cowork.md`'s diagram updated; style guide §13 gets the step list's pieces.

*Done when:* a brief pasted into Claude with the connector reproduces the Reserve review's figures,
and `grep -r WorkflowBoard quiz/src` finds nothing.

*As built:*

- What the brief says is in `docs/workflows.md`, "Running it in Claude". `workflowBrief.test.ts` runs all
  three templates' briefs through the connector's `run_tool` and compares every step's result.
- The input was cut at 3,000 characters, which left a long table unreadable. It is now given whole.
- Every choice still the tool's own is named, not only those marked as judgments.
- `persist` stays: a calculator in a project's workspace (`WorkspaceApps.tsx`) keeps its numbers with it.
- With `sender` went the origins `useToolCard` kept and the rest of the hand-off helpers in
  `toolTemplate.ts` (`arrivalOrigins`, `originOf`, `handoffValue`, `fills`, `carried`). Only `givesTo` is left.
- The file's step names the columns each calculation uses in place of a count of inputs (§7).
- Not drawn: §7's list of published figures under the steps. It is in the brief only; on the page each
  figure still names its source on its own input.

### Held

Not to be built until the maintainer asks. The better test is watching a few practitioners do one
real reserve review with Phases 0 to 3.

- **Formula** (§6), and Rate indication rebuilt with it. Until then that template's loss ratio
  stays a Default on Still to do, which is true.
- **Picking a number by hand** (§5.3). An input no source fills is typed.
- **More sub-workflow work.** What exists keeps working.

### 8.1 Unmerged work, 2026-12-26

| Branch | What it does | What to do |
|---|---|---|
| `claude/determined-hypatia-1gw8tc` (no PR, 2026-11-30) | Roadmap A15: Workflows shown as *In Development* with an email sign-up, and a Data Sources card on Apply | Independent of every phase. A separate PR when the maintainer asks for it. It conflicts with main in 10 files; its Data Sources card must follow `toolsAccess.ts`, which came later; its lead calls concepts part of the steps, against §1; its migration is the maintainer's to approve. `templatePreview` there reads the old model, so Phase 1 has to update it if it has merged. |
| `claude/cool-dirac-qhbffl` (#2182) | Six Thinking tools, tiles that hold words, edits to `ToolTemplate` and the board | On the back burner (the maintainer, 2026-12-27). Leave it out of every phase: don't build toward it or ask about it. |
| `claude/friendly-ptolemy-eugy44` (no open PR) | Sliders that land on round numbers, on two tools | Conflicts with main in `SimpleTool.tsx`. Ask before Phase 2, which replaces that component in a step. |

### 8.2 Checking a phase

From `quiz/`: `npm run lint`, `npm test`, `npm run build`, `npm run size`, then
`npm run test:e2e -- --trace off` for `workflow`, `tools`, `apply` and `data-sources`. The e2e build
opens Workflows and Tools to everyone (the preview flags in `playwright.config.ts`). Then look at it
at 390 px and 1280 px. Run the suite once before changing anything, so a failure that was already
there isn't taken for yours: the 2026-12-26 review did not run it.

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
- **The two access lists** (Phase 4). A tool's page that has become a list must not show anything
  of Workflows to an account that has only Tools.
