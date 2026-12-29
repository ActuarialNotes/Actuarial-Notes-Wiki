---
paths:
  - "quiz/src/pages/{Tools,Clips}.tsx"
  - "quiz/src/components/{tools,clip}/**"
  - "quiz/src/lib/tools/**"
  - "quiz/src/lib/{tool,assumptionBank,bankFigures,clip}*"
  - "quiz/api/_tools/**"
  - "Assumptions/**"
  - "scripts/{assumption_*,dataset_extract,osfi_extract,tool_fixtures}*"
  - ".osfi/**"
  - "quiz/e2e/tools.spec.ts"
  - "quiz/src/stores/clips.ts"
---

# Actuarial Tools, the Assumptions Bank and published data

- The **Tools screen** (`/tools`, `pages/Tools.tsx`) is a search row, a tab for the exam in
  focus and one for All (no tabs when the exam covers no tool), the tools grouped by practice
  area with the level square of each tool's concept, and a row for Data Sources. **A tool has
  one concept**, the first its method names (`toolConcept` in `lib/toolExam.ts`), and belongs to
  every exam whose syllabus names one of its concepts (`toolsForExam`, which takes the exam's
  own page), while its sheets' colour is still the earliest exam's (`examForConcepts`). **A tool's
  page is a list of steps that opens as one** (since 2026-12-28; `docs/workflows.md`, "A tool's
  page"; `lib/toolSteps.ts`): `StepCard` draws it, *Use in* adds the next tool below on the same
  page, and **Learn the method** and **Practice** are rows at the end of a step (Practice not drawn
  for a concept with no questions). `ToolTemplate.tsx` is gone. A figure is printed to two decimals,
  none when whole (`shownValue`). An account without Workflows must be shown nothing of Workflows there.

- `docs/actuarial-tools.md` — **Actuarial Tools**, the plan and what's built (§16): the Tools
  page (`/tools`, the second card of Apply, `TOOLS_ENABLED`) of actuarial
  calculators — forty-six so far across reserving, ratemaking, loss distributions, credibility,
  financial maths, capital and General, plus five Data Sources —
  that people use as a card (`components/tools/ToolCard.tsx`) and AI agents use through the
  MCP connector (`list_tools` / `describe_tool` / `run_tool`), all running one pure engine in
  `lib/tools/`. The connector runs it as a committed bundle, `quiz/api/_tools/engine.js`:
  **after any change under `lib/tools/`, run `npm run tools:bundle`** — `bundle.test.ts` fails
  on a stale copy. Every tool reproduces published work in CI (§17): Friedland's and Werner &
  Modlin's exhibits, read off the CAS PDFs by `scripts/tool_fixtures.py` into
  `lib/tools/fixtures/*.json`, and SOA FM / Exam P sample questions and CAS MAS-I/MAS-II past
  papers whose keyed answers (a value, or a range) `checks.test.ts` reads from the bank — a
  question check may chain tools, as Interest Converter → Annuity. `lib/tools/checks.ts` and
  `questionChecks.ts` are both the test lists and what the card's "Tested against" says, so
  nothing is claimed that doesn't pass. Each tool does one thing (one question, one method; bigger
  jobs chain tools), and each is one small live card in the distribution simulator's shape
  (answer on top, inputs below, no Run button). Its ground rules: tools compute and people judge (every
  judgment an explicit input), nothing invented (no benchmark factors; examples and tables
  transcribed with their source), and no tool leaves Preview until it reproduces a published
  worked example in CI. **V2** (§16.1, reviewed in §18) is built: a search bar on `/tools`
  (`ToolsSearchBar`, `lib/toolSearch.ts`, a spec's `aka` short names — `list_tools` matches the
  same words); assumptions picked rather than typed (`lib/toolColumns.ts`: a column header's
  **From** another tool in a `SourceSheet`, Every row / Scale by, arithmetic in any number cell,
  a touch stepper with candidates from the session's last runs, Age-to-Age Factors' selection
  exhibit); a live figure on every card (`lib/toolFigures.ts` → `ToolFigure`, R11: it draws only
  what the tool computed, a curve's points from `sweep`, the same engine run again); and **Data
  Sources**, the first practice area (`lib/tools/data/`: Life Table, Price Index, Yield Curve),
  whose tables `scripts/dataset_extract.py` reads off NCHS's, Statistics Canada's, BLS's and the
  Treasury's own files with each file's sha256 and licence, into
  `lib/tools/data/datasets/*.json` — never hand-edited; re-run the script for a new edition.
  **§19 is the tool template** (`components/tools/ToolTemplate.tsx`, which drew every tool's page until 2026-12-28;
  `ToolCard` remains for the cards embedded in a workflow step or a source sheet, both over
  `useToolCard.ts`): the answer card in
  the colour of the earliest exam that teaches the method (`lib/toolExam.ts`), judgments first, inline sliders
  at three inputs or fewer, a source tag on every input, the edit sheet with the app's own keypad
  (`ValueSheet.tsx`), and grids numbered as an exhibit (`TableColumn.formula`). **Template v2**
  (`docs/tool-template-v2.md`, built) is the pass on top: one swatch per quantity
  (`QUANTITY_STEPS` in `lib/toolFigures.ts`), a breadcrumb, *Use in* read off
  `spec.next` (`givesTo` in `lib/toolTemplate.ts`), one "from" chip (`SourceTag.tsx`), and published
  figures and links explained in place (`FigureNote.tsx`). Its §8.1 is the simplified card every tool
  now draws: a row's slider opens in place (open at three inputs or fewer), the number alone opens the
  keypad sheet, and several tools able to supply one value are offered on that row as alternatives.
  **Template v3, the Ledger** (`docs/tool-template-v3.md`) is the pass after a full phone review
  (`docs/tools-ux-review.md`): every number row one line at any count, choices first, a chip only for
  a value that isn't the default, a Data Source's inputs above its answer, grids that count their
  off-screen columns, a **Solve for** strip for a spec naming `solveFor` (Bond Price) and the catalogue's recent tools (`lib/toolRecent.ts`, drawn on
  Apply's Tools card since the redesign's Phase I, which also made the answer card an outline
  and the catalogue the Tools screen).
  **Clips** (§20, 2026-12-19) is the clipping tool: Ctrl/⌘ Shift X, the profile menu's Clip or the
  PDF reader's scissors dims the screen, a box is dragged over anything, and what is under it is
  read (`lib/clipExtract.ts`: words with their places, a formula's TeX, a PDF page's text runs
  through `registerClipSource`, a picture of the canvases and images) into text, a table and
  figures (`lib/clip.ts`, pure). Saved clips (`lib/clipStore.ts`, `stores/clips.ts`, localStorage)
  are at `/tools/clips` (`pages/Clips.tsx`), their figures on every value sheet under *From your
  clips*, a table opened in a tool through Workflows' CSV mapping. Same accounts as Tools.
  **Template v4, the simplified page** (`docs/tool-template-v4.md`, built 2026-12-19) is what a
  tool's page draws now: the answer bare (label, one big figure, the rest on one line), the
  picture, the inputs one line each, **Use in <tool>** rows (`UseIn`) and Practice at the foot.
  The method, the working, Tested against, the chain, Takes from and the copy and download
  actions are in the **More** sheet (`ToolMoreSheet.tsx`). No ◆ marks, symbols or Solve for
  strip: an open row offers *Solve for this instead* (`solveChoices`). A Data Source leads with
  its answer like any tool. Where the v2 and v3 paragraphs above differ, v4 wins.
  Read before building any of it.

