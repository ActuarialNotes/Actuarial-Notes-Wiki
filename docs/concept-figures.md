# Concept Figures

Every concept linked from `Exam P-1 (SOA).md`, `Exam FM-2 (SOA).md`,
`Exam MAS-I (CAS).md`, `Exam MAS-II (CAS).md`, `Exam 5 (CAS).md` and `Exam 6C (CAS).md`
carries one figure
that makes the idea visible — a Venn diagram, a payment timeline, an annotated density,
a rejection region, a correlogram, a loss triangle, a jurisdictional split, a capital
waterfall. They live in `Media/Figures/*.svg`
and are embedded near the top of each `Concepts/*.md` page, after the definition and
formula block and before the first `> [!example]` callout.

A concept on two syllabuses gets **one** builder, in the file for the exam that
introduces it — MAS-I owns the thirteen it shares with MAS-II (`AIC`, `Cross-Validation`,
`Linear Mixed Model`, …) and the five it shares with Exam 5 (`Frequency`, `Severity`,
`Complement of Credibility`, `Generalized Linear Model`, `Inflation`); 6C's 135 concepts
happen to overlap none of the earlier exams'. Two builders for
one concept would fight over the same slug, and `generate_concept_figures.py` prints a
warning when it sees that.

The figures are **generated, not hand-drawn**. Re-run the generator rather than editing
an SVG by hand — a hand edit will be overwritten on the next run.

## The card

Every figure is **one picture and nothing else**. No title, no formula, no subtitle, no
caption, no table. The concept page around the figure already says all of those in
words. The figure is the part that has to be *seen*, and it is read at a glance: at
phone size, a line of prose inside an image is unreadable anyway.

So a figure is never two drawings stacked, a grid of small multiples, or a diagram with
a chart under it. Where a concept has two sides worth showing, they are combined into
one visual. *Term of Annuity* used to be a payment timeline over a separate
a₍ₙ₎-against-n chart. It is now one set of bars: each bar is the present value of that
many payments, a PV line crosses them, and a brace counts off the n payments that reach
it.

Labels *inside* the picture are fine when they are needed to read it. That means axis
ticks, which curve is which, a marked value, or the name of a node (`OSFI`, `board`,
`AA`). A label is one to three words, never a sentence and never an equation. A legend
box, a stack of prose lines, a bullet list or a box that holds a phrase is not a label.
The words about a figure live in its `alt` text, which describes the picture in one
sentence for a screen reader.

The card is built by `figure_kit.vcard()`. It is **360 × 366**: the drawing box
`(20, 66)–(340, 392)` plus a 20-unit margin. The box stays in the coordinates the
builders were first written in, so the SVG's viewBox starts at y = 46 (`OY`) rather
than 0. Nearly square is what fits the two places a figure is shown: the figure banner
at the top of the concept popup, which caps its height, and the full-screen viewer.

```bash
python3 scripts/generate_concept_figures.py            # write the SVGs
python3 scripts/generate_concept_figures.py --embed    # ...and insert missing embeds
python3 scripts/generate_concept_figures.py --check    # which exam concepts lack one
python3 scripts/generate_concept_figures.py --only "Covariance"   # just one
```

`--embed` skips any page that already contains an `![[...]]`, so it is safe to re-run
and it never disturbs the one remaining set of hand-authored embeds — the
`Media/*_pdf.svg` / `*_pmf.svg` distribution plots that the simulator replaces. Those
plots are the one exception to the skip: a page whose *only* embed is a simulator plot
still gets its figure, inserted below the plot (`SIMULATOR_EMBEDS` /
`has_figure_embed()` in the generator).

## The style: Mass

Since 2026-11-29 every figure is drawn in black and white in the **Mass** style
(`docs/image-refresh-plan.md`): a few simple objects (disc, square, bar, slice, line) whose
relationships carry the idea. How much of a shape there is, what is cut out of it, what is
pulled apart from it and what sits inside what say the concept, not a chart of it. The full
brief, with each exam's running examples and shared pictures, is `scripts/figures/BRIEF.md`;
the short version:

