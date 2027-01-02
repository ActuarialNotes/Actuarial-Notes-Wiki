---
paths:
  - "quiz/vite.config.ts"
  - "quiz/package.json"
  - "quiz/.env.example"
  - "quiz/src/vite-env.d.ts"
  - "quiz/src/lib/{github,wikiBundle,questionBanks,questionIndex}*"
  - "quiz/scripts/bundle-budget.mjs"
  - "quiz/playwright.config.ts"
  - ".github/workflows/ci.yml"
  - "quiz/src/hooks/useWikiSyllabus.ts"
  - "quiz/src/lib/supabase.ts"
---

# The build, virtual modules, tests and environment

Vite plugins (`vite.config.ts`) bundle the markdown content at build time via virtual
modules that read directly from the repo root:
- `virtual:exam-syllabi` — every root syllabus page **parsed at build time** (`parseExamSyllabus`,
  each concept's `excerpt` left out for size), emitted as a `JSON.parse` string, read by
  `hooks/useWikiSyllabus.ts` in the first-paint bundle: the browser parses no syllabus markdown.
  `useWikiSyllabus.test.ts` holds it to parsing `virtual:exam-pages`. Separate from `virtual:wiki-content` on purpose: that
  module is megabytes and is imported from `WikiLayout`'s lazy chunk, but the Dashboard,
  the navigation, the quiz builder and Flashcards all need to know *which exams exist* and none of
  them mount `WikiLayout`. They used to resolve that from GitHub's Contents API at
  runtime, so a rate-limit or outage left the app with no exams at all — an account
  could add one and never see it appear. **Which exams exist is a build-time fact; keep
  it off the network.**
- `virtual:exam-pages` — the root syllabus pages' raw markdown (`isSyllabusPage`, ~1 MB), for the
  few lazy screens that read a page's text (the Tutor, which needs `excerpt`; Analytics; the
  answerability section). Never import it from the first-paint bundle — use `virtual:exam-syllabi`
- `virtual:question-counts` — how many questions a quiz on each exam can draw (`filterQuestions`
  with the exam alone), by lower-case exam label: a few bytes, so Practice's home shows the count
  without the question bank's chunk. `lib/questionCounts.test.ts` holds it to the bank
- `virtual:formula-counts` — how many formulas each exam's formula sheet holds (`docs/formula-sheet.md`)
- `virtual:concept-figures` — each concept's generated figure, by lower-cased name
  (`lib/conceptFigureIndex.ts`); imported lazily
- `virtual:wiki-content` — the syllabus pages, `Concepts/`, every folder under `Resources/` (resource
  pages in any folder are indexed as documents; `installWikiBundle` in `lib/wikiBundle.ts`
  registers where each lives — `lib/resourceFolders.ts`, `resourceRepoPath`)
- `virtual:cowork-vault` — the practice resource pages read for Cowork's catalogue
  (`lib/coworkVault.ts`): title, publisher, type, year, link, the lead's first sentence
