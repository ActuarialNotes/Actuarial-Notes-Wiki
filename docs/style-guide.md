# App Style Guide

The visual and interaction design system for the quiz app (`quiz/`). Read this before
adding UI, and prefer the tokens and patterns below over inventing new ones. The goal is a
**consistent, minimalistic, information-hierarchy-aware** interface: a calm neutral surface
where colour and weight are spent deliberately on the few things that matter on each screen.

This is a *descriptive-then-prescriptive* guide — it documents what the codebase already does
(so new work matches it) and, where the codebase is inconsistent, it picks one convention and
says so explicitly. Those spots are marked **⚠️ Convention**.

---

## 1. Design Principles

1. **Neutral by default, colour by exception.** The base theme is a grayscale surface. Colour
   is a signal, not decoration — reserve it for state (correct/incorrect, mastery, warnings),
   the single primary action on a view, and the gamification moments that are *meant* to feel
   special. A screen where everything is coloured has no hierarchy.
2. **One primary action per view.** Exactly one `variant="default"` (solid) button should
   dominate a screen or dialog. Everything else is `outline`, `secondary`, `ghost`, or a link.
3. **Hierarchy through weight and muting, not size.** The scale is deliberately shallow
   (§3). Most differentiation comes from `font-medium`/`font-semibold` vs
   `text-muted-foreground`, not from large type. Body text is `text-sm`; secondary text is
   `text-xs text-muted-foreground`.
4. **Tokens over raw values.** Use the semantic CSS-variable tokens (`bg-card`,
   `text-muted-foreground`, `border-border`, …) so every one of the app's themes and both
   light/dark modes keep working. Raw palette colours (`text-green-600`) are allowed **only**
   for the semantic-state families in §4.2.
5. **Motion confirms, it doesn't perform.** Animations mark a state change (a card collected,
   a level gained, a streak extended) and then get out of the way. Everything decorative must
   respect `prefers-reduced-motion` (§9).
6. **Respect the reader's focus.** On dense content (wiki, quiz), dim what isn't active
   rather than adding more chrome — see the concept focus-mode and TTS highlight patterns.

---

## 2. Colour & Theming

### 2.1 The token system

All colour flows through HSL CSS variables defined in `quiz/src/index.css` and exposed to
Tailwind in `tailwind.config.ts`. **Never hard-code a hex or `hsl()` for themeable surface,
text, or border colour** — use the token utilities.

| Token | Utility | Use for |
|---|---|---|
| `--background` | `bg-background` | App canvas (the page behind cards) |
| `--foreground` | `text-foreground` | Primary text |
| `--muted-foreground` | `text-muted-foreground` | Secondary / supporting text, icons, meta |
| `--card` / `--card-foreground` | `bg-card` / `text-card-foreground` | Card & panel surfaces |
| `--popover` / `--popover-foreground` | `bg-popover` | Popovers, dropdowns, menus |
| `--primary` / `--primary-foreground` | `bg-primary` / `text-primary` | Primary actions, active states, focus signal |
| `--secondary` / `--secondary-foreground` | `bg-secondary` | Low-emphasis fills, chips |
| `--muted` | `bg-muted` | Subtle fills, track backgrounds, hover rests |
| `--accent` / `--accent-foreground` | `bg-accent` | Hover/active backgrounds for ghost items |
| `--destructive` | `bg-destructive` / `text-destructive` | Destructive actions & error text |
| `--border` | `border-border` | All hairlines & dividers |
| `--input` | `border-input` | Form field borders |
| `--ring` | `ring-ring` | Focus rings |

`text-muted-foreground` is the single most-used colour utility in the app (~800 uses) — this
is the intended hierarchy: **foreground for the thing, muted-foreground for everything that
supports it.** If new text isn't the primary content of its block, it's almost certainly muted.

### 2.2 The one colour scheme

The app has **one** colour scheme — high contrast — in light and dark. There is no theme
picker and no `data-color-theme` attribute: the tokens live on `:root` and `.dark` in
`index.css`, and `useTheme` toggles nothing but that `.dark` class. (The old *Minimal* and
*Colourful* themes, their five sub-variants and `lib/colorThemes.ts` are gone.)

Text runs at the extremes — pure black on near-white, pure white on pure black — but the
chrome deliberately does **not**. Two rules keep the scheme from turning into a grid of
bright rules, and new UI has to hold them:

- **`--border` is a dim grey, never the foreground** (26% in dark, 78% in light). Reach for a
  line only when a surface change can't do the separating. A hairline is the fallback, not
  the default.
- **`--card` is a step off `--background`, not the same value** (9% on black; white on a 95%
  ground). A card — a flashcard above all — reads as a raised surface on its own, so it
  needs no outline. Don't add `border` to something that already has `bg-card`.

**Implication for new UI:** `--primary` is the foreground colour, so `bg-primary` is a solid
white (dark) or black (light) fill. Always pair it with `text-primary-foreground`, and never
put `text-primary` on a primary fill. Use `bg-background` / `bg-card`, never `bg-white` or
`bg-black` — the two swap with the mode.

### 2.3 Exam accent colours

One exception to "neutral by default": every exam has a **colour of its own**, and the ramp
carries information. `lib/examColors.ts` steps chromatically around the wheel from **blue at
Exam P** to **red at Exam 9** — two exams next to each other on the ladder are next to each
other on the wheel, and how far round the wheel a surface is says how far along the course of
study it is.

**Every exam that is ready or in beta has a colour** (`examColors.test.ts` fails on one without).
Off the ladder, an exam belongs to a **series** (`EXAM_SERIES`): the three DISCs, Cross Practice,
each practice area's fellowship exams. **A series is one hue and only its lightness moves**, the
first exam darkest and each one after it brighter, so the hue says which series and the shade how
far through it. The same practice area takes neighbouring hues at the SOA and the CIA. Shades are
set by contrast, not HSL lightness, so every series ends equally bright, carries white text and
stays visible on black. No series sits between hue 40 and 90, where a yellow dark enough for white
text is a mustard or an olive. PCPA, alone between Exam 5 and Exam 6, takes the hue between them.

What can't be studied yet (VEE credits, the modules, the professionalism courses, the CIA's
unfinished exams) takes the neutral treatment until it is promoted. PCPA's is the colour the
Projects tab paints its briefs in — the tile on a brief's card (`components/project/BriefTile.tsx`), the exam's group
in the new-project sheet, and the brief's section icons and outline marker.

Nothing in that module paints anything. `examAccentStyle(examKey)` returns three custom
properties to spread onto whatever element scopes the exam, and everything inside it can then
reference them:

| Property | Use for |
|---|---|
| `--exam-accent` | The solid hue — text, an icon, a rule, a ring |
| `--exam-accent-muted` | Between the two — a hairline or a resting border |
| `--exam-accent-soft` | A translucent wash — a tinted surface |
| `--exam-accent-vivid` | The hue turned up and darkened — an opaque fill carrying white text |

```tsx
<Card style={examAccentStyle('CAS-5')}
      className="ring-1 ring-transparent hover:ring-[var(--exam-accent-muted)]
                 hover:bg-[var(--exam-accent-soft)]" />
```

The first three are translucent or mid-lightness by design, so the accent lands on whatever
surface is under it and works in both modes without a per-exam light and dark value.
`--exam-accent-vivid` is the exception and the one to reach for when the accent is the
*subject* rather than a highlight: mid-lightness is too pale to fill a shape that has to carry
white text, so the vivid variant turns the saturation up and the lightness down. Add any of
them wherever an exam needs a feature colour rather than deriving a second palette.
**`examAccentStyle` returns `undefined` for a requirement with no hue** — spread it unconditionally and
branch on it, so a requirement with no hue keeps the neutral treatment instead of inheriting
the wrong colour from an ancestor.

#### The exam logo

