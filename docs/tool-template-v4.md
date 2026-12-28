# Tool template v4: the simplified page

> **Since 2026-12-28 a tool's page is a list of steps** (`docs/workflows.md`, "A tool's page"). The
> page is drawn by `StepCard`, not `ToolTemplate.tsx`, which is deleted. What still holds below: the
> answer bare with its picture, More, and *Use in* rows. What changed: a number is typed where it is
> printed (no slider, no keypad sheet), *Use in* adds a step on the same page, Learn the method and
> Practice are rows at the end, and the chain and Takes from are gone from More.

The fourth pass on the tool page (`docs/actuarial-tools.md` §19, after `docs/tool-template-v3.md`).
The maintainer asked for the tools to be made dramatically simpler, the design was drawn for all 39
tools on one canvas (<https://claude.ai/artifact/N1hbnZ5eCi157BKJS4Bkzw>), and the maintainer chose
to build it with the four recommendations in §3.

Status: **the page is built (2026-12-19)**. §4 lists what is drawn on the canvas and not built yet.

## 1. In one paragraph

A tool's page is its answer, one picture and its inputs. Everything that explains or moves the run
(the method, the working, what it was tested against, the chain, the copy and download actions) is
one tap away, in the More sheet. Every tool is drawn the same way, a Data Source included.

## 2. The page, top to bottom

| Part | What it is | Code |
| --- | --- | --- |
| The answer | Its label, one big figure, the other figures on one line, **More** (⋯) beside the label. No outline, no tool name (the title strip has it), no symbols. Scrolled away, it rides in the title strip. | `ToolTemplate.tsx` |
| The picture | The tool's live figure (`ToolFigure`), under the answer. | |
| Warnings | Under the picture, as words. | |
| Inputs | Choices first when the tool has a grid (a choice can change what the grid means), then the grids, then one line per number or date. A number's row opens its slider in place; the number opens the keypad sheet. A chip only on a value that isn't the default. | `InputRow` |
| Solve for | An open row of a tool that can solve for that input offers **Solve for this instead**. An answer no input stands for (a loan's balance) is a row of its own at the end of the inputs. | `solveChoices` in `lib/toolTemplate.ts` |
| Full table | For a tool whose result is a table: folded, with its row count. | |
| Use in | One row per tool that takes this one's result. Opening one carries the values, which arrive linked. | `UseIn` in `ToolNeighbours.tsx` |
| Practice | The page's one filled button, held at the foot (`pages/Tools.tsx`). | |

The **More sheet** (`ToolMoreSheet.tsx`) holds: Learn the method with the reader's level, Show
working (the formula and each step), what the tool reads and was tested against, the published
figures its answer can be compared with, its place in its chain, Takes from, Copy link to this run,
Copy for Claude or ChatGPT, Copy result as JSON, Download .xlsx and Start again (which can be
undone for a few seconds from the answer's row).

## 3. Decisions (2026-12-19, the maintainer: "go with your recommendations")

1. **Practice stays at the foot**, and the hand-offs are rows above it.
2. **No ◆ judgment marks** on the page, and no legend. A run still reports its judgments
   (`ToolResult.judgments`), and the connector still says which were left at their default.
3. **Trend Fit reads "Points a year" from the period labels** (Trend Fit 1.2.0, `pointsAYear`):
   left at *From the periods*, it is the most points any one labelled year holds. Labels that name
   no year are fitted at 4 a year, with a warning. A number set by hand always wins, on the page
   and through the connector.
4. **A Data Source leads with its answer** like every other tool. Its publisher and licence are in
   the More sheet ("Reads").

What went with the simplification: the answer card's outline, eyebrow and tool name; the Solve for
strip; input symbols and quantity swatches; the closed slider track; a grid's column numbers and
formula line; Gives to's list of carried values; the page's own Show working, Download and "Tested
against" lines (all in More). The simple card that two tools tried (`lib/toolSimple.ts`) is no longer
a page of its own; it is still how those two are drawn inside a workflow step.

## 4. Drawn on the canvas, not built

- **Tables as phone rows.** The canvas draws an input table as one row an origin, each cell an
  input. The page still draws `ToolGrid`'s table.
- **Trend Fit's points**: tapping a dot on the picture to leave a point out.
