---
paths:
  - "Concepts/**"
  - "Guides/**"
  - "*SOA).md"
  - "*CAS).md"
  - "*CIA).md"
  - "comprehension-checks/**"
  - "quiz/src/data/credentialPaths*"
  - "quiz/src/lib/comprehensionCheckParser.ts"
  - "quiz/src/lib/credentialProgress.ts"
  - "scripts/generate_coverage_report.py"
  - "scripts/ontology_map.py"
  - "scripts/standardize_questions.py"
  - "scripts/tag_missing_concepts.py"
  - "scripts/update_wiki_links.py"
---

# Writing vault pages: conventions and layout

```
Exam *.md, <code> (<body>).md, Concepts/*.md     — wiki content (Obsidian [[wiki-links]]). A syllabus
                                                    page is `Exam <code> (<body>).md` for an exam and
                                                    `<code> (<body>).md` for a requirement that isn't one
                                                    (a VEE, a DISC, a module, COP, ATPA): `isSyllabusPage`
                                                    in lib/wikiParser.ts, `is_syllabus_page` in
                                                    scripts/vault_links.py and verify_lib.py. Never glob
                                                    `Exam *.md` for them; the old names redirect
                                                    (`renamedSyllabusPage` in lib/wikiRoutes.ts)
.syllabus/<wiki id>/syllabus.json                 — a syllabus PDF, extracted (docs/syllabus-pipeline.md)
Resources/<folder>/*.md                           — resource pages: one real document each, written to
                                                    the standard in docs/resource-pages.md. Books/ holds
                                                    every page written before 2026-10-30 (papers, ASOPs,
                                                    guidelines too — never move one); a NEW page goes in
                                                    the folder its `Type` names: Books/ Papers/ Reports/
                                                    Standards/ Regulation/ Data/ Benchmarks/
                                                    (scripts/resource_folders.py; the lint enforces it)
Resources/{Regulation,Events,Benchmarks,Data}/*.md
                                                  — also: dated timeline entries for the flag-gated
                                                    Research tab (lower-case frontmatter w/ source links)
                                                    and Tools data pages; a resource page there has `Title:`
questions/<exam-id>/*.md                          — question bank (YAML frontmatter + markdown)
Guides/<Exam page>/*.md                           — study tips, one page per tip (frontmatter: exam,
                                                    section, order). Bundled but no longer rendered —
                                                    the exam-page "How to Study" card was removed
Guides/*.md                                       — general guides, belonging to no exam ("How to Study
                                                    for Actuarial Exams"). Listed on the Study Guides
                                                    home page — data/examGuides.ts, GENERAL_GUIDES
comprehension-checks/<exam-id>/*.md               — retired flashcard-collect gate questions (one .md per
                                                    concept, parsed by lib/comprehensionCheckParser.ts);
                                                    kept in the vault, rendered nowhere
Media/Attachments/                                — images referenced via ![[...]]
Keystrokes/<Concept>.md                           — the calculator keys beside a concept's worked examples,
                                                    and Keystrokes/questions/<bank>/<id>.md a question's
                                                    (docs/calculator.md; run in CI by calculatorKeys.test.ts)
Assumptions/*.md                                  — the Assumptions Bank: one published document's figures
                                                    and facts per file, a typed table with locators
                                                    (docs/assumptions-bank.md; assumption_lint.py)
Updates/<Monday>.{md,json}                        — the weekly public posts at /updates (docs/updates.md)
.verify/<mirrors the vault path>.md               — VERIFY: one append-only fact-check log per
                                                    content file (+ `_runs/` batch summaries)
scripts/                                          — Python content-maintenance scripts (one-off/batch)
docs/                                             — design docs for app algorithms (read these!)
api/chat.js, api/research.js, api/research-ask.js — Vercel serverless fns, proxy to Anthropic API
quiz/api/mcp.js, quiz/api/_mcp/                   — the Claude/ChatGPT connector: an MCP server over the vault
quiz/skills/actuarial-notes/                      — the Agent Skill the build zips for Claude/ChatGPT upload
supabase/migrations/, supabase/functions/         — DB schema + edge functions (Stripe, TTS, beta codes, research)
quiz/                                             — the React app (this is where most code changes go)
```

- Wiki links use Obsidian syntax: `[[Concept Name]]` or `[[Concept Name|Display Text]]`.