- `docs/assumptions-bank.md` — the **Assumptions Bank** (roadmap A9; Phases 0 to 2 built): figures and
  facts a published document states (OSFI's 150% MCT target, GISA's ULAE factors, the AIRB's
  profit provision) as data. One file per set under `Assumptions/`, resource-style frontmatter
  (`Source: "[[resource page]]"`, `Edition`, `Effective`, `Document`, `Source sha256`, `Read`)
  then one table `| Assumption | Kind | Value | Unit | Locator |`, optionally followed by
  `| Basis | Meaning | Fits |` (what the tools' in-place explanations read — `docs/tool-template-v2.md` §4),
  with `Short name`, `Line` and `Page offset` the optional keys that go with them. A figure is a plain number
  (unit in its own column), a `fact` row is the document's words, and a blank is a row whose
  figure hasn't been read yet. The kinds are `scripts/assumption_vocab.json`.
  `scripts/assumption_lint.py` is the CI gate. **`--against <file>` is how a set is
  transcribed**: it checks the file's sha256 and that every figure is printed in the document's
  text, so nothing is retyped from memory. VERIFY covers the folder. `lib/assumptionBank.ts` is
  the parser and lookups (`figuresOfKind`, `inForce`, `assumptionById`), bundled as
  `virtual:assumption-bank`. Cowork's document rows are **derived** from it
  (`withBankAssumptions`), so don't author `assumptions:` in `coworkSources.ts` for a document
  the bank holds. **In the tools (Phase 1):** the engine never bundles the bank; the app
  installs it (`lib/toolBank.ts`, imported by `ToolCard`) through `installAssumptionBank` in
  `lib/tools/bank.ts`. A number field names the kinds it takes (`bank: ['profit-provision']`),
  and its input may be `{ "assumption": "<set>#<row>" }`, which the run reads in and records:
  the judgment's `source`, a working step, the hash, and a warning until fact checked. The card's
  **From…** menu lists the figures; the shelf is `/data-sources`, the Data Sources catalogue
  (`lib/dataCatalogue.ts`), where each figure is a **value** row linking into the tools that take it; a resource
  page shows its sets (`ResourceAssumptionsCard`). Over MCP (Phase 2): `search_assumptions` and
  `get_assumption` (`quiz/api/_mcp/assumptions.js`), and `run_tool` takes the same reference. Read before adding
  a set or a `bank:` field (and run `npm run tools:bundle` after touching `lib/tools/`).

- `dataset_extract.py` — published tables → the **Actuarial Tools** Data Sources
  (`quiz/src/lib/tools/data/datasets/*.json`): NCHS's and Statistics Canada's life tables, BLS's
  and Statistics Canada's price indexes, the Treasury's par yield curves, each file's URL, sha256
  and date read recorded with the licence. Downloads cached outside the repo (`--cache`,
  `--offline`); openpyxl for NCHS's `.xlsx`. Tests: `scripts/test_datasets.py`.

- `osfi_extract.py` — OSFI's insurer filings from the **Open Government Portal's API**
  (`datastore_search`, OGL-Canada) → `.osfi/<dataset>/<period>/`: one quarter of PC1–PC4 (or the
  Life returns) paged, cached outside the repo, hashed, labelled with OSFI's own bilingual labels,
  and checked (each filed MCT ratio recomputed, balance-sheet identities), findings never
  corrections. Manifests, institutions and checks are committed; labels and values are rebuilt by
  re-running it. Stdlib. Tests: `scripts/test_osfi_extract.py`. See `docs/osfi-pc-data.md`.
  `export-summary --to <quarter>` writes PC4 page 10.00, every quarter, to
  `quiz/src/lib/tools/data/filings/osfi-pc4-summary.json` — what **Insurer Return** and
  **MCT Ratio** read. The engine never carries it: it is *installed* (`lib/tools/filings.ts`),
  fetched by the app (`lib/toolFilings.ts`) and by the connector (`/ai/osfi-pc4-summary.json`),
  and an input may be a filed cell, `{ "filed": "osfi-pc:<quarter>:<id>:<address>" }`. Never
  hand-edit the file; re-run the export. See `docs/osfi-tools-design.md` §8.
  `export-pages --to <quarter>` writes every other page of PC1 and PC4 to
  `data/filings/pages/osfi-pc-<P + page>.json` and their list to `osfi-pc-pages.json`, which is all
  the engine carries: a page is installed when a run names it (`filingPagesNeeded`,
  `installFilingPage`), by the app and by the connector (`/ai/osfi-pc-<key>.json`). **Insurer
  Return** reads any page (its `line` options sit `within` its `page`), and **Insurer Comparison**
  reads one line for every insurer. **PC2's provincial pages** (67.40, 67.50, 93.30: a class of
  insurance on a line, a province on a column) are read by address, `extract --period <quarter>
  --pages 67.40,67.50,93.30`, their hashes under the manifest's `by_page`, and written one file a
  column (`osfi-pc-P933006.json`); a run loads the column it reads and the Total column
  (`SPLIT_PAGES`, `columnFileKey`), and the tools' **Province** field picks it (§10 there). A page's
  title is OSFI's own, transcribed in `GRID_PAGES`; none of the three is claims.
  Unit tests install the summary only: a test that reads another
  page calls `installFilingPages()` (`src/test/installFilings.ts`). See §9 there.

- `tool_fixtures.py` — published worked examples → **Actuarial Tools** fixtures
  (`quiz/src/lib/tools/fixtures/*.json`): Friedland's and Werner & Modlin's exhibits read off
  the CAS's PDFs, each checked by sha256, with no model retyping a number. PyMuPDF, imported
  lazily. Tests: `scripts/test_tool_fixtures.py`. See `docs/actuarial-tools.md` §17.
