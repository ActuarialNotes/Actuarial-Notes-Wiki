---
paths:
  - "quiz/src/components/learn/KnowledgeGraph*"
  - "quiz/src/components/wiki/KnowledgeGraphRow.tsx"
  - "quiz/src/pages/wiki/*Graph*"
  - "quiz/src/lib/{knowledgeGraph,graphCentrality,learningOrder,analysisReveal}*"
  - "quiz/e2e/knowledge-graph.spec.ts"
---

# The knowledge graph

- `docs/knowledge-graph.md` — **the knowledge graph** (`/wiki/graph`, lazy; a row under Resources on
  Study Guides' home, `components/wiki/KnowledgeGraphRow.tsx`): one exam's concept pages as the
  reader's level squares and the wiki links between them, on one canvas that is the whole screen
  (`components/learn/KnowledgeGraphCanvas.tsx`; simplified 2026-12-19). The exam is the exam in
  focus, changed through the exam switcher in the top row, beside Find and **More** (Whole vault,
  `?view=everything`; under Show, Concepts (on unless `?concepts=0`), Resources, `?res=1`, and Questions,
  `?questions=1`, the exam's own bank beside its concepts, `attachQuestions`; and Learning objectives, on unless `?groups=0`).
  The exam's **learning objectives are its subgroups**: each gathered into a region of its own,
  outlined and named, and a row of chips at the foot that picks one (`?group=<n>`; `graphGroups`). The map prints no progress count
  (removed 2026-12-22); a concept tapped is centred, its neighbours named, and one card gives Read and Practice, with Previous and Next arrows under them that step through the concepts in syllabus order (or the learning order while it is open).
  Arrows flow along the links of the concept hovered or picked, and no others, from the page that refers to the one referred to (`flowArrows`; still with reduced motion): `draw` paints two layers only when the map changes, and `present` puts the arrows between them each frame, so anything new on the map goes in `draw`.
  The most-linked concepts are named at rest. **Learning order**, the filled button floating at the map's bottom left (redesigned 2026-12-20; it was Analyze), opens one card: the concepts of a set not learned yet, numbered in the order to learn them (`lib/learningOrder.ts`, `?analyze=<measure>`). When two concepts share a link the one the syllabus lists earlier comes first, and of those free to go next the highest on the measure does. One filled chip names the set: the exam, Today's plan (`?order=plan`) or the learning objective picked at the map's foot before the card opens (`?objectives=1`), with a notice for what a set builds on and leaves out (`?add=1`). A drop-down on the same row picks the measure, three of `lib/graphCentrality.ts`'s six: Recommended path (torque), Foundations, Quick wins. An info button beside the count opens a popup, **Learning order**, that explains it with the first three concepts: their Reach, Links and References, all shown for every pathway with the unused ones grey (`scoreFacts`), then why each sits where it does (`orderPicks`, `pickReason`). On a phone the card is a sheet that rests at three stops, collapsed to its header, half or full (`useStopSheet`, as on Jobs); on a wide screen it has an expand button; and Read opens the reader on the whole order, so Previous and Next walk it while the map centres and lights the concept being read. The map numbers and joins the first twelve as a route, and the order is shown as it is worked out (`lib/analysisReveal.ts`). The layout is computed at build time into
  `virtual:concept-graph` (`layoutGraph` in `lib/knowledgeGraph.ts`, pure and tested) and settles
  live for views of 700 nodes or fewer. The flow is `e2e/knowledge-graph.spec.ts`.
