# The knowledge graph

**Status: built 2026-12-19.** The design prototype is the "Knowledge graph design" canvas
(two artboards: the way in from Study Guides, and the graph itself, on the vault's real concepts
and links with sample levels). The maintainer's answers to the design's open questions are §8.

An Obsidian-style map of every concept page and the links between them, with the reader's own
level on each one. It answers two questions at a glance: *what have I learned* and *what is left*.
It lives in Learn, as a row under **Resources** on Study Guides' home, at `/wiki/graph`.

**Simplified 2026-12-19** (the "Knowledge graph, simplified" canvas): the map is the screen. One
exam at a time, a top row of four controls, one line at the foot and one card for a picked concept.
The Learned view, the exam chips, the level key, the panel under the map (the exams a node is on,
the neighbour rows, Next to learn) and a phone's zoom buttons are gone.

## 1. What it shows

- **A node is a concept page** (`Concepts/*.md`), drawn as the reader's **level square**
  (`lib/levelSquare.ts`, style guide §13.2): New is an empty outline, Level 1 and Level 2 the two
  greys, Level 3 solid, Forgotten a dashed outline. No hue. A concept in today's study plan wears
  the tint outline, as everywhere else. Size grows with the square root of its link count
  (`nodeRadius`).
- **An edge is a wiki link** between two pages, in either direction, drawn once. Edges are faint at
  rest.
- **Names.** At rest the most-linked concepts in view are named (up to 8), so a phone, which has
  no hover, never shows a field of blank squares. With a node hovered or picked, it and its
  neighbours are named (up to 16). A name that would run into one already drawn is left out.
- **Concepts linked to nothing in view sit on a ring at the edge**, in name order from the top
  (`ringPositions`).

## 2. One exam, and what More adds

