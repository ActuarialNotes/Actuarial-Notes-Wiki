# Actuarial Notes Wiki: onboarding for Claude Code

This file is the index: what holds everywhere, and where the rest is written down. Keep it under
200 lines (`scripts/test_claude_rules.py`).

**The detail for each area is in `.claude/rules/<area>.md`.** A rule loads by itself when you read
or edit a file it covers. It does not load for a search, for `sed`, or while you plan, so **open the
rule for an area yourself before planning or answering a question about it** (the table below).
Then read the doc it names before changing anything tricky.

## What this project is

A two-part product for people studying for actuarial exams (SOA, CAS and CIA):

1. **The content vault** (repo root): an Obsidian-style markdown wiki of exam syllabus pages,
   concept pages, resource pages and practice questions. It is the database the app is built on.
2. **The app** (`quiz/`): a React + Vite + TypeScript SPA that bundles the vault at build time and
   renders it, runs quizzes and flashcards, tracks mastery and plans study. Supabase behind it (auth,
   sync, payments); deployed on Vercel. Almost all code changes happen here.

The app is **four places**: **Today** (`/dashboard`), **Learn** (`/wiki`), **Practice** (`/`) and
**Apply** (`/apply`), with **You** behind the profile button. Projects, Tools, Workflows, Data
Sources, the Tutor, Community and Classes are open only to approved accounts, or to no one; the
lists are the `*Access.ts` / `access.ts` files in `quiz/src/lib/`. The vault also reaches Claude and
ChatGPT through an MCP server (`quiz/api/mcp.js`). "Study Mode" in the docs is the study product;
"Cowork" is the old name of Workflows and Data Sources.

## Repo layout

```
Exam *.md, <code> (<body>).md   syllabus pages. Never glob `Exam *.md` for them: use isSyllabusPage
                                (lib/wikiParser.ts) or is_syllabus_page (scripts/vault_links.py)
Concepts/  Guides/              concept pages; study tips and general guides
Resources/<folder>/             one page per real document, in the folder its Type names
questions/<bank>/*.md           the question bank: one flat folder per exam
Assumptions/                    figures published documents state, as typed tables
Keystrokes/                     calculator keys for worked examples and questions
Media/                          images; Media/Figures is generated
Updates/                        the weekly public posts
.verify/  .syllabus/  .osfi/    fact-check logs; extracted syllabi; OSFI filings
.routines/                      recurring work, one file each, and the log of runs (`/daily`)
scripts/                        Python tools for the vault (tests: scripts/test_*.py)
simulations/                    the simulated learner and the answerability check
docs/                           design docs and plans; docs/roadmap.md is the one roadmap
api/  quiz/api/                 Vercel functions (quiz/api is the app's own origin)
supabase/                       migrations, edge functions, SQL tests
quiz/src/lib/                   core logic: pure modules, each with a *.test.ts beside it
quiz/src/{pages,components,hooks,stores,contexts,data}/   the rest of the app
quiz/e2e/                       Playwright flows
```

## Running things

```bash
cd quiz
npm install
npm run dev        # vite dev server
npm run build      # tsc + vite build (with a 4 GB heap: the build needs more than Node's ~2 GB default)
npm run lint       # eslint src --ext ts,tsx
npm test           # vitest run
npm run mcp:local  # after a build: the AI connector at http://localhost:8787/api/mcp
npm run size       # after a build: first-paint bytes against the CI budget
```

Scripts' tests, from the repo root: `python3 -m unittest discover -s scripts`.

## Rules that hold everywhere

**Content**
- **Nothing is invented.** A figure, date, link, quote or pass rate is transcribed from its
  publisher with where it was read, or left blank. Never retype a figure from a PDF, or estimate one.
- No vault content is published 100% AI-written without human review.
- Never hand-edit a `verification:` block. Any edit to a content file makes its fact check stale:
  run `python3 scripts/verify_check.py --sync`. Only `verify_record.py` writes findings, and nothing
  is `verified` without a cited source. Logs in `.verify/` are append-only.
- Never hand-edit a generated file (`Media/Figures/`, `… - Cover.svg`, datasets and most JSON in
  `quiz/src/data/`). Change the script that writes it and run it again.
- A `wiki_link` path writes every space as `+`: `Concepts/Bayes+Theorem`.
- Use the skill for the job: concept pages, resource pages, questions, converters, `app-copy`.

**Words**
- **Every word a reader sees follows `docs/writing-style.md`**: screens, emails, edge-function
  errors, the AI connector's descriptions, Fact Check findings and the vault's prose. Read its
  examples first. For any UI string, use the `app-copy` skill; its decisions log outranks everything.
  `quiz/src/lib/copyGuard.test.ts` fails a build on the mechanical tells.
- *Practice* is spelled with a c everywhere, noun and verb.

**Code**
- After any change under `quiz/src/lib/tools/`: `npm run tools:bundle`. After any change to the study
  plan's logic: `npm run plan:bundle`.
- Some logic is mirrored where it can't be imported (edge functions, SQL, `quiz/api/_mcp/`). Change
  both copies; `duplicationContracts.test.ts` and the `mcp*.test.ts` files hold them together.
- Changing the knowledge-base export's shape means bumping `KNOWLEDGE_BASE_VERSION` and
  `SUPPORTED_KB_VERSION` together.
