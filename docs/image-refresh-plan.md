# Image refresh: the images in the redesign's look

_Plan, 2026-11-29. Built: all 545 figures redrawn in the Mass style and all generated covers regenerated in black and white; the display changes are in progress. It settles `docs/redesign-spec.md` §10 question 4
(whether the concept figures go monochrome) and `docs/redesign-consistency-review.md` item 2.4,
and reviews how every image is shown._

## 1. What images the app has

| Set | Files | Where they come from | Can we restyle it? |
|---|---|---|---|
| Concept figures | 545 SVGs in `Media/Figures/` | Generated: `scripts/generate_concept_figures.py` over `figure_kit.py` and six `figures_exam_*.py` | Yes, by changing the kit and builders and running the generator again |
| Generated resource covers | 781 `… - Cover.svg` in `Media/Attachments/` | Generated: `scripts/generate_resource_covers.py` over `cover_kit.py` and `cover_motifs.py` | Yes, the same way |
| Real jackets | 29 JPG/PNG in `Media/Attachments/` | Publisher scans (Open Library, Amazon, the document's first page) | No. A real jacket is shown as it is |
| Question images | 252 PNGs (`cas…`, `altam…`, `masii…`, `srm-q…`) in `Media/Attachments/` | Cut from the examining body's PDF | No. They are transcriptions, and redrawing them would put our drawing where the examiners' was. Only how they are shown can change |
| Distribution plots | 11 `Media/*_pdf.svg` / `*_pmf.svg` | matplotlib, old | Nothing to do. The app never shows them: each is swapped for the live simulator |
| Old photos and screenshots | 9 on concept pages still in the old shape (`Pasted image …`, a few JPGs) | Hand-added | Out of scope. They go when those pages are rewritten to the new shape |

So the work is two generators (1,326 files) plus the components that show images. No vault page
changes: the embeds keep their names and their `|340` width, so **no fact check goes stale**.

## 2. Where they disagree with the redesign

Checked by rendering figures, covers and question images on the app's black ground.

**Concept figures.**

1. **Filled card.** In dark mode a figure draws its own `#171717` card (`--surf` = `--card`).
   The spec says no filled surfaces: a card is a 1 px outline on the one ground.
2. **Hue.** The series colours are blue, amber, green, rose, violet and teal. The spec reserves
   green, red and amber for answer states. Some figures read as verdicts: on *Capital
   Available* equity is a green bar and the deductions are red, and on *Covariance* the
   positive quadrants are green and the negative ones red.
3. **How much hue carries meaning.** 53 figures use one series colour, 185 use two, and 307 use
   three to six. A palette swap alone is enough for the first 238. The other 307 need a look,
   because a swap turns some distinctions into two greys that are too close together. On
   *Covariance*, for example, both quadrant tints become the same grey.

**Resource covers.** A generated jacket is a band of the publisher's colour (navy and gold for the
CAS, blue for the SOA, purple for Chapman & Hall …) over off-white paper. A shelf of them is the
most colourful thing in the app outside the exam logos.

**Question images.** They are white-background scans. On the black ground each one is a bright
slab with square corners and no margin, and its width is whatever the scan was.

## 3. How they are shown today

| Surface | Concept figure | Notes |
|---|---|---|
| Concept page (`/wiki/concept/…`, `WikiArticle`) | Inline, first thing on the page, **always shown**, at its natural 360 px | **It can't be tapped.** `WikiArticle`'s `img` is not `data-zoomable`, so the full-screen viewer can't be reached from the page |
| Concept reader (`ConceptPagePanel` → `ConceptImageBanner`) | **Hidden by default** (`useFiguresCollapsed`, stored, global). Shown or hidden from a row of **more** | When shown: up to 320 px tall, tap for the viewer, Previous/Next pills on a grey fill, an italic grey caption line |
| Guide page in the reader | The same banner; the toggle is a header button with the old rainbow glow | |
| Distribution page | A simulator card wearing the rainbow foil ring, then the figure | The foil ring is the old system's |
| Resource card (`ResourceReferenceCard`) | The cover, 88 px in the reader and 112–128 px on the page, border plus `shadow-sm` | |
| Question (`MarkdownText`) | The scan at its own width, tap for the viewer | **Hotlinked from `raw.githubusercontent.com`** (all 252). Covers and figures moved to the app's own `/Media/` after that host stopped answering once and every cover vanished (`docs/resource-covers.md`). The question images never moved. Both hosts answer today |

So the same figure is always shown on one surface, hidden on the other, and can only be zoomed
from the hidden one.

## 4. Recommendations

### 4.1 Concept figures go black and white

- **Ground, not card.** `--surf` becomes the ground (`--ground`: black / white), and the
  figure's `--edge` hairline is its only frame: an outlined card, as the spec draws every
  other card. The card's corner matches a tile (18 px at the size it is shown).
- **A three-step ink ramp in place of the six hues.** Series 1 is the text colour, then
  `--level-2`'s grey, then `--level-1`'s. Each clears 3:1 against the ground in both themes
  (`--level-1` only just: 3.1:1 on black, 3.0:1 on white). The line colour fails 3:1 and stays
  for gridlines and hairlines only. `test_figure_kit.py` already checks contrast and moves to the
  new tokens. Answer colours never appear in a figure.
- **Pattern where shade isn't enough.** The kit gets hatching and dashing as fills and strokes,
  so a fourth series and beyond, or a "minus" region, stays distinct without a hue. Shaded
  regions (`--soft`) stay as they are.