- Concept pages (`Concepts/*.md`) follow the `actuarial-concept-definitions` skill. Since
  2026-11-06 the shape is short and open: figure → `A **Term** is …` (a singular noun) →
  `> $$formula$$` → one bullet per term the words before it didn't define (a new term is a
  sentence, never a bullet) → a folded `> [!example]- <the whole question> {Example}` right under
  it (the `{Example}` tag draws it as a green card with an *Example* pill —
  `WORKED_EXAMPLE_STYLE` in `MarkdownCallout.tsx`; untagged, `[!example]` is a learning objective)
  → `##` sections, one per variation, headed plainly, each built the same way → an optional
  `[!idea] The idea` (one sentence; a table or worked line expanding it goes below the card as
  plain text) and at most one `[!trap]`, both open. No running example, *Try it* or *Exam
  traps* fold. A rule on another page is linked at its heading, `[[Page#Heading|rule]]`, which
  the concept popup opens scrolled to (`headingSlug` in `lib/wikiRoutes.ts`; every `##`/`###`
  carries that id). One symbol per thing across an exam (Exam P's
  table is in the skill's `references/vault-mechanics.md`: $S$, $s$, $E$/$F$, ${}_nP_k$,
  $\binom{n}{k}$). Every page is converted (2026-12-18; Probability, Combinatorics, Permutation are the
  models; Pure Premium, Loss Ratio and Exposure Base for an actuarial page), and the skill's
  `shape_check.py` checks a page against the shape; `standard_check.py` lists what differs from
  Exams P, FM and 5 (content plan §3.3c). `[!idea]` and
  `[!trap]` are **note cards** — always open, in the Examiner's report shape (`MarkdownCallout`,
  style guide §7.2b). Nothing callout-shaped goes above the bullets: the opening is read by
  Concept Craft's recipe reader (`pageOpening`, which skips a leading figure) and the SEO lead.
  `Resources/Books/` pages have their own skill, `resource-pages`.

- Exam pages use callout blocks (`> [!example]-`) listing learning objectives with weight
  percentages, e.g. `{23-30%}`. The app draws each as a card (`lib/examPage.ts`): the lines
  as written, the concepts they link as pills under them.

- The study tips under `Guides/<exam page>/` are still bundled (`virtual:exam-guides`) but no
  surface renders them: the exam page's orientation row — the **Exam Readiness Score** card
  beside the **How to Study** card — was removed, along with the `<div class="exam-guides"></div>`
  position marker the exam pages used to carry. Each tip is a vault page —
  `Guides/<exam page>/<tip>.md`, e.g. `Guides/Exam MAS-I (CAS)/Format and pacing.md` — with
  frontmatter `exam`, `section` (`exam-day` / `how-to-study`, authoring context only) and
  `order`. Write the body like a concept page: no `# Title` (the file name is the title),
  markdown, `[[Wiki Links]]` and LaTeX all fine. The folder name is what ties a guide to its
  exam — `examIdFromFile`, so a dash-less exam picks up a `-1` suffix and Exam 5's key is
  `5-1`.

- A guide page at the **top level** of `Guides/`, beside those folders, belongs to no exam —
  it is an orientation to the course of study itself (`Guides/How to Study for Actuarial
  Exams.md`). It is authored the same way (no `# Title`, wiki-links and LaTeX fine, no
  frontmatter needed), rides along in `virtual:wiki-content`, and is listed on the Study
  Guides home page from `GENERAL_GUIDES` in `data/examGuides.ts` — which is where the card's
  title, one-line description and vault path are authored. It stays out of
  `virtual:exam-guides`, which only walks the exam folders. Its questions are
  `> [!question]-` callouts, which `MarkdownCallout` draws as soft grey FAQ cards (no side
  rule, body-size answers). A bare `%%credential-path%%` line — an Obsidian comment, so the
  vault shows nothing there — is swapped by `WikiArticle` for the interactive SOA/CAS path
  (`components/wiki/CredentialPath.tsx`): start → associate → fellow → continuing education,
  authored in `data/credentialPaths.ts` and held in step with `data/tracks.ts` both ways by
  its test. It is the first thing on the guide, and each designation page (below) places it
  too, naming itself — `%%credential-path ACAS%%` — so it opens on that society at that
  stage (`readCredentialPathMarker`; a name no stage has is left on the page as text). The continuing-education stage (CE/CPD rules, iCAS's CSPA and cat credentials,
  CERA, FCIA) has no track behind it and is transcribed from the societies' own pages.

