---
paths:
  - "quiz/src/pages/{WorkflowBuilder.tsx,DataSources/**}"
  - "quiz/src/components/{workflow,datasources,cowork}/**"
  - "quiz/src/lib/{workflow,cowork,dataSources,dataCatalogue}*"
  - "quiz/src/hooks/{useWorkflow,useCowork}*"
  - "quiz/src/data/cowork*"
  - "quiz/e2e/{workflow,data-sources}.spec.ts"
  - "quiz/src/lib/xlsx.ts"
---

# Workflows and Data Sources (what was Cowork)

Cowork's source catalogue is mostly **derived** from the vault: every practice resource page
(not a textbook, study note, course or syllabus) is listed under the entity its `Publisher:`
maps to (`PUBLISHER_ENTITY` in `quiz/src/data/coworkSources.ts`, `lib/coworkVault.ts`,
`virtual:cowork-vault`). The entities, and the documents that carry assumptions or a table,
are authored as seed data in `quiz/src/data/cowork*.ts`; the one remaining sample document is
registered as a *virtual* vault file so it opens in the same popup viewer as a real page. See
`docs/cowork.md`.

- `docs/workflows.md` — **Workflows** (`/workflows`, the third card of Apply, Preview — `lib/workflowsAccess.ts`; it was the Tools tab's *Workflow Builder*, then
  Cowork's, and `/tools/workflow`, `/cowork/workflows` and `/cowork/deliverables` redirect to it).
  It opens on a **library** (`components/workflow/WorkflowLibrary.tsx`, `lib/workflowLibrary.ts`):
  a cover with one search and New, then tabs over every workflow built (a card with its picture and how many
  steps use the reader's numbers, `workflowProgress`, renamed, duplicated or deleted from its ⋯ menu), the templates and every
  tool by practice area, each with an icon (`toolIcons.ts`) and its area's colour and cover (`AREA_LOOK`; style guide §14.1, §14.2) — no Save, every change is
  kept; a workflow is `/workflows/:id`. A workflow is a **list of steps** (`version: 3`, since
  2026-12-27): data (a published table, a CSV, a document's table — `documentStep`), calculations and
  sub-workflows. A **concept**, or a document with no table, sits on a step (`attach`). **A link is held
  by the input it fills** (`step.links`, keyed `trend` or `rows.cdf`), always moves a value, and what a
  step uses (`uses`, `usedBy`), the run order (`runOrder`) and each input's standing (`stepStatus`,
  `stillToDo`) are derived from it. `lib/workflowSources.ts` is the one registry of where an input's
  value can come from. **Task and judgment steps** (`lib/workflowAsk.ts`, `WorkflowAskView.tsx`, 2026-12-28) are answered by a
  person or their assistant: an answer or approval keeps a fingerprint of what it rested on (`basis`) and is Missing again when
  that changes, so anything new a step holds that a judgment could rest on goes in `holds`. **A strict run** (`wf.strict`, the title menu's switch, 2026-12-28) shows no result a plain run would grey: `heldIn` is the steps held and what each waits on (on a plain run too, for a calculation still on the tool's example beside the reader's file, `onExample`), and every place that prints a step's result must leave a held one out. A step added after another **fills itself in** (`autoFill`), and a popup lists what it filled in, with Undo.
  **An input is connected from the input**: `lib/workflowConnect.ts` is what it can come from (`inputChoices`, `fillers`) and each edit, `components/workflow/ConnectSheets.tsx` the popups. Workflows saved in the
  old nodes-and-edges shape are read by `lib/workflowOld.ts`, held to the same results by
  `workflowOld.test.ts`. The page is a **numbered list** in run order (`components/workflow/WorkflowSteps.tsx`,
  since 2026-12-27; it was a board): a closed step says what it uses by name and its result under its own
  label, and the open one (`WorkflowStepView.tsx`) is in its place in the list on a phone and beside it
  from `lg`. A calculation is a `StepCard` (`components/tools/StepCard.tsx`), which knows nothing about
  workflows: each number a field, "from **Trend Fit**" under one a link fills, its tables fitted to the
  card's width. **A box means it can be typed in** (`components/ui/well.ts`, style guide §13.17, 2026-12-28): shaded for the reader's own value, outlined for one a step or a file filled, none for what is read or worked out, so never style a cell's border by hand. Data comes in through one box, `components/workflow/DataDrop.tsx` (drop, choose or paste). **Two marks only**: Default (still the tool's own number) and Missing; a result that rests
  on either is grey (`restsOnDefault`), and **Still to do** lists them all. **Add a step** is a popup of pages (a search over every tool and what can use the steps here, then kind → area or exam → item); an empty workflow asks for a file first (`StartSheet.tsx`, with that search behind **Start without a file**), shows what it was read as, then offers goals (`lib/workflowGoals.ts`). A tool step stores only
  the fields moved off their defaults (`stepOwnInput`). A library
  workflow or a template goes in another as one **sub-workflow** step, taking values into the steps
  inside it and handing on its last ones' results (`lastSteps`, `headline`,
  `evaluateWorkflow(wf, resolve)`, never nested in itself — `canNest`), and **Open** goes into it
  with a way back up. A **CSV** upload is a data step whose columns are mapped, from its own panel, onto a tool's
  table, triangle, date or number inputs (`lib/workflowCsv.ts`: `parseCsv`, `guessMapping`,
  `csvInput` — cells moved, never computed on; a number column is matched by name, never because it holds numbers, `matchColumns`; title and total rows are left out and said). **What a file was read as** is `lib/workflowRead.ts`, drawn by `DataRead.tsx`: anything that could be read two ways is a question whose answer is kept on the table, never a guess; a source whose document publishes a table
  (`SourceResource.table` — FSRA's loss trend benchmarks) brings it as the step's data, figures
  blank until the reader reads them off the document, and maps the same way (`stepTable`). **The app calls no model and holds no key**:
  *Run in Claude* copies the workflow as a brief for the MCP connector (`lib/workflowBrief.ts`), which gives each step's input whole and names what is still the tool's own — an
  earlier in-browser deploy on the reader's own API key was removed as a security risk. All of
  `lib/workflow*.ts` is pure and tested; the flows are `e2e/workflow.spec.ts`. Read before touching
  anything named `workflow*` or `Workflow`.

- **A tool's page is the same list** (Phase 4, 2026-12-28): `components/workflow/WorkflowEditor.tsx`
  is the editor, drawn by `pages/WorkflowBuilder.tsx` over the library's store and by `ToolPage` over
  steps kept in `sessionStorage` (`lib/toolSteps.ts`). On a tool's page it is given `page`: no word
  *workflow* may reach an account without Workflows, and only one with it sees **Save as a workflow**.

- `docs/workflows-redesign.md` — **the Workflows redesign's build plan** (roadmap A13, decided
  2026-11-28, revised 2026-12-26; every phase built by 2026-12-28): the board is replaced by a numbered list of steps in run
  order, a value is connected from the input that needs it, a new step fills itself in, the
  only marks are Default and Missing, concepts and documents sit on a step, and a custom
  formula is a tool (`general.formula`). It holds the maintainer's decisions (W1 to W7), the
  words to use, the new `Workflow` shape, the phases (Formula is held) and the three questions answered on 2026-12-28 (§2.1). `docs/workflows-data-first.md` is the list of what to change next in creating a workflow and connecting data (A21). `docs/workflows.md` is
  what the code does. Read both before touching Workflows.

- `docs/cowork.md` — **Workflows and Data Sources** (what was Cowork, the second mode): who sees
  what (`lib/workflowsAccess.ts`), the addresses (`lib/dataSources.ts` — `/data-sources`, the catalogue
  (`lib/dataCatalogue.ts`), a table at `/data-sources/<slug>` via `toolPath`, a publisher at `/data-sources/<id>`,
  every old `/cowork` and `/tools/<table>` link redirected), publishers and documents and how they
  meet a workflow (a document as a workflow's source step), and the two rules that hold the whole thing up —
  *nothing is invented* (a source's table comes with blank figures until they are read off the
  publisher; a `Sample` entry carries no date and no link because it names no particular
  document) and *there is no second reader* (a Cowork resource opens in `ConceptPopup`; its own
  documents are registered as virtual vault files to keep that true). Read before touching
  anything named `cowork*`, `DataSources`, `dataSources` or `workflowsAccess`.

- `workflowsAccess.ts` / `dataSources.ts` / `cowork*.ts` — **Workflows and Data Sources**
  (what was Cowork; Preview, approved accounts only via `PREVIEW_APPROVED_EMAILS`,
  `COWORK_ENABLED`; the e2e build opens it to everyone with `VITE_COWORK_PREVIEW=on` →
  `COWORK_OPEN_TO_ALL`). `workflowsAccess.ts` is who may use Workflows and the publishers
  (`canUseWorkflows`, read through `hooks/useWorkflowsAccess.ts` by Apply's home, the Data Sources
  page and `WorkflowRoute`); `dataSources.ts` is the Data Sources page's addresses, and
  `dataCatalogue.ts` the page itself as data: every value, table and document as one item
  (`buildCatalogue`, from the bank and the source catalogue), the need each is filed under
  (`NEED_BY_KIND`, `NEEDS_BY_TABLE_TOOL`), the filters and their counted options, the groups the
  list is drawn in, and the query the filters ride.
  `coworkSources.ts` is the entity/resource model (a resource's `table`, for Workflows),
  the search bar's two-list lookup (`searchSources`, where each side matches on its *own*
  account), the per-publisher lookups (`entityById` / `entityResources`)
  and the library reducers (adding a document follows its publisher; dropping a publisher
  drops its documents). (`xlsx.ts`, the minimal dependency-free
  `.xlsx` writer that Cowork's retired Deliverables exported through, stays for the tool card's
  and the Projects tab's exports.) `coworkContent.ts` is the one impure one: it installs
  the wiki bundle's lookup *and* registers Cowork's sample documents as virtual vault files,
  which is what lets both kinds of resource open in `ConceptPopup` rather than a second
  reader. The two rules to keep are in `docs/cowork.md` — nothing is invented, and there is
  no second viewer.

Until 2026-11-14 this was **Cowork**, a second mode behind a pill beside the wordmark. It is now
part of Apply: **Workflows** (`/workflows`) and **Tools** (`/tools`) are two of its cards, and **Data
Sources** (`/data-sources`) is the row at the foot of Tools. Workflows is in **Preview**, gated by `COWORK_ENABLED`
and open only to the approved accounts in `PREVIEW_APPROVED_EMAILS` (`lib/workflowsAccess.ts`);
anyone else has no Workflows card on Apply, and `/workflows` redirects them to
Today. Tools and Data Sources are open only to `TOOLS_APPROVED_EMAILS` (`lib/toolsAccess.ts`, 2026-12-19): anyone else has no Tools card or search results, and `/tools…` and `/data-sources…` redirect to Apply. The word *Cowork* is on no screen;
the code keeps its `cowork*` names.

**Decided 2026-11-29, not built** (roadmap §3.4: A14, A15, X12): Workflows is the product for
practising actuaries, and Study Mode's job is to build the audience. Every reader will see
Workflows as *In Development* with a sign-up for updates; Apply's cards become Workflows, Tools
and Data Sources, with Projects kept on Apply (revised the same day; Practice opens on Quiz and
Flashcards, which is built). The
plans will be named Study, Workflows and Workflows for Teams. Until each is built, what is
written here and in `docs/cowork.md` is what the code does.

```
Publishers ──► Library ──► Workflow ──► Connect ──► Run ──► Run in Claude
```

A reader follows the **entities** that publish (OSFI, FSRA, the CIA, Intact, Canadian
Underwriter…), takes documents into a library, and adds them to a **workflow**
(`docs/workflows.md`) as **source** steps beside the data, calculations and concepts they feed.
Workflows opens on the reader's **library** of workflows, each a card naming its steps, with
New and the templates first. A document that publishes a table (`SourceResource.table` — FSRA's
private passenger auto **loss trend benchmarks** first) brings it as the step's data, mapped
onto a calculation's inputs the way an uploaded CSV's columns are, so a coverage's trend links
straight into Trend Factor.

Data Sources (`pages/DataSources/`) is **one catalogue** (since 2026-11-15; it was three
sections — Assumptions, Sources, Documents — each a page of its own shape). Everything a model
can take from a published document is a row of one shape, derived by `lib/dataCatalogue.ts` from
the bank and the source catalogue: a **value** (a bank figure; a figure per accident year is one
row), a **table** (a document a tool reads, `SourceResource.tool`, or whose own table a workflow
takes, `.table`) or a **document** (the rest). The page leads with **what the model needs**
(`DATA_NEEDS`: trend and inflation, loss development, expenses and profit, mortality, interest
rates, capital, company results), then **Who published it?** — the publishers as logo tiles
with their counts, each opening its page (`publisherShelf`) — then one row of filters — the Type switch, Region, Publisher,
**Ready to use**, My Library — and **the frame never changes**: a filter changes the rows and
nothing else, and all of it rides the query (`?need=…&type=…&region=…&ready=1&set=…&item=…`).
A row opens **beside the list** (`components/datasources/CatalogueDetail.tsx`; a sheet below
`lg`): the value and what it means, **Use in <tool>**, a table's **Open in <tool>**, a
document's **Read the document**, then where it comes from and its Fact Check. A blank reads
*Not entered* and sorts last. **A publisher's page is the catalogue narrowed to it**
(`/data-sources/<id>`), with the publisher's *own* logo (`SourceEntity.logo`, transcribed from
their site, monogram tile as the fallback), description and Follow above the same frame. A table
is a tool's page (`ToolPage` from `pages/Tools.tsx`) at `/data-sources/<slug>` (`toolPath`).
Every old address redirects (`legacySectionPath` in `lib/dataSources.ts` for
`/data-sources/assumptions`, `/sources`, `/documents`, `/publishers` and `/tables`;
`CoworkRedirect` in `App.tsx`; `/tools/<table>` and `/tools/assumptions` at the top of
`pages/Tools.tsx`).

Three things to know before changing any of it — all three are load-bearing, and
`docs/cowork.md` is the full account:

1. **Nothing is invented.** A source's table carries the publisher's columns and row labels,
   and its **figures stay blank** until they have been read off the publisher — the reader
   fills them in on the workflow step, and a blank carries nothing down a link
   (`coworkContent.test.ts` holds every table to a real, linked document). An assumption a
   document supplies the *row* but not the number for stays visibly blank with its locator. Same rule as the vault's pass rates and
   examiner's reports: transcribed, never constructed.
2. **There is no second reader.** A Cowork resource opens in `ConceptPopup`, the same split
   pane the study guide reads a concept in. Resources that are vault pages carry a `wikiRef`;
   Cowork's own documents are registered as **virtual vault files** at vault-shaped paths
   (`lib/coworkContent.ts`) so they render through the same `WikiArticle`. Anything that
   seems to need a bespoke viewer should become a page at a vault-shaped path instead.
3. **A `Sample` entry names no particular document.** The catalogue is seed data; entries
   marked `sample: true` stand for a *class* of document a publisher issues and carry no date
   and no link, because inventing a plausible one would put a citation in a workflow that
   nothing supports. Tests enforce this both ways (`lib/coworkContent.test.ts`), including
   that every `wikiRef` still resolves to a file that is actually in the vault.

The library store (`hooks/useCoworkLibrary.ts`) is localStorage only and holds **ids only** —
the catalogue is passed in, so it stays in the Data Sources and Workflows chunks (and the
navigation counts nothing: the workflow store reads the tools engine, and the navigation is in the
first-paint bundle). Populating the corpus more deeply is the next phase.
