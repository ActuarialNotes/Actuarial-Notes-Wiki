---
paths:
  - "Resources/**"
  - "scripts/{resource_*,generate_resource_covers,cover_*}.py"
---

# Writing resource pages and covers

- `docs/resource-pages.md` — **the resource-page standard** and the pipeline behind it. A
  resource page (`Resources/<folder>/`, the folder its `Type` names — §0) describes one real document and **says only what the document
  says, naming where it read it**: the canonical frontmatter (keys, order, the `Type`
  vocabulary, `Available from` only for an official copy — a book for sale carries its
  `ISBN`), then cover → lead → `> [!info] On the syllabus` (one bullet per exam whose
  Source Material lists the page) → the document's own divisions as `##` headings with
  lists beneath → `## Related readings` → `## Sources` last. The pipeline reads the
  document before a page is written (`scripts/resource_extract.py`: sha256, bookmark
  outline in the vault's shape, contents pages, page text, images of scanned pages), and
  `scripts/resource_lint.py` holds every page to the shape in CI. Also the review that
  led to it — commentary sections and a page written without reading its (scanned)
  paper. Read before writing or editing a resource page.

- `docs/resource-covers.md` — the **resource cover images**: where the metadata card gets
  a source's cover (the page's first image embed), how `scripts/generate_resource_covers.py`
  draws one from front matter for the pages with no real jacket, and the rule that a real
  jacket always wins — drop it in under a name that isn't `… - Cover.svg` and the generator
  leaves it alone forever.

- Dated resource pages (`Resources/Regulation|Events|Benchmarks/*.md`) carry frontmatter
  with a `date`/`type` and source links (`source_url`, `source_type`, `pdf_url`) — these feed
  the Resources timeline/heatmap. See `docs/research-corpus-plan.md` for the full schema.

- Resource pages (`Resources/<folder>/*.md`) follow `docs/resource-pages.md`. **A new one goes in
  the folder its `Type` names** — `Papers/` (Paper, Study Note), `Reports/`, `Standards/`
  (standards of practice, accounting standards, educational notes), `Regulation/` (guidelines,
  instructions, returns, legislation), `Data/`, `Benchmarks/`, `Books/` (books, guides) — and its
  filename (its address) is unique across every folder and doesn't clash with a concept page.
  Existing `Books/` pages stay put. Frontmatter `Title`, `Authors`,
  `Publisher`, `Year`, `date`, `Edition`, `Type`, `Code`, `ISBN`, `Topics`, `Available from` — in that
  order, every value double-quoted — then the body's fixed shape ending in `## Sources`.
  `python3 scripts/resource_lint.py` checks it (CI: `content-validation.yml`). `Topics` files a
  page under an emerging risk (`"Climate change"`, `"Artificial intelligence"`; the list is `TOPICS`
  in the lint and `RESOURCE_TOPICS` in `quiz/src/lib/resourceTopics.ts`, held equal by
  `test_resource_pages.py`): only when the document is about the topic.

- `resource_extract.py` / `resource_lint.py` — the **resource-page** pipeline
  (`docs/resource-pages.md`): the first fetches a page's real document and extracts what
  can be read rather than judged (sha256, metadata, bookmark outline as vault markdown,
  contents pages, page text, images of pages with no text layer; an HTML page's headings
  and citation tags; a workbook's sheets), the second is the CI lint for the page shape
  (`--fix` canonicalises the frontmatter). Tests: `scripts/test_resource_pages.py`, which
  also holds every resource page, in every folder, to zero lint errors.

- `generate_resource_covers.py` (+ `cover_kit.py`) draws the resource pages' cover
  images in `Media/Attachments/… - Cover.svg` and inserts their embeds, skipping any page
  that already has a real jacket. Also **generated** — edit the builder.
  See `docs/resource-covers.md`.

- `docs/research-corpus-plan.md` — the plan for the Canadian P&C `Resources/` markdown corpus.
