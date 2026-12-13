# The bug sweep

An agent that finds and fixes bugs in the app once a week, and a route sweep
that checks every screen every night. The agent is `.claude/agents/bugfix.md`,
run as `/bugfix`; the sweep is `quiz/sweep/` (`npm run sweep`); what each run
did is `docs/bug-sweep-log.md`. Roadmap E13.

## Why it is shaped this way

An agent told only to "find bugs" reads code at random, reports guesses, covers
the same screens every time and costs a long session each run. So each run
starts from evidence, in this order:

1. **Errors real readers hit.** Every error the app captures goes to GA4 as an
   `exception` event (`lib/errorMonitoring.ts`); `scripts/real_errors.py` lists
   them by page, browser and device.
2. **The route sweep** (below): what goes wrong on a page with no interaction.
3. **The commits since the last run.** In a repo this busy, new bugs are mostly
   in new code.
4. **One area in rotation** (below), so over the weeks the whole app is read
   with the question the e2e specs don't ask: what would a reader do here?

And a candidate is a bug only once a test fails because of it. That separates
real bugs from guesses, and leaves every fix guarded. What can't be reproduced
is logged as a lead, and nothing changes.

Each run fixes at most five bugs and opens one PR the maintainer merges. It
never pushes to `main`, never edits vault content (an edit stales a page's fact
check; content accuracy is the validate agent's, `docs/validation-agent.md`),
and never quiets an error instead of fixing it.

## When it runs

- **The agent:** weekly, as a Claude Code scheduled task that starts a fresh
  cloud session and runs `/bugfix` (no key in the repository; it runs on the
  maintainer's account). Change or pause it from the scheduled tasks list in
  Claude Code. Run it by hand any time with `/bugfix`, or `/bugfix <area>`.
- **The route sweep:** nightly, `.github/workflows/bug-sweep.yml`, which costs
  CI minutes and no model. A red run means the sweep found something; its report
  is the run's `sweep-report` artifact. The agent runs the sweep itself as well,
  so it never depends on that artifact.

## The route sweep

`quiz/sweep/sweep.spec.ts`, under `quiz/playwright.sweep.config.ts`: the e2e
suite's production build and server, every page opened at a phone's width
(Pixel 7) and a desktop's. The pages are every screen at a fixed address
(`SCREENS` in `quiz/sweep/routes.ts` — add a route there when `App.tsx` gains
one) and a sample of the vault's exam, concept, resource and question pages,
drawn with a seed: the day's date, or `SWEEP_SEED`. `SWEEP_SAMPLE` is the
sample per kind (6). `SWEEP_ONLY=/a,/b` sweeps just those addresses, which is
how a fix is checked again.

The config builds the app first (about ten minutes). With a preview of a build
already running on port 4173 (`npx vite preview --port 4173 --host 127.0.0.1`),
it is reused and a sweep takes about three. In a Claude Code cloud session the
config uses the preinstalled Chromium when the repository's pinned one isn't
installed.

Each page is loaded, given a moment, scrolled to the foot and checked for:

| Issue | What it means |
|---|---|
| `page-error` | An uncaught exception or rejected promise |
| `console-error` | A `console.error` from the app's own code (the error monitor logs every captured error this way) |
| `request-failed` | A request to the app itself that failed or answered 4xx/5xx: a missing chunk, asset or file |
| `crash-screen` | The error boundary's "This page didn't load" |
| `not-found` | The 404 page, at an address that should draw a page |
| `overflow` | The page is wider than the screen, with the elements sticking out |
| `blank` | Fewer than 20 characters on the page |

Requests to other hosts are answered empty, so the sweep is about this build
and not the network. `quiz/sweep/known-noise.ts` lists what the sweep's build
logs and a reader's app doesn't (the placeholder Supabase URL); every entry
carries its reason.

`npm run sweep` writes `quiz/sweep-report/report.md` (git-ignored), with one
line per distinct issue and the pages it was on, and exits 1 when it found
anything.

The sweep runs Chromium; most readers are on Safari. An error GA4 shows only on
Safari is reproduced in WebKit where it can be installed
(`npx playwright install webkit`), and otherwise read for.

## Errors in GA4

`python3 scripts/real_errors.py --days 8` reads GA4's `exception` events. GA4
reports an error's message only once the event parameters **`description`** and
**`fatal`** are registered as event-scoped custom dimensions (GA4 → Admin →
Custom definitions). Until then the script lists page, browser and device alone,
which says where to look but not what failed. An error collector with stacks is
roadmap E7.

## The areas in rotation

A run takes the area at index (ISO week number mod 14). `/bugfix <area>`
overrides it.

| # | Area | Start from |
|---|---|---|
| 0 | Today: the session card, length, week row, ticks, readings | `todaySession.ts`, `docs/redesign-spec.md` §4 |
| 1 | The session: question screen, Check / Next, written parts, results | `pages/Quiz.tsx`, `pages/Review.tsx`, `stores/quizStore.ts` |
| 2 | A quiz outliving its page: resume, reload, leave | `quizResume.ts`, `e2e/quiz-resume.spec.ts` |
| 3 | Learn: the exam page, objectives, the concept reader and its page stack | `examPage.ts`, `pageStack.ts`, `docs/stacked-pages.md` |
| 4 | Practice: the Quiz screen's setup, Practice Exam, past papers | `quizBuilder.ts`, `pastExams.ts` |
| 5 | Flashcards: the Today deck, My deck, adding and editing | `todayDeck.ts`, `flashcardScope.ts` |
| 6 | The one search: tabs, filters, keys, the overlay over a page | `oneSearch.ts`, `searchContext.ts` |
| 7 | Apply: projects and attempts, tools and their pages | `apply.ts`, `docs/pcpa-project.md`, `docs/actuarial-tools.md` |
| 8 | Workflows and Data Sources | `docs/workflows.md`, `docs/cowork.md` |
| 9 | You, Settings, the league, stickers, gems | `you.ts`, `gemEconomy.ts` |
| 10 | The exam in focus, the switcher, Add an exam, credits | `examFocus.ts`, `creditGuide.ts` |
| 11 | Moving around: places, Back, scroll memory, page moves, the resume dock | `places.ts`, `navTrail.ts`, `viewTransition.ts` |
| 12 | What is kept: localStorage, sync with Supabase, signing in with a visitor's work | `flashcardSync.ts`, `localMasteryStore.ts`, `streakStore.ts` |
| 13 | The Store, the PDF reader, the AI connector | `store.ts`, `examPdf.ts`, `quiz/api/_mcp/` |
