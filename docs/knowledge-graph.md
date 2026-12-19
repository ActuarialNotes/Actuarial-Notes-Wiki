# The knowledge graph

**Status: built 2026-12-19.** The design prototype is the "Knowledge graph design" canvas
(two artboards: the way in from Study Guides, and the graph itself, on the vault's real concepts
and links with sample levels). The maintainer's answers to the design's open questions are §8.

An Obsidian-style map of every concept page and the links between them, with the reader's own
level on each one. It answers two questions at a glance: *what have I learned* and *what is left*.
It lives in Learn, as a row under **Resources** on Study Guides' home, at `/wiki/graph`.

## 1. What it shows

- **A node is a concept page** (`Concepts/*.md`, 1,434 today), drawn as the reader's **level
  square** (`lib/levelSquare.ts`, style guide §13.2): New is an empty outline, Level 1 and Level 2
  the two greys, Level 3 solid, Forgotten a dashed outline. No hue. A concept in today's study plan
  wears the tint outline, as everywhere else. Size grows with the square root of its link count, so
  hubs read as hubs (`nodeRadius`).
- **Resource pages are an optional layer** (the **Resources** switch, `?res=1`): a resource page is
  an outlined circle. Only a resource page that links a concept in view, or that one links, is
  drawn; the 500-odd resource pages that touch no concept are never drawn, in any view.
- **An edge is a wiki link** between two pages, in either direction, drawn once (about 11,000 with
  resources). Links rather than Concept Craft's strength (`lib/conceptGraph.ts`): they are what
  Obsidian draws, they cost nothing to read at build time, and the strength graph is built per topic.
  Edges are faint at rest.
- **Names are drawn only for the node hovered and the node selected.** Hover (or a press on a
  phone) lights the node's links; no node is labelled otherwise, at any zoom.
- **Concepts linked to nothing in view sit on a ring at the edge**, in name order from the top,
  just outside the linked nodes (`ringPositions`), so they are on the map without pulling the
  picture apart.

## 2. The three views (one switch)

| View | Shows | Exam filter |
|---|---|---|
| **Learned** | Every concept at Level 1 or above, Forgotten included | Narrows to the exams picked; none picked = every exam |
| **By exam** (opens here) | Every concept the picked exams' syllabi link, learned and not | Always at least one exam; opens on the exam in focus, else the reader's first, else Exam P |
| **Everything** | The whole vault | The picked exams' concepts drawn full strength, the rest faded |

**The exam filter** is a row of chips: the reader's exams first, then **All exams** unfolds the
rest (a sideways-scrolling row on a phone). An exam's concepts are the concept pages its syllabus
links (`useWikiSyllabus`, the set every other surface counts); Exam 6's variants share one chip,
as they share one progress key. Which exams a concept is on is said in the panel, never on the node.

## 3. The panel beside it (below the map on a phone)

With nothing selected:
- **Learned so far**: one bar per picked exam (or per reader's exam), Level 3 / 2 / 1 shades, and
  "68 of 180". Coverage, not readiness: readiness stays `computeExamReadiness`'s.
- **Next to learn**: New concepts in view with the most links to concepts the reader already knows
  ("20 known"). Derived, not a plan: Today owns the plan. A reader who knows nothing yet sees none.

With a node selected: its name, level (and "in today's plan"), the exams it is on, "34 linked
concepts, 12 learned", up to ten neighbours as rows (tap to walk the graph), **Read** (outlined)
and, for a concept, **Practice** (the one filled button, `PracticeButton`). Read opens the page in
the concept popup over the graph (`openConceptOverlay` / `openPagesOverlay`), so the map stays.

**Find a concept** in the header searches what is in view (the `appSearch.ts` ranking); Enter
selects and centres the first result. Zoom in / out / fit sit at the bottom right, the level key
with counts at the bottom left.

## 4. Layout and performance

- **The whole layout is computed at build time** (`layoutGraph`, 400 steps of a force layout with
  grid-bucketed repulsion, `BUILD_REACH` 240) and written with the paths and links into
  `virtual:concept-graph` (about 250 KB raw, 75 KB gzipped, in the page's lazy chunk only). It is
  deterministic, so the map looks the same on every visit. It adds about 5 s to a build.
- **A view of 700 nodes or fewer settles live** from those positions (`settleStep`, reach 80,
  cooling until `ALPHA_MIN`), refitting while it settles unless the reader has panned or zoomed.
  Larger views, and a reader who asked for less motion, keep the build positions.
- One `<canvas>` with devicePixelRatio scaling, colours read from the theme's variables and re-read
  when the theme changes. The fit uses the 2nd–98th percentile of positions, so one stray node
  doesn't shrink the map.
- Pan by dragging the ground, zoom by wheel, pinch and the buttons, drag a node to pull its
  neighbourhood (reheats the settle), tap empty ground to clear the selection.

## 5. Where it lives

- **Route** `/wiki/graph`, lazy, in Learn (`deskPlace`: depth 1 under Study Guides). Its own top
  row and back arrow (`useBack({ to: '/wiki' })`); no place bar on a phone (`showsPlaceBar`). View,
  exams, the resources layer and the selection ride the URL (`?view=exam&exams=MAS-I,FM&res=1&node=…`),
  written with replace.
- **The way in**: `components/wiki/KnowledgeGraphRow.tsx`, a `ListRow` under Resources on Study
  Guides' home: *Knowledge graph*, a strip of ten level squares as the exam in focus's mix
  (`levelStrip`) and "214 learned".
- Levels from `hooks/useConceptLevels.ts` (`latestMasteryStates`), so a visitor sees the browser's
  levels; today's plan from `useInTodaysPlan()`.

## 6. Accessibility and sound

- The canvas is one `role="img"` labelled with `levelSquaresSummary` of what is in view. Everything
  it shows is reachable without it: the panel's lists, Find, and the neighbour rows walk the graph.
- The canvas is `data-sound="none"`, `data-press="none"` and `data-no-swipe`; rows and buttons
  keep their press cue.

## 7. Files

- `quiz/src/lib/knowledgeGraph.ts` (pure, tested in `knowledgeGraph.test.ts`, including a run over
  the real vault): building the graph, the layout and settle, the views' node sets, edges in view,
  the ring, Next to learn, the camera, the row's strip.
- `quiz/vite.config.ts`: `virtual:concept-graph`.
- `quiz/src/pages/wiki/KnowledgeGraph.tsx`, `quiz/src/components/learn/KnowledgeGraphCanvas.tsx`,
  `quiz/src/components/wiki/KnowledgeGraphRow.tsx`.
- `quiz/e2e/knowledge-graph.spec.ts`: the row opens it, the views change the count, the resources
  switch, Find selects, Read opens the popup.

## 8. Decided (2026-12-19)

1. **Default view**: By exam, on the exam in focus.
2. **Unlinked concepts**: on a ring at the edge.
3. **Which exams a node is on**: in the side panel, not on the node.
4. **Resource pages**: an optional layer, off by default.
5. **Names**: only on hover or selection.