- **Two colours.** Ink and the ground. The subject is solid ink, context an outline, what is
  negative, taken off or owed is hatched (`hatch`), what is removed or hypothetical a dashed
  outline. No grey, no hue, no opacity tint: `test_figure_kit.py` fails a figure that draws one.
- **Nothing thin.** Every line is at least 1.8 px (`MIN_STROKE`), arrows take the width asked.
- **Labels through `label()`.** The sans face at 1.2× the size asked; a label that is
  mathematics gets sub- and superscripts, set symbols drawn larger and at the letters' weight,
  space around operators (not around a sign), and hats over their letters. Write it plainly:
  `"σ_X σ_Y"`, `"X_{(1)}"`, `"(E ∪ F)^c"`, `"θ̂"`.
- **Shared objects.** `time_axis` / `payment` / `carry` for money through time (FM), solid
  pictograms (`person`, `building`, `tower`, `document`, `house`, `car`, `shield`) for who does
  what to whom (Exam 5, 6C).
- **One family per idea.** The Venn pages share one pair of circles, the loan pages one loan,
  the reserving pages one 5×5 triangle, the solvency pages one insurer, and each page changes
  only what its concept is about.

## Motion

Since 2026-12-29 every figure **plays in**, and the playing is the explanation. A figure runs
through the steps of its idea, cause before effect, and then holds on the finished picture.
Present Value sets the 1,000 at year 5, then carries it back to year 0, shrinking by the
discount factor as it goes. Bagging draws each resample by sending numbers down from the data
row, so a repeat is seen leaving the same cell twice. It plays once and does not loop: a
picture that keeps moving beside the words is a distraction (style guide §1, "motion confirms").

Each builder sets out its own steps, with a comment that tells the story. The tools are on
`Fig` (`scripts/figures/BRIEF.md`, "Choreography", has the rules for using them):

| Tool | What it does |
|---|---|
| `with f.phase(n):` | A step of the idea. A step starts once the one before has landed, after a short pause. |
| `with f.together():` | The pieces inside start at the same moment (a setting: the axes, a frame). |
| `with f.motion(kind, dur=, gap=, …):` | How the pieces inside play, and how fast. |
| `f.motion("M", x=, y=, sx=, sy=)` | True movement: the piece rests where and at the size it came from, then travels to its place. `"H"` rests there longer. `"V"` is in the picture from the first frame, standing at its start until its turn: a member of a group that later leaves it. A move from no size (`sx` or `sy` of 0) grows without resting, so it keeps step with a piece that rises beside it. |
| `with f.emph():` | The result pulses once as it lands. |
| `f.beat()` | A pause inside a step. |
| `with f.group():` | Everything inside is one piece (the pictograms are each one). |

Where a builder says nothing, a piece's motion is read off what it is (`figure_kit.infer_motion`):

| Piece | Motion |
|---|---|
| a solid bar | rises from the line it stands on; a wide one runs from its left edge |
| a line or an outline | is drawn from its start to its end |
| a solid area (a density, a slice) | sweeps in from the left, as it accumulates |
| a disc, a pictogram | pops from its centre |
| an arrow | travels a short way along its own direction |
| a label, a dashed line, a cut in the ground's colour | fades in |

The delays are fitted to the figure: a figure with steps has its last piece start within about
5.5 s, and a simple one within 1.3 to 2.8 s.

**Choreography never changes the finished picture.** `python3 scripts/figures/mass_still.py
--write DIR` saves every figure's still before a change, and `mass_still.py DIR` afterwards
must report 0 changed.

Three rules keep an animated figure safe everywhere it is shown, and `test_figure_kit.py`
holds them:

- **The finished picture is the plain SVG.** Each animation only has a hidden *start*, held
  through its delay; none ends on a state the markup doesn't already have. A renderer that
  runs no animation (a rasteriser, a print, a canvas, an older reader) shows the whole
  figure, never an empty card.