`components/ExamLogo.tsx` is the accent's main spender: a square, rounded tile carrying the
exam's monogram (`lib/examLogo.ts` — `P`, `FM`, `MAS` over `I`, `5`) on an `--exam-accent-vivid`
fill. It leads every exam row on the Study Guides and Quiz tabs (`components/ExamRow.tsx`) —
the same `lg` tile on both, deliberately, so an exam is the same object on either tab — and it
stands in for the exam's name in the wiki header strip at `md`. It is **branding, not
information**: every surface that shows one also names the exam beside it (the header strip
carries the name as the tile's `sr-only` label), which is why the tile is `aria-hidden`. Use
it wherever exams are listed, at one of its three sizes, rather than drawing a second badge:

```tsx
<ExamLogo examKey="MAS-I" size="lg" />              // a full-strength tile
<ExamLogo examKey="CAS-6" size="lg" muted />        // material not built yet: a tint, not a fill
```

`muted` holds the colour back to `--exam-accent-soft` rather than draining it: an exam whose
material is still in development keeps its place on the ladder, it just stops looking like
something to study from. A key with no hue has no accent and falls back to a neutral tile: an
outline in the line colour, its monogram in the text colour, never a grey fill.

The tile's **shape** — the three edge lengths and the radius that tracks them — is
`components/LogoTile.tsx`, one level down, because an exam is not the only thing that leads a
card with one: the Study Guides page's general-guide card carries a lucide icon in the same
`lg` tile (teal, since a guide has no place on the colour ramp). Anything else that needs to
lead a card should take `LogoTile` rather than setting a loose `h-5 w-5` glyph beside a 48px
tile — that mismatch is what the two grids used to disagree about.

```tsx
<LogoTile size="lg" className="bg-teal-500 text-white shadow-sm">
  <Compass className="h-6 w-6" />
</LogoTile>
```

#### Player colours (Quiz Battle)

The second exception, and the only other hue that means *who* rather than *how it went*: the
two players of a Quiz Battle (`docs/quiz-battle.md`) are **sky** (the first, left of the board)
and **fuchsia** (the second, right). Both keep clear of the meaning map (§4.1) — not green or
red, which the options are painted at the reveal, not amber (caution) and not orange (the
streak flame the same scoreboard shows) — and they are the two ends of the foil gradient
(§4.3), which the winner wears on the results. `lib/battleDisplay.ts` hands them out the way
`examAccentStyle` hands out an exam's hue: `playerAccentStyle(seat)` returns `--player`,
`--player-muted`, `--player-soft` and `--player-vivid`, spread on whatever is that player's —
a tile, a buzzer, the options while they hold the floor. A player colour is identity only:
never put it on a verdict, and never use it outside a battle. There is **no Battle brand
colour**: the design canvas painted Battle amber, which is the at-risk hue (§4.1) and the Beta
chip's, and Quiz Battle already has its identity in the split sky/fuchsia `BattleLogo`.

### 2.4 The one place hexes are allowed

The generated concept figures (`Media/Figures/*.svg`, see `docs/concept-figures.md`) are the
single exception to "never hard-code a hex". They are embedded as `<img>`, which renders the
SVG as an isolated document: the `.dark` class and every token above are unreachable from
inside it, so a figure has to carry its own copy of the palette.

It is a copy, not a second palette. `scripts/figure_kit.py` transcribes the tokens — `--surf`
is `--card`, `--edge` is `--border`, `--ink` is `--foreground`, `--dim` is
`--muted-foreground` — and because the scheme is achromatic (`0 0% L%`) the transcription is
exact. `scripts/test_figure_kit.py` asserts it, so a token moved here fails that test until
`figure_kit.py` follows and the figures are regenerated. **Moving a neutral token in this
file is therefore a two-part change.**

Which of the two palettes a figure uses is named by the host in the embed URL
(`…/Exposure_Base.svg#dark`, via `quiz/src/lib/figureTheme.ts`), because the app's theme is a
toggle that never consults `prefers-color-scheme` — the figure's own media query is only the
fallback for Obsidian and GitHub.

### 2.5 Focus & selection

- Focus ring is standardized: `focus-visible:ring-2 focus-visible:ring-ring
  focus-visible:ring-offset-2`. Never remove focus outlines without an equivalent replacement.
- The "active/selected" signal across wiki links, highlights, and rings is `--primary`
  (e.g. `.wiki-link--active`, onboarding spotlight). Keep new
  selection states in the primary family so they read consistently.
- The word being read aloud (`.tts-tok--active`: Listen, the podcast's read-along, a class's board)
  is the exception: solid `--foreground` with `--background` text, so it can be followed at a glance.

### 2.7 Concept Craft's board

The Concept Craft board (`docs/concept-craft.md`) is drawn dark whatever the reader's
theme: `.dark` and `color-scheme: dark` on the screen, never on the document, so the
sidebar and anything portalled to the body keep the reader's theme. Inside it
nothing is new: cards are `bg-card` wearing the foil (§4.3), a relation's tag is
a `bg-muted` pill that fills with `bg-foreground` when its card is selected, and
selection is a `primary` outline (§2.5). Its floor, `.craft-floor`, is a dot
grid sized and offset from the board's camera so it
moves with a pan or a zoom; it belongs to the board alone. The starter packs its
**+** opens are a popover in the header, dark with the board, each exam's packs
under its `ExamLogo`.

---

## 3. Typography

The app uses the system UI font stack. The scale is intentionally **shallow and small** —
big type is rare and reserved for hero numbers and empty-state headings.

| Role | Classes | Notes |
|---|---|---|
| Page / section hero number | `text-3xl`/`text-4xl font-bold` | Rare — readiness %, big stats only |
| Card title | `text-2xl font-semibold tracking-tight` | This is `CardTitle`'s default; often overridden smaller |
| Section heading | `text-lg`/`text-xl font-semibold` | Sub-sections within a page |
| **Body (default)** | `text-sm` | The workhorse — most UI text |
| Emphasis in body | `text-sm font-medium` | Labels, active nav, list item titles |
| **Secondary / meta** | `text-xs text-muted-foreground` | Captions, counts, timestamps, helper text |

**Guidance**

- Default to `text-sm`. Reach for `text-base`+ only for genuine reading content or a
  deliberate focal point. `text-sm` (~540 uses) and `text-xs` (~465) dominate for a reason.
  The one structural exception is the sidebar *below* `lg`, where the drawer is the whole
  screen and its rows go `text-base` — and take it back at `lg` (§5.0).
- Weight is the primary emphasis lever: `font-medium` (labels/active) and `font-semibold`
  (titles/headings) are the two you'll use constantly. `font-bold` is for numeric heroes and
  badges only; avoid `font-extrabold` — the single exception is the **Pro** label (§7.3),
  which is deliberately the heaviest thing on any surface it sits on.
- Prefer `tracking-tight` on large semibold/bold headings (matches `CardTitle`).
- One heading level of contrast per block is enough. Don't stack `text-2xl` + `text-xl` +
  `text-lg` in the same card — pick the title size and let muted body carry the rest.
- Long-form wiki/markdown content renders through `@tailwindcss/typography` (`prose`);
  don't restyle prose internals ad hoc.

### 3.1 Code & console output

The vault's fenced blocks are **console output** — an R model summary, a `summary()` table —
and they only read while their columns stay aligned. `components/CodeBlock.tsx` is the single
renderer every markdown surface uses (`MarkdownText` and `WikiArticle` both
spread `codeComponents`, from `components/codeComponents.tsx`); don't restyle a `<pre>` in a
component.

| Element | Treatment |
|---|---|
| Fenced block | Inset panel: `rounded-lg border border-border bg-muted`, `font-mono text-xs` (`sm:text-[0.8125rem]`) |
| Inline code | Chip: `rounded border border-border bg-muted px-1 py-0.5 font-mono text-[0.9em]` |

- **It scrolls, it never wraps.** The panel is an `overflow-x-auto` scroller, focusable
  (`tabIndex={0}`) because a scroll region has to be reachable without a mouse. Its trailing
  edge takes `.code-block--fade` while columns remain to the right — the same "scroll for
  more" hint as the Dashboard tab strip.
- **`not-prose` always.** It keeps the panel identical on the wiki (where typography would
  otherwise paint its own zinc box and hang backtick quotes off inline code) and inside a
  question card.

---

## 4. Semantic State Colours

This is the one place raw Tailwind palette colours are correct — the app encodes meaning in a
small, fixed set of hue families. Keep to these families and their established shade pairings
so a colour always means the same thing.

### 4.1 The meaning map

| Meaning | Hue family | Where it appears |
|---|---|---|
| **Correct / positive / mastered / growth** | `green` (with `emerald` as a sibling) | Correct answers, mastery levels, streak grew, success flashes |
| **Incorrect / error / destructive** | `red` (→ `--destructive` for actions) | Wrong answers, delete actions, error text |
| **Warning / caution / "at risk"** | `amber` (with `yellow`/`orange` siblings) | Forgotten/decaying concepts, cautions, "due" nudges |
| **Info / neutral highlight** | `blue` | Informational callouts, neutral tips |
| **An explanation — the idea behind a concept** | `violet` (not a verdict) | A concept page's `[!idea]` card (§7.2b) |
| **A diff: added / dropped** | `green` / `red`, the correct/incorrect pairings (§4.2) | The Resources shelf's Vintage changes: a reading an edition added (*Added in* pill) or dropped (struck title, *Dropped in* pill) |
| **Reward / rare** | `amber`/gold + the rainbow **foil** gradient | Gems, L3 mastery, collected cards |
| **Pro (the paid tier)** | monochrome — `bg-foreground` / `text-background` | The **Pro** label, wherever the tier is named (`components/ProBadge.tsx`) |
| **Streak / energy** | `orange` (flame) | Streak flame & celebrations |
| **A battle's players** | `sky` / `fuchsia` (identity, not a verdict — §2.3) | Quiz Battle only: each player's tile, buzzer, answer pad and score |

### 4.2 Standard shade pairings (light / dark)

Match these so state colours have consistent contrast. Pattern: a very light tinted background
with a dark-tinted text in light mode, inverted in dark mode.

```
Correct   bg-green-50  text-green-900   dark:bg-green-950  dark:text-green-100
Incorrect bg-red-50    text-red-900     dark:bg-red-950    dark:text-red-100
Warning   bg-amber-50  text-amber-900   dark:bg-amber-950  dark:text-amber-100
Info      bg-blue-50   text-blue-900    dark:bg-blue-950   dark:text-blue-100
```

For text-only state signals use the mid shades: `text-green-600 dark:text-green-400`,
`text-amber-600 dark:text-amber-400`, `text-red-600 dark:text-red-400`.

A quiz's answer options, feedback, grade buttons and results no longer use these tints: they
are drawn in the answer-state tokens (§13.3, §13.6).

**Mastery ladder** — intensity climbs with level:

```
New        muted / neutral (no colour)
Level 1    bg-green-100 text-green-800   dark:bg-green-950/40 dark:text-green-300
Level 2    bg-green-200 text-green-800   dark:bg-green-900/60 dark:text-green-200
Level 3    bg-green-400 text-green-950   dark:bg-green-800    dark:text-green-100  (+ gold shimmer)
Forgotten  amber family (the "at risk" signal)
```

**Don't retype that table — import it.** `lib/masteryBadge.ts` is the single source
(`MASTERY_LABEL` / `MASTERY_SHORT_LABEL` / `MASTERY_TINT` / `MASTERY_TEXT` / `MASTERY_FILL`),
and `components/MasteryBadge.tsx` is the one chip every surface that lists concepts uses —
the quiz builder, the Today card, the readiness breakdown, the coverage chart, the concept
popup and detail modal, the flashcard gallery, the learning-progress modal. This table had
previously been copy-pasted into nine components and drifted into five palettes, one of
which mapped Level 1 to amber and Level 2 to blue; the same concept then read as a different
level on two screens. Add `<MasteryBadge state={…} />` to a new list rather than a tenth copy.

⚠️ **Convention — Forgotten is amber, with one exception.** Red means *incorrect / error /
destructive* (§4.1); a decayed concept is at risk, not wrong, so every mastery **badge** uses
amber. The Study Guide radial (`lib/masteryFill.ts`) still draws Forgotten red. It kept red
while it drew a second, gold ladder beside the green one, where an amber spoke would have read
as a healthy gold one; that ladder is gone, so the radial is now free to follow the badges.

⚠️ **Convention — destructive:** for *actions* (buttons, delete) use the `destructive`
token, not raw `red`. Reserve raw `red-*` for the incorrect-answer / error-text state pairings
above. The two overlap visually but the token keeps action colour themeable.

⚠️ **Convention — green vs emerald:** the codebase uses both. **Default to `green`** for the
correct/mastery signal (it's the canonical ladder colour); use `emerald` only where an
existing local cluster already does (e.g. gem economy). Don't mix them within one component.

### 4.3 The "foil" reward material

Rarity/reward gets a distinct **material**, not just a colour: a travelling rainbow gradient
border (`sky → fuchsia → gold`) applied via the padding + `mask-composite: exclude` ring trick.
Reuse the existing classes (`.flashcard-collected` + `.flashcard-sheen-*`, `.lock-foil-ring`)
rather than re-authoring the gradient. Intensity must scale with value:
subtle glint for common, a hairline at L1, static foil for L2, animated saturated foil for
L3/hero only. The material is **earned**, never applied to a whole list — a card only wears
its foil once it has been collected.

On a flashcard the foil edge is the *only* mastery readout — the card prints no level label —
so the ladder needs one distinguishable step per state, and a decayed card steps off the
rainbow into amber (§4.1). `lib/flashcardFoil.ts` is that mapping; every surface that draws a
card calls it rather than re-deriving the classes.

---

## 5. Spacing & Layout

Spacing uses the default Tailwind 4px scale. A few defaults carry most screens:

| Context | Default |
|---|---|
| Inline gap (icon ↔ label, chips) | `gap-2` (or `gap-1` for tight) |
| Related group of controls | `gap-3` |
| Stacked cards / major sections | `space-y-4` (→ `space-y-6` for looser pages) |
| List rows within a card | `space-y-2` / `space-y-3` |
| Card padding | `p-6` (via `CardHeader`/`CardContent`); `p-4` for dense cards |
| Dialog padding | `p-6` |

**Guidance**

- Prefer `gap-*` on flex/grid parents over margins on children.
- Establish a rhythm and stick to it within a view: one gap value for peers, one larger value
  between groups. Don't hand-tune every gap.
- Page content is centred with a `max-w-*` container: `max-w-4xl` for content pages,
  `max-w-2xl`/`max-w-lg` for focused flows, `max-w-md`/`max-w-sm` for dialogs. Pad the page
  gutter (`px-4`) so content never touches the viewport edge on mobile.
- Layout is responsive around **four places** (`components/nav/Places.tsx`,
  `lib/places.ts`; `docs/redesign-spec.md` §8, Phase F): Today, Learn, Practice and Apply, in
  the order of the path. At `lg` they are a rail in flow beside the content, 220px wide, with
  the exam in focus at its head (the exam switcher) and You at its foot. Below `lg` they are
  a bar fixed to the bottom of the screen. A destination is one of the four or a row inside
  one; nothing else is added to either. The rail's width is published as `--sidebar-width`
  and the bar's height as `--place-bar-height` (0 where the bar isn't drawn); a fixed overlay
  that must clear one of them reads the variable (the concept popup, the resume dock, the
  toast). Don't hard-code either.

### 5.0 The places, and one top row below `lg`

**The rail** (`PlaceRail`): each place is a 46px row with its icon and name at 16px; the
place the reader is in is filled (`bg-foreground text-background`, bold) and carries
`aria-current="page"`, the rest are plain. The rail has no sub-rows, no badges and no
collapse. With no exam to show, the app's name stands at its head over **Add an exam**.

**The bar** (`PlaceBar`): four equal columns, a 24px icon over a 13px label, a hairline
above. The place the reader is in has its icon filled and its label bold. It is hidden on a
screen that owns the bottom edge or the whole screen, each of which has its own way back
(`showsPlaceBar`): the session, a game's board, You's screens, a concept, a question or a
tool being read (their foot is **Practice this**), the flashcards and the search, a project
being worked and a workflow's page. A page's own fixed foot sits above the bar where both
are drawn (`bottom-[var(--place-bar-height,0px)]`).

**One top row** on a phone: the exam showing at the left and the profile button at the right
(`PlaceTopRow`; the button is `components/nav/ProfileButton.tsx`, the reader's character in a
44px ring, which opens You). Today and Practice draw it with their own exam; a page with a
floating search bar carries the profile button at the end of the search's line where it is a
place's own bar (Learn); a page under a place opens on its back arrow and title. Every other
page gets the app's row (`PlaceHeader`): the exam in focus and the profile button.
`drawsOwnTopRow` in `lib/places.ts` is the one place that says which route does which, and
`App.tsx` reads it; add a route there only when its page draws a top row of its own. The row
is in the page's flow and scrolls with it. There is no hamburger and no drawer.

The session is the exception: `/quiz` and `/review` have no rail, no bar and no top row but
their own, at any width (`isSessionRoute`, §13.6).

**Learn's home is the study guide of the exam in focus** (`learnTarget`): from another place
Learn returns to the page last read there; from inside Learn it goes home; from home it goes
up to Study Guides.

### 5.1 Fixed bottom action bars

Several views pin their commit action to the bottom (`Flashcards`, `Search`). The quiz setup
screen no longer does: its Start is inside the card, and the setup sheet ends in its own.
The shape:

```
fixed bottom-0 left-0 lg:left-[var(--sidebar-width)] right-0
border-t border-border bg-background/95 backdrop-blur-sm
```

The bar sits on the bottom edge at every width — nothing is parked down there any more — and
the `border-t` is not optional: without an edge, a row scrolling underneath a translucent bar
reads as a clipping bug rather than an overlay.

**Never reserve space for one with a hard-coded `pb-*`.** These bars change height with their
contents, so the guess is wrong in both directions — it clips the last row or leaves a hole.
Mount `hooks/useActionBarHeight` on the bar; it publishes the measured height as
`--action-bar-height` on the document root for as long as the bar exists. The page reads it
(`paddingBottom: calc(var(--action-bar-height) + 1.5rem)`) and so does anything else parked
in that corner — the onboarding launcher offsets by it, which is what stops it landing on top
of the bar's primary button, and so does the resume dock (`components/ResumeDock.tsx` —
the **Return to quiz** and **Return to lobby** pills), which rides above whichever is taller,
the bar or the concept popup's split pane (`--concept-split-height`). All three bars publish it — a bar
that doesn't is one the pill lands on. The variable is absent on pages with no bar, so a
`var(--action-bar-height, 0px)` fallback is safe to apply unconditionally.

---

## 6. Radius, Borders & Elevation

### 6.1 Corner radius

`--radius` is `0.5rem`; Tailwind's `rounded-lg/md/sm` derive from it. Usage is consistent by
element type — match it:

| Element | Radius |
|---|---|
| Buttons, chips, segments, pills, badges, avatars, icon buttons, rings | `rounded-full` |
| Dropdown triggers (`rounded-lg`), header tool tiles (10px), menu rows (`rounded-lg`) | see §7.0 |
| Inputs, nav items | `rounded-md` |
| **Cards & panels** | `rounded-lg` |
| Larger feature cards / sheets | `rounded-xl` |
| Modals / dialogs | `rounded-2xl` |

Pick radius by *element role* from this table rather than by eye — that's what keeps the app
coherent.

### 6.2 Borders

- One hairline token: `border` + `border-border`. Dividers use `<Separator />` or
  `border-t border-border`. Form fields use `border-input`.
- Borders and shadows are alternatives, not partners — a card gets the card shadow; a flat
  inset region gets a border. Avoid heavy `border-2` except for focus/active rings.

### 6.3 Elevation (shadows)

Elevation is quiet by design. Four levels, from the ground up:

| Level | Class | Use |
|---|---|---|
| Subtle | `shadow-sm` | Inputs, low-lift chips |
| **Card** | `shadow-[var(--shadow-card)]` | The default `Card` shadow — soft, theme-aware, dark-mode-tuned |
| Raised | `shadow-md` / `shadow-lg` | Popovers, dropdowns, hover-lifted cards |
| Overlay | `shadow-xl` / `shadow-2xl` | Modals & dialogs |

Prefer the `--shadow-card` variable for cards (it's tuned separately for dark mode) over a
raw `shadow-md`. Don't invent new shadow recipes for standard surfaces.

---

## 7. Component Patterns

Use the primitives in `quiz/src/components/ui/` (shadcn-style, CVA variants). Extend a variant
before writing a bespoke element.

### 7.0 Ink — the control style

Every pill, button, chip and dropdown follows one style, **Ink**. Its class strings live in
`components/ui/ink.ts` (dropdown triggers and menus, tool tiles, chips) and
`components/ui/buttonVariants.ts` (buttons). Four rules:

1. **Nothing is filled at rest.** A control is its words or its icon. A press or hover lays a
   light wash under it (`hover:bg-muted`). No borders on controls.
2. **What is chosen goes solid, in the pick.** A selected chip or segment, an open dropdown
   trigger, an active tool, a filter that narrows the list: all
   `bg-pick text-pick-foreground`. The pick is black on white / white on black, **inside an
   exam's scope too: no button or control wears the exam's colour**. What does is **today's
   study plan**, and nothing else: the outline of a level square whose concept is in the plan
   (on every screen that draws one: the exam page, Flashcards, the search, a concept's level,
   Tools), the edge of a concept pill in the plan, the plan's share of the syllabus bar
   (outlined, filled as it is done; the rest of the bar is the text colour), the session's bar
   and the days studied, drawn in the **tint** (`tint`, `--tint`). The tint is **the exam in
   focus's vivid hue everywhere**: `components/PlanTint.tsx` sets it on the root, so a popup
   that portals to the body has it too, and a page scoped to one exam (`examAccentStyle`, or
   the exam page's own `--tint`) sets that exam's. Only a reader with no exam sees it in the
   text colour. A screen not drawn for one exam asks `useInTodaysPlan()`
   (`hooks/useTodayConcepts.ts`) whether a concept is in the exam in focus's plan. The level
   squares' fills stay neutral. **Inside a menu the chosen row is not filled**: it keeps the
   ground and ends in the `CheckMark`, in the text colour.
3. **A dropdown is a bold label and a chevron** (`inkTrigger`, 40px, `text-base font-semibold`),
   the same on the exam strip, the filter rows and the concept popup's footer.
   **Every menu is drawn in the popup's shape** (since 2026-11-30, from the concept page's
   More menu): `INK_MENU`, the ground with a 1px edge in the line colour, as a sheet has (§14.7), and 22px corners,
   its rows parted by hairlines; `inkMenuItem` rows, 48px, 17px semibold, one text colour, a
   light wash under the pointer; a 20px icon in `INK_MENU_ICON` with no tile behind it; a
   count or setting at the end as 15px plain text (`INK_MENU_VALUE`), a second line under a
   label at 15px (`INK_MENU_DETAIL`); a group's name at 15px bold (`INK_MENU_HEADING`). An
   add button is an outlined circle (`INK_MENU_ADD`), a search field an outlined pill
   (`INK_MENU_SEARCH`), and Delete red words (`inkMenuDanger`) whose second tap changes its
   words, not its fill. No menu is drawn on `bg-popover`.
4. **The committing action is the inverted solid** (`Button` `default`, `bg-primary`) — never
   the exam colour. So colour reads as *chosen* and black/white as *do it*. The **Return to
   quiz** pill is the inverted solid too: the one filled object on a page.

An exam's header strip draws its tools as **labelled tiles** (`inkToolTile`: an 18px icon over
an 11px word — Info, Syllabus, Quiz, Project, Study Guide), solid while the panel each opens
is open (`aria-expanded`).

### 7.0a Parameters are underlined