- `virtual:assumption-bank` — every `Assumptions/*.md` set, parsed by `lib/assumptionBank.ts`
  (small; Cowork's chunk reads it). A set the parser can't read fails the build
- `virtual:calculator-question-keys` — the practice questions' keys, a chunk per bank behind a list of
  the questions that have any
- `virtual:calculator-keys` — every `Keystrokes/*.md` file, parsed, by concept (the calculator's own
  lazy chunk). A file the parser can't read fails the build
- `virtual:question-banks` — `questions/`, **a chunk per exam** (`lib/questionBanks.ts`): the manifest
  is an index (`lib/questionIndex.ts`: which bank holds an id, tags a concept or sat a paper, and how
  many questions a quiz on each concept draws) and a loader per bank for `virtual:question-bank/<folder>`,
  its own files, and `virtual:question-borrowed/<folder>`, the ones it borrows from other exams, so
  opening an exam never downloads another's bank. A folder holds one exam's questions (the build
  fails otherwise). It was one chunk of every exam until 2026-12-24. **Never import it statically** —
  `npm run size` (`scripts/bundle-budget.mjs`, a CI step) fails a build whose first paint
  (the entry script, what it preloads and its CSS, gzipped) is over budget
- `virtual:comprehension-checks` — `comprehension-checks/<exam-id>/`
- `virtual:placement-questions` — the placement test's few comprehension questions (`lib/placement.ts`)
- `virtual:comprehension-questions` — `comprehension-questions/<exam-id>/`, a chunk per folder (a
  concept's lowercased name → its question files) behind an index of which folder holds a concept's
  (`lib/comprehensionQuestions.ts`); fetched lazily by a concept's page
- `virtual:exam-guides` — the tip pages under `Guides/<exam page>/` (their markdown rides
  along in `virtual:wiki-content`; bundled but unrendered — see `lib/examGuides.ts`). A
  general guide at the top level of `Guides/` rides along in `virtual:wiki-content` too, but
  never in this module
- `virtual:resource-timeline` — the dated `Resources/{Books,Events,Regulation,Benchmarks}/`
  pages that power the Resources timeline/heatmap
- `virtual:podcast-scripts` — every concept page's daily-podcast script hashes, by slug
  (`buildScriptHashes` in `lib/podcastScripts.ts`, ~60 KB, the podcast's own chunk). The vite
  config runs the Listen pipeline to make it, which is why `listenTokens.ts` and what it imports
  use relative imports and read no Vite env (`stripFrontmatter` / `BREADCRUMB_RE` live in
  `wikiParser.ts`, re-exported from `wikiMarkdown.ts`)
- `virtual:learning-paths` — what each exam's Recommended path is worked out from (concepts, torque
  ranks, links; `lib/learningPathBuild.ts`), for the study plan; fetched lazily
- `virtual:reading-routes` — each exam page's current readings and the syllabus concepts tied to
  each reading's own divisions (`lib/readingRoutes.ts`), for Today's Read step; fetched lazily
- `virtual:team-media` — the concept figures' file names, each resource page's first picture and
  its `Available from` link (how a project's public source finds its resource page),
  for the Community Projects screens' pictures (`lib/teamMedia.ts`, read only by their lazy chunk)
- `virtual:updates` — the weekly posts in `Updates/` (`virtual:updates-live`: whether there is one)
- `virtual:store-books` — the Store's textbook aisle: the `Resources/Books` textbooks with
  an ISBN that an exam assigns, with each exam's chapters (`lib/storeBooks.ts`, ~20 KB)
- `virtual:seo-pages` — every exam, concept and resource page, described (`lib/seo.ts`).
  The same plugin (`seoPagesPlugin`) writes, after a build, one static
  `dist/wiki/<kind>/<slug>/index.html` per page and `dist/sitemap.xml` — the sitemap is
  generated, never hand-edited (see `docs/seo.md`)

The `ai-connector-assets` plugin also **emits** three files into the build (not virtual modules —
the app never imports them): `ai/knowledge-base.json` (the whole vault for the MCP endpoint,
~45 MB), `ai/actuarial-notes-skill.zip` (`quiz/skills/actuarial-notes/`, zipped with
`lib/xlsx.ts`'s `buildZip`) and `llms.txt`; the dev server serves all three, rebuilt per request.

If you add new top-level exam files or content directories, make sure the relevant collector
picks them up — `readKnowledgeBaseSources` in `lib/knowledgeBase.ts` included.

`quiz/.env.example` lists required env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`,
`VITE_GITHUB_REPO`/`VITE_GITHUB_BRANCH` (for runtime content fetches), `VITE_GITHUB_TOKEN` —
and the optional `VITE_BATTLE_TRANSPORT=local`, which plays online Quiz Battles over the
browser's BroadcastChannel instead of Supabase Realtime (two tabs; set by the e2e config).
Server secrets (e.g. `GOOGLE_CLOUD_TTS_API_KEY`, Stripe keys, `ANTHROPIC_API_KEY`) are set
via `supabase secrets set`, never as `VITE_*`.

- `github.ts` — fetches wiki content from GitHub raw URLs at runtime (for the live site, vs. the
  build-time bundle). Note that `listRepoContents` hits the GitHub **API**, which is limited to
  60 requests/hour per IP without `VITE_GITHUB_TOKEN` — don't put it on a path that has to work.

- `supabase.ts` — Supabase client + shared row types

`*.test.ts` files sit alongside the modules they test (vitest). There are **about 350 test files /
~7000 tests**, concentrated on the trickiest logic (mastery, study plan, parsing, ontology
matching, the gamification engines, the sound catalogue, the research/resource-timeline
modules, and the AI connector's protocol and tools — `mcp*.test.ts` exercise the plain-JS
endpoint under `quiz/api/` the way `passRate*.test.ts` do theirs).
