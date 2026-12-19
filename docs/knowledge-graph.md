# The knowledge graph

**Status: designed 2026-12-19, not built.** The prototype is the "Knowledge graph design" canvas
(two artboards: the way in from Study Guides, and the graph itself, working on the vault's real
concepts and links with sample levels).

An Obsidian-style map of every concept page and the links between them, with the reader's own
level on each one. It answers two questions at a glance: *what have I learned* and *what is left*.
It lives in Learn, as a row under **Resources** on Study Guides' home.

## 1. What it shows

- **A node is a concept page** (`Concepts/*.md`, 1,434 today). It is drawn as the reader's
  **level square** (`lib/levelSquare.ts`, style guide §13.2): New is an empty outline, Level 1 and
  Level 2 the two greys, Level 3 solid, Forgotten a dashed outline. No hue. A concept in today's
  study plan wears the tint outline, as everywhere else. Size grows with the square root of the
  page's link count, so hubs (Probability, Expected Value, Loss Development) read as hubs.
- **An edge is a wiki link** between two concept pages, in either direction, drawn once
  (8,672 today). We use links rather than Concept Craft's strength (`lib/conceptGraph.ts`): links are
  what Obsidian draws, they cost nothing to read at build time, and the strength graph is built per
  topic and is far too costly to compute across the whole vault. Edges are faint at rest.
- **Hover (or a press on a phone)** lights the node's links and neighbours, fades the rest, and
  names them. Labels otherwise appear only for hubs and once the reader zooms in.

## 2. The three views (one switch)

| View | Shows | Exam filter |
|---|---|---|
| **Learned** | Every concept at Level 1 or above, Forgotten included (once learned, still drawn) | Narrows to the ticked exams; none ticked = every exam |
| **By exam** (opens here) | Every concept the ticked exams' syllabi link, learned and not | At least one exam always ticked; opens on the exam in focus |
| **Everything** | The whole vault | Ticked exams drawn at full strength, the rest faded, so you see where an exam sits in the whole |

**The exam filter** is a row of chips: the reader's exams first (`useExamProgress`), then **All
exams** unfolds the rest. An exam's concepts are the concept pages its syllabus page links
(`parseExamSyllabus`, the set every other surface counts), so "MAS-I has 180 concepts" agrees
with the exam page and Today's Syllabus panel.

## 3. The panel beside it (a sheet below `lg`)

With nothing selected:
- **Learned so far**: one bar per ticked exam (or per reader's exam), Level 3 / 2 / 1 shades, and
  "68 of 180". Coverage, not readiness: readiness stays `computeExamReadiness`'s.
- **Next to learn**: New concepts in view with the most links to concepts the reader already
  knows ("20 known"), the next step out from what they know. Derived, not a plan: Today owns the plan.

With a concept selected: its name, level, the exams it is on, "34 linked concepts, 12 of them
learned", its neighbours as rows (tap to walk the graph), and **Read** (outlined) and **Practice**
(the one filled button, `PracticeButton`). Read opens the concept popup over the graph
(`openConceptOverlay`), never by navigating, so the map stays where it was.

**Find a concept** in the header searches what is in view (the `appSearch.ts` ranking); Enter
selects and centres it. Zoom in/out/fit buttons sit at the bottom right, the level key with counts at
the bottom left.

## 4. Layout and performance

- **The whole-vault layout is computed at build time**: a force layout over all 1,434 nodes,
  written as positions into a new virtual module, `virtual:concept-graph` (names, positions,
  links as index pairs, each exam's member indices; about 140 KB raw and 45 KB gzipped). It is
  imported only by the graph's lazy chunk, never the first paint. A deterministic seed means the
  map looks the same on every visit, so a reader learns where things are.
- **Learned and By exam** (≤ 700 nodes) **settle live** from those positions for a second or two
  (an O(n²) repulsion with a cut-off, springs on visible links, gravity that pulls unlinked nodes in),
  which gives Obsidian's drift and a tighter picture of a subset. The view refits while it settles,
  unless the reader has panned or zoomed. **Everything** uses the build positions as they are.
- One `<canvas>`, drawn with devicePixelRatio scaling; edges in one path. Hit testing is a linear
  scan of visible nodes (fine at this size; a grid index if needed).
- Pan by dragging the ground, zoom by wheel or pinch and the buttons, and drag a node to pull its
  neighbourhood (reheats the layout). Concept Craft's camera maths (`lib/craftLayout.ts`:
  `zoomAt`, `toWorld`, `clampZoom`) are reused rather than written again.

## 5. Where it lives

- **Route** `/wiki/graph`, lazy, in Learn (`deskPlace`: a sheet over Study Guides, `push` from
  it). Its own top row and back arrow (`useBack({ to: '/wiki' })`); no place bar on a phone (the
  canvas owns the screen, `showsPlaceBar`). The view, exams and selection ride the URL
  (`?view=exam&exams=MAS-I,FM&concept=…`), so Back and a shared link land on the same map.
- **The way in**: a `ListRow` under Resources on Study Guides' home (`WikiHome.tsx`, extending
  `StudyGuidesPageListRow` with a `graph` page): a graph icon, *Knowledge graph*, a strip of ten
  level squares as the exam in focus's mix, and "214 learned".
- Levels come from `latestMasteryStates` through `hooks/useConceptLevels.ts`, like Quiz Battle
  and Concept Craft, so a signed-out reader sees the browser's levels. Today's plan from
  `useInTodaysPlan()`.

## 6. Accessibility and sound

- The canvas is one `role="img"` with a summary ("Graph of 180 concepts, 68 learned"), using
  `levelSquaresSummary`. Everything it shows is also reachable without it: the panel's lists, the
  search, and the neighbour rows walk the graph by keyboard.
- Reduced motion: no live settle; nodes go straight to their positions.
- Sound: rows and buttons get the press cue for free; the canvas is `data-sound="none"` while dragging.

## 7. Files (planned)

- `lib/knowledgeGraph.ts` (pure, tested): the views' node sets, edges in view, Next to learn,
  the selection's summary, the force step.
- `vite.config.ts`: `virtual:concept-graph`, with the build-time layout.
- `pages/wiki/KnowledgeGraph.tsx`, `components/learn/KnowledgeGraphCanvas.tsx`,
  `components/learn/KnowledgeGraphPanel.tsx`.
- `e2e/knowledge-graph.spec.ts`: the row opens it, the views switch, an exam chip narrows it,
  search selects, Read opens the popup.

## 8. Open questions for the maintainer

1. **Default view.** By exam on the exam in focus (designed), or Learned?
2. **Unlinked concepts.** Five concept pages link to nothing. Show them in a ring at the edge, or
   leave them off the map?
3. **Edges between exams.** In By exam with several exams ticked, a concept on two exams is one
   node. Should a node show which exams it is on (a small mark), or leave that to the panel?
4. **Resource pages.** Obsidian's graph shows every page. Add resource pages as a fourth kind of
   node (a different shape), or keep the map to concepts?
