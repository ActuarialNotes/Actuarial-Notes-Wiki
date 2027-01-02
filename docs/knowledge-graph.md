# The knowledge graph

**Status: built 2026-12-19.** The design prototype is the "Knowledge graph design" canvas
(two artboards: the way in from Study Guides, and the graph itself, on the vault's real concepts
and links with sample levels). The maintainer's answers to the design's open questions are §8.

An Obsidian-style map of every concept page and the links between them, with the reader's own
level on each one. It answers two questions at a glance: *what have I learned* and *what is left*.
It lives in Learn, as a row under **Resources** on Study Guides' home, at `/wiki/graph`.

**Simplified 2026-12-19** (the "Knowledge graph, simplified" canvas): the map is the screen. One
exam at a time, a short top row, one line at the foot and one card for a picked concept.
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
- **Arrows flow along the active concept's links** (2027-01-02), from the page that refers to the page
  referred to, the way the learning order's popup draws them. Where each refers to the other there are
  two lanes, one each way. Arrows and line are one light grey (`ACTIVE_LINK`), so they blend in (the
  maintainer's choice). Only a concept hovered or picked has them: at rest the map is plain lines. `edgesInView` carries each link's direction and `flowArrows` places the arrows. A
  reader who asked for less motion sees them standing still.
- **Names.** At rest the most-linked concepts in view are named (up to 8), so a phone, which has
  no hover, never shows a field of blank squares. With a node hovered or picked, it and its
  neighbours are named (up to 16). A name that would run into one already drawn is left out.
- **Concepts linked to nothing in view sit on a ring at the edge**, in name order from the top
  (`ringPositions`).

## 2. One exam, and what More adds

The map shows **the exam in focus** (a visitor with no exam: Exam P). The top row is the way back,
the **exam switcher** (the app's own, `PlaceTopRow`), **Find** and **More**. On a wide screen the
rail has the only switcher, and names the exam the map shows when it is another one (a visit, or
Exam P for a reader with none). An address that names
an exam (`?exams=MAS-I`, the first one it names) opens that exam as a visit; changing the exam in
the switcher drops it. Exam 6's variants share one map, as they share one progress key.

**More** holds the two options that change what is drawn, each a switch kept in the address:

| Switch | Address | Does |
|---|---|---|
| **Whole vault** | `?view=everything` | Every concept; the exam's drawn full strength, the rest faded |
| **Resources** | `?res=1` | Resource pages as outlined circles. Only one that links a concept in view, or that one links, is drawn |
| **Concepts** | `?concepts=0` turns it off | The concept pages. Off, the resources and questions of the view's concepts are drawn alone, each concept's joined to the first of its questions (`via` in `nodesInView`) so they still gather; the learning order is off with it |
| **Questions** | `?questions=1` | Practice questions as small filled diamonds, each linked to the concepts its `wiki_link` tags. On an exam's map, that exam's own bank only; on the whole vault, every bank. A question with an open critical finding or `off_syllabus` is never drawn |

Concepts, Resources and Questions are listed together under **Show**, each with the mark the map
draws it in; the last one on can't be switched off. Questions are joined to the graph **after** the
build's layout (`attachQuestions`, each beside its concepts, named by `questionName`), so the pages'
map is the same with or without them. On a grouped map a question gathers with its first concept's
objective (and, with the concepts off, a resource does too). A question's card says *Practice
question* and its button, **Open question**, opens it in a popup over the map, answered in place as on
its own page (`components/question/QuestionOverlay.tsx` over `QuestionPractice` in `WikiQuestion.tsx`), with
*Open as a page* for `/wiki/question/<id>`. A
concept's size and the learning order's measures count pages only, never questions.

An old `?view=learned` link opens the exam's map.

**Learning objectives** is a third switch, on by default (`?groups=0` turns it off). See §2a.

## 2a. Learning objectives as groups

Added 2026-12-19. The exam's learning objectives are the map's **subgroups** (`graphGroups` in
`lib/knowledgeGraph.ts`). A concept belongs to the first objective that names it, the exam page's
rule, so no concept is in two groups and each can be drawn as one region. An objective with no
concept page on the map is left out; Exam 6's pages join in order.

- **On the map.** With two or more groups, each group gathers round an anchor of its own
  (`groupLayout`): up to eight set round a circle from the top in syllabus order, more packed as
  discs sized by their share of the concepts, laid on a spiral out from the middle wherever each
  clears the ones before it. A group is scaled to fill its room (`gatherGroups`, by its spread, so
  one concept far across the vault doesn't shrink the rest to a point). The view starts gathered (so
  reduced motion sees it too) and the live settle keeps a pull toward the anchor (`groupPull`). Each
  group is drawn as its convex hull grown round its squares, in ink at low strength (no hue), with
  the objective's name over its top edge; the concepts' names keep clear of it. A concept in a group
  with no link in view stays in its group, not on the ring.
- **On several maps** (2026-12-20). The groups follow what is drawn:
  - **One exam, whole vault on** (`?view=everything`): the exam's objectives, gathered in the
    middle; every other concept, in no group, is moved onto a faded band round them
    (`pushOutside`), and the map fits to the exam's own concepts.
  - **Several exams** (`?exams=P,FM`): each exam's objectives in turn, named with the exam
    ("FM · Interest"), a concept in the first objective of the first exam that names it
    (`examObjectiveGroups`).
  - **The whole knowledge base** (`?scope=vault`): one group an exam, since every exam's
    objectives would be hundreds of regions (`examGroups`). The exams go in ladder order, the order
    the tracks list them (`LADDER` in the page), so a concept is in the earliest exam naming it; a
    concept on no syllabus is on the band round them. Here the More switch reads *Group by exam*.
- **At the foot.** A row of chips, **All** and each objective. A chip picks its
  group (`?group=<n>`, its place in the list): the map fits to it, its region is outlined, every
  other node is faded and its concepts are named. The chip again, or All, lets it go. Changing the exam drops it.

## 2b. The learning order

Redesigned 2026-12-20 (it was *Analyze*, a list of the ten highest-ranked concepts). **Learning
order**, the screen's one filled button, floating over the map's bottom left corner with the
knowledge graph's own icon (moved from the top row 2026-12-22), opens one card at the foot of the map (bottom right on a wide
screen): the concepts of a set that are not learned yet (New or Forgotten), numbered in the order to
learn them (`lib/learningOrder.ts`, pure and tested). The first row is tagged **Next** and the card's
one filled button reads it. Each row says why it sits there (`orderReason`): the concepts ahead of it
that it comes after, else the linked earlier concepts the reader has learned, else that nothing is
needed first. A row picks its concept on the map, and closing the concept's card brings the list
back. The list shows 24 rows at a time.

**How the order is worked out** (2026-12-26). An info button beside the card's count opens a popup
(`OrderAbout`, rebuilt 2027-01-02 in the maintainer's own words and order): what a line on the map is,
the three scores read off the lines, then what the reader has learned. The first three concepts are its
example.

- **The picture** (`components/learn/LinkExample.tsx`), under the first paragraph: four concepts in a Y, an
  arrow to the page referenced, and how each score is counted on them. A test runs the same four through
  `graphCentrality`, so its counts are the app's.
- **The scores** (`scoreFacts`), a column a concept: **Reach**, **Links** and **References**, all three for
  every pathway. One the pathway counts has a filled icon; one it doesn't is grey and says "Not used in
  Foundations". The filled last row is the pathway's own score, named by the pathway, with its formula.
- **Why each sits where it does** (`pickReason`). On Exam P, Event scores highest of the three and is third,
  because it is linked to Sample Space, which the syllabus lists earlier. So a concept that scores higher
  than one ahead of it says what it waits for; any other says what it won on among those free to go next
  (`orderPicks`).
- A score's line claims only what it counts. "Few links means quick to learn" is not claimed: across the
  vault, pages with more links are barely longer (rank correlation 0.21).

**The card's size.** On a phone it is a sheet like the Jobs list's (`hooks/useStopSheet.ts`,
2026-12-24): edge to edge at the foot of the map, dragged by its head or its list, and resting at
three stops: collapsed to its header, 56% of the map (where it opens), or all of the map under the top
row. A press of the handle switches between the last two and opens a collapsed one. Collapsed, and
back up from it, the map fits the route again in the room it has. The close button closes it. On a
wide screen it is a card in the corner with an expand button beside the close button (`Maximize2` /
`Minimize2`), which fills the screen (`data-full`). Reading or picking a row puts a full one back at
the foot, so the map can show where the concept is.

**Reading down the order.** The filled button opens the reader on the **whole order**, at its first
concept, so the reader's Previous and Next step through the concepts in the order to learn them (a
concept's card, picked from a row, opens the reader at its place in the order too). The map follows
the reader: the concept being read is lit as if picked and centred in what the reader leaves showing
(`centre(node, cover)`, the cover read from `--concept-split-height`), and its row is marked
**Reading** and kept in view. While the reader walks the order, a row tapped moves the reader to it.

**The rule.** A ranking says what matters, not what comes before what, and a page's links point
forward as often as back (on Exam P, reading "A links to B" as "B first" opens on Deductible). So the
syllabus settles each pair: when two concepts share a link, either way, the one the syllabus lists
earlier comes first (`syllabusPositions`: the map's groups in order, each group's concepts in
order). The order is built a concept at a time: of the concepts with nothing still ahead of them, the
one scoring highest on the measure goes next (`learningOrder`). Syllabus position points one way, so
the order never loops. A learned concept is left out and holds nothing back.

**The set** is named under the title, filled, and rides the address (simplified 2026-12-24: the
Learning objectives drop-down is gone, and the count moved beside the title):

| Named | Address | What is ordered |
|---|---|---|
| The map's own name (Exam P, Exam P + FM, Knowledge base) | none | Every concept on the map |
| **Today's plan** (a second chip, only while today's plan has concepts on the map) | `?order=plan` | Those concepts |
| The learning objective (an exam on the whole knowledge base), with a ✕ | `?objectives=1` | That objective's concepts |

An objective is picked at the map's foot (`?group=`) before the card opens; the card then orders it.
Its chip in the card, pressed, goes back to the whole map, and closing the card leaves the objective
picked at the foot. An address naming several (`?objectives=0,2`) still works ("2 learning objectives").

A set smaller than the map can leave out concepts its own build on: the earlier concepts their pages
link to, followed back (`buildsOn`, `missingFirst`). One notice names them and offers **Add them**
(`?add=1`); added rows are tagged **Added**.

**What goes first** is a drop-down on the same row as the set, which names the
measure in use and opens a menu of three, each with its icon and one line on what it puts first
(`MeasureMenu`, drawn on the body and placed by `placeMenu`, so nothing cuts it off) (`ORDER_METRICS`, `ORDER_ABOUT`; `?analyze=<measure>`, which is also what
opens the card):

| Choice | Measure | Puts first |
|---|---|---|
| **Recommended path** (the default) | Torque | What is quick to learn and many pages rely on |
| **Foundations** | In-degree | What most other pages assume the reader knows |
| **Quick wins** | Reach efficiency | Small topics that lead to much of the map |

The measures are `lib/graphCentrality.ts`'s, unchanged, worked out over the pages the map shows
(faded ones left out). Betweenness, leverage and size are still computed there and no longer offered;
an old `?analyze=betweenness` link opens on the recommended path.

**On the map**, the first twelve concepts of the order are numbered, named and joined by a line in
the plan's tint (the route), each ringed in it; the rest of the set is drawn as usual and everything
outside the set is dimmed (`emphasis` on `KnowledgeGraphCanvas`).

**The map moves to the route** (2026-12-24). Once the order is worked out, the map zooms and pans to
show all of the route in what the card leaves clear: above it on a phone, left of it on a wide screen
(`clearPane`; the `route` and `clear` props). It does so each time the order is worked out
again (a new set or measure), wherever the map had been moved to, and not while a concept is open.
Between times the map is the reader's to move; Fit to screen, or a second tap on the ground, goes back
to the route. The route's names are placed before the
objectives', so an objective's name is left out where it would cover one. Closing the order goes back to the whole view, unless the reader has moved the map.

**The order is shown as it is worked out** (`lib/analysisReveal.ts`, `hooks/useAnalysisReveal.ts`):
the card says what it is doing ("Reading 72 concepts and 164 links", "Measuring torque", "Putting
them in order") over a progress line, the set's squares swell to their scores, then the route is
drawn a concept at a time as its row arrives in the card, on the desk's cues (`loading`, a pencil
`tick` per row, `loaded`). It plays when the card opens and, shorter, when the set or the measure
changes. A reader who asked for less motion gets the result at once, silently.

**In the study plan:** *Recommended path* is also one of the plan's three orders
(`docs/study-plan-generation.md`, Step 2). It runs the same `learningOrder`, so changing the
measure or the rule here changes the plan too.

## 3. The foot and the card

With nothing picked, the foot is the learning objectives' chips (§2a), and a map with fewer than two
groups has no foot. The **Learned** count and its bar were removed on 2026-12-22: the squares
already show the levels, and the exam page and Today print the syllabus covered. Learning order
(§2b) floats above the foot; its own card, and on a phone a picked concept's, take its place.

A tap on a node picks it: the map centres on it a little above the middle (`centre`, eased unless
the reader asked for less motion), its links light up, its neighbours are named, and **one card**
takes the foot's place (bottom right on a wide screen): its name, its level (and "in today's
plan"), "34 linked, 12 learned" (the links the map draws), **Read** (outlined) and, for a concept, **Practice** (the one
filled button, `PracticeButton`). Under them, for a concept, **Previous and Next arrows** with the
place between them ("Syllabus order · 51 of 138"): they step through the map's concepts in syllabus
order (objective by objective, a faded concept left out), or down the learning order while its card
is open and the concept is in it ("Learning order · 3 of 41"). A step is not a link followed, so it
adds nothing to the back arrow's trail (`walk` in `pages/wiki/KnowledgeGraph.tsx`). Read opens the page in the concept popup over the graph
(`openConceptOverlay` / `openPagesOverlay`), so the map stays. Tapping a neighbour walks the graph;
a tap on the ground, or the card's close, clears the pick.

"34 linked, 12 learned" is a button (2026-12-19): it unfolds the linked concepts as rows in the card,
in up to three parts, **Refers to**, **Referred to by** and **Refer to each other** (2027-01-02,
`linkWays`), A to Z in each, each with its level square and level. A row tapped picks that concept and centres the map on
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
- An active concept's arrows move every frame, so the map is painted on two offscreen layers, under and over them
  (`draw`), only when it changes; a frame of the flow copies the two and draws the arrows (`present`).
- One `<canvas>` on screen with devicePixelRatio scaling, colours read from the theme's variables and re-read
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
