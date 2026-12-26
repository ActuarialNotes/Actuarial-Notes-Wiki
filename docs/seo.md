# SEO — how each page is found

Every exam, formula sheet, concept, resource and question page is meant to be a search result of its own:
its own URL, its own title, its own description. This is how that is done, and the
few rules that keep it true.

## The problem it solves

The app is a client-rendered SPA. Before this, every URL on
`quiz.actuarialnotes.com` answered with the same `index.html` — title *Actuarial
Notes*, description *Practice questions for SOA Exam P and Exam FM* — and only
set `document.title` once the app had run. The sitemap was hand-kept and had
fallen far behind the vault (364 of 853 concepts, 12 of 109 resources), there was
no `robots.txt`, and a concept URL **redirected itself** in JavaScript to its exam
page (`/wiki/exam/…?concept=…`) — and a redirect is never a search result.

## One record per page — `lib/seo.ts`

`buildSeoPages(files, questionCounts)` turns the vault into one `SeoPage` per public
page: the hub (`/wiki`), each exam, each exam's formula sheet, each concept, each `Resources/Books/` page. A
record holds the canonical `path` (exactly what `wikiRoute` builds for a link), the
`name` its heading shows, its `title`, its `description`, the study guide it sits
under (`parent`, the middle breadcrumb) and whether it is a `noindex` stub.

Nothing is hand-written — a thousand pages stay described because the words come
from the pages themselves:

| Page | Title | Description |
|---|---|---|
| Concept | `Name — Exam 5 \| Actuarial Notes` (the exam only when the concept is on exactly one syllabus and it fits) | Its **opening definition** — the first substantial paragraph above the first section heading — then *On the Exam 5 syllabus.* if there is room |
| Exam | `Exam P-1 (SOA) Study Guide & Syllabus \| Actuarial Notes` | What the guide holds: *SOA Exam P-1 study guide for Probability: 76 concept pages and 716 practice questions, organized by learning objective.* — counts from the build, then the page's own introduction if it fits |
| Formula sheet | `SOA Exam FM Formula Sheet (PDF) \| Actuarial Notes` | How many formulas it holds, then as many of its objectives as fit |
| Resource | Its front-matter `Title` (main title only when a subtitle makes it long), with the file name's short citation — `(Ross, 2019)` — when it fits | Its lead paragraph; or, for a textbook whose page is only a chapter outline, its bibliographic facts, the exams it is a reading for, and as many chapter names as fit |

The details that make the derived text read cleanly:

- **Math is read, not dropped.** `latexToText` (`lib/latexText.ts`) turns the vault's inline TeX into text
  — `$E[X^2]$` → *E[X²]*, `$\frac{a}{b}$` → *a/b*, `$\mu$` → *μ* — so a definition that
  leans on notation still reads as a sentence in a result.
- **`clampText`** cuts to 160 characters, preferring a whole sentence that fills at least
  half of that, otherwise a word boundary and an ellipsis. It never ends on an
  abbreviation, and a lead that introduces a formula ends on a full stop, not a colon.
- **Older pages** that open on a `## Heading`, an Obsidian breadcrumb, or a quoted
  definition (`> An agent is …`) still yield their lead. A callout, a formula box or a
  list never does, and a page that opens on a chapter outline has no lead rather than
  some paragraph from its middle.