- Keep the first paint small: never import `virtual:question-banks` or `virtual:exam-pages`
  statically, and read questions through `lib/parsedQuestions.ts`.
- Every lazy route has its own `ErrorBoundary` and `Suspense`.
- TypeScript is strict with `noUnusedLocals` / `noUnusedParameters`; an unused import fails the build.
- Extend the `lib/` modules, hooks and shared components that exist before adding new ones.
- Code behind a feature flag that is off is parked, not dead. Don't clean it up.
- No personal data in analytics parameters, logs or the repo (it is public).

**Work**
- `docs/roadmap.md` governs what is built: read it before anything that isn't a small fix. A PR that
  changes an item's status updates its line there; new work goes under §3.4 *Proposed*; decisions
  only the maintainer makes are its §6 (build with the listed default, or ask).
- Commits and PRs: short, imperative, present-tense summaries, each one user-facing change.

## Where each area is written down

Rules are in `.claude/rules/`, docs in `docs/` (named without `.md`). Bold is the one to read first.

| Working on | Rule | Docs |
|---|---|---|
| Any component or screen | `ui` | **style-guide**, redesign-spec, design-review, visual-noise-review, redesign-consistency-review |
| How the source is laid out | `app-structure` | |
| Places, page moves, Back, drags | `navigation` | **style-guide** §5, §9 |
| The quiz, answers, results | `quiz-session` | **redesign-spec** §5, answer-checking |
| Open in Spreadsheet | `question-spreadsheet` | **question-spreadsheet** |
| Quiz history, Practice Exam debrief | `quiz-history` | **quiz-history**, practice-exam-debrief |
| Practice, quiz builder, Flashcards, Sprints | `practice` | **redesign-spec** §7a, sprints |
| Past papers, sittings, PDF reader | `past-papers-pdf` | **mock-exam-browser** |
| Parsing, filtering, listing questions | `question-data` | |
| Search | `search` | **redesign-spec** §7a |
| Today, its session, readiness, Analytics | `today` | **redesign-spec** §4, exam-readiness |
| The study plan | `study-plan` | **study-plan-generation** |
| Levels, points, collected cards | `mastery-flashcards` | **concept-learning-progression**, flashcard-collection |
| Exam in focus, exam switcher | `exam-focus` | **redesign-spec** §6 |
| Exam status, tracks, colours, logos | `exam-catalogue` | |
| Exam credits, Your path | `credits` | |
| Study guides, concept pages, the popup | `learn` | **redesign-spec** §7, stacked-pages |
| Math, formula sheets, simulators, image zoom | `math-figures` | **formula-sheet**, formula-symbols, distribution-simulators, study-guide-book |
| Knowledge graph | `knowledge-graph` | **knowledge-graph** |
| Resources shelf, drawing a resource page | `resources-ui` | **resource-page-v2** |
| Fact Check (VERIFY), scripts and screens | `fact-check` | **verification**, validation-agent, verification-plan |
| Store | `store` | **store** |
| Apply's home, Projects, team projects | `apply-projects` | **pcpa-project**, team-projects |
| Jobs, Resume | `jobs` | **jobs** |
| Tools, Assumptions Bank, OSFI data | `tools` | **actuarial-tools**, tool-template-v4, assumptions-bank, osfi-pc-data |
| Workflows, Data Sources | `workflows-data-sources` | **workflows**, workflows-redesign, workflows-data-first, cowork |
| Community | `community` | **community**, community-makeover, community-content-policy |
| Concept Craft / Quiz Battle | `craft` / `battle` | **concept-craft** / **quiz-battle** |
| Classes | `classes` | **classes** |
| Podcast, Listen | `podcast-listen` | **daily-podcast**, listen-recordings |
| The Tutor | `tutor` | **tutor** |
| Sound | `sound` | **sound-design** |
| You, streaks, XP, stickers, gems, leagues | `you-rewards` | **stickers**, gem-economy, leagues |
| Email, notifications, Updates | `email-notifications` | **communications**, daily-plan-email, exam-countdown-email, notifications, pro-extensions, updates |
| Analytics, usage reports | `analytics` | **analytics-and-monitoring**, usage-report, communications-report |
| AI connector (MCP) and its skill | `ai-connector` | **ai-connector** |
| SEO | `seo` | **seo** |
| Calculator keys | `calculator` | **calculator** |
| Routines and `/daily` | `routines` | **routines** |
| Build, virtual modules, tests, env vars | `build-tests` | |
| Feature flags, Research tab | `feature-flags` | **research-ai-disabled** |
| Supabase, workflows in CI, deployment | `backend` | |
| Writing vault pages | `vault-content` | **writing-style** |
| Writing or converting questions | `question-bank` | **pdf-question-pipeline**, question-sources |
| Content campaigns, syllabus pages, simulated learner | `content-plan` | **content-plan**, syllabus-pipeline, simulated-learner |
| Writing resource pages, covers | `resource-pages` | **resource-pages**, resource-covers, research-corpus-plan |
| Generated concept figures | `concept-figures` | **concept-figures** |

## Keeping this file short

- Something true of one area goes in its rule, and the full account in its doc. This file changes
  only when a rule holds everywhere, or an area is added, renamed or removed.
- A new area is a new `.claude/rules/<area>.md` whose `paths:` name its files, and a row above.
- The rules were moved word for word from the old version of this file on 2026-12-27. Where one
  repeats its doc, cut the rule down to the traps and leave the description to the doc.
