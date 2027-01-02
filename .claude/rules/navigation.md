---
paths:
  - "quiz/src/App.tsx"
  - "quiz/src/components/{PaperRouter,OverlayExit,PickSlide,SwipeNav,ArriveIn,AnimatedNumber,NavProgressBar,UpgradeOverlay}*"
  - "quiz/src/components/nav/**"
  - "quiz/src/lib/{places,upgradeOver,viewTransition,pickSlide,flipList,countTween,swipeNav,arrive,motion,sheetDrag,navScrub,routeScrollMemory,navTrail,lazyRoute}*"
  - "quiz/src/hooks/{useBack,useDragToClose,useStopSheet,useSplitHeight,useFlipList,useAfterFirstFrame,usePageLocation}*"
  - "quiz/e2e/{view-transitions,back-loops,home}.spec.ts"
---

# Places, page moves, Back and drags

- **Phase F, the navigation, is built** (§8 again): the four places as
  `PlaceRail` and `PlaceBar`, the phone's top row (`PlaceTopRow`, `PlaceHeader`) and the profile
  button (`components/nav/`), over `lib/places.ts`; `Sidebar.tsx`, the hamburger and
  `lib/mobileNavHost.ts` are gone, and Flashcards, Projects, Tools, Workflows, Data Sources, the
  Store and Community have no row of the navigation (each is a row or a card inside a place, or
  of You). Learn opens on the study guide of the exam in focus. The flows are in
  `e2e/home.spec.ts`, `e2e/wiki.spec.ts`, `e2e/you.spec.ts` and `e2e/view-transitions.spec.ts`.