The map shows **the exam in focus** (a visitor with no exam: Exam P). The top row is the way back,
the **exam switcher** (the app's own, `PlaceTopRow`), **Find** and **More**. On a wide screen the
rail already names the exam in focus, so the row drops its switcher there unless the map shows
another exam (a visit, or Exam P for a reader with none). An address that names
an exam (`?exams=MAS-I`, the first one it names) opens that exam as a visit; changing the exam in
the switcher drops it. Exam 6's variants share one map, as they share one progress key.

**More** holds the two options that change what is drawn, each a switch kept in the address:

| Switch | Address | Does |
|---|---|---|
| **Whole vault** | `?view=everything` | Every concept; the exam's drawn full strength, the rest faded |
| **Resources** | `?res=1` | Resource pages as outlined circles. Only one that links a concept in view, or that one links, is drawn |
| **Concepts** | `?concepts=0` turns it off | The concept pages. Off, the resources and questions of the view's concepts are drawn alone, each concept's joined to the first of its questions (`via` in `nodesInView`) so they still gather; Analyze is off with it |
| **Questions** | `?questions=1` | Practice questions as small filled diamonds, each linked to the concepts its `wiki_link` tags. On an exam's map, that exam's own bank only; on the whole vault, every bank. A question with an open critical finding or `off_syllabus` is never drawn |

Concepts, Resources and Questions are listed together under **Show**, each with the mark the map
draws it in; the last one on can't be switched off. Questions are joined to the graph **after** the
build's layout (`attachQuestions`, each beside its concepts, named by `questionName`), so the pages'
map is the same with or without them. On a grouped map a question gathers with its first concept's
objective (and, with the concepts off, a resource does too). A question's card says *Practice
question* and its button, **Open question**, goes to its own page (`/wiki/question/<id>`). A
concept's size and the centrality analysis count pages only, never questions.

An old `?view=learned` link opens the exam's map.

**Learning objectives** is a third switch, on by default (`?groups=0` turns it off). See §2a.

## 2a. Learning objectives as groups

Added 2026-12-19. The exam's learning objectives are the map's **subgroups** (`graphGroups` in
`lib/knowledgeGraph.ts`). A concept belongs to the first objective that names it, the exam page's
rule, so no concept is in two groups and each can be drawn as one region. An objective with no
concept page on the map is left out; Exam 6's pages join in order.

- **On the map.** On the exam's own map, with two or more groups, each group gathers round an
  anchor of its own, set round a circle from the top in syllabus order (`groupAnchors`): the view
  starts gathered (`gatherGroups`, so reduced motion sees it too) and the live settle keeps a pull
  toward the anchor (`groupPull`). Each group is drawn as its convex hull grown round its squares, in
  ink at low strength (no hue), with the objective's name over its top edge; the concepts' names
  keep clear of it. A concept in a group with no link in view stays in its group, not on the ring.
  The whole vault keeps its build layout and draws no regions.
- **At the foot.** A row of chips, **All** and each objective, above *Learned*. A chip picks its
  group (`?group=<n>`, its place in the list): the map fits to it, its region is outlined, every
  other node is faded, its concepts are named and the foot counts its concepts ("Learned ·
  General Probability (23–30%)"). The chip again, or All, lets it go. Changing the exam drops it.

## 2b. Analyze: centrality

Added 2026-12-19. **Analyze**, in the top row beside Find, ranks the concepts on the map by how much
they hold it together (`lib/graphCentrality.ts`, pure and tested; `?analyze=<measure>`). A card at
the foot (bottom right on a wide screen) offers six measures as chips, says in a sentence what the
chosen one finds, and lists the ten highest concepts with their scores; a row picks its concept on
the map. While it is open every square is sized by its score, the ten are named and the rest are
dimmed. With a learning objective picked at the foot, the list is that objective's concepts.

Every measure is worked out over the pages the map shows (faded ones left out), so a concept scores
differently on one exam's map and on the whole vault.

**What is analysed** (2026-12-19) is the card's heading, "Centrality · Exam MAS-I", a menu: **Whole
knowledge base** (`?scope=vault`: every concept, none faded, every one measured) or any set of exams
(`?exams=MAS-I,MAS-II`, `toggleExam`; the last one stays). Several exams draw their union and name
it in the top row and the heading (`scopeLabel`: "Exam MAS-I + MAS-II", "Exam P + 2 exams"); the
learning objectives group the map only for one exam. With more than one exam each row says which of
them the concept is on ("MAS-I · MAS-II"), and on the whole knowledge base how many syllabi name it
("On 9 exams"). Changing the exam in focus drops the scope.

**Only what I haven't learned** (`?gaps=1`), a switch under the sentence, narrows the ranking to the
concepts at New or Forgotten (`analysisPool`, `isGap`): the study list of the concepts that hold the
map together. It narrows the list, never the scores, and each row gives its place among every
concept measured ("#3 on the map", `placeAmong`). Off, the switch's line says how many of the top ten
are still to learn. Links run both ways except for in-degree,
which reads which page links which (`KnowledgeGraphData.dir`, written by `buildKnowledgeGraph`).

| Measure | Finds | Worked out |
|---|---|---|
| **Reach efficiency** | Low-hanging fruit | Reach (the share of the other pages within two links) ÷ size |
| **In-degree** | Influencers | Pages in view linking to it |
| **Torque** | Both of the above | Reach efficiency × in-degree |
| **Betweenness** | Bottlenecks | Share of the pairs of other pages whose shortest paths pass through it (Brandes) |
| **Size** | Most connected | Pages in view it links to or is linked from |
| **Leverage** | Levers | Size × torque |

**Written for a learner** (2026-12-19). The card is headed *Where to focus*, and its six chips name
what each measure finds rather than the measure (`CENTRALITY_ABOUT`, in `CENTRALITY_METRICS`' order):
**Start here** (torque, what Analyze opens on, `FIRST_METRIC`), **Foundations** (in-degree), **Quick
wins** (reach efficiency), **Bridges** (betweenness), **Big levers** (leverage), **Hubs** (size). Under
them, what that kind of concept is and what to do with the list, then a **How to use this** fold: the
four steps, and the measure's own name and how it is worked out. Each row says *why* it ranks in facts
a reader can check on the map (`rankReason`: "12 links · reaches 64% of the map", "Linked from 9 pages", "On 8% of shortest
paths · 9 links") with a bar for its score against the top; the raw score is left to screen readers.
On a phone the card is a sheet over the bottom of the map, its chips in a 3 × 2 grid so all six show;
its handle (tapped or pulled up) or the arrows beside Close expand it to the whole screen, and pulled
down it shrinks, then closes. One scroll holds everything under the heading.

**The analysis is shown as it is worked out** (`lib/analysisReveal.ts`, pure and tested;
`hooks/useAnalysisReveal.ts`). The measures are computed at once, but the card paces what it shows:
a working line under the sentence names each step ("Reading 41 concepts and 104 links", "Measuring
leverage", "Ranking concepts") over a progress line, the map's squares start small and grow to their
scores, then the ten rows come in one at a time, each named on the map as its row is written, and the
working line folds away. About two seconds on opening; switching measures, or changing the map, skips
the reading and takes about one. It is heard on the desk's own cues: `loading` as it starts, a pencil
`tick` per row, `loaded` when done. A reader who asked for less motion gets the result at once, silently.

## 3. The foot and the card

With nothing picked, the foot is one line: **Learned**, "68 of 180" and a bar in the Level 3 / 2 / 1
shades, for the exam shown. Coverage, not readiness: readiness stays `computeExamReadiness`'s.

A tap on a node picks it: the map centres on it a little above the middle (`centre`, eased unless
the reader asked for less motion), its links light up, its neighbours are named, and **one card**
takes the foot's place (bottom right on a wide screen): its name, its level (and "in today's
plan"), "34 linked, 12 learned" (the links the map draws), **Read** (outlined) and, for a concept, **Practice** (the one
filled button, `PracticeButton`). Read opens the page in the concept popup over the graph
(`openConceptOverlay` / `openPagesOverlay`), so the map stays. Tapping a neighbour walks the graph;
a tap on the ground, or the card's close, clears the pick.

"34 linked, 12 learned" is a button (2026-12-19): it unfolds the linked concepts as rows in the card,
A to Z, each with its level square and level. A row tapped picks that concept and centres the map on
it, and the list stays open on the new concept's links, so the reader walks the graph from the list.
Every move from one concept to another (a row, a tap on the map, Find) is kept as a trail, and a back
arrow on the card returns along it; closing the card clears it.

**Find** (the magnifier) turns the top row into a field that searches what is in view (the
`appSearch.ts` ranking); Enter or a tap picks and centres a result. On a phone the map is pinched
and dragged, and a second tap on the ground fits it again; a wide screen keeps zoom in / out / fit
at the top right.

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
- Pan by dragging the ground, zoom by wheel, pinch and (wide screens) the buttons, drag a node to
  pull its neighbourhood (reheats the settle), tap empty ground to clear the selection, tap it
  again to fit.

## 5. Where it lives

- **Route** `/wiki/graph`, lazy, in Learn (`deskPlace`: depth 1 under Study Guides). Its own top
  row and back arrow (`useBack({ to: '/wiki' })`); no place bar on a phone (`showsPlaceBar`). The
  whole-vault switch, a visited exam, the resources layer and the selection ride the URL
  (`?view=everything&exams=MAS-I&res=1&node=…`), written with replace.
- **Its place is kept.** The address is remembered in sessionStorage with the exam in focus, and a
  plain `/wiki/graph` (the Study Guides row, the rail) redirects to it (`placeToRestore`; the exam,
  group and concept are dropped if the exam in focus has changed). The canvas keeps the settled
  layout and camera of the view it left (`savedLayout`, matched by `viewSignature`) and puts them
  back when that view is drawn again, so leaving and returning lands on the same picture. A view
  redrawn with the same nodes (levels loading) keeps the map where it is.
- **The way in**: `components/wiki/KnowledgeGraphRow.tsx`, a `ListRow` under Resources on Study
  Guides' home: *Knowledge graph*, a strip of ten level squares as the exam in focus's mix
  (`levelStrip`) and "214 learned".
- **From a concept**: the *Knowledge graph* pill under *Open in Study Guide* in a concept's More
  menu (`components/ConceptActionMenu.tsx`) opens `conceptGraphHref` — the concept selected, on
  the exam its first guide is for (a visit), or the whole vault for a concept on no syllabus. The
  canvas holds an arriving node centred while the view settles (`follow`), until the reader picks
  another node, moves the map or fits it.
- Levels from `hooks/useConceptLevels.ts` (`latestMasteryStates`), so a visitor sees the browser's
  levels; today's plan from `useInTodaysPlan()`.

## 6. Accessibility and sound

- The canvas is one `role="img"` labelled with `levelSquaresSummary` of what is in view. Everything
  it shows is reachable without it through Find, whose results pick a concept and open its card.
- The canvas is `data-sound="none"`, `data-press="none"` and `data-no-swipe`; rows and buttons
  keep their press cue.

## 7. Files

- `quiz/src/lib/knowledgeGraph.ts` (pure, tested in `knowledgeGraph.test.ts`, including a run over
  the real vault): building the graph, the layout and settle, the views' node sets, edges in view,
  the ring, Next to learn, the camera, the row's strip.
- `quiz/vite.config.ts`: `virtual:concept-graph`.
- `quiz/src/pages/wiki/KnowledgeGraph.tsx`, `quiz/src/components/learn/KnowledgeGraphCanvas.tsx`,
  `quiz/src/components/wiki/KnowledgeGraphRow.tsx`.
- `quiz/e2e/knowledge-graph.spec.ts`: the row opens it on an exam, More's switches, Find picks
  a concept, its card, Read opens the popup, a learning objective's chip picks its group.

## 8. Decided (2026-12-19)

1. **One exam**: the exam in focus, changed through the exam switcher. No view switch, no exam chips.
2. **The whole vault and resource pages**: switches under More, both off by default.
3. **Unlinked concepts**: on a ring at the edge.
4. **Names**: the most-linked concepts at rest; a picked node and its neighbours. (Earlier the same
   day: only on hover or selection, which left a phone with no names at all.)
5. **A picked concept**: one card with Read and Practice. Which exams it is on and Next to learn
   are not shown. Its neighbours as rows came back on 2026-12-19, folded under the "linked" count.