A control that **sets a value** this screen runs on (Today's session length, a span of days) is a
*parameter*, not a way somewhere. It is drawn as the value itself, underlined (`PARAMETER` in
`components/ui/ink.ts`): no outline, no fill, no chevron. An outlined or chevroned control goes to
another place or opens more information; an underlined value is changed where it stands. Today's
`45 min` is the first (2026-12-19).

### 7.1 Buttons (`button.tsx`)

Variants: `default` (inverted solid), `destructive`, `outline`, `secondary`, `ghost`, `link`.
Sizes: `default` (h-11, 15px), `sm` (h-9), `lg` (h-12), `icon` (h-10 w-10). Every button is a
pill (`rounded-full`). `outline` and `secondary` are semibold words with no fill; `ghost` is the
same in the muted colour. All three go solid in the pick while `aria-expanded` or
`aria-pressed` is true (§7.0).

- **One `default` per view.** Secondary actions → `outline`/`secondary`; tertiary → `ghost` or
  `link`. Cancel in a dialog is `ghost`/`outline`, confirm is `default` (or `destructive`).
- Icon-only buttons use `size="icon"` and **must** carry an `aria-label`.
- Icons inside buttons are `h-4 w-4` (or `h-5 w-5` for `lg`), with `gap-2` to the label.

### 7.2 Cards (`card.tsx`)

`Card` → `CardHeader` (`CardTitle` + `CardDescription`) → `CardContent` → `CardFooter`.
This is the primary content container. `CardDescription` is `text-sm text-muted-foreground`
by default — lean on it for the supporting line under a title. Keep one clear title per card;
if you need multiple headings, you probably need multiple cards.

### 7.2a Grouped lists (`ui/ListPanel.tsx`)

When a card's whole job is to take the reader somewhere, draw it as a **row of a grouped
list** instead: `ListPanel` (since 2026-11-29 an outline on the ground, 22px corners, as
§13.1 draws a card) holding `ListRow`s, each a link or a button with a 48px tile (or, with
`icon`, a 22px icon), a title, one line under it and a **chevron**, every word in the text
colour. A row answers a press with a wash (`active:` as well as `hover:`, since a phone has no
hover) and the chevron nudges right. Rows are separated by a hairline inset to start under the
text.

- **Facts are text, not pills.** A count or a date goes in the row's `meta` line as
  14px text, joined by dots; a count that is the row's whole value is its `trailing`. A row of filled pills inside a tappable row reads as
  a panel of small controls, and hides that the whole row is the target. The one thing that
  stays a tag is a status (an exam's *Beta*), set beside the title.
- **No bars in a row.** A progress bar makes a row two objects; print the number instead.
- **One panel per group.** A list long enough to fill them takes `columns={2}` (two columns
  from `sm`); a single destination (Quiz Battle, a guide) is a one-row panel.

The exam lists on the Quiz and Study Guides tabs are the main use — `components/ExamRow.tsx`
is **the** exam row, shared by both. The exam's colour is on its logo and nowhere else on the
row; its Beta and In Development tags are outlined words, as the exam switcher draws them.

**A series is joined.** On Add an exam and Browse all exams, a fellowship's practice area (GH 101,
201, 301) is a card with its name over it and a 2px line in the text colour from each logo to the
next (`ExamCards` in `components/switcher/SeriesList.tsx`); the hairlines between its rows start
under the text, clear of the line. A credential's name is 20px bold over its cards, a series' 15px
bold, as a group's in Settings. In development is the last row of the card it follows, or a card of
its own after a series. The line says the exams belong together, not that one must be passed before the next.

### 7.2b Note cards — the Examiner's report shape

A **note card** is a tinted aside read in place: no side rule, `rounded-xl`, `p-4`, a small
semibold title in the family's dark text with its icon (`h-4 w-4`, `gap-1.5`), and the body at
reading size (`text-base text-foreground`). It never folds. Three exist, one per meaning:

| Card | Family (§4.2 pairing) | Icon | Where |
|---|---|---|---|
| **Examiner's report** | `blue` (info) | `ClipboardList` | A question's written part, after the sample answer (`ExaminerReportCard` in `components/AnswerReference.tsx`) |
| **What it is for** | text colour | `Compass` | A concept page that starts a new idea, above the definition — `> [!why] What probability is for` |
| **The idea** | `violet` | `Sparkles` | A concept page, after the bullets under the formula — `> [!idea] The idea` |
| **Trap** | `amber` (caution) | `AlertTriangle` | A concept page, beside the formula or inside an example's answer — `> [!trap] <the slip>` |

The two vault cards are callout types drawn by `components/MarkdownCallout.tsx` (`card: true` on
the style), so they work on every markdown surface and in Obsidian (as plain callouts). A card is
for the one thing on the page the reader must not miss; anything that can wait — worked answers,
the closing *Exam traps* list — stays a folding callout. Don't add a fourth card without a meaning
that none of these carries.

### 7.2c Info popups (`ui/InfoSheet.tsx`)

A popup that reads out **what something is** — a question's Info, the quiz builder's bank
info, Fact Check, *Where you're losing marks*, the level popup, Learning Progress, the
keyboard shortcuts — is an **info popup**, built from `InfoSheet` and modelled on the study
guide's sitting panel (`ExamSittingInfoButton`):

- **The redesign's popup** (§13.5): the ground colour, a 1.5px edge in the text colour, 22px
  corners, the page behind dimmed with no blur; a sheet from the foot of the screen below
  `sm`. `InfoSheet` draws that shape itself and leaves Escape to its caller, because several
  of these hand the key to a dialog opened over them. Its grouped lists (`GroupedList`) are
  outlines in the line colour with hairlines between rows.
- **A header** leads (`InfoBanner`): a tile (the exam logo, a verdict mark), a small line
  naming what the title belongs to, the title, and close (`INFO_CLOSE`, a 44px target). Under
  it, a **stat strip** (`Stat`) of the two to four figures that matter, outlined. Nothing is
  tinted and no figure takes the exam's colour; the one hue is Fact Check's verdict. A
  figure that isn't known is left out, never estimated: the strip has fewer columns.
- **Rows** below, in grouped lists: a link or button row is `GROUP_ACTION_ROW` with a
  `RowTile` (a bare 20px icon with no tile behind it, as a menu row draws one — the lists are
  already outlines, and a box inside them was a third) or a `PublisherChip` (initials, which
  keep their outline), and a `RowChevron`; a fact is a `GroupRow`. A Fact Check row's verdict
  is the `CheckMark` in its tone's colour (§10.1), or the verdict's own icon when it isn't a
  check. A group gets a
  label only when it has a neighbour to be told apart from.
- **Fine print** last (`InfoFinePrint`): an id, a link to the file, a secondary action.
- **No captions.** A heading over a list that says what the list plainly is, a line repeating
  a figure the banner shows, an explanation of what a row does when tapped — cut them
  (`docs/visual-noise-review.md`).

### 7.3 Badges & chips (`badge.tsx`)

`rounded-full`, `text-xs font-semibold`. Variants: `default`, `secondary`, `destructive`,
`outline`. Use for status/counts/labels — not as buttons. State badges (mastery, difficulty)
use the §4 semantic families. `TopicBadge`/`StreakBadge`/`LevelBadge`/`MasteryBadge`
(§4.2) / `QuestionAttemptBadge` are the domain-specific wrappers — reuse them rather than
restyling a raw badge.

**The Pro label** (`components/ProBadge.tsx`) is the one exception to the semantic palette,
and deliberately so: the paid tier is marked in pure monochrome — `bg-foreground` over
`text-background`, `font-extrabold`, `tracking-wide` — so it reads white-on-black
in the light theme and black-on-white in the dark one. It carries no hue because every hue
in §4.1 already means something else, and a tier mark that borrowed amber would read as a
reward. Every surface that names the tier renders this component: the account chip, the
Settings card, the Upgrade header, and any feature the tier gates (the Dashboard's *Today's
Study Plan*, the locked *Custom Study Plan* overlays, the Learning Progress panel, the quiz
builder's plan row, a Pro-only cosmetic in the Gem Shop). Never write the word in a hand-rolled
span — a Pro label that isn't this component is a bug.

### 7.3a Segmented controls (`ui/SegmentedControl.tsx`)

A small row of mutually exclusive choices — "SOA / CAS", "Today's Plan / By Topic / Mock
Exam", a question count. **Always this component**, never a hand-rolled row of buttons:
four of those had accumulated in two different shapes, none announcing itself as a group.

```
Group:     flex gap-1 (no tray)                                  role="radiogroup" + aria-label
Option:    h-9 (sm) / h-10 (md) rounded-full, words at rest     role="radio" + aria-checked
Selected:  bg-pick text-pick-foreground font-semibold
```

`tray` is the other shape: a grey track with a raised thumb that slides to the choice, every
option the same width. Use it for a switch over the figures below it (Analytics' days), where a
solid pick would outweigh them.

Two rules the component enforces for you:

- **The selected option is the pick, never `bg-primary`** (§7.0). Outside an exam the pick
  looks like the primary fill, but it is a different token: inside an exam it is the exam's
  colour, and it never takes the committing action's place.
- **Roving tabindex + arrow keys.** One tab stop for the group, arrows move within it and
  wrap. `role="radio"` also earns the `select` cue from the delegated sound listener, which
  is the right cue for "picked one of several" (`docs/sound-design.md`).

### 7.4 Inputs & forms (`input.tsx`, `label.tsx`)

`h-10 rounded-md border border-input bg-background`. Always pair with a `<Label>`. Note the
input text is `text-base` (prevents iOS zoom-on-focus) — keep it. Disabled state is
`opacity-50 cursor-not-allowed`. Errors: `border-destructive` + `text-destructive` helper text.

### 7.5 Progress & gauges

`Progress`, `ProgressBar`, `RadialGauge`, `MiniReadiness Ring` — reuse these for any
"X of Y / percent" display so progress reads consistently. Tracks use `bg-muted`; fills use
the semantic colour for what's being measured (green for mastery/readiness).

`NavProgressBar` is the `h-1` black bar (white in dark mode) that sits directly above **every** Previous / Next
footer (concept popup, flashcard study view, concept detail modal, math-focus overlay,
recent-mistakes modal, the exam-PDF reader), showing how far through the sequence the
current item is. Any new surface with that footer shape gets it too — it's the position
read that survives focus mode, where the "N of M" label is stripped.

**Scrubbing.** Given an `onScrub` handler, that bar is also the *control* for its sequence:
press anywhere to jump there, drag to run through, arrow / Page / Home / End from the
keyboard — a video timeline, with the position maths in `lib/navScrub.ts`. The rules:

- **Only bars whose fill is a position in a sequence get a handler.** A bar measuring
  something the learner *earned* — mastery, XP, exam readiness, quest progress — stays a
  readout, because there is nowhere to drag to. Without `onScrub` the component renders
  exactly as before, `role="progressbar"`, untouched and unfocusable.
- **The row is 24px even though the bar is 4px.** The visible hairline is not a target
  anyone can hit with a thumb; the grabbable row around it is, and the bar grows to `h-1.5`
  on hover and `h-2` under a drag so it's clear which one you have hold of.
- **A bubble names the destination.** A fill alone can't answer "which page is this" on
  anything long, so the drag (and, on a mouse, the hover) floats the position it would land
  on, clamped inside both edges.
- **Scrubbing is silent** — see `docs/sound-design.md`. The Previous / Next buttons make a
  page flick; a drag past 200 of them would machine-gun it.
- **`onScrub` fires live**, so the surface moves under the finger. A surface whose item is
  expensive to show lags that work behind the position itself rather than making the bar
  wait — `PdfViewerPanel` renders the page 60ms behind the one being scrubbed to, the same
  shape as its zoom / renderZoom split.

**Chapters.** Given `segments` — the positions where the sequence's named stretches begin —
the bar is cut into them the way a video's timeline is: one piece of track per stretch, a
2px gap between, and the stretch's name above the position in the bubble. The exam-PDF
reader passes the document's own bookmarks (`lib/pdfChapters.ts`), which is what turns a
72-page examiner's report into a visible list of its questions. The rules:

- **Only a real structure gets segments.** The marks come from the source — a PDF's
  outline, a paper's questions — never from cutting the sequence into even pieces to make
  the bar look busy. A document with no bookmarks has no chapters and keeps the plain bar;
  invented ones would read as the paper's real shape.
- **The maths is `navSegments`** in `lib/navScrub.ts`: it sorts, clamps and de-duplicates
  whatever the source gave, makes the run before the first mark an unnamed stretch of its
  own, and returns `[]` — a plain bar — when the marks say nothing (one stretch covering
  everything) or so many that the bar would be a hatched strip (`MAX_NAV_SEGMENTS`).
- **The fill still reads straight across.** Each stretch fills by how far into it the
  position is, which lands the fill's edge exactly where an unsegmented bar would put it.
- **The chapter is part of the position**, so it goes in `aria-valuetext` too ("Page 212 of
  423, Question 14") rather than being a purely visual cue.
**The syllabus's chapters.** The concept popup's bar — the one above its Previous / Next
footer, which walks an exam page's concepts — is cut by **learning objective** when the walk
came from an exam page (`lib/syllabusChapters.ts`, fed through `useConceptPopup`'s
`objectives`). Reading a syllabus in the popup is forty-odd concepts of stepping, and the
segments are what say *where*: these eight are General Probability, the next twenty are
Univariate Random Variables. The bubble names the objective above the concept.

A stop's objective is the `[!example]` callout it is written inside — nothing is inferred.
The walk steps through *mentions* in document order, so the index is keyed that way too
(`byOccurrence`): keying by where a concept is first introduced would flip the label back
and forth every time a later objective re-used an earlier concept, cutting one chapter into
five. A walk of concepts rather than mentions (the study-plan filter) falls back to the
objective that introduces each one. Concepts the page mentions outside every callout (the
prerequisite line, the reading list) belong to none, and their stretch stays unnamed rather
than being folded into the objective above them. A walk with no syllabus behind it — the
dashboard, a search result — gets the plain bar.

### 7.6 Empty, loading & error states

- **Loading a page:** `PageLoading` / `LoadingMark` (`components/LoadingMark.tsx`): six cells
  of a development triangle, each diagonal pulsing in turn, no words. It fades in after 300ms,
  so a short wait shows nothing. Every route fallback (`WikiFallback`) and the quiz's wait for
  its questions use it.
- **Loading the app (first visit):** the name over one of ten pictures in `index.html` (`#boot`),
  plain HTML and SVG drawn before any bundle: a development triangle, a Galton board, payments
  discounted to a present value, a life table, a least-squares line, a bond balanced at its
  duration, a simulation, a Venn diagram, on-level premium and credibility. The triangle comes first,
  then the next one each time a picture has been seen (localStorage
  `actuarial-notes-boot-picture`). They share one footprint, so the name never moves. Each has
  seven parts and fills **one part per boot step that has really happened** (page, styles, app code, started, session, drawn, first page ready — the later
  steps reported through `bootStep` in `components/BootDone.tsx`), then the
  picture's answer (the *Ult* column, the curve, the stack, the line) goes green and it
  lifts. A new picture is one more entry in `pictures`: draw it 268 × 182 with
  `part()`, black, white and grey until the end, move only opacity and transforms where you can
  (the app's code is loading on the same thread), get the method right, and finish within `HOLD`. Never advance it on a timer: a step it can't measure fills when it ends.
- **Loading inside a control:** `Loader2` spinner with `animate-spin`, `h-4 w-4`, beside muted
  text (`text-sm text-muted-foreground`).
- **Empty:** centered icon in a soft `bg-primary/10 rounded-2xl` tile + short heading +
  one muted explanatory line + a single primary action (see the Dashboard welcome/empty cards).
- **Error:** route-level `ErrorBoundary` for crashes; inline errors use `text-destructive`.

---

## 8. Overlays: Modals, Popovers & Layering

### 8.1 Modal / dialog anatomy

Standard scrim + panel:

```
Scrim:  fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm
Panel:  relative bg-card rounded-2xl shadow-2xl w-full max-w-sm p-6 flex flex-col gap-4
Close:  absolute top-4 right-4 text-muted-foreground hover:text-foreground  (aria-label="Dismiss")
```

⚠️ **Convention — scrim:** use `bg-black/50 backdrop-blur-sm` as the default modal backdrop
(the most common in the app). Reserve heavier `bg-black/70`+ for immersive/ceremony overlays.
Dialogs must be dismissible (close button + backdrop click + `Esc`), trap focus, and restore
focus on close.

### 8.2 The z-index layer map

The codebase has accumulated many arbitrary `z-[NN]` values (44–130). To stop the sprawl, place
new overlays on this ladder and comment the intent rather than picking a free number:

| Band | Range | Layer |
|---|---|---|
| Base | `z-0`–`z-20` | In-flow raised bits (sticky headers, floating search, nav) |
| Chrome | `z-40`–`z-50` | Sidebar, mobile header, standard modals/scrims |
| Popup stack | `z-[55]`–`z-[70]` | Concept popup (56 in focus mode), image gallery (57), action menus |
| Onboarding | `z-[72]` | Tour spotlight (must sit above the popup stack) |
| Ceremony | `z-[120]`+ | Full-screen celebrations that must cover everything |
| Over a ceremony | `z-[130]` | The concept modals and record sheets a collect dialog can open over itself |
| PDF reader | `z-[135]` | The one exam-PDF reader — opened from any of the above, so it clears all of them |

Keep a portalled element and the thing it visually sits *above* only a few steps apart, and
leave a comment (as the existing code does) explaining what a non-obvious value is clearing.

### 8.3 A z-index is only worth what its stacking context allows

⚠️ **Convention — portal every shared overlay.** A `z-index` orders an element against its
*siblings* inside the nearest stacking context; it says nothing about where that context sits.
An overlay rendered as a descendant of a positioned, z-indexed panel is therefore pinned to
that panel's layer no matter how high its own number is. The hosts that do this:

| Host | Layer |
|---|---|
| Concept popup (`.concept-popup-aside`) | `z-40`, `z-index: 56` in focus mode |
| Add-flashcards sheet (`pages/Flashcards.tsx`) | `z-[64]` |
| Collect dialog (`CollectConceptModal`) | `z-[120]` |
| Fact Check sheet, question-info panel, record modals | `z-[130]` |
| Exams popout, sidebar drawer, mistakes review | `z-[50]`–`z-[60]` |

A modal opened from one of those and left in place opens *behind* whatever paints above the
host — the floating search bar (`z-50`), a sibling panel — which reads as a
half-drawn or clipped panel rather than as a layering bug. A **transformed** ancestor is worse:
the flashcard's swipe/flip `transform` is never `none`, so it both creates a stacking context
*and* makes `position: fixed` resolve against the card, and the overlay lands glued to it
instead of covering the screen.

The one fix for both is to render the overlay into the body:

```tsx
import { OverlayPortal } from '@/components/ui/OverlayPortal'

return (
  <OverlayPortal>
    <div className="fixed inset-0 z-[70] …">…</div>
  </OverlayPortal>
)
```

React context and event bubbling follow the React tree, so nothing else about the host changes.
Any overlay that can be opened from more than one surface goes through this — the list is
pinned by `components/ui/OverlayPortal.test.ts`, which also checks each one still clears the
hosts that open it. Add new shared overlays to that list.

Two consequences worth remembering:

- **Scrims must cover what they dim.** The floating-search backdrop sits at `z-[44]` rather
  than `z-40` because at `z-40` it tied with the concept popup and left it bright under a
  dropdown that overlapped it.
- **One layer owns the keyboard.** `Esc` and the arrow keys are bound on `window` by several
  overlays at once. The topmost one owns them: `ConceptPopup` returns early while its gallery
  is open, so `Esc` closes the gallery only, and `←`/`→` step figures rather than stepping a
  figure *and* a concept at the same time.

---

## 9. Motion & Animation

Motion is defined as named keyframes in `index.css` and triggered by adding a class. Principles:

- **Purposeful & brief.** UI feedback lands in ~120–320ms; celebration moments in ~400–700ms.
  Anything that **travels** (a page, a sheet, a popup, a pill's fill, a list row, a bar's fill, a
  count, a chevron) runs on the **smear cut**, `var(--paper-ease)`: it eases off its place,
  skips the middle of the journey in one frame, and eases into its new place. It is generated
  by `lib/motion.ts` (`SMEAR_EASING` for `element.animate`, `smearAt` for a value a script
  steps), written into `index.css` as a `linear()` easing (a test holds the two together), and
  is Tailwind's default transition curve (`ease-paper` where a class names one). A browser
  without `linear()` falls back to `cubic-bezier(0.25, 0.6, 0.3, 1)`. Four kinds of motion
  keep their own curves: a **fold** (§9.2, "Fold open, fold shut"), whose height pushes the
  rest of the page, so the cut's skipped middle was a jump of up to two thousand pixels in one
  frame, and which runs on that fallback curve; celebration pops (`cubic-bezier(0.34, 1.56, 0.64, 1)`), loops
  (pulses, breathing, confetti) and anything continuing a finger's speed (a sheet let go, a
  card thrown on a board, a gallery pan), along with the press under a finger, which has to
  answer at once.
- **Transitions for the mundane** (`transition-colors` on hover/active, position transitions
  on the popup); **keyframe animations for events** (collect, level-up, streak, gem, ceremony).
- **`prefers-reduced-motion` is mandatory.** Every decorative/looping animation must have an
  `@media (prefers-reduced-motion: reduce)` fallback that disables or degrades it to a plain
  fade — follow the pattern already used throughout `index.css`. Never gate essential feedback
  (that a card *was* collected) purely on motion; keep a static end state.
- **Reuse existing keyframes.** The foil-shift, pop-in, pulse-ring, and bloom animations are
  parameterized via CSS variables — extend those before adding new ones.

### 9.1 Paper on a desk — how the app moves between states

Every page is a sheet of paper and the app is the desk it lies on. Nothing cuts: a change of
state is a sheet moving, and *which way* it moves says what kind of change it was.

| Move | When | What it looks like |
|---|---|---|
| `next` / `prev` | a tab switch | the desk slides: the tab to the right (or left) comes in beside the one going, both sheets moving together over a strip of desk |
| `push` | a link deeper into a tab (Study Guides → an exam, the quiz builder → a quiz → its review), or a screen deeper on one page (the Quiz tab's exam list → one exam's builder, Quiz Battle's way in → its lobby or a setup → a battle) | a new sheet is laid over from the right, with a shadowed edge; the one it covers slips a little left and shades |
| `pop` | Back, or a link *up* the tab (the review's "back to the builder"), or a page's own back arrow out of a deeper screen | the top sheet is swiped off to the right, uncovering the one it lay on |
| `open` / `shut` | Study Guides → an exam's page, or Practice → its Quiz screen, and back | nothing moves sideways: the cover the two share grows down to its new height with the page at its foot, or folds back up |
| `turn` / `return` | a quiz's Next / Back | the answered question slides off the pile, tipping a little as a pushed page does, and the next rises into place; Back slides it back on |
| *(dialog)* | a modal opening | the room dims and the sheet settles into place from a little below — the arrival only, never a held exit |

The tabs lie left to right in the order the sidebar lists them, so the direction is the same
whichever way the reader gets there: Back from the Quiz tab to the Dashboard slides the
Dashboard in from the left, exactly as clicking it would.

The browser's View Transitions API does the drawing. The app supplies two things:

- **The move.** `lib/viewTransition.ts` decides it — `paperMove` from the two paths and how
  the history moved, `deskPlace` being the tab/depth table a new route is added to — and
  `startViewTransition` writes it to `data-paper` on the root. `components/PaperRouter.tsx`
  is `BrowserRouter` with its history listener wrapped, so *every* navigation — a link, a
  `navigate()`, the browser's Back — is drawn with no opt-in. A redirect (`REPLACE`) and a
  change of query or hash alone are not moves and land at once. A page that changes *screen*
  without changing address — the Quiz tab's exam list and one exam's builder are both `/`,
  Quiz Battle's screens all `/battle` — names the move itself with `moveScreen` (`push`
  deeper, `pop` back out), and sets where the new screen is scrolled to in a layout effect
  so it is in place before the picture is taken: a new screen opens at its top, and a list
  comes back where it was left. A page's own run of sheets (the quiz) uses the same helper
  with `turn`/`return` and marks its sheet `.paper-sheet`. A move asked for while another's
  update is running — a page changing screen as it mounts — lands in that move's picture
  rather than starting one of its own.
- **The pictures.** `index.css` ("Paper on a desk") animates the two snapshots per move.
  The sidebar rail and the phone header are lifted out and held still above the sheets, and
  each page sheet is cut to `<main>`'s width (`--paper-inset`) so it carries its own edge and
  shadow. Behind the pictures is the page's own colour (`--background`), and two sheets
  sliding side by side touch: no second colour ever shows between or beside them.

Rules to keep — the first three are what make it read as *one* motion rather than several:

- **One curve, one pace: the smear cut.** Every move — page, question, dialog — runs on
  `--paper-ease` over `--paper-duration` (400ms). The curve ramps the sheet off its place to
  20% of the way at 40% of the time, cuts to 78% in a single frame, and ramps it into place
  over the remaining 60%, so it is still visibly arriving when the real page takes over. The
  ramps are `cubic-bezier(0.6, 0, 1, 0.6)` and `cubic-bezier(0, 0.6, 0.35, 1)`; change them,
  or the cut, in `lib/motion.ts` and paste its `SMEAR_LINEAR` into `index.css` (the test says
  when the two disagree). Don't add a second curve for a new move.
- **The last frame is the page.** Every move ends with the arriving sheet exactly where the
  page lies — no leftover transform, scale or opacity — so the hand-off from the picture to
  the live page is invisible. A keyframe that ends anywhere else is a snap.
- **Everything on a sheet travels with its sheet.** Nothing on a page gets a
  `view-transition-name` of its own: an object lifted out flies on its own path while its
  sheet slides the other way, and two motions at once read as neither. The exam cards on the
  Quiz and Study Guides tabs used to be carried between the tabs this way; they now ride
  their sheets. Only the chrome is named (`paper-rail`, `paper-bar`, and `paper-resume` —
  the resume dock, which belongs to no page; the quiz and battle-queue pills share it so the
  name is carried by one element), and a within-page
  sheet only while its own turn runs (`.paper-sheet` behind `data-paper="turn"`).
  `e2e/view-transitions.spec.ts` sweeps the tab pages for anything else — two live
  elements sharing a name also abort the whole transition, and nothing on screen says so.
- **Nothing may hold the click up.** From the click until the new page has rendered, the
  browser holds the old picture on screen, so every millisecond there reads as the app
  freezing *before* it moves. A lazy page must render synchronously on the transition's first
  frame — lazy routes are `lazyRoute` (`lib/lazyRoute.ts`; a plain `React.lazy` suspends once
  even with its chunk loaded, and would slide in a spinner) — and its chunk should already be
  here: `PaperRouter` warms a route's chunk as the pointer reaches a link to it, and
  `WarmStudyGuides` in `App.tsx` fetches the Study Guides chunk once the app is idle.
  A surface whose data is bundled seeds its state synchronously rather than in an effect.
- **Dialogs animate in, never out**, and with the individual `translate`/`scale` properties
  and a `backwards` fill: a panel centred with Tailwind's translate utilities keeps its
  centring, and a landed panel carries no transform to capture a fixed menu inside it (§8.3).
  Add `paper-scrim` to a new dialog's full-screen root, at the *end* of the className (the
  overlay tests read the root by its leading `fixed inset-0`).
- **Reduced motion means no transition**, decided in JS (`canTransition`) before one starts;
  the CSS backstop only covers one already running when the preference changes.

---

### 9.2 Fluid in place — the moves inside a page

The page moves of §9.1 have small counterparts inside a page. Each is one shared piece; reach
for it before writing a new animation. All of them do nothing for a reader who asked for less
motion.

| Move | What it is | How to get it |
|---|---|---|
| **The pick slides** | When the chosen one of a set changes, its fill travels from the old choice to the new one. | Nothing: `components/PickSlide.tsx` (mounted once in `App`) reads `aria-current` / `aria-selected` / `aria-checked` / `aria-pressed`, so the rail, tabs, segmented switches and radio rows all have it. Opt a set out with `data-pick-slide="none"`. Rules in `lib/pickSlide.ts`. |
| **A press answers at once** | A control gives a little under the finger (`scale: 0.975`). | Nothing: a global rule in `index.css` for buttons, links, tabs and radios. Mark a subtree `data-press="none"` where a control is dragged (the boards). |
| **Fold open, fold shut** | Content unfolds as it appears and folds before it goes. | `<Fold open={…}>` (`components/ui/Fold.tsx`) around what opens, and the same chevron turned, never swapped for another. It measures the content, moves only the part on screen (180–340ms by distance, `lib/fold.ts`), turns round from where it is when pressed half way, and unmounts what is shut. Keep the space above and below the content as padding **inside** the fold: a `gap` or `space-y` on its parent arrives all at once. In a list with one row open at a time, pass the press to `holdInPlace` (`lib/scrollAnchor.ts`) so the row stays under the finger while the one above it shuts. |
| **Numbers count** | A figure counts to its new value. | `components/AnimatedNumber.tsx` (`lib/countTween.ts`), inside `tabular-nums`. A bar's fill takes `.bar-fill`. |
| **A list rearranges** | After a filter, a search or a tab, the items that stay slide to their new places on the smear cut and new ones fade in. Every list a reader narrows does it: the one search and Practice's, the Resources shelf, an exam's readings, the Store, the Tools screen, Data Sources and All exams. | `hooks/useFlipList.ts` on the list, given a signature that changes with the filter (not with a row being opened), and `data-flip="<key>"` on each item, unique within the list (`lib/flipList.ts`). A section's heading can carry one too, so it moves with its rows; never put one on an item's ancestor, or it moves twice. |
| **A sheet has weight** | A sheet let go keeps the speed it was thrown at, a resize carries a little further, and a pull past its tallest gives and springs back. | Nothing: `hooks/useDragToClose.ts` over `lib/sheetDrag.ts` (`settleMs`, `coastHeight`, `rubberBand`). |
| **The search grows out of its button** | On a phone, the magnifier in the top row widens into the search's field while the results rise from the foot of the screen; closing runs it backwards. On a wide screen, or with the header scrolled away, the search settles in as a dialog does. | Nothing: `SearchOverlay` in `App.tsx` over `lib/searchGrow.ts`, drawn in `index.css`. Something new pinned to the search's screen takes `.search-rise`, so it comes up with the results. |
| **A swipe moves the desk** | On a phone, a sideways swipe on a page with the place bar goes to the place beside it; in a quiz it turns the question (forward only once answered, never to finish). | `components/SwipeNav.tsx` over `lib/swipeNav.ts`. It reads the swipe when the finger lifts and then draws the ordinary move; the page does not follow the finger. Anything that uses a sideways drag itself is left alone, and `data-no-swipe` opts a subtree out. |
| **Something new at the foot** | The button that follows Check settles in from just below. | `.rise-in`. |
| **What loads late arrives** | A page is never ready in one piece: the session is built, the subscription is read, a lazy card lands. Each piece that comes after the page was drawn fades and rises into place in its own turn, top to bottom, 70 ms apart (held back at most 420 ms; nothing off screen waits). What is there as a page slides in rides its sheet instead; the app's first draw, after the start-up screen, has no sheet to ride and arrives the same way. Today, Practice and Apply use it: a place card's lower half (the last quiz, the flashcard squares, recent tools, the attempt in progress) carries it in `PlaceCard`. | `data-arrive` on the element, or `data-arrive="cascade"` on a frame: the frame fades and each child rises, whenever it is added, so a placeholder swapped for its card arrives. `components/ArriveIn.tsx` (mounted once in `App`) over `lib/arrive.ts`. An empty placeholder takes no turn. |

Routes are also warmed for the links on screen once a page is idle (`PaperRouter`), since a
phone has no pointer over a link before the tap.

## 10. Iconography

- **lucide-react** is the single icon set. Don't mix in other icon libraries or inline SVGs
  for standard glyphs.
- Sizes: `h-4 w-4` inline with text / in buttons; `h-5 w-5` in nav and standalone controls;
  `h-7 w-7`+ only for feature/empty-state tiles. Keep an icon and its label vertically centered
  with `gap-2`.
- Icons inherit `currentColor` — colour them via text tokens (`text-muted-foreground`,
  `text-primary`, semantic state colours), not fills.
- Decorative icons get `aria-hidden`; an icon that *is* the control needs an `aria-label`.

### 10.1 The checkmark

The one exception to "lucide only": a check is not decoration, it is a verdict — *this is
done*, or *this is picked* — and the app draws exactly one of them, `components/CheckMark.tsx`.
It is a **filled disc with the tick cut out of it**, not lucide's `Check` / `CheckCircle2`
(whose tick is a drawn stroke). The tick is genuinely void: the disc and the tick's outline
are one path filled even-odd, so whatever the mark sits on shows through it. It is geometry,
not a mask: a mask image is rasterised at the mark's small size in Safari and blurs when
scaled (the results' level-up tick, zoomed in, read as a smudge). That is what lets the same mark ride a card, a tinted
row, a pill or an overhung corner without carrying a background of its own — and it is why
the old "green circle, white tick" pattern is gone, since a white tick is only invisible
against one surface.

- **Colour** comes from `currentColor`. Inside an exam's scope (an ancestor spreads
  `examAccentStyle`) it defaults to that exam's `--exam-accent-vivid`, so a topic picked in
  the quiz setup sheet or a step done in an exam's kit is the exam's colour; outside any exam
  it defaults to the `green-500` of §4.1. A pass/fail verdict that sits beside a red cross
  pins its own green. Override only
  where the mark belongs to something that already owns a colour — the streak badge's check
  is orange because it marks the flame, not a finished plan.
- **Sizes** follow §10: `h-3.5 w-3.5` in a chip, `h-4 w-4` in a row, `h-5 w-5` in a group
  header, `h-7 w-7` on a card corner.
- **Corners** use `CompletionCornerBadge`, which is the same mark at the sizes
  `TodayQuizCornerBadge` counts at — so a count and a check occupy one corner at one weight,
  and a countdown ends in a mark rather than in nothing. Its `ring-2 ring-background` sits on
  the wrapper, never on the mark, or the ring would fill the tick back in.
- A check is **decorative by default** (`aria-hidden`); pass `label` where the mark is the
  only thing saying the state.

---

## 11. Accessibility Baseline

- **Contrast:** the semantic shade pairings in §4.2 are chosen for contrast in both modes; the
  scheme is high-contrast by construction — don't defeat it with hard-coded colours.
- **Focus:** keep the standard `focus-visible` ring on every interactive element.
- **Keyboard:** all actions reachable and operable by keyboard; dialogs trap and restore focus;
  `Esc` closes overlays. There's a `KeyboardShortcutsHelp` surface — register new shortcuts
  there.
- **Labels:** icon-only controls need `aria-label`; form controls need a `<Label>`; live
  regions for async status (`aria-live`) where a spinner alone isn't enough.
- **Motion & touch:** honour reduced-motion (§9); mobile tap targets ≥ 40px (the `h-10`
  control height and `size="icon"` already satisfy this).

---

## 12. Quick Checklist for New UI

Before shipping a screen or component, confirm:

- [ ] Uses semantic tokens for surface/text/border — no `bg-white`, no hard-coded hex.
- [ ] Exactly one primary (`default`) action; the rest are lower-emphasis.
- [ ] Body is `text-sm`; supporting text is `text-xs`/`text-muted-foreground`; hierarchy comes
      from weight + muting, not many sizes.
- [ ] Colour appears only for real signals (§4) or the single primary action.
- [ ] Radius matches the element's role (§6.1); elevation uses a standard level (§6.3).
- [ ] Reuses a `components/ui` primitive / existing domain component before anything bespoke.
- [ ] Overlays use the standard scrim and sit correctly on the z-index ladder (§8.2).
- [ ] An overlay that more than one surface can open is wrapped in `OverlayPortal` (§8.3).
- [ ] Any animation is purposeful and has a reduced-motion fallback.
- [ ] Nothing on a page carries a `view-transition-name` of its own — it rides its sheet (§9.1).
- [ ] Icons are lucide, sized 4/5, coloured via `currentColor`, labelled where interactive.
- [ ] Works in light **and** dark, and separates by surface (`bg-card`/`bg-muted`) before
      reaching for a `border`.
- [ ] `npm run build` (strict TS) and `npm run lint` pass — no unused imports.
- [ ] On a redesigned screen (§13): one ground, outlined cards, one filled button, no grey
      text standing in for design, levels as `LevelSquare`, hue only for an answer state.

---

## 13. The redesign's base

`docs/redesign-spec.md` (roadmap X11) redraws the app screen by screen in high-contrast black
and white. Its shared pieces were built first (Phase A, 2026-11-23) and are what every
redesigned screen is made of. **Sections 1 to 12 describe the screens not yet redesigned; on a
redesigned screen this section wins where the two differ** (an outlined card where §2.2 says a
card needs no outline, an outlined control where §7.0 says a control has no border). Don't mix
the two on one screen. `/design/base` on the dev server (`pages/DesignBase.tsx`, never in a
production build) shows every piece in both themes. Today (`pages/Dashboard.tsx`,
`components/today/`) and its Syllabus and Analytics overlays are the first screens built from
them; the session (the quiz's question screen and its results, §13.6) is the second.

### 13.1 A grey ground, filled cards, and paper

Since 2026-12-29 (roadmap X20, D64) every screen is drawn the way Today and Workflows are: a
grey ground with filled cards on it. A screen that is read is **paper**: white, with outlined
cards. Text is black on both (white in the dark theme), at full contrast.

| Role | Token / class | Rule |
|---|---|---|
| Ground | `--ground`, `bg-ground` (`GROUND`) | A step off white in light (95%), black in dark |
| Text and icons | `text-foreground` | One text colour. Hierarchy is size and weight, never `text-muted-foreground` |
| Line | `border-border` | The one neutral: hairlines, empty tracks, the outline of anything not selected |
| Card | `OutlineCard` / `OUTLINE_CARD` | `.surface-card`: filled with `--surface` (`--card`) and lifted by `--shadow-card`, no outline, 22px corners. Rows inside are parted by hairlines (`OUTLINE_ROW_RULE`). The name is from when it was an outline, and on paper it still is one |
| Tile | `OutlineTile` / `OUTLINE_TILE` | The same at 18px corners. One that is a link or button adds `OUTLINE_TILE_PRESSABLE` (`.surface-press`): more lift under the pointer |
| Grouped list | `ListPanel` | The same surface |
| Paper | `.on-paper` on the screen's root | White in light, black in dark. Every card inside is a 1px outline again with no fill and no shadow, so an answer's green or red edge reads. A question and its feedback (`/quiz`, a sprint), a concept, a resource and a question's page (`WikiLayout`), the concept popup and the PDF reader. A formula sheet is a list to tick through and a tool's page is a form, so both are on the ground |
| Locked Pro feature | `PRO_LOCKED_EDGE` | A Pro feature drawn for a reader without Pro (Pace my plan, the Analytics tile and panel, Use spreadsheet, the estimated grade's row, a Pro cosmetic's Upgrade to buy) dashes its outline, beside the lock and the Pro tag. A row in a menu or a filled button has no outline to dash and keeps the Pro tag alone |

- **A card's surface is three variables** (`--surface`, `--surface-edge`, `--surface-shadow`,
  `index.css`), which `.on-paper` changes. So a component never asks which kind of screen it is
  on: it uses `OUTLINE_CARD` and gets the right one. `.surface-card` is in the components layer,
  so a caller's own `bg-*`, `border-*` or `shadow-*` class still wins. A picked tile adds
  `border-foreground` as before.
- **`bg-ground` inside a card is a well.** It is grey on the white card: right for a box inside
  a card, wrong for something that should match the card (leave the background off there).
- **The colours that must be seen on the ground are checked against the grey**
  (`answerState.test.ts`): the answer colours at 4.5:1 and Level 1's shade at 3:1.
- **A new screen is filled unless it is read.** Reading is a concept's text or a question. A
  list, a form, results and Analytics are filled.

All in `components/ui/OutlineCard.tsx`. The exam's hue appears on its `ExamLogo`, on a place's
cover and on icon tiles (§14.7). Two cards are tinted. The Quiz screen's setup card (`QuizCard`) wears, on a
wide screen, a pale wash of the exam's colour (`--exam-accent-vivid` mixed into the ground, 10% in light and 30% in
dark; the maintainer's request, 2026-12-29); its controls stay black and white. On a phone the cover above it
has the colour and the card is filled like every other (§14.7). A Sprints card wears a pale wash of its learning
objective's colour (`--sprint-0` to `--sprint-5`, `docs/sprints.md`; the maintainer's request, 2026-12-28).

### 13.2 Concept levels: the level square

A concept's level is a small rounded square in neutral shades, `components/LevelSquare.tsx`
over `lib/levelSquare.ts`:

| State | Square |
|---|---|
| New | empty, 1.5px outline in the line colour |
| Level 1 | `bg-level-1`, the grey nearer the ground |
| Level 2 | `bg-level-2`, the grey nearer the text |
| Level 3 | the text colour, solid |
| Forgotten | empty, dashed outline in the text colour |
| In today's study plan | the same square with a 2px outline in the tint (the exam in focus's colour, or the page's exam), 2px off it (`today`) |

`LevelSquares` draws a row of them as one image with one sentence for a screen reader
(`levelSquaresSummary`); `LevelSquareKey` is the key. Sizes are `xs` (10px, inside a pill),
`sm` (14px) and `md` (20px). The squares carry no hue because green now means a correct
answer. `MasteryBadge` and the green ladder of §4.2 stay on the screens not yet redesigned.

### 13.3 Answer states

The only hues on a redesigned screen, and only where answers are counted (progress segments,
feedback rows, results, Analytics). `lib/answerState.ts` holds the class maps; the values are
the `--answer-*` tokens.

| State | Token | Dark | Light |
|---|---|---|---|
| Correct | `--answer-correct` | `#3ddc84` | a deeper green |
| Incorrect | `--answer-incorrect` | `#ff5247` | a deeper red |
| Partial | `--answer-partial` | `#ffb224` | a deeper amber |
| Unanswered | `--answer-unanswered` | `#8a8a8a` | a mid grey (`#757575`) |

- `ANSWER_FILL` for a segment, bar or dot (`components/AnswerDot.tsx`), `ANSWER_TEXT` for an
  icon or figure, `ANSWER_EDGE` for a row outlined in the state (the reader's wrong answer),
  `ANSWER_SOLID` for a row filled with it, its words in the ground colour (the right answer).
- **Partial is used**: a self-graded written part marked Partial takes amber on its progress
  segment (`ANSWER_FILL`) and its grade button, outlined until picked and filled once it is
  (`ANSWER_EDGE`, `ANSWER_SOLID`).
- **Not reached yet is not unanswered.** A piece of a bar the reader hasn't got to is the line
  colour (`ANSWER_PENDING`).
- Every token clears 4.5:1 on the ground in its theme, held by `answerState.test.ts`. The
  light theme's values are deeper than the dark theme's for that reason.

### 13.4 Controls

- **The main action** is `Button` at `size="main"`: 58px, fully rounded, the inverted solid.
  **One per screen.**
- **Anything else pressable** is `variant="edge"`: a 1.5px outline in the text colour.
- **A switch between choices** (Light and Dark, SOA, CAS and CIA) has a 1px outline in the line colour
  round it and the chosen one filled.
- A selected option in a list (a session length) takes a 2px outline in the text colour and
  the `CheckMark` in `text-foreground`; the others are outlined in the line colour.
- Touch targets are 44px or more. Nothing is set under 13px. A big figure (34–64px, bold) has
  its unit beside it at 17–22px and no caption under it.

### 13.5 The popup

`components/ui/Popup.tsx`: the ground colour with a 1.5px edge in the text colour and 22px
corners, over a page dimmed to about a third (`bg-ground/70`, no blur). Below `sm` it is a
sheet from the foot of the screen with a grab handle; from `sm` a panel in the middle. It
closes on Escape and a press outside, keeps Tab inside itself and gives focus back when it
closes. `PopupTitle` is its heading. An info popup (`InfoSheet`, §7.2c) is drawn in the same
shape since 2026-11-24 and keeps its own shell for its keys.

**Upgrade is a popup over the page it was opened from** (since 2026-12-19), up to 760px wide, its
title row and Get Pro held in place while the rest scrolls. Its address is still `/upgrade?for=…`:
the browser's Back closes it, and a shared link or a new tab opens the whole page. A link to
Upgrade does nothing special: `PaperRouter` puts the page it was pressed on into the history
entry's state (`lib/upgradeOver.ts`), as the header's search does. A link to it inside another
popup closes that popup (`onClick={onClose}`), so one popup is up at a time. Chrome outside the
routes reads `hooks/usePageLocation.ts`, never the address, or it changes behind the popup.

### 13.6 The session

The quiz's question screen and its results (`pages/Quiz.tsx`, `pages/Review.tsx`,
`components/session/`; `docs/redesign-spec.md` §5). The rail, the phone's place bar and its top row are
hidden on both (`isSessionRoute` in `lib/places.ts`); the question screen's top row is
leave, the progress bar, the timer when timed, and More.

**The progress bar** (`SessionProgress` over `lib/sessionProgress.ts`): one segment per
question, 8px high (10px on the results), grouped by step in today's session.

| Segment | While answers show as the quiz goes | While answers are held to the end |
|---|---|---|
| Answered | its answer state's colour (§13.3) | the text colour |
| Passed with no answer | the unanswered grey | the unanswered grey |
| On screen | the text colour | drawn taller (16px) |
| Not reached | the line colour | the line colour |

A written part waiting for its grade is the text colour until graded. A flagged question has a
dot under its segment. **While answers are held to the end no segment says whether an answer
was right**; the colours arrive on the results. During a quiz the bar is a control with a 44px
target: press or drag along it to go to a question.

**Answer options** (`components/AnswerOption.tsx`): outlined rows 8px apart, a 1.5px edge in the
line colour and 14px corners, the letter at the left. The picked row is filled with the text
colour. Once the answer shows, the right row is filled green and the reader's wrong one is
outlined red.

**Answer rows** in the feedback (`AnswerRow` in `components/session/AnswerFeedback.tsx`): the
same row shape. The right answer is `ANSWER_SOLID` green with a check; the reader's wrong
answer is `ANSWER_EDGE` red with a cross, struck through. The reader's own row is marked
"You". A correct answer is one green row.

**A solution** (`SolutionText`): plain text on the ground at 17px, each display formula in a box
outlined in the line colour with 14px corners that scrolls sideways, its right edge fading
while there is more to scroll to (`.session-solution` in `index.css`). No tinted panel and no
verdict strip. `ExplanationPanel` keeps its own look on the surfaces outside the session.

**Grade buttons** (`components/SelfGradeButtons.tsx`): Full, Partial and None in green, amber
and red, 64px high, each with a 2px outline in its colour (`ANSWER_EDGE`) and filled once
picked (`ANSWER_SOLID`), the points it gives under its label. A suggested grade carries a
dashed outline in the text colour, 3px off the button, until the reader picks.

**Checklist boxes** (`components/SampleChecklist.tsx`): each point is a row under a hairline. Its
box is a 24px rounded square, outlined 1.5px in the text colour when empty and filled with the
text colour when ticked, inside a 44px target. A box is a tick the reader makes, never a
verdict, so it takes no answer colour.

**Rows that open something:** a concept and the examiner's report are rows outlined in the line
colour with a chevron at the right. On the results, a question under To fix is a row parted
from the next by a hairline, led by its answer dot, that opens its solution in place.

**Before the first question** (`components/PreQuizConcepts.tsx`): every concept the quiz tests, on
the ground under the question screen's ✕, as one `OutlineCard` of rows parted by hairlines, each a
`LevelSquare` (ringed, `today`, when today's study plan asks for it), the name, the points a perfect
score gives and the level it reaches. A concept that won't level up has no line of explanation: its
row ends in an info button (`components/session/LevelWhyButton.tsx`, the results' Your concepts
too) whose popup says why and links to how levels work. Start
Quiz is the one `main` button, held to the foot where Check sits on the next screen.

**After the quiz**, over the results and one at a time (`pages/Review.tsx`): the level-up
ceremony, the streak, Rewards and, for a visitor's first quiz, the save prompt. Each is a
`Popup` with one `main` button; anything else is `edge` or the ✕. None carries a hue.

- **The ceremony** (`ConceptLevelUpCeremony`, timed by `lib/levelUpCeremony.ts`), for every
  concept the quiz levelled up: each concept a card outlined in the
  line colour, its edge traced in the text colour (`.ceremony-trace`), then its level square fills
  and "Collected" or its level shows under it. Several cards arrive a beat apart in a grid. Then
  the title names the run and Continue appears under the cards. No summary list: the results
  behind list every level-up.
- **The streak** (`StreakCompleteOverlay`): the day count as the big figure with an outlined
  flame, counting up from yesterday's, and the week: studied days as the `CheckMark` in the
  text colour, today filling, a day a freeze kept a ring with a snowflake, every other day an
  empty ring. The days are read off the streak itself (`streakDays`), so they always agree with
  the count. Unlike Today's week row it doesn't
  mark tomorrow, since the popup is about the day just studied.
- **Rewards** (`RewardsOverlay`): one card of rows, the quiz's gems (tagged Added), each quest
  cleared and Today's Study Plan bonus with the `CheckMark`, what each pays at the right, and the
  gem balance at the foot, counting up on **Collect**. **Later** is `edge`.
- **Save your progress** (`GuestSavePrompt`): what this browser holds (the score, concepts
  levelled up, the streak, XP) as rows, then Create an account and I have an account. The ✕ is
  Not now.

Every move in them is the smear cut (§9.1): the sheet, the trace (`--paper-ease`), a card arriving
(`.ceremony-card-in`), a square or day filling (`.ceremony-fill`) and every figure counting
(`AnimatedNumber`). Nothing overshoots.

### 13.7 Learn's pieces

Built with Phase D (`docs/redesign-spec.md` §7), in `components/learn/`:

- **The concept pill** (`ObjectiveCard.tsx`): a 40px outlined pill holding the concept's name, then
  its level square (`sm`); a concept whose page is read has the read mark before the name. The outline is the line colour, and 2px in the text colour for
  a concept in today's session. The pill of the concept open in the reader is filled with the
  text colour.
- **The level button** (`ConceptLevelButton.tsx`): the square and the level's name in an
  outlined control; it opens Learning Progress.
- **The Practice button** (`PracticeButton.tsx`): the screen's filled action, 58px on a page
  and 52px in the reader's foot, with a count set lighter beside its label.
- **The read mark** (`ReadMark.tsx`): a disc filled with the correct answer's green, its tick in
  the ground colour, for a concept whose Comprehension Check the reader got right. Right answers
  earn it, so it takes their green. After the concept's name on its own page (24px; never in the reader's header), before it on its pill (18px), in the
  foot (28px) and at the end of the check (80px).
- **A labelled header button** (`LABELLED_HEADER_BUTTON` in `ExamSyllabusButton.tsx`): 44px,
  outlined in the text colour, an icon and its words.
- **Example and trap cards** (`MarkdownCallout.tsx`) are outlines on every surface: the
  example in the line colour with an outlined "Example" pill, the trap in the text colour with
  its warning icon. Neither carries a hue.

- **The credential path** (`components/wiki/CredentialPath.tsx`, on a designation's page and the
  general guide; `CredentialMap.tsx` on Credential Path): a filled card for each stage, joined by a
  line between the cards. An open stage is a grouped list: the whole row opens the requirement and
  has a chevron, or an arrow for a society's own site. The several pages of one requirement are grey
  pills. These pages are the ground, not paper: `WikiArticle` marks the route with `data-pathway`
  and `index.css` does the rest, in the concept popup too.

### 13.8 Apply

Apply's home, the Tools screen and an attempt's overview (`pages/Apply.tsx`, `pages/Tools.tsx`,
`components/project/AttemptOverviewView.tsx`; `docs/redesign-spec.md` §7c).

- **An entry card** (`ApplyCard` in `pages/Apply.tsx`): an outlined card whose heading row is
  the link (a 26px icon, the name at 22px, one count, a chevron). What the reader last touched
  sits under a hairline as links of its own, never nested in the heading's.
- **The step bar** (`components/apply/StepBar.tsx`): a project's four steps as
  one image. A step done is solid in the text colour, the current one dashed with its name in
  bold, one not reached the line colour.
- **A labelled row** (`ApplyRow`): 56px, a label at 17px, an optional leading square and
  trailing value, a chevron. "Learn the method", "Read the brief" and "Data Sources" are all it.
- **The tabs** on the Tools screen: 38px pills outlined in the text colour, the chosen one
  solid, each with its count set lighter.
- **A tool row**: a level square at 16px, the tool's name, a chevron, rows separated by
  hairlines inside one outlined tile per practice area.
- **A checklist row**: a 24px disc (solid with a tick when done, an outline when not), the
  label, its figure in bold, and a 6px bar under a row that counts toward a limit.
- **A tool's answer card** is a 1.5px outline in the text colour with nothing filled behind
  the answer; the exam's colour is not on it.

### 13.9 You's pieces

The profile, the league and Settings (`docs/redesign-spec.md` §7b) share `components/you/rows.tsx`:

- **The top row** (`YouScreen`): a 44px way out, a cross on the profile and a back arrow on the
  league and Settings, then the title at 22px bold and one fact at the right (the league's days
  left). Below `lg` it is the page's only chrome.
- **A group of rows** (`RowGroup`): a 15px bold title over one outlined tile, hairlines between
  its rows.
- **A row** (`Row`): 56px, its label at 17px medium, its value at 15px beside a chevron. The
  value is the setting itself ("25 min", "Jan 14", "Off"); a row never carries a caption. A row
  that opens nothing has no chevron.
- **A switch** (`SwitchRow`, `SwitchMark`): 52 by 32, filled in the text colour when on and an
  outline when off. Used where a setting is edited in place.
- **A two-way choice** (`ChoiceRow`): an outlined pill holding the options, the chosen one filled.
- **A meter** (`Meter`): an 8px track in the line colour, filled in the text colour. A level, the
  daily goal and a quest are all drawn with it; green stays an answer's.
- **Delete account** is plain text in the incorrect red (`text-answer-incorrect`), the one use of
  an answer colour outside an answer (R20).
- **The league's table**: a row is rank, name and XP; the reader's row is filled in the text
  colour with 14px corners; the Promoted and Relegated lines are a 13px bold label with an arrow
  and a hairline running to the edge.
- **The Gem Shop** (`pages/GemShop.tsx` over `lib/gemShop.ts`, `/store/gems`) is drawn from the
  same pieces: the top row with the balance as an outlined pill, then a **stage** (the reader's
  character, bobbing, in what they wear, its banner as an outlined label and the collection as a
  `Meter`), **Saving for** (the cheapest thing out of reach, or the one pinned, counted in right
  answers: a gem a right answer), the shelf as outlined tiles three to a row, and **Earn gems**
  as a `RowGroup`. A thing not yet owned is its **silhouette** in a dashed ring (`AnimalIcon`'s
  `plate={false}` under `.gem-ghost`); a tile opens a popup whose main button is the one thing to
  do (Buy, Wear it, Save for this…), and a purchase fills the silhouette with its colours and
  throws gems up from it (`.gem-reveal`, `.gem-fly`; still under reduced motion). The
  characters' own colours are the only hues on the screen.
- **A gift banner's unlock** (`components/BannerUnlock.tsx` over `lib/bannerUnlock.ts`): the
  **Fully Credible** banner, which a gifted Pro subscription comes with, is drawn as a rubber
  stamp (`.credible-stamp`: a double rule, a slant). Its unlock counts Z from 0.00 to 1.00 along a
  bar, brings the stamp down on it (`press`, the card giving under it) and then shows the
  character and Wear it (`reward`). It replaces the Pro welcome for a gift, plays once per
  account on a device, and can be played again from the Gem Shop.
- **Awards** (`lib/awards.ts`): banners gems can't buy, each with its own scene before the same
  stamp. **Fully Credible** (a gift of Pro: Z climbs to 1.00), **Fully Developed** (every concept
  on a syllabus at Level 3, granted by Today: a loss triangle fills to a rectangle a diagonal at a
  time) and **Ultimate Loss** (an exam marked as passed, granted by `components/AwardWatcher.tsx`:
  losses develop along their curve to the ultimate line, the age-to-ultimate factor falling to
  1.000). `lib/awardGrant.ts` writes the row and asks for the unlock; awards earned together play
  one after the other. The Banners tab lists them first, under **Awards**.
- **The mythical shelf**: Dragon, Unicorn and Phoenix are sold once every real animal is collected
  (`mythicalOpen` in `lib/gemShop.ts`). Until then they are the one filled card on the page, three
  shapes behind a padlock with the count of animals left; the first time it is seen open the lock
  shakes and springs off and each shape lights up (`.myth-lock-break`, `.myth-ghost-reveal`).
- **Items** (`lib/accessories.ts`, drawn by `components/AnimalIcon.tsx` from the shapes in `lib/cosmeticArt.ts`): hats, glasses and
  necklaces, one of each worn at a time by whichever character the reader wears, kept in the
  avatar (`avatar_url`'s `hat`, `glasses`, `necklace`). The Items tab draws each on the reader's
  own character, as its silhouette until it is owned; a hat makes room for itself by drawing the
  head a little smaller. Changing character, in the shop or the profile's picker, keeps them on.

### 13.10 Practice's pieces

Built with Phase G (`docs/redesign-spec.md` §7a), in `components/practice/` unless said:

- **The quiz card** (`QuizCard.tsx`): no outlines, on a wide screen the exam's wash
  (§13.1); Start is at the screen's foot (2026-12-29). The count is a 56px figure with "questions"
  beside it at 18px, between two 52px round buttons; the time it should take is under it at 15px,
  joined by the draw's marks after a shuffle, in a row that keeps its height. Pressing the figure
  turns it into a field. The round buttons (minus, plus, and Shuffle at 44px after the two settings) are a
  soft disc, the text colour at 10%.
- **The card's two settings**: plain labels, 44px, a 17px icon and the words, a wash under the
  pointer. Topics says its *current value* (R16); never an icon alone.
- **A row that leads somewhere** (Practice Exam, Past papers, Flashcards; a sitting): 60 to 64px,
  the name at 17px semibold, one fact at the right at 15px, a chevron, a hairline between rows.
- **The search row**: a 48px fully rounded link outlined in the line colour, a search icon and
  "Search". The search's own field is the same shape with a 1.5px outline in the text colour.
- **The top row of a screen under Practice** (`PracticeHeader.tsx`): a back arrow, an optional
  exam logo, the name at 22px bold, and round 44px outlined buttons at the right
  (`PRACTICE_HEADER_BUTTON`).
- **A popup that ends in Start** (`StartPopup` in `SetupSheet.tsx`): the popup of §13.5 with a
  close button beside its title and the filled button held at its foot while the rest scrolls.
  Its sections are headed at 15px bold (`PopupSection`).
- **A checkbox**: a 24px square with 7px corners, outlined 1.5px in the text colour when empty
  and filled with it when ticked (a bar when partly). **A switch**: 52 by 32px, outlined in the
  text colour, filled with it when on, its knob in the opposite colour. **A choice of several**
  (difficulty): 56px buttons with 16px corners, outlined, filled with the text colour when in,
  the count under the label at 13px. None of these takes an answer colour.
- **A paper's last result** (`PaperResultBar`): an 8px bar, 96px wide on a row, cut into
  correct, incorrect, partial and unanswered in the answer colours (§13.3), each piece as wide
  as its count. The key under the list names the four.
- **Search tabs** (`pages/Search.tsx`): 38px pills with their counts, the selected one filled
  with the text colour. A matched word is `INK_MARK` (`components/SearchHighlight.tsx`): the
  text colour filled, the ground colour as text.
- **An attempt dot** on a question's row: `AnswerDot` green or red by the latest answer, an
  empty ring in the text colour for a question not tried, nothing for a signed-out reader.
- **A flashcard** (`pages/Flashcards.tsx`): one card, a 1.5px outline in the text colour with
  26px corners, the name at 24px bold with its level square at the right, the definition at
  17px, each formula in a box outlined in the line colour. The foot is the reader's: Previous
  and Next as 58px round outlined buttons either side of the filled **Practice this**.

### 13.11 The notice

A message the app puts on a page itself, not one the reader asked for: a registration deadline
coming up (`RegistrationNudge`), last week's league result, an exam's Beta or In Development
status on the quiz builder, a sign-in, purchase or submit that failed. Every one is
`components/ui/Notice.tsx` (redesigned 2026-12-07; the registration notice was an amber fill
with grey text and underlined links, and the Beta strip an amber band at 11px).

- **An outlined tile** (`OUTLINE_TILE`) on the ground. No tinted fill: amber, green and red are
  for answers (§13.3).
- **One text colour.** An optional 20px icon, then the headline at 17px semibold, then any detail
  at 15px. Lead with the fact ("You have 8 days to register for Exam P") and put the particulars
  under it.
- **Actions are outlined pills** (`NOTICE_ACTION`, 44px) in a row across the tile's whole width
  under the words, so two fit on a phone. None is filled: the screen's one filled button is its
  own main action. Keep their labels short; an external link names its destination in its
  `aria-label`.
- **A 44px ✕** at the top right when the reader may put it away (`onDismiss`). A notice that
  lasts as long as its cause (an exam's status, an error the next try clears) has none.
- **`tone="alert"`** for something that went wrong: a 1.5px edge in the text colour, announced
  as an alert. Otherwise it is a status.

Beside a page's own strip (the exam page's floating bar) the status is the same words at strip
scale, `ExamStatusBanner`: 13px in the text colour under a hairline, dashed while the exam is in
development. The toasts that rise from the foot (`Toast`, the sticker toast, the kit's Undo) are
a different piece and are not notices.

### 13.12 The held foot

A screen whose one filled button is what the reader came for holds it at the bottom while the
rest scrolls, so it is never a scroll away (2026-12-14). Two pieces, one shape:

- **On a page, `StickyFoot`** (`components/ui/StickyFoot.tsx`): a hairline on top, the ground
  behind as material (§13.14), 12px above and below the buttons (a phone's home indicator below where it is the
  screen's last thing). It sits on the place bar where the bar is drawn and publishes its height
  as `--action-bar-height`, so the resume dock, the toast and the Tutor ride above it. Pass the
  page's padding as negative margins (`className`) so it bleeds to the page's edges, and the
  buttons' width as `innerClassName`.
- **In a popup, `PopupFoot`** (`components/ui/Popup.tsx`): the last child of the popup (or of the
  one column or form holding everything in it), flush with the sheet's lower edge, no hairline.
  `StartPopup` is the same shape.

What goes in it: the filled button, then at most one outlined one under it (a source sheet's
Cancel). A concept is the one exception: its **Check** is outlined and to the left of Practice, on
the same line, and shrinks to the read mark once the page is read. Nothing else but a line of 13–15px text that belongs to the button
(the Analytics "…first" line).

Where it is used: the concept page, a tool's page and the exam page (**Practice**: on the exam
page the open objective's questions, else the whole exam's on the Quiz screen); the Quiz screen
(**Start**, the maintainer's request, 2026-12-29); a resource page
(*Read PDF* / *Get a copy*); the results (**Fix these N**, or the way back when there is nothing to fix); the league
(**Join the league**); Search's *Practice these N*, Flashcards' walk, a brief, Projects and
Upgrade; and the popups that end in Done, Send, Use these, Upgrade or a Practice over a list
(Your plan, Study vacation, Session length, Daily goal, Daily email, Send feedback, a source
sheet, the project preview, Analytics' views).

Where it is not: a screen whose filled button is already in view on arrival and owns its card
(Today's **Start**), a destructive choice (Leave the league, Delete
account, which stay at the end), a short popup that never scrolls, and a sheet whose actions are
followed by their own provenance (a Data Sources row).

### 13.13 The step list

A workflow and a tool's page (`components/workflow/`, `components/tools/StepCard.tsx`;
`docs/workflows.md`). A tool alone is drawn without the numbers and the line.

- **The line**: a 30px numbered disc for each step, outlined in the text colour, joined by a 2px
  line in the line colour. The steps the open one uses are filled discs, and the line between
  them is the text colour (`WorkflowSteps`).
- **A closed step**: its name, "Uses …" by name under it, and at the right its result under the
  result's own label. One button, the whole row.
- **The open step**: on a phone, an outlined 22px card in its place in the list. From `lg`, beside
  the list, with its row outlined.
- **A linked input**: "from **Trend Fit**" under the field. The name opens where it comes from.
- **Two marks, in words** (`InputMark`): **Default** in a dashed pill, **Missing** in a solid one. A result that rests on either
  is grey, the one use of grey for a figure. Nothing else is marked.
- **Still to do**: above the list, every Default and Missing input by name, each opening its step.

### 13.14 Material bars

A bar held over the page lets what scrolls under it show through, blurred, so the page reads as
carrying on behind the bar (2026-12-28, roadmap X19). Three bars are material: the place bar, a
page's held foot (`StickyFoot`) and a popup's foot (`PopupFoot`). Each adds the `material-bar`
class (`index.css`) beside its own `bg-ground`.

| Part | Value |
|---|---|
| Fill | the ground at 62% |
| Behind it | `blur(20px)`, `saturate(180%)` |
| Line | the bar's own hairline, unchanged |

- **Bars only.** A card, a tile, a button or a popup's sheet is never material: cards stay
  outlines on the one ground (§13.1).
- **The solid bar is the fallback.** A browser that can't blur, a reader who has asked for less
  transparency (`prefers-reduced-transparency`) and a printed page get the bar's own background.
  That is why `bg-ground` stays in the class list.
- A bar on a screen whose page is not the ground names its colour: `[--material:var(--background)]`
  (Clips).
- **The scroll-up bar is not material yet.** Blurred, a tile under its lower edge showed through
  sharp in Chromium (2026-12-28), so it keeps the solid ground until that is understood.

### 13.15 The type ramp

Eight named sizes (`tailwind.config.ts`, 2026-12-28, roadmap X19). The four large ones carry their
own letter spacing, tighter as they grow, so a heading or a figure is tracked the same on every
screen and no screen sets `tracking-*` on one by hand.

| Class | Size | Tracking | Use |
|---|---|---|---|
| `text-caption` | 11px | 0 | A label under an icon |
| `text-footnote` | 13px | 0 | The smallest running text (nothing under 13px is read) |
| `text-subhead` | 15px | 0 | Controls, values, a row's second line |
| `text-body` | 17px | 0 | A row's words, reading text |
| `text-title` | 22px | -0.02em | A card's or popup's title |
| `text-display` | 28px | -0.025em | A page's title |
| `text-figure` | 34px | -0.025em | A figure with its unit beside it (days left) |
| `text-hero` | 64px | -0.035em | A screen's one big figure (a score) |

- **A size sets no line height.** Add `leading-*` where a block needs one.
- **The large four are moved.** Every `text-[22px]`, `[28px]`, `[34px]` and `[64px]` in `src` is now
  its name. The small four are the same value under either spelling: use the name in new code, and
  move the old `text-[15px]` and its kin when a screen is next touched.
- **Sizes off the ramp** (20, 24, 26, 30, 32, 44, 56 and others, about 150 uses) are a backlog: move
  each to the nearest step when its screen is next touched, looking at the screen as you do.
- `cn` knows the names are sizes (`TYPE_RAMP` in `lib/utils.ts`). A name added to the config and not
  to that list is taken for a colour and dropped beside `text-foreground`; a test holds the two
  together.

### 13.16 Smooth corners and row hairlines

Both are drawn by classes in `index.css` (2026-12-28, roadmap X19).

- **Smooth corners.** A card and a grouped list (`corner-card`) and a tile (`corner-tile`) round
  their corners on a curve that eases into the straight edge (`corner-shape: superellipse(1.5)`),
  with the radius a quarter larger (28px, 23px) so the shape stays the size the arc was. A browser
  that can't draw the curve keeps the 22px and 18px arcs: Chrome draws it today, Safari and Firefox
  don't yet. `OUTLINE_CARD`, `OUTLINE_TILE` and `ListPanel` carry the class; nothing else needs to.
- **Row hairlines.** The line between two rows is one device pixel, so half a CSS pixel on a sharp
  screen: `hair-b` on a row's bottom border (`OUTLINE_ROW_RULE`), `hair-before` on the line a
  `ListRow` draws above itself. A card's outline keeps its full pixel.
- **A card of rows** is `ROW_CARD` (`components/ui/OutlineCard.tsx`): Settings' and You's groups, the
  exam lists, Past papers. It draws the line over every row but the first (`.row-lines`), from where
  the row's words start: a row that opens on a tile sets `--row-inset`, and `Row` does it for you.
- **Inset.** A `ListRow`'s line starts where its words start. A row parted by `OUTLINE_ROW_RULE`
  still runs the card's full width: its rows don't share one text edge, so each list has to be
  inset by hand.

### 13.17 A box means it can be typed in

Tools and Workflows (`components/ui/well.ts`; the maintainer's request, 2026-12-28: "it's difficult
to distinguish what can be edited vs what is displayed / calculated"). Every number, date and table
cell there is one of four things, and the box alone says which:

| What it is | How it is drawn | Class |
|---|---|---|
| The reader's own value, or one nobody filled | A shaded box | `WELL` |
| Filled by another step or a file | An outlined box. It can be typed over, and is then the reader's own | `WELL_SUPPLIED` |
| Read from a file or a published table | Plain, no box | |
| Worked out | Bold, no box, after a 1.5px line in the text colour where it shares a table with its inputs | `WORKED_OUT_EDGE` |

- A needed cell that is empty is a box outlined in the text colour holding the word **Missing**
  (`WELL_MISSING`). **Default** and **Missing** stay the only marks (§13.13).
- Pointing at a box outlines it in the text colour; focus is the ring. Nothing with no box does either.
- The shaded box is the one fill on the ground besides an answer state. It is a field, never a card
  or a row. On a workflow's page the shade is a wash of the step's practice area (§14); on a tool's
  page it is grey.
- A row's name that can't be changed there is text; one that can (the table behind **See the
  table**, a table typed in on a data or task step) is a box like any other cell.
- Numbers are set right and names left, in a box or out of one, so a column reads down.
- **A calculation's number can be dragged** (`hooks/useValueDrag.ts` over `lib/valueDrag.ts`; the
  maintainer's request, 2026-12-29). Pulled sideways, right raises it and left lowers it, and the
  answer follows. It lands on round numbers in steps that suit its size, quickens further out, stops at
  the field's ends, and is exactly what it was once back where it started. A tap or a click still puts
  the cursor in it, a swipe up or down still scrolls, and a drag in a box that has the cursor selects
  its text. Under a finger the number is drawn above the box; nothing marks the box at rest but the
  cursor. In the table behind **See the table** only a mouse drags: a finger scrolls it sideways, and
  a tap opens the stepper. Figures read off a document, a task's answer and a judgment's options are
  a record, so they are only typed.

---

## 14. The cover look

The look of the Workflows starting page (roadmap X20, 2026-12-29). It was tried on Workflows and
Today, and **the maintainer took it app-wide the same day** (D64): §14.7 says what every screen
takes. The table below is the trial as it was planned, kept for the reasons in it.
`/design/base` shows the pieces in both themes.

**The trial is built** (`components/workflow/WorkflowLibrary.tsx`, 2026-12-29): the cover, cover
art on a template's and a workflow's card, and a colour and a design for each practice area
(`AREA_LOOK` in `lib/workflowLibrary.ts`). Its cards are still the redesign's outlined tiles on
the one ground, and it draws its icons itself: `FilledCard` and `IconTile` are not on it yet.

The look has two strengths, and a screen takes one or neither:

| Strength | What it is | Screens | Status |
|---|---|---|---|
| **Full** | A cover, the family colour, icon tiles, filled cards on a grey ground (§14.1 to §14.4). Reverses §13.1's *no filled card surfaces* and *the exam's hue on its logo only* | Workflows: its starting page | The trial. Built, on outlined tiles |
| **Light, with a strip** | The family colour and icon tiles on outlined cards, and the workflow's own cover art as its 56px top bar | Workflows: a workflow's page | The trial. Built 2026-12-29 |
| **Full, held** | The same | The rest of Apply: its home, Tools, Data Sources | Held until D64 |
| **Light** | The family colour and icon tiles only (§14.2, §14.3), on the redesign's outlined cards and one ground. No cover, no filled card. Reverses only *the exam's hue on its logo only* | Practice's home, an exam's page, the Resources shelf, the Store, You | Held until D64 |
| **Cover** | A short cover in the exam's colour, and icon tiles on the session's steps (§14.6). Filled cards under it | Today | Built 2026-12-29, with filled cards; `TODAY_COVER_ENABLED` is on |
| **None** | §13 as it is | A question, its feedback and results; Analytics; a concept's text; a tool's own page | Stays |

Why it stops where it does:

- **Full is for a library.** Workflows' starting page lists the reader's workflows, the templates
  and every calculation and table, and the rest of Apply is the same kind of page. Apply holds dozens of calculations, tables and templates, and a
  colour and an icon for each practice area help a reader find one. Practice has three cards and
  Today has one session: there is little to find, so the gain is small.
- **A cover costs height.** A tall one takes about a third of a phone's screen and says nothing.
  That is fine on a page opened now and then, and a tax on one opened every day. So Today's is
  short and holds only what the top of Today held already.
- **Answers keep their colours to themselves.** Green, red and amber mean an answer (§13.3), and
  some families sit on those hues (Exam 9 is red, CIA's P&C exams green). So the family colour
  stays off every screen that shows answers, whatever its hue.

A screen is one strength throughout. Don't put a filled card on a §13 screen, or an outlined card
under a cover.

**A workflow's page** (`/workflows/:id`, 2026-12-29) is a working page, so it takes no tall cover.
Its top bar is a strip of the art on its card in the library (`workflowArea`), with the back and
Run buttons in glass. Each step wears its practice area's icon tile (`components/workflow/AreaTile.tsx`,
`stepArea`, `stepIcon`): soft in the list, solid on the open step. Add a step's tools and areas wear
theirs. The box a reader types in is shaded with the step's area in place of grey (`.family-wells`),
and §13.17's meanings hold. Buttons, Default and Missing stay black and white. **None of this is
drawn on a tool's own page**, which is the same editor given `page`: every piece is behind `colour`.

### 14.1 The cover

`components/ui/Cover.tsx`. Band art with the place's title, one line and its search over it. A cover
follows the theme (the maintainer's request, 2027-01-01; it was black in both before): in light, the
bands at 60% on white with black text; in dark, full-strength bands on black with white text. The
60% is the most that keeps black text at 4.5:1 on every band at every hue (`coverArt.test.ts`).
`COVER_GROUND` is the ground and the text colour together.

| Part | Piece | Rule |
|---|---|---|
| Art | `CoverArt`, from `lib/coverArt.ts` | 22 bands within 26° of the family's hue, with fine white lines on their edges. Drawn from a name: the same name, design and hue give the same picture on every device. It shows no data, and a screen reader skips it |
| Shade | `.cover-shade` | A gradient over the art in the theme's ground, heaviest at the foot, so the text clears any band |
| Tall | `<Cover size="tall">` | Opens a place or an exam: at least 270px on a phone, 340px wider. Holds the title (46px and up, bold), one line, and the search |
| Short | `<Cover size="short">` | As tall as what is on it. Today's (§14.6) |
| Strip | `CoverStrip` | 60px of art across the top of a card, with the card's icon tile sitting across its lower edge |
| Glass | `COVER_GLASS` (`.cover-glass`) | The search row, a tag or a round button on a cover: blurred, white at 55% with a faint dark edge in light and white at 16% in dark (`--cover-glass`). A reader who asked for less transparency gets it solid |
| The action | `COVER_ACTION` | A cover's filled button is the app's: black, white in dark. It is still the screen's one filled button (§13.4) |

**Twenty designs** (`COVER_MOTIFS`; ten at first, ten added 2027-01-01):

| Kind | Designs |
|---|---|
| Grown from a point | `storm` (a spiral), `rings`, `petals`, `orbit` (ovals that turn), `tumble` (rounded squares that turn), `nest` (circles crowded to one side) |
| A sheet across the cover | `squeeze`, `weave`, `dunes`, `cascade` (steps), `stream` (lines parting round a stone), `chevron` (folds), `survival` (one long fall) |
| A mound | `horizon`, `bell`, `drift` (a hump that crosses the page), `crest` (a wave about to break) |
| Its own shape | `fan` (rays from a corner), `curtain` (the one design that runs down the cover), `saddle` (a column that flares along a floor) |

Give a thing the design that suits it when there is one (`bell` for distributions, `cascade` for a
development triangle, `survival` for a survival model, `drift` for a time series). Otherwise leave
`motif` out and `coverMotifFor` picks one from the name, the same one each time. Things in one
family share a hue and are told apart by their design, so colour goes on meaning the family: two
things of a near hue never take the same design (§14.6 holds the exams to it).

**Each design arrives in the way it is shaped** (`COVER_MOVES`, 2027-01-01; one move before, the
bands rising). It plays once, where a cover is first drawn with `drawIn`: an added exam's screen
(§14.6), and leaves by carrying on the same way (`COVER_ONWARD`). The bands come one after another, 18ms apart, and the fine lines fade in last.

| Move | What the bands do | Designs |
|---|---|---|
| `rise` | Come up from below | `horizon`, `bell`, `drift`, `crest`, `dunes` |
| `sweep` | Come in from the left | `squeeze`, `weave`, `cascade`, `stream`, `chevron`, `survival` |
| `grow` | Grow from the design's point | `rings`, `petals`, `nest`, `saddle` |
| `spin` | Turn in about the design's point, the way the design turns | `storm`, `orbit`, `tumble` |
| `open` | Swing out from the fan's corner | `fan` |
| `drop` | Fall from the top | `curtain` |

The point is the design's own for that name (`origin` on the artwork, with `turn` for the way it
turns), handed to the stylesheet as `--cover-origin` and `--cover-turn`. A reader who asked for
less motion gets none of it. A new design names its move in `COVER_MOVES`, and returns an
`origin` if the move needs one.

A new design is one function in `MOTIFS` that maps a band's edge and a distance along it to a
point. `coverArt.test.ts` holds each one to 22 closed bands that land on the square. Three rules
came out of the review of the first ten (2027-01-01):

- **Draw for the slice a short cover shows.** The art is a 1400 square, but a place's cover shows
  only about rows 476 to 830 of it and columns 161 to 1239, on a phone (122px of a 390px screen)
  and on a wide screen's card alike; an exam's page shows down to row 1200. A design whose
  subject is above or below that is a plain gradient on the screens opened most. `bell`, `fan`
  and `dunes` were redrawn for it: the bell's peaks were above the slice, and only its flanks
  showed.
- **No hole in the middle.** A design that grows from a point starts at radius 0. The first ones
  started at 26 to 36, and the ground showed through as a dot (a white one in the light theme).
- **Edges don't cross.** A band is the area between two edges. Where one edge overtakes the next
  the band folds over itself, so a design that turns or leans does it slowly enough that each
  edge stays outside the last.

### 14.2 The family colour

`lib/familyColor.ts`. A family is a group of things that share one hue. On Apply it is a practice
area. Everywhere else it is an exam, and the hue is `EXAM_HUES` (`lib/examColors.ts`): don't grow
a second palette for exams.

Put the `FAMILY` class and `familyStyle(hue)` on an element, and everything inside can use:

| Token | Tailwind | For |
|---|---|---|
| `--family` | `text-family`, `bg-family` | The colour as text, an icon or a bar's fill. 4.5:1 on a tinted chip in both themes |
| `--family-solid` | `bg-family-solid` | The fill under a white icon. 3:1 against white at every hue |
| `--family-tint` | `bg-family-tint` | The pale wash behind `--family`: 10% in light, 16% in dark |

A hue is not a readable colour by itself: at one lightness a green is far brighter than a blue.
`familyTones` works out the lightness each tone needs at that hue, and `familyColor.test.ts`
checks all 360.

- **May wear it:** a cover, an icon tile, a progress bar, a chip (`FAMILY_CHIP`).
- **May not:** a button (the pick and the main action stay black and white, §7.0), a level square
  (§13.2), and anything on a screen that shows answers. Some families sit on the answer hues
  (Exam 9 is red, CIA's P&C exams green), which is why the rule is the screen and not the hue.
- `--tint` (today's study plan, §7.0) is a different thing and stays.

### 14.3 The icon tile

`components/ui/IconTile.tsx`. A thing's icon on a rounded square in its family's colour.

| Tone | Look | For |
|---|---|---|
| `solid` | `--family-solid`, white icon, a soft shadow in light | A destination: a card, a place, a group's heading |
| `soft` | `--family-tint`, icon in `--family` | A row in a list, a step |

40px, or 32px with `size="sm"`. It is decorative: the name beside it says what the thing is
(§10). A concept never gets one, since its mark is its level square.

### 14.4 Filled cards on a grey ground

`components/ui/FilledCard.tsx`.

| Role | Class | Rule |
|---|---|---|
| Ground | `SHELF_GROUND` | `--background`: a step off white in light, black in dark |
| Card | `FilledCard` / `FILLED_CARD` | `--card`, 22px smooth corners (as `OUTLINE_CARD`), `--shadow-card`, no outline |
| A card that is pressed | `FILLED_CARD_PRESSABLE` | Gives a little under a press (not with reduced motion), and takes the app's focus ring |
| Row | `FILLED_ROW` | 60px, parted by a hairline |

An answer choice is never a filled card. It stays outlined (§13.3) so its green or red edge reads.

### 14.5 The trial, and what comes after

1. **Workflows' starting page is built** (roadmap X20, step 2): the cover, shelves under a
   sticky row of tabs with counts, and the sheet that opens a card before the reader goes to it.
   Moving its cards to `FilledCard` and its icons to `IconTile` is the maintainer's call during
   the trial: as built it is the cover and the family colour on outlined tiles. Apply's home, Tools and Data Sources are not part of the trial.
2. **The maintainer uses it for two weeks**, then answers D64. The questions to answer:
   - Is a calculation found faster than in the outlined list it replaced?
   - Does the cover still earn its height on the tenth visit, or is it scrolled past?
   - Going from Workflows to the rest of Apply and to Practice, do the two looks read as one app?
   - Does the first paint stay inside the budget (`npm run size`)?
3. **Then one of three.** The rest of Apply takes the full look and the screens in the table
   above the light look (the default); or they all take the full look, if the cover held up; or
   the look stays on Workflows and nothing else changes. Today's cover is decided by itself
   (§14.6), and the session is in none of the three.

D64 was answered on 2026-12-29, before the two weeks were up: §14.7.

### 14.6 Today's cover

Decided by the maintainer on 2026-12-29 and built the same day, with filled cards (the
maintainer's choice from the mock). The switch is `TODAY_COVER_ENABLED` in
`lib/featureFlags.ts`, **on**. Off, Today is §13's again: both are kept. Every surface on Today
takes its classes from `components/today/todayLook.ts`, so the screen is one look throughout.

| Part | With the flag off | With the cover |
|---|---|---|
| The top of the screen, on a phone | `PlaceTopRow` (the exam switcher, the search, the profile button) and `DaysLeft` (the days, the date, Edit plan) on the ground | The same on `<Cover size="short">` in the exam's hue (`examCoverHue`). The switcher is a glass pill, the search and the profile button glass rounds (`.today-cover` in `index.css`), the date a glass chip with a calendar, Edit plan a glass round with its icon alone. The days are 60px. Nothing is added to it |
| The ground and the cards | `OutlineCard` on `--ground` | `FilledCard` on `SHELF_GROUND`: the day's card, the notices above it, the plan's preview, the tiles, Quiz history. A Pro feature a free reader sees keeps a dashed edge |
| The session's length | The value, underlined | An outlined pill with a chevron |
| The session's bar | One bar | A piece a step, each as long as its share of the session, filling in `--tint` |
| The session's steps | A plain icon beside Read, Fix mistakes, Learn and Review | `IconTile`, `soft`, in the exam's colour |
| The week | Inside the day's card, 30px circles with the day under each | A card of its own under the day's card: 38px circles with the day inside. Studied is filled in `--tint` with a white tick, today a ring in the text colour. Another week shows dates, and a day's full date is its title |
| Start | The one filled button, black or white | Unchanged |
| The Syllabus, Analytics and Quiz history tiles | Black and white, answer colours in the Analytics chart | Filled; otherwise unchanged. The exam's colour stays out of them |

- **The test is the one Today has:** Start is on the first screen of a 390 × 844 phone
  (`e2e/today-cover.spec.ts`, for Exam P and Exam 5). A notification above the session still
  pushes it down, as it does with the flag off.
- **A cover design for each exam** (`EXAM_COVER_MOTIFS` in `lib/examCover.ts`), chosen once and
  kept, so an exam is known by its picture as well as its colour. Every exam with a colour has
  one (2027-01-01; four did before, and the other 51 took the one their key picked). **No two
  exams within 52° of each other on the colour wheel share a design**: a cover's bands run 26° to
  either side of its hue, so two covers closer than that share colours, and the same design would
  make them one picture. That was so of 38 pairs, among them Exam P and Exam FM (both `horizon`),
  FAM and MAS-II, Exam 5 and Exam 6, and four pairs inside a series, whose exams share one hue
  exactly. Each design is worn by two or three exams. Chosen for the subject: Exam P `horizon`,
  MAS-I `bell`, Exam 5 `cascade`, Exam 9 `dunes`, ALTAM `survival`, SRM `drift`. A new exam takes
  a design no exam near its hue has (`examCover.test.ts` names the clash); until it is listed it
  gets `coverMotifFor(examKey)`.
- **An exam added opens with its cover** (`components/switcher/ExamAddedCover.tsx`, timed by
  `stores/examAdded.ts`). The art draws in band by band over the whole screen, in the way its
  design is shaped (§14.1: Exam P's horizon rises, Exam FM's sheet sweeps in), with the exam's
  logo, its name and *is added*, and **holds** (the maintainer, 2027-01-01) until the reader picks
  one of two buttons at its foot: **Generate study plan**, filled, which goes on to the plan's own
  questions, or without Pro (drawn with the Pro tag) opens the study plan's offer over the cover; or **Stay here**,
  outlined, which goes back to the page. The buttons arrive last and can't be pressed before they
  do, because they land where *Add Exam P* was. **It flows on
  through** (the maintainer, 2027-01-02): nothing turns back. The logo, the name and the buttons rise
  on at the press, then the bands, first in and first out, keep going the way they came: what rose
  rises off, what swept in from the left sweeps out to the right, what grew grows past the screen and
  what turned turns on. The ground clears with them (0.62s), and the page is already in its place
  underneath, header and all. Nothing travels to the header; the fold onto the page's cover that did
  is gone. It is the same over the plan's questions and on every page and width. Escape
  and the browser's Back stay; a tap on the art does nothing. **The offer** (the maintainer,
  2027-01-02; `switcher/StudyPlanOffer.tsx`, a `Popup` on `z-[130]`) is the plan that reader would
  get, drawing itself as a generated one does (`switcher/PlanHeatmap.tsx`, shared with `PlanForming`; built on
  the questions' default answers and never saved), three facts about it, the price and **Get Pro**, which goes straight to checkout
  (`GetProFoot`, the Upgrade page's own foot). Closing it, or Escape, comes back to the cover. A reader who asked for less motion gets
  the same screen, still.
  The exam's theme plays as the art draws in (`sound-design.md`, "The exam themes").
  The date card on a question page and on Today (`ExamDateAsk`) doesn't play it: the reader
  is in the middle of something.
- **Red and green exams.** On Exam 9 the step tiles and the days studied are red, on the same
  screen as the Analytics chart's red. Not looked at in the app yet: if a red Fix mistakes tile
  reads as *incorrect*, the tiles go back to plain icons for every exam and the cover carries
  the colour alone.
- **A wide screen** has the cover too (the maintainer's request, 2026-12-30): a card over both
  columns, with the days left, the date and Edit plan (its words shown) at its foot. The exam and
  the reader stay on the rail. Start is on the first screen of a 1280 × 800 window
  (`e2e/wide-cover.spec.ts`). The right-hand column is still drawn straight on the ground. The scroll-up bar (§13.14) is unchanged.

### 14.7 The look, app-wide

The maintainer's answer to D64 (2026-12-29): *the look through the entire app; reading text stays
black and at full contrast; filled cards are fine everywhere.*

| What | Where | Piece |
|---|---|---|
| Grey ground, filled cards | Every screen that is not paper (§13.1) | `OUTLINE_CARD`, `OUTLINE_TILE`, `ListPanel` |
| Paper: white, outlined cards | A question and its feedback, a concept, a resource, the concept popup, the PDF reader | `.on-paper` |
| A place's cover | Practice, Learn's home, Resources and Apply, as Today has | `components/nav/PlaceCover.tsx` |
| Icon tiles in the colour of the exam in focus | The cards of Practice's and Apply's homes (`PlaceCard`, solid), the rows of Learn's Explore list and of You (soft) | `IconTile`, `useExamFamily()` on the screen's root |
| You's rows as grouped cards | `/you` | `RowGroup`, with `Row`'s `icon` |

- **A place's cover stands where its top row and title stood**, so it adds no height: the top
  row in glass (`.place-cover` in `index.css`, which Today's cover uses too) and the title at
  34px. Its picture and colour are the exam in focus's (`lib/examCover.ts`).
- **On a wide screen the cover is a card** (the maintainer's request, 2026-12-30; it had none
  before): the width of the page's column, rounded as a card with the line colour's edge (its black end would melt into the dark ground), at least 184px tall so the picture
  shows, the title at 44px at its foot. The rail has the exam and the reader, so the top row's
  controls are left off, except the exam on Practice and Quiz. `PLACE_COVER` in
  `components/ui/Cover.tsx` is both shapes, and every place's card starts 32px down.
- **The card holds still too** (the maintainer's request, 2027-01-02; it slid with its page
  before). Between two pages that both open on a cover (`coverHeld` in `lib/viewTransition.ts`:
  add a page to `COVER_PAGES` when it gets one) the card stays put and goes from its old size to
  its new one over the move's 400ms, on an even curve (`--cover-ease`) rather than the smear cut,
  whose skipped middle reads as a jump on a card that hardly travels. The new picture lies under
  the old as it fades, and the words keep their size, the old ones gone before the new show
  (`paper-cover-body`). To or from a page with no cover, the card goes with its page.
- **The cover is chrome.** Moving between places, it stays where it is and the pages slide
  under it; only its title cross-fades (`paper-chrome-cover` on a short `Cover`, `paper-cover`
  in `index.css`, beside the top row's own three pieces in §9.1). A short cover's art is a square
  pinned to its top edge, so a taller cover shows the same picture and more of it.
- **An exam's page opens on its cover too** (`pages/wiki/WikiExam.tsx`): the top
  row (on a phone), the title, the subject and size lines, the syllabus bar and the Official syllabus and
  Dates and fees buttons, with the Formula sheet's full-width button in the same style under them
  (glass, `.cover-actions`), are all over the picture, in that exam's own
  colour and design. It is the same cover grown taller, so coming from another place it stays
  put and shows more of the picture, and from Study Guides it grows down into it (`open`, §9.1).
  Down the page there are two gaps: 20px between groups, 10px inside one (the buttons, the cards).
- **The Quiz screen opens the same way** (`components/practice/QuizCover.tsx`, 2026-12-29, the
  maintainer's request): the Beta line, then the cover with the top row, *Quiz*, the number of
  questions and a glass **Question bank** button, which was the Info tool in the top row and cut
  the exam's name short. It grows down out of Practice's cover and folds back up. The bank's
  size is counted at build time, so the cover has its full height on its first frame. **Start** is
  held at the foot (§13.12), as the exam page's Practice is, and Shuffle is on the card.
- **The top row is one look on every page of a phone.** The exam switcher is a pill and the
  search and the profile button are rounds, the same sizes everywhere: glass on a cover, a wash
  of the text colour off one (`index.css`, by `.paper-chrome-lead`).
- **A sheet's edge is the line colour.** A popup, the concept reader and every other sheet that
  rises from the foot has a 1px `--border` edge and a grey grabber, with a soft shadow under the
  reader's pane. It was a 1.5px outline in the text colour, which was a hard white line in dark.
- **Still black and white:** every button, the pick, a level square, and all text.
- **Still never in the family colour:** anything on a screen that shows answers. A question is
  paper and has no icon tile on it.
- **A menu's edge is the line colour too** (`INK_MENU`, 2026-12-29): every dropdown and More
  menu has the sheet's 1px `--border` edge and the card's shadow.
- **The Store and Tools open on a cover** (2026-12-29): `PlaceCover` with a back
  arrow and, on a phone, the search in glass under the title (`components/nav/CoverSearch.tsx`). A
  wide screen keeps their search bar, above the cover.
- **Resources opens on Study Guides' cover** (2026-12-29): `PlaceCover` with a back
  arrow, the filters on the ground under it. Its arrow, like an exam page's, always leads to
  Study Guides (`LEARN_HOME_ONLY` in `lib/navTrail.ts`), never to the place the reader came from.
- **A tool's page is one filled card** on the ground, so a box to type in is grey on white
  (§13.17). Its search bar and breadcrumb are unchanged.
- **Rows that go somewhere are in a card**: About, Add an exam and Browse all exams, Past papers,
  the Quiz screen's Sample questions and Quiz history, Search's Browse and Recent, Tools' Data Sources and Clips, an exam page's
  folding rows. Settings' rows have icon tiles, as You's do.
- **On Jobs and Community the globe is the cover** (2027-01-02): the title at a cover's size on the map,
  its buttons in glass, the list a panel beside it or a three-stop sheet over its foot
  (`components/community/MapScreen.tsx`), and an icon for each kind of detail in a row
  (`components/ui/Detail.tsx`). The list's tabs are a segmented control on a soft fill with the chosen one in
  the pick (`MAP_TABS`, `mapTab`), its chips the same fill with no outline (`mapChip`), and a job's tags
  26px capsules of it (`JobTag`), which are not pressed.
- **Not done yet:** Data Sources' cover (its top bar opens results of its own); a workflow's
  cards are still `OUTLINE_TILE` by name. `FilledCard` and `todayLook.ts` draw the same surface
  as `OUTLINE_CARD`, now at the same 22px, and can be folded into it.