- `places.ts` — **the four places** (`docs/redesign-spec.md` R2, §8 Phase F): Today, Learn,
  Practice and Apply (`PLACES`), which place a path is in (`placeOf`; You, the Store, Community
  and Upgrade are in none), and where Learn leads (`learnTarget`: its home is the study guide of
  the exam in focus, Study Guides one step up; from another place it returns to the page last
  read there). `showsPlaceBar` says where the phone's bar is drawn: on every page a reader moves
  between places from, and off a screen that owns the bottom edge or the whole screen, each with
  its own way back (the session, a game's board, You's three screens, Upgrade with Get Pro at its foot, a concept or a
  tool with its Practice this foot, Flashcards and Search, an attempt or a brief, a workflow's
  board). `drawsOwnTopRow` says which pages open on a top row of their own below `lg`; `App.tsx`
  gives every other page the app's (`PlaceHeader`: the exam in focus and the profile button), so
  a route added there must draw its own row or it ends up with none. `isSessionRoute` is `/quiz`
  and `/review`, which have no rail, no bar and no top row but their own, at any width. The
  drawing is `components/nav/Places.tsx` (`PlaceRail`, `PlaceBar`, `PlaceTopRow`, `PlaceHeader`)
  and `components/nav/ProfileButton.tsx`. The rail's width is `--sidebar-width` and the bar's
  height `--place-bar-height` (0 where it isn't drawn; `index.css`), which the resume dock, the
  toast, the Tutor and a page's own fixed foot read to stay clear of them. Pure and tested. See
  `docs/style-guide.md` §5.0.

- `upgradeOver.ts` — **Upgrade opens over the page it was pressed on** (2026-12-19), from any link
  or `navigate('/upgrade')` in the app: `PaperRouter` adds the page under to every push to it,
  `App.tsx` keeps drawing that page and lays `components/UpgradeOverlay.tsx` over it, and the same
  `pages/Upgrade.tsx` draws the popup (`onClose`) or, opened by its address, the page. Signing in from it comes back to
  it over the same page. Chrome outside the routes reads `hooks/usePageLocation.ts`. Pure and
  tested; the flow is in `e2e/dashboard-session.spec.ts`. See `docs/style-guide.md` §13.5.

- `viewTransition.ts` — **paper on a desk**, the app's motion between states: every page is a
  sheet and the app is the desk. The four places lie side by side in the navigation's order, with You after them, so a move between places
  slides the desk (`next`/`prev`); a link deeper into a tab lays a sheet over the current
  one (`push`); Back — or a link *up* the tab — swipes the top sheet off (`pop`); and within a
  page a quiz's Next/Back flicks the question off the pile or slides it back
  (`turn`/`return`). Between Study Guides and an exam's page, and Practice and its Quiz screen, the shared cover grows
  down or folds up instead (`open`/`shut`, `coverMove`), which needs both pages to draw their
  cover on their first frame. On a wide screen the cover is held, resizing, between any two pages
  in `COVER_PAGES` (`coverHeld`, `data-cover`): add a page there when it gets one. `paperMove` decides the move from two paths and the history action
  (`deskPlace` is the tab/depth table — add a new route there); `startViewTransition` writes
  it to `data-paper` on the root and `index.css` ("Paper on a desk") draws it. A change of
  *screen* the address doesn't show — the Quiz tab's exam list → one exam's builder, Quiz
  Battle's way in → its lobby, a setup, a battle — is drawn by the page itself through
  `moveScreen` (`push` deeper, `pop` back), so add one there for any new in-page screen. **Every
  navigation goes through it** without opting in: `components/PaperRouter.tsx` is
  `BrowserRouter` with the history listener wrapped, so links, `navigate()` and the browser's
  Back all animate; a `REPLACE` (a redirect) and a query/hash-only change don't. One curve
  and one pace for every move (`--paper-ease`, the **smear cut** of `lib/motion.ts`: eased off
  its place, the middle of the journey skipped in one frame, eased into the new one — the
  same curve every list, pill, sheet, count and transition in the app runs on), every move ends with the
  arriving sheet exactly where the page lies, and **everything on a page travels with its
  page**: nothing but the chrome (`paper-rail`, `paper-bar`) is given a
  `view-transition-name`, because an object lifted out flies against its sliding sheet —
  `e2e/view-transitions.spec.ts` sweeps for strays. Nothing may hold the click up either,
  since the old picture stays frozen on screen until the new page renders: lazy routes are
  `lib/lazyRoute.ts` (a plain `React.lazy` suspends once even with its chunk loaded),
  `PaperRouter` warms a route's chunk when the pointer reaches its link, and
  `WarmCoreRoutes` in `App.tsx` fetches Today's, the question screen's, the results' and Study
  Guides' chunks one after another when the app is idle (and `main.tsx` fetches the landing page's
  chunk while it reads the session, so a lazy first page draws without a loading screen). A move
  waits for its chunk at most `CHUNK_WAIT_MS` (1.5 s), then goes unanimated to the page's loading
  screen, so a slow line never leaves a tap looking ignored; the boot waits at most 1.5 s. **Every
  lazy route has its own `ErrorBoundary` and `Suspense`** (and an app-level lazy overlay an
  `ErrorBoundary fallback={null}`): without them a chunk that fails blanks the whole app. A chunk
  is tried twice (`loadChunk`), a tab left open across a deploy reloads onto the new build when
  index.html names another entry script, and the crash screen's Try again loads afresh
  (`retryFailedChunks`). Dialogs
  get the matching entrance from the `paper-scrim` class (or `paper-fade` + `paper-drop` for
  a separate backdrop and panel). Their closing is drawn too, by
  `components/OverlayExit.tsx` (mounted once in `App`): an element with one of those classes,
  or the reader's pane, is put back for a 180ms exit when it is removed, marked
  `data-paper-leaving`, inert. Behind the pictures is the page's own colour and sheets slide
  edge to edge, so no second colour shows between them. A named piece of chrome must be **one
  element for the page's life** (the top row's `paper-chrome-lead` / `-profile` wrappers): a
  named element replaced while a move is drawing ends the move on the spot.
  Pure and tested. See `docs/style-guide.md` §9.1.

- `pickSlide.ts` / `flipList.ts` / `countTween.ts` / `swipeNav.ts` / `arrive.ts` — **the moves inside a page**
  (`docs/style-guide.md` §9.2), each the pure half of one shared piece: the chosen one of a set
  slides its fill to the new choice (`components/PickSlide.tsx`, one listener in `App` reading the
  ARIA attributes, so no control opts in; `data-pick-slide="none"` opts out); a filtered list
  slides the items that stay (`hooks/useFlipList.ts`, `data-flip`); a figure counts to its new
  value (`components/AnimatedNumber.tsx`); what loads after a page was drawn rises in, staggered top to
  bottom (`components/ArriveIn.tsx` over `lib/arrive.ts`; `data-arrive`, or `data-arrive="cascade"` on a
  frame whose children arrive in turn — Today's cards and the session card's rows, Practice's and Apply's
  cards and each `PlaceCard`'s lower half; the app's first draw arrives the same way); and on a phone a sideways swipe goes to the place
  beside this one, or turns a quiz's question (`components/SwipeNav.tsx`, read when the finger
  lifts; `data-no-swipe` opts out). Beside them: `<Fold>` (`components/ui/Fold.tsx`) opens and
  shuts content under a row, on its own even curve and never the smear cut, with its padding inside it, a global rule in `index.css` makes every control give under a press
  (`data-press="none"` for a board), and a sheet let go keeps its speed (`settleMs`,
  `coastHeight`, `rubberBand` in `sheetDrag.ts`). Use these before writing a new animation.