- The six credential pages — `Concepts/Associate of the Casualty Actuarial Society
  (ACAS).md` and its ASA / FCAS / FSA / ACIA / FCIA siblings — are what the Study Guides page's
  track headings open. `data/tracks.ts` names them (`Track.conceptPage`), so a renamed page is a
  one-line change there. Each is short: a one-sentence definition (no `##` heading repeating the
  title), then its `%%credential-path <designation>%%` line — the **route**, drawn down the page
  (`components/wiki/CredentialPath.tsx`: a stop per stage, the page's own open and marked *This
  page*, a SOA / CAS / CIA switch), carrying the reader's own progress on each requirement
  (`lib/credentialProgress.ts`: done, studying with the readiness score, from `exam_progress`;
  nothing for a reader with nothing on the path) — then only what the route doesn't say. No
  requirements list: the route is the list. `credentialPaths.test.ts` fails if a marker goes
  missing. **`Concepts/Credential Path.md`** is the page about choosing between the societies:
  its `%%credential-map%%` line is `components/wiki/CredentialMap.tsx`, the three societies'
  credentials on one map (P and FM one trunk splitting into the SOA and CAS, the CIA from a
  degree, dashed where credit carries over), a tapped node opening that stage underneath.

- Every exam page ends with a `## Source Material` heading over a
  `> [!answer]- Source Material` callout: one top-level bullet per syllabus reading (a
  `[[wiki link]]`, normally to a `Resources/Books/` page) with an indented bullet naming the
  chapters or sections covered. The vault keeps the callout — it is what Obsidian renders,
  and `parseExamSyllabus` reads its links — but the app doesn't: `lib/sourceMaterial.ts`
  lifts the entries out and `WikiArticle` renders them as
  `components/wiki/SourceMaterialGallery.tsx`, the same cards (`ResourceCard.tsx`)
  the Resources page shows, with each card carrying its reading assignment — and the
  Resources page's own filters above it (Publisher, Year, Vintage with its Added / Dropped
  row; `sourceMaterialShelf` in `lib/sourceMaterial.ts`, the marks shared through
  `components/wiki/VintageChanges.tsx`), less the Exam strip, since the page is one exam. The
  metadata comes from the resource page's front matter via the wiki index, so a source with
  no `Resources/Books/` page still gets a card, just a bare one. Obsidian inline footnotes
  (`^[…]`) in a reading line are flattened into parentheses, and a `[[link]]` in a note to
  its text. A reading line that opens with learning-objective codes (`A1, C1-C5`) gives
  the shelf a **Learning objective** filter (`readingObjectives` / `objectiveFilterOptions`
  in `lib/sourceMaterial.ts`), each code named from the page's own numbered objectives —
  but only where every cited code is one the page numbers. Exam 5, 7, 8, 9, MAS-I,
  MAS-II and PCPA have it; Exam 6U cites codes from an earlier outline than its objectives'
  numbering, so it gets none until the two agree; and a page can switch it off with
  `%%objective-filter: off …%%` inside its Source Material callout — Exam 6C does, because
  CAS's Fall 2026 reading table kept the Fall 2025 numbering of the domain C tasks it
  reworded (`extractSourceMaterial(md).objectiveFilter`). A task's `*Key concepts:*` line
  (editorial, marked) keeps a concept on the syllabus that the outline's own words don't
  name — the exam pages transcribe CAS's and the SOA's words and put the vault's additions
  there (content decision D8). `sourceMaterial.test.ts` holds Exam 5's, 6C's and MAS-I's
  readings to their objectives.

- **Every** content file (`questions/`, `Concepts/`, `Resources/`, the root syllabus pages) carries a
  `verification:` block as the last key of its YAML frontmatter — including concept and exam
  pages, which is why they now have frontmatter at all (`WikiArticle` already stripped it).
  Never hand-edit `content_hash`, `status`, `open_findings` or `open_critical`: they are
  derived, and `python3 scripts/verify_check.py --sync` owns them. A new content file with no
  block is backfilled by the same command. See `docs/verification.md`.

- Comprehension-check files (`comprehension-checks/<exam-id>/<Concept Name>.md`) used to gate
  flashcard collection and are now rendered nowhere (kept in the vault): YAML frontmatter (`concept`, `exam`, `topic`, `correct` letter) + a `- A) …` option
  list, then an authoring-only `<!-- rationale -->` comment. One file per concept; the filename is
  the concept's display name. See `docs/flashcard-collection.md` and the
  `flashcard-comprehension-check` skill.

- `scripts/*.py` are batch maintenance tools for the content vault — e.g.
  `standardize_questions.py` enforces a canonical topic→concept→learning-objective mapping
  (`ontology_map.py` is the data table it consumes), `update_wiki_links.py` rebuilds
  `wiki_link` arrays, `generate_coverage_report.py` regenerates `Concepts Without Review
  Questions.md` (per exam: syllabus concepts no question in that exam's bank is tagged with),
  `tag_missing_concepts.py` backfills concept tags. Run these when doing bulk content
  cleanup, not for one-off edits.