- **Reduced motion means none.** Every rule sits inside
  `@media (prefers-reduced-motion: no-preference)`.
- **CSS only.** An `<img>` runs no script, so the motion is CSS keyframes in the figure's own
  stylesheet. Nothing in the app has to know a figure moves.

In the app the figure plays when its image loads, and again when it is opened full screen.
To look at a batch part-way through, `node scripts/figures/mass_film.js DIR OUT.png` lays out
eight frames of each figure, each frozen at its moment; `mass_sheet.js` asks for reduced motion and shows the finished ones.
Checked in Chromium only. Safari has not been looked at.

## Modules

| File | Role |
|---|---|
| `scripts/figure_kit.py` | The SVG toolkit underneath: the `vcard()` card, `Fig` and its primitives, the theme palettes and the stylesheet. Pure Python. |
| `scripts/figures/mass_kit.py` | The Mass layer: `@mass(concept, alt)` registration, `label()` with its math typesetting, `hatch`, `density`, `disc`, the time-axis helpers, the pictograms, and the `MassFig` card with its line-weight floor. |
| `scripts/figures/mass_<exam>_<n>.py` | The builders, one module per batch of an exam's concepts in syllabus order: `mass_p_*`, `mass_fm_*`, `mass_mas1_*`, `mass_mas2_*`, `mass_e5_*`, `mass_6c_*`. |
| `scripts/figures/mass_render.py`, `mass_sheet.js`, `mass_film.js` | Draw a set of modules into a folder and check its labels and bounds; lay the result out as a contact sheet to look at (dark or light), or as a filmstrip of each figure playing in. |
| `scripts/figure_registry.py` | `load_registry()`: every builder as a spec with its slug and the `|340` width. |
| `scripts/generate_concept_figures.py` | Walks the registry, writes the SVGs, optionally embeds them. |

## Why hand-written SVG and not matplotlib

`scripts/generate_illustrations.py` (the older script, now down to the distribution
plots the simulator replaces) uses matplotlib. These figures do not, for three
reasons:

1. **Theme.** The quiz app defaults to a **dark** canvas, while the vault is also read in
   Obsidian, on GitHub, and on the published light site. An embed becomes
   `<img src="…svg">`, and an image cannot inherit the app's CSS variables — so each
   figure carries both palettes and two ways to choose between them (see
   *Which theme a figure picks* below). The matplotlib SVGs, which are dark
   ink on a transparent background, are close to invisible on the app's default theme.
2. **Diagrams, not plots.** Most of this material is timelines, Venn diagrams, step
   functions and stacked bars, which matplotlib is a poor fit for.
3. **Size.** A hand-written figure is ~9 KB with its motion; the equivalent matplotlib output is ~40 KB.

Every variable swaps by theme, the inks included. A Mass figure names only `INK` and
`SURF` (the ground, for knock-outs and holes); `GREY` and `DIM` remain in the kit for
compatibility and are held out of the drawings by the test.

### The neutrals are the app's tokens

They are not a palette of the figures' own: every one is a value from
`quiz/src/index.css`, transcribed as hex. The app's scheme is achromatic
(`0 0% L%` throughout), so the transcription is exact rather than a match by eye, and
`scripts/test_figure_kit.py` asserts it — a token that moves in `index.css` fails that
test until `figure_kit.py` moves with it and the figures are regenerated.

| Figure variable | App token | |
|---|---|---|
| `--surf` | `--ground` | the ground the figure sits on; also the colour of a knock-out |
| `--edge` | `--border` | its hairline |
| `--ink` | `--foreground` | labels |
| `--dim` | `--muted-foreground` | tick values and secondary labels |
| `--grid` | `--accent` | plot gridlines |
| `--soft` | `--muted` | shaded regions |
| `--axis` | `--input` | axes, ticks, arrowheads |
| `--s1` | `--foreground` | `INK`: everything a Mass figure draws |
| `--s2`, `--s3` | `--level-2`, `--level-1` | `GREY`, `DIM`: not used by Mass figures |