- **Label in place.** The rule that curves are labelled where they run, not in a legend, does
  more work once there is no hue. Builders that still use a legend swap it for direct labels.
- **One mark for emphasis.** Where a figure has to point at one thing (the $360 rectangle, the
  rejection region), it is drawn in the text colour at full weight and everything else in grey.
  That replaces "the blue one".

**Order of work.** (a) Change the kit and its tests. (b) Regenerate all 545 and make a contact
sheet per exam in both themes (the bounding-box check from `docs/concept-figures.md` runs on
every figure). (c) Go through the 307 figures with three or more colours, exam by exam (P, FM,
MAS-I, MAS-II, 5, 6C), fixing the builders where the swap lost a distinction. (d) Embed widths
stay `|340`, so no page changes.

### 4.2 Generated covers go black and white too

The paper half stays (black type on off-white is the format's strength, and on the black shelf a
pale jacket still reads as an object). The band becomes ink: black in both themes, with the
subject's drawing in white and greys. The publisher, now no longer told by colour, is named in
the kicker and on the foot rule, as the Store and the reference card already do. The 29 real
jackets are untouched and remain the only colour on the shelf. A jacket from a publisher is a
photograph of an object, as a past paper's scan is.

### 4.3 One way to show a figure, on both surfaces

- **Shown by default, at a capped size.** On the concept page: full column width up to 360 px,
  as now. In the reader: up to about 200 px tall, so on a phone the definition is still above
  the fold. That was the reason the reader hid figures. The cap answers it without making the
  reader ask for every picture.
- **Hidden by one row of more on both surfaces** ("Hide figure" / "Show figure"). The choice is
  the reader's, stored as today (`useFiguresCollapsed`), and applies to both surfaces. The guide
  header's rainbow toggle goes. Guides have no generated figures, so it becomes the same row.
- **Tap for the viewer, everywhere.** `WikiArticle` marks the figure `data-zoomable` so the
  page opens `ImageGalleryModal` as the reader does.
- **Previous/Next** under a page with several figures become outlined buttons (Ink), not grey
  fills. The italic caption line goes: generated figures have none, and the `alt` already says
  what the picture is.
- **The simulator card** loses the foil ring and becomes an outlined row with its preview,
  name and chevron, like every other row on the ground.

### 4.4 Covers on the card

Border only, no shadow (the spec has no elevation on the ground). Sizes stay.

### 4.5 Question images

- **Serve them from the app.** Rewrite `raw.githubusercontent.com/<repo>/<branch>/Media/…` to
  `/Media/…` when the question is rendered (`vaultMediaUrl`), the way covers already are. This
  is render-time only. The question files keep their URLs, so their fact checks stay as they
  are.
- **Show them on a paper plate.** A white plate (white in both themes) with an 18 px radius,
  12 px of padding and the image centred at no more than its own width. A scan then looks like
  a page of the exam rather than a hole in the screen. Tapping still opens the viewer.
- **Not inverted in dark mode.** Inverting black-on-white line art would make it match the
  ground, but it changes the examiners' exhibit (some scans have colour or grey shading) and
  would need a per-image judgment. Not worth the risk.

## 5. Decisions

Settled by the maintainer on 2026-11-29, except I4, which was left to the build.

| # | Decision | Settled |
|---|---|---|
| I1 | Concept figures | Black and white. A figure may be redrawn rather than recoloured where colour carried the meaning. Hatching marks what is negative or taken off |
| I2 | Generated covers | Black and white, cover B: all paper, the subject drawn in ink, as little grey as possible |
| I3 | Showing a figure | Shown by default, with **Hide** on the figure's corner. Hidden, it is one row with a thumbnail and **Show** |
| I4 | Question images | Left to the build: in dark mode a greyscale scan on white is inverted (198 of 251); a scan with colour, or a background that isn't white, goes on a white plate. Light mode shows them as they are |

**Open: the figures' direction.** Two directions were drawn on the same six concepts
(Covariance, Law of Total Probability, Present Value, Pure Premium, Capital Available, OSFI) in
`scripts/explorations/figure_directions.py`, both built from simple objects whose relationships
carry the idea:

- **A, Mass.** Solid forms, cut-outs and areas: a value is how much of a shape there is.
  Covariance as signed rectangles, E as slices pulled apart, a payment as a disc that shrinks.
- **B, Line.** A drafting sheet: thin even lines, dimension marks, dotted construction lines,
  and one solid element, the thing the concept is about.

Direction A was chosen. Its kit is `scripts/figures/mass_kit.py` and its brief `scripts/figures/BRIEF.md`.

## 6. Phases

1. **Display** (§4.3, 4.4, 4.5). Small and independent of the decisions on colour: one PR,
   e2e in `e2e/wiki.spec.ts`.
2. **Figure kit** (§4.1 a–b). One PR: kit, tests, all 545 regenerated, contact sheets attached.
3. **Figure pass** (§4.1 c). One PR per exam, each with before and after sheets.
4. **Covers** (§4.2). One PR: `cover_kit.py` liveries and motif colours, 781 regenerated.
5. **Docs.** `docs/concept-figures.md` (the palette tables, "Why hand-written SVG" point 1),
   `docs/resource-covers.md` (the band), the style guide's figure section, spec §10 question 4
   and consistency review item 2.4 struck, each in the PR that changes it.
