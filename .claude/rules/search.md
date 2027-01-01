---
paths:
  - "quiz/src/pages/Search.tsx"
  - "quiz/src/components/{search/**,FloatingSearchBar.tsx,SearchHighlight.tsx,nav/HeaderSearch.tsx}"
  - "quiz/src/components/practice/PracticeSearchPanel.tsx"
  - "quiz/src/lib/{oneSearch,appSearch,appPages,searchContext,searchGrow,recentSearches}*"
  - "quiz/e2e/question-search.spec.ts"
---

# The one search

- `components/FloatingSearchBar.tsx` — the **floating search bar**, as parts: the sticky
  blurred container, the input line (with a `trailing` slot: Learn's bar carries the profile
  button there on a phone — see `places.ts`), the title strip, the scope pills and the dimmed
  backdrop. What a query *means* differs per place; the chrome around it does not, so the
  wiki's `WikiFloatingSearch` and Data Sources' `CoworkTopBar` are built from these and a
  search feels the same wherever a reader is. `components/SearchHighlight.tsx` is the matched run,
  marked — the one implementation the wiki search, the one search and Cowork all call (`INK_MARK`
  is the redesign's mark, the text colour filled).

- `oneSearch.ts` / `appSearch.ts` — **the one search** (`/search`, `pages/Search.tsx`, lazy;
  `docs/redesign-spec.md` §7a.4, R18), opened by Ctrl/⌘ K, by a concept's Practice button and from
  **the header of every page** (`components/nav/HeaderSearch.tsx`: a magnifier in a phone's top row,
  `PlaceTopRow`, and a Search row at the head of the rail). It covers study guides, concepts,
  resources, questions, **tools** (a Tools tab) and the app's own screens (`lib/appPages.ts`, under
  *Go to*), and is **context aware** (`lib/searchContext.ts`): the header opens it with `?from=<the
  page>`, and that page decides which exam leads (an exam's study guide, a concept read for one,
  Practice on one, else the exam in focus), the order of the kinds under All (Learn concepts,
  Practice questions, Apply tools; a query naming a screen puts it first), what is offered before
  anything is typed (the page's concept's or exam's questions, the tools), where Back goes, and which
  place the rail keeps lit (`placeShown`). **It is the only search field** (2026-12-02): Learn's
  "Search concepts" field and Practice's "Search questions" field are gone, and **the header opens
  it as an overlay over the page** (`SearchOverlay` in `App.tsx`): the address is still `/search?…`,
  on a phone it **grows out of the magnifier** and closes back into it (`lib/searchGrow.ts`; the
  pieces are the `search-*` classes in `pages/Search.tsx`, drawn in `index.css`),
  and the entry's state carries the page under it (`searchOverState` / `searchUnder` in
  `lib/searchContext.ts`), which `ShownRoutes` keeps drawing beneath; Back lifts it off, and
  `PaperRouter` neither slides nor scrolls for that move (`isSearchOverlayMove`). A `/search` link
  or a reload with no such state is still a page of its own. From Practice it opens on the
  Questions tab filtered to the exam showing (`headerSearchHref`). `PracticeSearchPanel` is still
  the concept's Practice overlay's list (`components/practice/PracticeOverlay.tsx`; the rows are
  `components/search/QuestionRow.tsx`, shared with the page). **Pressing a question's row ticks it
  for practice** on every surface; the chevron opens the whole question under the row (stem,
  options, parts, never an answer), which is where its own page is linked from. Question lists
  load their next page as the reader nears the foot (`ShowMore`'s `auto`). It
  replaced the old Search page, the Quiz tab's floating search and the Flashcards bar. The field,
  then four tabs with counts — All, Concepts, Resources, Questions — over every exam, the exam in
  focus's results first within each kind and a result from another exam labelled with it
  (`runSearch`, `focusFirst`). **A concept result opens on its exam's study guide**
  (`?concept=`), where the page opens its objective, scrolls to its pill, fills it and opens the
  reader (`WikiExam.tsx` waits for the pill to be drawn before scrolling); a concept on no
  syllabus opens on its own page. Under All each kind shows its first few and a row for the rest; the
  Questions tab adds `QuestionFilterBar`, a dot a row (green last answered right, red last
  missed, an empty ring not tried — `attemptDot`; none for a signed-out reader) and the filled
  **Practice these N**, which starts a quiz on the results (the first 100). Query, tab and filters
  ride the URL (`?q=&tab=&difficulty=…`; the old `?type=` and `?concept=` links still land).
  `appSearch.ts` is the ranking (`rankMatch` / `searchBy`: a name that *starts* with the query,
  then one that contains it, then its initials — "bf", "glm" — then one every query word appears
  in; both sides folded by `foldText`, so accents, apostrophes and hyphens never decide a match;
  `near: true` offers the names a typing slip away when nothing matches). **Learn's bar uses the
  same ranking.** Questions are ranked by `matchQuestions` (the id itself, then tagged with a
  concept the query names, then holding the query as written, then every word of it; a question's
  parts are read as well as its stem). **Typing must stay instant**, and four things keep it so:
  the field is the page's own state, the results follow through `useDeferredValue` and the
  address is written after a pause (never per keystroke); a concept's place on a syllabus is
  looked up in a map built once (`placements`), never by scanning the syllabi per concept; the
  questions are matched once per query and passed to `runSearch` as `matched`; and the parsed
  bank is shared (`lib/parsedQuestions.ts`, `loadParsedQuestions`) — don't `parseAllQuestions`
  again in a new search surface. Every long list is paged. A snippet always holds its match and
  is never cut inside `$…$` (`stemSnippet`, `matchedRun` in `questionPreview.ts`). The field and
  tabs are sticky and new results start at the top; before anything is typed the page offers the
  reader's recent searches (`lib/recentSearches.ts`, remembered when a search led somewhere) and
  a row to all the questions. Every search answers the same keys
  (`components/search/resultKeys.ts`: Down and Up walk the rows marked `data-result`, Enter opens
  the first, Escape closes an overlay). Pure and tested; the flows are
  `e2e/question-search.spec.ts`.