Because `--surf` *is* `--card`, a figure sits on a concept page as one surface with the
card behind it, and its `--edge` is the same hairline the app draws elsewhere. That is
why the concept popup's figure button adds no border of its own
(`components/wiki/ConceptImageBanner.tsx`) — the figure already has one, and two of them
8px apart read as a box inside a box. A photograph or screenshot the vault embeds
instead has no edge of its own and still gets one.

### Which theme a figure picks

A figure holds both palettes and decides between them in one of two ways:

- **On its own** — in Obsidian, on GitHub, opened as a file — from the reader's OS, via
  `@media (prefers-color-scheme: dark)`.
- **In the app**, from a `#dark` / `#light` fragment the host puts on the embed URL,
  which overrides the media query through a `:target` rule.

The second exists because the OS is the wrong signal inside the app. The theme there is
a toggle that defaults to dark and never consults `prefers-color-scheme` (`useTheme`, a
`.dark` class on `<html>`), so the common case — an OS-light reader on the default dark
app — used to render a white figure on a black card. A fragment is the only channel
available: an `<img>` renders its SVG as an isolated document with no script and no view
of the host, so the `.dark` class and the app's custom properties are unreachable from
inside it.

`quiz/src/lib/figureTheme.ts` is the app half — it appends the fragment, and only to
`Media/Figures/*.svg`, since nothing else carries a second palette. A host that passes
no fragment falls back to the media query, so the figures stay self-contained
everywhere else.

Two structural rules in `figure_kit.py` make this work, and a `:target` figure breaks
quietly without them: the two anchor `<g>` elements must come **before** both `<defs>`
and the drawing (the rules reach forward with a sibling combinator), and `<defs>` must
be among what they reach — a marker takes its custom properties from where it is
defined, not from the element referencing it, so an arrowhead would otherwise keep the
media query's colour while the rest of the figure switched.

## Adding or changing a figure

The readability review of every figure, with its open findings, is `docs/figure-review.md`.

1. Write the builder in the module for its exam and area under `scripts/figures/` (or a new
   `mass_<exam>_<n>.py`): start with `f = vcard()` from `mass_kit`, draw inside the box
   `BX0..BX1` × `BY0..BY1`, and register it with `@mass("Concept Name", "alt text")`. The
   concept name must match `Concepts/<name>.md` exactly; the slug is derived from it. Read
   `scripts/figures/BRIEF.md` first.
2. Render and look: `python3 scripts/figures/mass_render.py /tmp/out mass_<module>` (0 problems
   required), then `node scripts/figures/mass_sheet.js /tmp/out /tmp/sheet.png dark` and
   `light`, and look at both.
3. `python3 scripts/generate_concept_figures.py` writes `Media/Figures/`;
   `python3 -m unittest scripts.test_figure_kit` checks the palette, the labels and that no
   figure draws grey. `--check` lists exam concepts that still lack a figure.

Conventions worth keeping:

- **A structure is a picture too.** 6C is a qualitative exam, so most of its figures are
  shapes rather than plots: a jurisdictional split, a hierarchy of layers, a ladder of
  thresholds, a decision tree, a waterfall. A concept about *who does what to whom* is
  drawn with the pictograms. A person, a regulator's building and an insurer's tower
  with arrows between them say in one glance what a box of prose never does. A
  flowchart whose boxes hold phrases is still prose.
- **One idea per figure.** If a second idea needs saying, it belongs in the page's
  prose, not in a second panel.
- **Real numbers.** Where a worked value fits (an annuity factor, a bond price, a
  posterior probability), use one — a labelled example teaches more than a generic curve.