- `sheetDrag.ts` — (also the stops of a sheet that is never closed, `hooks/useStopSheet.ts`, Jobs) **a sheet's handle**: the line at the top of every sheet (`components/ui/SheetHandle.tsx`)
  is dragged up to make the sheet taller and down to make it shorter, and pulled past its smallest
  size (or flicked) to close it. `hooks/useDragToClose.ts` is the one hook: `Popup`, `InfoSheet` and
  the tools' value sheet use it below `sm`; the concept reader, the PDF reader and Fix mistakes
  (`PANE_SHELL`, a popup's sheet at every width) use it handle-only, with a mouse too, their height
  kept by `hooks/useSplitHeight.ts`. Pure and tested.
  **A concept always opens in the reader, over the page it was tapped on**: a surface with no walk
  of its own calls `openConceptOverlay` (`hooks/useConceptPopup.ts`), which stacks on a reader that
  is already open; `components/ConceptPopupHost.tsx`, at the app's root, is the reader for a page
  that mounts none; a full-screen dialog that would cover it provides `ClosesForConcept`. A link's
  address stays the concept's page, for a new tab.

- `navScrub.ts` — the maths behind a **scrubbable** progress bar: which item a point on the
  track means (the exact inverse of `navProgressPercent`, so a drag can't land off by one),
  where a key press moves to, and how a list of chapter marks becomes the **segments** the
  bar is cut into (`navSegments`, YouTube-style: a piece of track per named stretch, the
  run before the first mark unnamed, a plain bar when the marks say nothing). Read by `components/NavProgressBar.tsx`, which is the one
  position bar above every Previous / Next footer and becomes a video-timeline-style control
  wherever a surface passes `onScrub` — the exam-PDF reader, the
  concept popup, flashcard study, the concept detail and mistakes modals, math focus. Bars
  that measure something *earned* (mastery, XP, readiness, stickers) deliberately don't get a
  handler: there is nowhere to drag to. A quiz's own bar is `SessionProgress`
  (`components/session/`), pressed or dragged the same way. See `docs/style-guide.md` §7.5.

- `routeScrollMemory.ts` — **the reader's place** across pages: `PaperRouter` records the
  window's scroll as a page is *left* (keyed by history entry, mirrored to sessionStorage)
  and `arrivalScroll` decides on arrival — Back/Forward return to where that entry was left,
  a new page opens at its top, an up-link carrying `state={RESTORE_SCROLL}` (an exam's
  "All exams" arrow, a resource's "All resources") returns to where that page was last left,
  and a same-page change (query, hash) or a redirect leaves the window alone. The browser's
  own restoration is off. Pages don't save or restore their own scroll — don't add a
  per-page copy. Pure and tested; the flow is in `e2e/wiki.spec.ts`.

- `navTrail.ts` — **where the reader came from**: the app's own record of the history stack,
  fed by `PaperRouter` on every move (keyed by the `idx` the router stamps on `history.state`,
  mirrored to sessionStorage, checked by entry key so another visit's record is never trusted).
  `backTarget` is the nearest earlier entry on another *page* (a filter, a `?concept=` popup or
  a hash is the same page; the sign-in screens are never a target), and `placeLabel` names it.
  **Every back control goes through `hooks/useBack.ts`**: `useBack({ to, label })` returns the
  way back — the browser's own Back to the page left (scroll, filters and search intact, drawn
  as a `pop`), or up to the `to` fallback for a reader who came in from outside the app — and
  its name ("Back to Exam P-1"); `usePageLabel` lets a page name its own entry better than its
  path can (an exam's builder, a publisher, a workflow, a project brief). Don't hardcode a parent in a
  back arrow; pass it as the fallback. Two moves keep the history honest: the Quiz tab's open
  exam is an entry of its own (`/?topic=…`), so quitting a quiz returns to that exam's builder,
  and a finished quiz hands its entry to the review (`replace` with `REPLACE_AS_PUSH` from
  `viewTransition.ts`, still drawn as a push), so Back from a review never lands on a quiz that
  is over. Pure and tested; the flows are in `e2e/wiki.spec.ts` and `e2e/quiz-resume.spec.ts`.
