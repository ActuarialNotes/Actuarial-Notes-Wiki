---
paths:
  - "quiz/src/pages/Craft.tsx"
  - "quiz/src/components/craft/**"
  - "quiz/src/lib/{conceptGraph,conceptRecipes,conceptRelations,conceptCraft,craft}*"
  - "quiz/src/hooks/useConceptCraft*"
  - "quiz/src/data/craftRelations.json"
  - "quiz/e2e/craft.spec.ts"
---

# Concept Craft

- `docs/concept-craft.md` — **Concept Craft** (`/craft`, the row beside Quiz Battle on **Games**,
  `/games` — `pages/Games.tsx`, opened by the one Games row at the top of the Quiz tab): topics crafted out of their building blocks on one dark, zoomable board. It
  opens empty; its **+** opens the **starter packs** — every topic, grouped under its exam's
  logo — and each pack added deals that topic's **seeds** — what nothing in the topic is made from, and no more
  (`seedConcepts`; 3 to 41 cards, about half of the vault) — and the reader
  drops one card on another: **any two connect** — a line joins them carrying the
  connection's **strength**, 0–100, drawn as its thickness, and what one is to the other in
  1–5 words (`lib/conceptRelations.ts`: a label written for each of the graph's connections in
  `data/craftRelations.json`, else one read off the vault for any pair); the board **scores**
  each find by its strength (squared), the points popping off its line, and plays for
  **medals** — the Pareto rule: gold for 80% of the board's score within the first 20%
  of its pairs found, silver 70/30, bronze 60/40, each target capped at what a play
  from the seeds can reach (`lib/craftMedals.ts`). A connection's practice is an
  ordinary quiz and scores nothing on the board. Where the vault ties them together, the connection
  also **makes** what is built from the pair, cause and effect — the concepts whose own pages define them by the two
  (`Pure Premium = Frequency × Severity`; the recipes are read off the made concept's page by
  `lib/conceptRecipes.ts`) — landing beside the pair filled with the exam's accent, a dashed
  line to them from the line that made them; a pair the notes barely tie is an *inferred*
  connection (`connectionFor`) that makes nothing.
  Nothing opens on a find (the map is the answer), and there is no prompt or challenge: the
  reader builds and discovers on their own. Nothing is authored but the relation labels — a topic is an exam
  page's learning objective (`craftTopics`, thirty boards), and every connection is
  **derived** (`lib/conceptGraph.ts`) from what the pages say about each other (links, and
  names written out — a common name discounted by how many of the topic's pages write it),
  which concepts the quiz pool tests together, and which the syllabus names on one line,
  combined as a noisy-OR; the sentences are kept as the connection's evidence. A card on the
  board opens in the app's **concept popup** (no board-side concept card); a line's strength
  opens the connection's card — the strength, one big **Practice** button (the pair's
  questions, or either concept's — `practiceQuestions`), what it **makes** with the made
  page's words for why, and the pages' words. The measure is how much the *vault* says
  about a pair, so a weak pair that should be strong is a page to fix, not a weight to tune
  — and a recipe that reads wrong is a definition saying the wrong thing about what its
  concept is made of. localStorage only, and only the connections found — the hand is
  re-derived from them (`boardState`); feeds no mastery or XP. Read before touching anything
  named `craft*`, `conceptCraft` or `conceptGraph`.

- `conceptGraph.ts` / `conceptRecipes.ts` / `conceptCraft.ts` / `craftMedals.ts` / `craftLayout.ts` — **Concept Craft**
  (`docs/concept-craft.md`). `conceptGraph.ts` is the derived graph: `pageMentions` (what a page
  says about other concepts — every link, and every topic concept named in its text, longest
  name first, never inside a link, math or code — with the sentence it sits in),
  `connectionStrength` (the noisy-OR over pages, questions and syllabus lines, weights in
  `STRENGTH_WEIGHTS`, cut-off `MIN_STRENGTH`, bands `STRENGTH_TIERS`) and `buildConceptGraph`
  (which also hands back how common each name is, `share`). `conceptRecipes.ts` is what a
  connection makes, cause and effect, read off the page of the concept it makes:
  `openingNames` (the topic's concepts its definition sentence, defining formula — `\text{}`
  names or the abbreviation a page gives itself — lead and opening points name, each sentence
  cut at its first aside, `beforeAside`: a use, a contrast, an instance, a pointer),
  `buildRecipes` (two connected ingredients, one in the definition/lead/formula or both in one
  short sentence; never an effect of the concept, by its own definition; a foundation only by
  a plainly stated recipe; best two per concept — `RECIPES`, `PLACE`) and `recipesByPair` (at
  most three per connection, none far below the best). `conceptCraft.ts` is the game: topics
  read off the exam pages (`objectiveBlocks`, `craftTopics` — studiable exams, objectives with
  six or more concept pages), a topic's graph with its recipes (`topicGraph`, `craftGraph`,
  `madeBy`, `recipesOf`), the starting hand (`seedConcepts` — what nothing makes, plus the
  fewest that open a circle, pruned to none the others make; the best-explained connected
  pair dealt first), a board as one list of found pair keys (all that
  `hooks/useConceptCraft.ts` stores) read back into the hand, what made each card and which
  are new (`boardState`), `combine`, `withConnection`, `topicTally`, and a connection's
  practice (`practiceQuestions`). `craftMedals.ts` is the medals: every pair of the
  board at the least it can score (`leastPoints`), the best a rule-keeping play from the
  seeds reaches in so many connections (`bestPlay` — what caps a target), each medal's
  target and connections (`medalPlan`) and where the connections found, in order, stand
  against them (`medalStanding`). `craftLayout.ts` is the board's physics and
  camera: bodies, springs sized by strength (`connectionSpring`), collision, seeding
  (`spawnBeside` for what a find made, `spawnNear`, `seedPositions`), a dragged card as a
  **ghost** (no force reaches it — or collision would shove the target out from under the
  drop), `fitView` with insets for the panels. All pure and tested;
  `conceptCraftVault.test.ts` runs the first three over the real vault, playing every topic
  out from its seeds to every concept and connection, and pins a handful of recipes
  (*Frequency* + *Severity* → *Pure Premium*), and replays every topic's medal plays to
  check each medal can be won.