- **Consistent examples across a family.** The loan pages all draw the same 10,000 loan
  at 8% over 8 years; the bond pages the same 1,000 par bond; the discrete multivariate
  pages the same 3×3 joint PMF. On MAS-II the credibility pages all price the same
  300-claim class against a 1,082-claim standard, the mixed-model pages use the same five
  territories, and the time-series pages draw the same quarterly loss index. Exam 5 runs
  on two: one personal-auto book (pure premium 360, fixed expense 25, V = 26%, Q = 5%, so
  PLR = 0.69 and the indication is +7.3% on a 520 average rate) across every ratemaking
  figure, and one 5×5 reported triangle (factors 1.500 / 1.160 / 1.060 / 1.020, tail
  1.010, so CDF(12) = 1.900) across every reserving figure — the same AY 2024 turns up
  as 2,600 under the expected loss method, 2,732 under BF, 2,794 under Benktander and
  2,850 under the chain ladder. 6C runs on three: one insurer's solvency position
  (capital available $248M against insurance, market, credit and operational margins of
  $92M, $54M, $21M and $17M less a $26M diversification credit, so capital required is
  $158M, the base solvency buffer $237M and the MCT ratio 104.6% — above the minimum and
  far below the supervisory target), the same company's statements ($1,240M of assets,
  $980M of liabilities, $260M of equity, a $38M insurance service result and $39M of net
  income), and two IFRS 17 groups — a PAA book of annual policies written 1 July for $24M
  with $4.8M of acquisition cash flows (LRC $9.6M at 31 December against $11.5M of
  fulfilment cash flows, so a $1.9M loss component) and a GMM group whose $60M of premium
  less $44M of outflows and a $5M risk adjustment opens a CSM of $11M released over
  coverage units of 40% / 35% / 25%. A student reading them in sequence sees one running
  example from several angles.
- **Label curves where they run**, rather than in a legend box, when there is room —
  a legend is a block of text competing with the picture. Where a legend is
  unavoidable, drop the y-axis name: the two collide in the box's top-left corner.
- **Label text is ink.** The stylesheet's `text { fill: var(--ink) }` rule beats a
  `fill=` attribute, so a label passed a series colour still renders in the ink colour.
  That is deliberate: the series colours clear 3:1 for a shape but not 4.5:1 for text.
  Carry the colour on the shape the label names, not on the label.
- **Stay inside the card.** Text anchored `start` near x = 300, or an axis label under a
  plot whose x-axis sits mid-box (any plot with negative values), runs off or lands on
  top of something surprisingly easily. Check, don't assume. `Axes.frame(xlabel=…)`
  draws at `y1 + 32`, which is below the box when the plot fills it, so leave room with
  `vaxes(bottom=…)` or leave the axis unnamed. Character counting only approximates
  this. The real check is to measure the rendered `getBBox()` of every `<text>` in a
  headless browser and flag any that escapes the 360 × 366 card or overlaps another.
  That catches both a clipped label and a label sitting on top of its neighbour.

## Interaction with the distribution simulators

The ten named distribution pages (normal, Poisson, gamma, …) also embed
`Media/*_pdf.svg` / `*_pmf.svg`, which `components/wiki/WikiArticle.tsx` swaps for a live
`DistributionSimulator` — see `docs/distribution-simulators.md`. They carry **both**: the
simulator embed first, then the generated figure directly under it. The simulator is a
control to play with, the figure is a picture to read, and a distribution concept should
not be the one concept in the vault with no picture.

That means the two must stay out of each other's way:

- The generator's skip rule ignores a simulator plot (`SIMULATOR_EMBEDS` above), so
  `--embed` inserts the figure below it instead of treating the page as done.
- No generated slug may collide with a filename in `DISTRIBUTION_IMAGES` — a collision
  would turn the *figure* into a second simulator. The capitalised concept slugs
  (`Poisson_Distribution.svg`) and the lower-case plot names (`Poisson_pmf.svg`) keep
  clear of each other.
- The figure must not simply redraw what the simulator already draws live. Each of these
  ten shows the *mechanism* instead — the trials behind a binomial count, the exponential
  waits that add to a gamma, the z ruler under a normal — so the pair says something the
  simulator alone cannot.