- **Titles are unique.** When two pages would share one (the concept *Appointed
  Actuary* and OSFI's guideline of that name), the resource gives way and takes its
  `Code` or `Type`.
- **Stubs are `noindex`.** A page with under 20 words, or a placeholder line
  (*concept summary to be written*), is served but kept out of the index and the
  sitemap — thin pages count against a site. They become indexable the moment they
  are written; nothing to flip.
- **An authored `description:`** in a page's front matter overrides the derived one.
  Use it sparingly: it edits the file, which downgrades its VERIFY status to `stale`
  (`docs/verification.md`, P4). Improving the page's opening sentence is usually the
  better fix, and it improves the page too.

## Four places the record is used

`seoPagesPlugin` in `vite.config.ts` builds the records once per build and uses them:

1. **`virtual:seo-pages`** → `lib/seoPages.ts` → `hooks/useWikiPageHead.ts`. Each wiki
   page (`WikiHome`, `WikiExam`, `WikiConcept`, `WikiResource`) writes its record into
   the live head through `lib/documentHead.ts` — title, description, canonical, Open
   Graph, JSON-LD. Google renders the app before indexing, so this is what it reads
   after the page has run. The records ride in the wiki's lazy chunk, not the shell.
2. **A static file per page.** After the bundle is written, each page gets
   `dist/wiki/<kind>/<slug>/index.html`: the built `index.html` with that page's head
   swapped in between the `<!-- page-head -->` markers, and a crawlable copy of its
   article inside `#root` (`lib/seoPrerender.ts`). Vercel serves a file before the SPA
   rewrite in `quiz/vercel.json`, and decodes the request path before it looks, so
   `/wiki/exam/Exam+P-1+%28SOA%29` finds `wiki/exam/Exam+P-1+(SOA)/index.html`. A
   crawler that runs no JavaScript — most AI crawlers, link previews, Bing's first
   pass, Google's HTML-only first pass — gets the page's title, description, words and
   every wiki link as a real `<a href>`.
3. **`dist/sitemap.xml`**, generated: the app's public routes (`SITEMAP_APP_PATHS`,
   which includes the Resources shelf, `/wiki/resources` — a filterable list with no
   static file of its own; the hub's static file links every reading) and every
   indexable page. It can't fall behind the vault again. `public/robots.txt`
   points to it. Each page's `<lastmod>` is the day its vault file last changed,
   read from `git log` at build time (`vaultLastModified` → `lastModifiedFromGitLog`).
   Vercel checks the repo out shallow, and the clone's edge commit shows every
   file as added that day, so a file last touched there gets **no** date rather
   than a wrong one — Google stops trusting a sitemap whose dates are wrong.
4. **`dist/404.html`**, the built `index.html` with `NOT_FOUND_HEAD`. A path
   under `/wiki/exam/`, `/wiki/concept/`, `/wiki/resource/`, `/wiki/question/` or `/wiki/formulas/` that has no static
   file is not rewritten to the SPA (`quiz/vercel.json`), so Vercel answers it
   **404** with this file. Every real page has a file, so only a page that
   doesn't exist gets the 404 — and it is still the app, which boots and does
   what it can with the path: a concept named by a syllabus with no page of its
   own is sent to its study guide, and a syllabus reading reached at a concept
   URL (`/wiki/concept/Basics+of+Reinsurance+Pricing+(Clark+-+2014)`, an old
   link) is sent to its resource page. Before this, every made-up URL answered
   200 with the site's home-page head: soft 404s, which cost a site crawl and
   standing.

### The crawlable copy is never seen

`index.html`'s first script adds `js` to `<html>`, and its inline style hides
`#prerender` under `html.js` — before first paint. React replaces the contents of
`#root` when it mounts. So a reader never sees the static copy, and it is the same
article the app renders, so there is nothing a crawler reads that a reader doesn't.
It is text and links only: math stays as its TeX source, and images, raw HTML and
task-list checkboxes are left out. A link to a missing page or a `noindex` stub is
written as plain text, so no crawl is spent on it.

### Head order in the app

`usePageTracking` writes the route's **fallback head** (`fallbackHead`: its name, the
site's description, its canonical URL) in a *layout* effect; a page's own record is
written by `usePageHead` in a *passive* effect, so the fuller record always lands
last. On the very first render of a page served from its static file, the fallback
is skipped — the head already carries the full record, and blanking it while the
wiki chunk loads would only make the rendered head flicker. A route that names
nothing — `NotFound`, a wiki page that fails to load — writes `NOT_FOUND_HEAD`,
which is `noindex`. Outside the three page kinds the app still answers every
path 200, so without it a typo'd URL would be indexed as a page.

## Question pages — `lib/seoQuestions.ts`

Every question in the bank has a page, `/wiki/question/<id>`: what a search for
*SOA Exam P sample question 123* or *CAS Exam 5 Fall 2013 question 4* should
land on. Its name is the one a candidate types — *CAS Exam 5 Fall 2013,
Question 4* (named by the paper it was sat on, `originally_exam` included),
*SOA Exam P Sample Question 123*, *Exam MAS-I Practice Question 12* for the
vault's own — with its topic in the title when it fits, and its description is
the stem's own opening (`questionPreview`, read to text, display math dropped).

**The static file is the question, never its answer.** It carries the stem, the
options and each part with its points, the concepts it is tagged with, and the
questions either side of it on its paper (`questionRuns` — one paper in paper
order, a sample set in its numbering), and the line *Answer the question to see
the worked solution*. Neither the static file nor its structured data carries the
answer key, the explanation or the examiner's report — `seoQuestions.test.ts`
holds every question in the bank to that.

**In the app the page is the quiz** (`pages/wiki/WikiQuestion.tsx`): a reader who
lands from a search answers the question right there, on the quiz's own
`QuestionCard`, with no setup screen and no pre-quiz concept list. Pick, Confirm
Answer (or tap the picked option again), and the solution opens in place; a
written part is graded against the sample answer. The card runs on the page's own
state, never `quizStore`, so it can't replace a quiz the reader has open. The
answer is banked through `recordReviewAnswers` when the reader leaves the question
(another page, the next question, the tab closing), so it counts toward mastery
and the attempt history like any quiz answer, self-grades included. A quiet *Show
solution* shows the key, the worked solution and the examiners' report without an
answer, and banks nothing: a skip is not a miss. Once answered or shown, **Next**
goes to the next question on the paper at its own page, **Practice <concept>**
starts a quiz on the first concept it tests (`conceptQuizUrl`), and a reader who
isn't signed in is told their answers are only saved in this browser.

**Then the exam date.** An answer (not *Show solution*) puts **When is your
<exam>?** under the solution, above Next (`components/question/ExamDateAsk.tsx`,
lazy): the next two published sittings, *Another date* and *Not sure yet*. A
choice adds the exam with that date (`useAddExam`, signed out too: a visitor's
exams live in the browser), or fills in the date of an exam the reader already
has, and the reader stays on the question; a window sitting records its first
day to come. It is asked only for an exam that can be added, not passed, with no
date, and not put off with *Not sure yet* on this device (`shouldAskExamDate` in
`lib/examDateAsk.ts`). The answer is `question_page_answered` in GA4 (never
`question_answered`, which is the quiz funnel's), the card `exam_date_asked`,
`exam_date_set` and `exam_date_skipped`; the usage report reads them for Google
landings (`docs/usage-report.md`). The flow is `e2e/question-page.spec.ts`.

**Getting crawled.** A question is reached from the pages about it, not only from
the sitemap: each concept page's static file lists the questions that test it
(`questionPagesByConcept`, up to `CONCEPT_QUESTION_LINKS`, in paper order), and
each exam page's lists a way into every paper and set in its bank
(`bankRunOpenings`, named by `runName`, newest paper first). The structured data
marks a question page as a schema.org `Quiz` whose `hasPart` is the `Question`,
with no `acceptedAnswer` — so it earns no answer-bearing rich result, by design.
`robots.txt` disallows `/quiz?`, so a crawler indexes the question's page and
never a quiz address (Practice's included).

A question with an open **critical** finding has no page, as it has no quiz
(`hasQuestionPage` → `hasCriticalFinding`): its URL is a 404.

Question records are not in `virtual:seo-pages` — there are thousands. The build
writes each page's static file and sitemap entry (`lastmod` from its own file);
the app derives the same record from the question once the bank has loaded
(`buildQuestionSeoPages`, which also makes a clashing title unique by its id).
The parent breadcrumb is the study guide whose bank holds the question
(`SeoPage.bank` on an exam page, set from `bankLabelFor`).

## Formula sheets

`/wiki/formulas/<exam page>` (docs/formula-sheet.md) is what a search for *exam FM formula sheet*
should land on. `formulaSheetSeo` describes it and `sheetMarkdown` is its article: every formula in
syllabus order, each concept a link to its page. An exam with no formulas has no sheet, so its
address is a 404; one with fewer than 10 (`THIN_SHEET_FORMULAS`) is served `noindex`. The exam's
static page and the hub's link to it, and its `<lastmod>` is the newest of the concept pages it is
drawn from (`SeoPage.sources`). In the app a folded objective keeps its concepts' links in a
`hidden` list, since Google reads the rendered page and unfolds nothing.

## Concept URLs: shown to whoever opens them

`WikiConcept` used to redirect every concept that belongs to one syllabus into its
study guide. Since 2026-11-23 it never does: a concept's address shows the concept,
to a reader who opens it in a new tab from an exam page and to a visitor who lands on it (a
search result, a shared link, a bookmark, a crawler) alike. (A plain click on an exam page's
pill opens the concept in the reader, over the page.) Which exam the page is
read for is `?from=<exam id>`, else the first exam, in ladder order, whose syllabus
names it; a concept on more than one syllabus lists them under its title. That is
what lets a concept URL be a search result at all. **Don't reintroduce a redirect**:
a JavaScript redirect is followed by Google, and the concept would drop out of the
index.

## Adding a kind of page

A new public route with vault content needs: a builder in `lib/seo.ts` (and a case
in `buildSeoPages`), `useWikiPageHead` in its component, and a `fallbackHead`
branch if its URL can be named from the path alone. The static file, the sitemap
entry and the head then follow. `seo.test.ts` reads the whole vault and fails on a
duplicate title, a duplicate description, an over-long description, or markdown or
TeX left in either.

## Outside the repo

- **Google Search Console** — submit `https://quiz.actuarialnotes.com/sitemap.xml`,
  and use URL Inspection on a concept page to confirm it is indexed as itself.
- **`wiki.actuarialnotes.com`**, the old Obsidian Publish site, 301s every path to the
  quiz *home page* (a Cloudflare redirect rule). Old links into it — and whatever
  ranking they carry — land on the home page rather than the page they named. Its
  slugs are the ones `wikiRoute` still uses (`Concepts/Chain+Ladder+Method`), so a
  path-preserving rule sends each to its page:
  `wiki.actuarialnotes.com/Concepts/*` → `https://quiz.actuarialnotes.com/wiki/concept/${1}`,
  `…/Resources/Books/*` → `/wiki/resource/${1}`, and `…/Exam*` → `/wiki/exam/Exam${1}`.
