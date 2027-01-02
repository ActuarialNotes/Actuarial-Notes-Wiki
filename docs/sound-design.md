# Sound design

Every interaction in the quiz app makes a sound. All of it is synthesized at
runtime with the Web Audio API — there are no audio files, so the whole system
costs zero bytes of assets and every cue is tunable from one table.

Synthesized is not the same as *sounding* synthesized, though, and most of the
engine is there to keep the one from becoming the other: see "Why it doesn't
sound synthesized" below.

## The rules

The sound is **the desk**. The app already moves like paper on a desk
(`docs/style-guide.md` §9.1), so every cue is an object on that desk you could
pick up: a mouse button, a pencil, a sheet of card, a rubber stamp, a brass
latch, a wooden bar, a match, a dish of glass beads, a desk bell. Chosen with
the maintainer on 2026-11-29 from three playable directions (Desk, Score,
Arcade) and then two variations on Desk (Crisp, Heavy).

1. **Every sound is an object.** Before writing a cue, name the thing on the
   desk that makes it. A cue with no object behind it is a synthesizer.
2. **Interface feedback is quiet and short.** A press is a few hundredths of
   a second, dry, and sits under every reward.
3. **One click under everything, and a layer that says what it did.** `click`
   is a quiet mouse's button, down and back up: the switch snapping over and the button
   meeting the bottom, then the same switch springing back, lighter and higher
   (the maintainer, 2027-01-02: "more like … a mouse click, with down and up
   beat"). Every control plays it,
   the same one, and a press that changes something adds its own sound on the
   second beat, as the button comes up: Check adds a latch snapping shut, a grade its
   pencil mark, Start its wooden note. Two beats, never three. See "The click and its layer". `press` is the one layer with a
   thump in it; Check had one and lost it (the maintainer, 2027-01-02).
4. **Ticks are pencil, switches are a latch.** `tick` is a tick drawn in
   pencil, two strokes, the second rising as the lead lifts; `untick` is the
   same tick rubbed out with the eraser on the pencil's end, one duller rub,
   so a list of picks says which way each press went. A topic that
   ticks every question under it is `tickAll`, the pencil run down a column,
   and clearing a group or every pick is `untickAll`, the eraser dabbed down it.
   The toggles are a
   brass latch: the snap, then the tongue clicking home higher (on) or lower
   (off).
5. **No whooshes.** Nothing sounds like air: no broad band of noise that swells
   or slides (the maintainer, 2027-01-02). What used to slide now lands: a
   popup is set down, a menu is a light tap. A page turned is the exception
   (`PAGE_TURNS`): the sheet sweeps over and falls, and that is "not really a
   woosh". A page move was nothing but a slide, so `navigate`,
   `back` and `slide` are silent (they stay as events, which the soundtrack
   listens for). A pencil stroke is a narrow band, a few hundredths of a second
   long, and stays. `soundConfig.test.ts` holds every recipe to this.
6. **Wood for what is frequent, metal for what is rare.** A right answer, a
   collected card, a level-up and a launch are a soft mallet on a wooden bar
   (`bar`): round, short, nothing sustained above 1 kHz, in a small room. The
   gems (`reward`, glass beads in a dish) and a finished session
   (`complete`, the brass desk bell) are the only metal, and the only cues
   allowed to be bright, because they come once a session; Concept Craft's
   gold and silver medals (`medalGold`, `medalSilver`) ring the same bell,
   once a board. Bell partials
   (`BELL_PARTIALS`: 2, 2.76, 5.4) appear nowhere else.
7. **A right answer is one note.** `correct` is one
   wooden note with a pencil's flick on its front edge. One note, not two: it fires forty times a session.
   The ceremonies get a pickup and a landing.
8. **Mistakes are silent.** There is deliberately no `wrong` cue. A wrong
   answer is already obvious on screen, and buzzing at someone who is studying
   is punishment, not feedback. `soundConfig.test.ts` pins this. What a miss
   does instead is end the `correct` climb: the next right answer comes back
   at the pitch the run started from. A quiz run with the answers held back
   for /review (reveal `'end'`) plays no `correct` either; `pages/Quiz.tsx`
   gates it on the reveal. A mistake *fixed* is the one place a past miss is
   heard: `fix` strikes the old answer out under `correct`'s note, and only once it is right.
9. **Loudness is the hierarchy, measured as it is heard.** `correct` fires
   forty times to `complete`'s one, so it sits under the ceremonies; the
   interface sits under `correct`; `ruffle` sits under everything it repeats
   against. The tests measure this the way an ear does (`loudness` in
   `soundConfig.test.ts`): every voice A-weighted, then the loudest tenth of a
   second's average power, so a 5 ms click counts for what it sounds like and
   a 55 Hz thud for less than its voltage. Headroom is still checked on the
   unweighted peak, since clipping is about voltage.
10. **Weight has to survive a small speaker.** A thud alone is lost on a
   phone, which plays nothing much under 300 Hz. So every thud has something
   a phone does play on top of it: the stamp's felt and edge, the knock of a
   landing sheet, the snap of the latch. Headphones add the body; the speaker
   still gets the object.
   **And the body stays a hint.** Headphones play everything under 300 Hz
   that a phone drops, and that is where mud lives: measured in 2026-11, the
   paper and press cues had half their energy under 150 Hz, and sounded
   cleaner on a phone than on headphones. A-weighting, which the loudness
   tests use, rates rumble as quiet, so it never showed there. Three things
   now keep the bottom clean (`FLOOR`, `ROOM` in `soundEngine.ts`): every
   noise burst is high-passed at 180 Hz, so a `lowpass` burst is really a
   band (the floor sits an octave under every band the catalogue writes,
   and `soundEngine.test.ts` holds it there); the output is high-passed at
   38 Hz, under the stamp's A1; and the room gives nothing back under
   260 Hz. An interface thud is about half the level it was. When you add
   a cue, check it on headphones as well as on a phone.
11. **Beginnings are shaped differently from endings.** `begin`, `launch`
   and `study` open something, so none of them resolves: see "The cues that
   start something" below.
12. **One moment, one sound.** Two cues for the same event read as a
   glitch. A flow gets a cue per thing that happened: see "Collecting a card".
13. **One key.** Every note is from the pentatonic of C major (`KEY`), the
   thuds included (`click` falls E3 → A2, the stamp A2 → A1, the closing
   book G2 → A1). However cues stack, no pair can clash. A climb transposes
   its cue but never leaves C major. A note's own partials are exempt.
14. **Nothing plays the same twice.** See "Why it doesn't sound synthesized".
15. **No ambience, and the soundtrack is asked for.** Nothing plays under
   the app unless the reader turns the soundtrack on in Settings → Sound (off
   by default, decided 2026-12-19), and even then nothing plays under an
   *idle* app: two minutes without a tap, a key or a scroll and it fades out.
   See "The soundtrack".

## The pieces

| File | Role |
| --- | --- |
| `quiz/src/lib/soundConfig.ts` | The catalogue: every cue as plain data (tones, noise, envelopes, levels). Edit sounds here. |
| `quiz/src/lib/soundEngine.ts` | One AudioContext for the app, the synth that renders a recipe, the pink noise, the shared room, the soft-clipping output stage, the combo counters, and the enabled/volume store (localStorage-backed). The buffers and the output curve are pure functions (`pinkNoise`, `roomImpulse`, `softClipCurve`), tested in `soundEngine.test.ts`. |
| `quiz/src/lib/soundInteractions.ts` | Pure decision table: given a description of the pressed element, which cue plays. |
| `quiz/src/components/SoundEffects.tsx` | Mounted once in `App`. One delegated listener gives every control its press cue (see "When a press counts as a press"), and a change of page its event (`navigate`, `back`, `slide`, all silent); also unlocks the AudioContext on the first gesture. |
| `quiz/src/lib/overlaySound.ts` · `quiz/src/components/OverlaySound.tsx` | Every dialog, sheet, menu and the reader heard arriving and leaving: the pure decision (`overlayCue`), and the one observer that asks it. See "Windows, menus and folds". |
| `quiz/src/hooks/useSoundEffects.ts` | `useSoundEffects()` (settings + `play`), plus `useSoundOnMount` / `useSoundOnToggle` for surfaces whose sound belongs to the surface (a celebration, never a popup's open or close). |
| `quiz/src/lib/soundtrack.ts` · `soundtrackPlayer.ts` · `soundtrackSwitch.ts` · `components/Soundtrack.tsx` | The soundtrack: the score as pure data, the player, its switch (off by default), and the one component that tells the player the page's mood. See "The soundtrack". |
| `quiz/src/lib/examThemes.ts` · `examThemePlayer.ts` | The tune an added exam plays with its cover. See "The exam themes". |
| `quiz/src/lib/musicVoices.ts` | The instruments the scores play on; an exam theme is its marimba (pad, bass, struck bar, pulse, shaker). |
| `SoundSheet` in `quiz/src/components/you/SettingsSheets.tsx` | Settings → Sound: the popup with the on/off switch, the volume and the Soundtrack switch. The row shows the volume, or Off. The sidebar's own sound button went with the redesign's You (`docs/redesign-spec.md` §7b); a quiz's More menu still mutes. |

## Why it doesn't sound synthesized

A chime built from sine waves is a synthesizer whatever notes it plays. What
gives synthesis away is rarely the recipe; it's a handful of things real sounds
never do, and the engine removes each of them.

- **Attacks rise along a rounded curve** (`ATTACK_CURVE`, a squared
  quarter-sine). A Web Audio exponential ramp can't start from zero, so every
  envelope used to ramp up from 0.0001 — and an exponential from there spends
  almost all of its time inaudible, then jumps to full level in the last
  fraction of a millisecond. That was a hidden click on the front of every
  note and every burst of noise, whatever the written attack said. A straight
  line fixed that but still turned sharply where the rise met the decay; the
  curve leaves silence and meets the peak with no slope at either end, the
  soft edge of a felt mallet. Decays stay exponential: that's how anything
  struck dies away.
- **Noise is pink, and never read from the same place twice.** White noise has
  equal energy per hertz, so most of it sits in the top octaves; through a wide
  bandpass it is hiss. Pink has equal energy per octave — the tilt of paper,
  cloth and fingertips — and is far gentler at the same level. It's also read
  from a random point in a two-second buffer on every burst. It used to start
  at sample 0 every time, which made every click in the app the same few
  hundred samples: the machine-gun sameness a UI sounds like when it is a UI.
- **Every play drifts** (`playVariation`, `VARIATION`): up to ±0.8 dB in
  level, ±3 cents in pitch and ±80 cents in where the noise filters sit. The
  tuned part is on a very short leash — three cents is under what anyone hears
  as out of tune, and it moves the whole cue together, so the intervals inside
  a cue stay pure and overlapping cues stay in the key. The headroom test
  budgets for the loudest drift.
- **The room is small, and darkens as it rings** (`roomImpulse`, `ROOM`). An
  8 ms pre-delay, so the strike is heard before the walls answer it; an
  exponential decay (RT60 0.6 s — a study with a rug, not a hall), which is
  what a room does; and damping that closes from ~3.2 kHz to ~600 Hz across
  the tail, because in a real room the top end dies first. A tail with a
  constant spectrum is a plug-in; one that darkens is a place. The
  ConvolverNode scales every impulse response to the same power per sample,
  so a shorter room is also a quieter one — the sends were lowered with it.
  The return is high-passed at 260 Hz (`ROOM.floorHz`): a chime's body stays
  dry and up front, and only its upper part rings, so the tail never piles up
  under the next sound.
- **Overlaps are rounded off, not clipped** (`softClipCurve`). Every cue clears
  the ceiling on its own, but a chime still ringing when the next lands can sum
  past it, and a wave clipped flat is the harshest sound digital audio makes.
  The output stage is a straight wire up to 0.8 of full scale and a tanh
  shoulder above it — not a compressor, so the loudness hierarchy is never
  squashed.

The catalogue was re-levelled around these: pink noise carries more body
through a paper cue's bandpass than white did, so the paper family's noise
gains roughly halved to keep each cue at (or a touch under) its old loudness.
Rendered offline in Chromium and measured against the previous engine, the
paper and press cues lost 3–8 dB above 5 kHz at matched loudness, and two
clicks in a row went from identical to about half-correlated.

## The click and its layer

`pressCues` (`lib/soundInteractions.ts`) turns a press into what it plays:
`click`, then the control's own cue, if it has one. The click is two beats, and
the layer lands on the second.

**A press is two beats, never three** (the maintainer, 2027-01-02: "it should
never be 3 sounds in sequence. If there's a layered sound over the click, it
should arrive on the 2nd beat"). Two things hold that:

- **Everything a press causes waits for the second beat.** The engine knows when
  the button comes back up (`setSecondBeat` in `soundEngine.ts`), and any cue
  asked for before then is started at that moment: the layer, and whatever the
  handler plays (`correct` after Check, `fix` under it, the bell on Finish).
- **Every cue is one hit.** `asOneHit` (`soundConfig.ts`) draws a recipe's parts
  together until they land within `ONE_HIT`, so two taps are a chord and a
  crackle a crunch. Recipes are still written with the parts in order. The
  exceptions are named in `RUNS_ON`: something won, something that arrives by
  itself, and a page turning over, which is one movement. `soundConfig.test.ts` holds every other cue to it.

**And a press is an impact, not a beep** (the maintainer, 2027-01-02: "fix the
resonance … make it sound more physical than digital"). The layers used to be a
short falling sine, which a phone speaker plays as a synth blip, and some bands
were narrow enough to whistle. Now a press is made of noise alone: a contact, and
two wide bands for the body of the thing knocked (`tap`), never tighter than
`TIGHTEST_Q`. The one tone left is a thud under 300 Hz. Notes belong to what was
won (`correct`, Full, Start, the bell), on a bar whose upper mode is knocked out
of it in a twentieth of a second.

What else follows:

- **The two beats are the reader's own.** A mouse plays `clickDown` as the button
  goes down and `clickUp` when it is let go, so a slow press sounds slow. The up
  beat waits for `MIN_HOLD_MS` (a trackpad's tap goes down and up in one
  instant). A finger's press is only known once it is over, so a tap and a key
  play the whole `click`, its beats `CLICK_UP_AT` apart.
- **A recipe never contains the click.** It holds only what its moment adds.
  Measured on the rendered sound (A-weighted, loudest tenth of a second, full
  volume), the click is at about −39 dB, a press with its layer between about −35 and
  −24, and a right answer at −24.
- **A cue played by the handler still needs the click.** A control whose
  handler calls `playSound` (Got it, Next, Flag) carries `data-sound="click"`,
  not `"none"`. `"none"` is for a control that makes no sound of its own or
  closes an overlay that does.
- **A key press is a press.** A page shortcut (1 to 5, Enter, F, and 1 and 2 on
  Flashcards) goes through `playPress(layer)`, since the listener only sees the
  pointer and Enter on a focused control.

What happens because of a press, rather than being one (`correct`, `complete`,
`levelUp`, a goal), has no click in it. A miss stays silent: Check is heard, the
verdict isn't, and None and Again say only that the grade was taken.

**Nothing queues.** A browser keeps the sound off until the first press, and a
cue started before that used to wait and sound with every other one at the first
tap. `canSound` drops it instead. The noise and the room are worked out while
the page is idle (`prepareSound`), so the first press doesn't wait for them.

## When a press counts as a press

A cue is feedback for something you did, so it may only sound once the press has
actually *done* it. On a mouse that's the same moment: a button-down on a control
has nothing else it can turn into, so the cue fires on `pointerdown` and lands
with the click, which is what makes it feel like a physical button.

A finger is not a mouse. The same touch-down is also how you scroll, drag and
swipe, and on a phone almost every square inch of the app is a control — so
flicking the page up from a syllabus row used to click at you for a row you
never opened. There, the listener holds the cue and asks `pressActivates`
(`lib/soundInteractions.ts`, pure and tested) at `pointerup`: a tap is a release
that lands back on what it pressed, having moved less than the platform's touch
slop (10px). Both halves are needed —

- **moved far, still on target** is a scroll: the content travels *with* the
  finger, so the row it started on is still underneath it at the end.
- **stayed put, released elsewhere** means the element moved or was covered, and
  the browser fires no click either.

A `pointercancel` — the browser taking the gesture over for a scroll,
pull-to-refresh or an edge swipe — drops the pending press outright.

The cost is that a touch cue arrives on release rather than on contact, which is
also where the tap's own effect arrives, so the two still coincide. The click
that follows a sounded tap is swallowed (`CLICK_ECHO_MS`), because browsers
disagree about the `detail` on a tap-synthesised click and that is the flag the
keyboard path is recognised by.

## Anatomy of a reward cue

The difference between a chime that feels like a reward and one that feels like
a notification is almost never the notes. It's the things underneath them, and
the wooden rewards in `soundConfig.ts` are built from these:

- **Struck, not faded in.** `bar(freq, …)` (a quick-mallet `strike`) renders one note the way a soft
  mallet sounds on a marimba bar: a sine fundamental that carries almost
  everything, the octave at a tenth of its level for the first fifth of the
  note, and the double octave — a marimba bar's own overtone, the part the
  ear hears as *wood* — for its first few hundredths of a second. What makes a
  note read as hit rather than generated is its first few milliseconds, so
  that is the only place the partials are allowed; what rings afterwards is a
  plain round tone. Both are exact harmonics, so stacking several notes stays
  consonant.
- **A mallet.** `mallet()` puts ~16 ms of low, wide noise (1.1 kHz falling to
  500 Hz) at the moment of the strike — felt on wood, not a stick on metal. You
  don't hear it as its own event; without it the notes bloom out of nowhere
  and the cue loses its impact.
- **A landing.** Cues accent *toward* the last note and give it a `hold` — the
  arrival stays at full level before it decays. An even run at even volume is a
  scale exercise; a pickup into a held arrival is an announcement. `levelUp`
  is the clearest case: a stamp, one struck pickup, then the octave above it
  struck again and held, with the fifth sounding underneath the landing.
- **An object first.** The bigger rewards begin with the thing on the desk
  doing something — the pencil marking the answer, the card snapping into the
  deck, the stamp on the page — and the note rings over it. The object is what
  a phone speaker carries; the note's low end is what headphones add.
- **A room.** `space` sends the cue to a shared convolution reverb (a
  synthesized impulse response — a small room, pre-delayed, exponentially
  decaying, per-channel noise that darkens as it rings, built once). Dry
  synthesis always sounds like a phone UI; a big room makes every chime ring
  out over the next question. Reward cues use it lightly; interface and paper
  cues stay dry, because a tail on something pressed forty times an hour is
  mud.

## The combo

`correct` climbs. Consecutive right answers walk up `combo.steps`; a long
enough gap, or an explicit `resetSoundCombo('correct')`, drops it back to the
root. This is the app's answer to the oldest problem in game audio: a cue that
fires forty times an hour stops registering. It also quietly does the job a
buzzer would without the punishment — after a miss you *hear* the climb start
over.

**The climb has no top.** A ladder that caps is only a slower version of the
problem it was built to fix: get five in a row and every answer after the fifth
is the same sound again, which is where the old five-step climb ran out. But
you can't just keep going either — walk up far enough and the cue is shrill,
then inaudible.

The way out is that pitch is two things. A note has a *height* (which octave)
and a *chroma* (where in the octave — C, D, E…), and the ear will hear a climb
from chroma alone. So the ladder wraps at the octave and each play is sounded
**twice, an octave apart**, under a loudness window fixed in absolute
frequency: as the run walks up, the upper copy fades out of the top of the
window exactly as fast as the lower one fades in underneath. Chroma marches up
forever; height goes nowhere. This is a **Shepard tone** — the barber's pole,
the endlessly-rising staircase — and it means the twentieth right answer in a
row is still rising, in the same register the first one was in.

Three things keep it pleasant:

- **The rungs are the major pentatonic** (`[0, 2, 4, 7, 9]`) — the scale with no
  wrong notes in it. Every step of a run is consonant with the one before, and
  the wrap from the last rung back to the root is a step like any other.
- **The window is `cos²`**, so the two copies' gains sum to exactly 1 at every
  point of the climb. The cue is never louder than it is written, so the
  headroom the catalogue is tuned for holds all the way up — pinned by a test.
- **The room grows instead of the register.** Pitch can't tell you how long a
  streak is (that's the point of the wrap — every octave sounds the same), so
  `combo.bloom` opens the reverb send up across the first octave and then holds
  it there. It settles *before* the pitch wraps, so the wrap stays seamless. It
  is also what you hear close back down after a miss.

The engine owns the counting (`soundEngine.ts`) and sounds one copy of the cue
per Shepard layer; the decisions are pure and tested (`comboVoicing` /
`comboBloom` / `nextComboIndex` in `soundConfig.ts`). Two call sites end a run:
a wrong answer in `pages/Quiz.tsx` and an "Again" rating in
`pages/Flashcards.tsx`. A sprint (`pages/Sprint.tsx`) plays `check` then
`correct` on each right answer, and its misses end the run the same way. Any
other place that starts playing `correct` should reset the combo on its failure path too.

`fileAway` climbs for the same reason on a much shorter clock. "Clear Completed
Flashcards" fires it once per card, a couple of hundred milliseconds apart, and
the climb is what turns that from a stutter into a scale: the pitch rises card
after card, all the way down the deck. It uses the same pentatonic rungs as
`correct` — the wrap has to be a step like any other, or a nineteen-card sweep
would hit a seam partway through — but no `bloom`, because the cue is dry and
there is no room to open up.

Its run is a single sweep, so `handleClearCompleted` calls
`resetSoundCombo('fileAway')` before starting one rather than relying on the
(deliberately generous) `resetMs` — the first card off a deck of two has to
sound like the first card off a deck of twenty.

`levelUpStep` climbs for the same reason, on the quiz-completion ceremony
(`ConceptLevelUpCeremony`, which since 2026-11-23 plays only for cards collected
for the first time and concepts reaching Level 3): when several concepts level up in one sitting,
playing the full `levelUp` fanfare for every card stops sounding like several
wins the moment it repeats. A lone level-up still gets the fanfare; a run of
them pops into one grid and gets one struck note per card as it lands, a rung
higher each time — the climb itself is the ceremony. That holds for a card
being collected too: in the grid its landing is a rung like any other rather
than a `collect` chime, which would be a second cue for the same landing.
Same pentatonic rungs, same reason as `fileAway`, and the same
`resetSoundCombo` call before the run starts so a two-concept ceremony and a
ten-concept one both climb from the root. A long run lands cards faster than
the cue's 150 ms throttle, which thins the climb to every other card or so
rather than bunching notes together.

## The catalogue

| Cue | When |
| --- | --- |
| `click` | Every control, and under every layer below: a mouse button down and up (`clickDown`, `clickUp`) |
| `press` | A committing action: the solid `Button` variants, or `data-sound="press"`. A rubber stamp |
| `check` | Check, under a quiz question (the button or Enter): a small latch snapping shut |
| `select` | Picking one of several (an answer option, a tab, a radio): the card pushed home, one bright tap |
| `tick` | Ticking an item in a list of choices — a topic, a concept, a question. A pencil tick |
| `untick` | Unticking one: the tick rubbed out with the eraser. Played for a box already ticked (`aria-checked`, `aria-pressed`, or `data-checked` on a row with no role), never for a tab or radio pressed again |
| `tickAll` | Ticking a group at once: a topic row in the quiz setup's Topics. The pencil run down a column |
| `untickAll` | Clearing a group or every pick: a ticked topic row, the one search's and Practice's **Clear**. The eraser swept across |
| `toggleOn` / `toggleOff` | Switches, pitched up or down to match |
| `navigate` | A change of page that lays a sheet over the one being read (`push`). Silent |
| `back` | Back, or a link up a place (`pop`). Silent |
| `slide` | A move between the four places (`next` / `prev`). Silent |
| `open` / `close` | A popup, sheet or the reader arriving or leaving, however it was closed: a knock, and a lower, firmer one. Played by `OverlaySound` |
| `dismiss` | A sheet pulled off the screen by its handle: one light tap |
| `lift` / `lay` | A menu or dropdown opening and closing: a light tap, higher then lower |
| `unfold` / `fold` | A disclosure folded open or shut (`aria-expanded`, a `<summary>`, a pressed Show more): a paper crease |
| `discard` | Removing something: a card from the deck, an exam, a workflow or a step, Leave on the Return to quiz pill. Dropped into the tray |
| `pickUp` / `putDown` | A drag starting and ending: the Deck's reorder, a Concept Craft card dropped on the board |
| `connect` | A workflow step linked to another as it is added: a wooden peg tapped home |
| `copy` | Something copied to the clipboard (a link, a value, a brief, a room code): a slip torn off a carbon pad |
| `snip` | A clip taken: letting go of the Clips box over something worth keeping. A pair of scissors closing |
| `fileIn` | A file taken in: a CSV on a workflow (added or replaced), files uploaded into a project. A sheet dropped into the in-tray |
| `loading` / `loaded` | A wait long enough to show: a desk drawer pulled out, and pushed home when what was waited for arrives. Played by `LoadingSound` — see "Waiting" |
| `focusOpen` / `focusClose` | An image or an equation brought up to look at, and put away: a loupe set down on the page and lifted off. Played by `OverlaySound` for a `lens` overlay — see "The loupe" |
| `viewNext` / `viewPrev` | The next or previous image or equation under the loupe: a tap with an answering one |
| `viewEdge` | An arrow key with nowhere to go, in the loupe or the PDF reader: the print nudged against the end of the stack |
| `lensIn` / `lensOut` | A zoom step in or out of an image, an equation or a PDF page: the loupe's ring turned a stop |
| `planStroke` / `planForm` | The study plan forming at the end of Add an exam: a pencil stroke per day filled, then an open fifth |
| `page` | A flick within one surface: a flashcard turning over, a page already open being returned to. The edge flicked and the sheet falling, no slide |
| `ruffle` | Stepping through a sequence: a Previous / Next footer, or a drag along the position bar above it. The quietest cue in the app — see "Stepping through a sequence" |
| `shuffle` | Riffling the flashcard deck into a new order, and the quiz card's Shuffle |
| `draw` | One question dealt onto the quiz card after Shuffle's riffle: one per question drawn, so the run is as long as the draw. Paced by `lib/drawRun.ts` (fitted to about 1.4 s, 28 to 110 ms apart), unthrottled so none is dropped, no note. The list counts up with it; reduced motion shows the draw at once, silent. The pre-quiz New concepts list deals the quiz the same way, one `conceptDeal` card per question, after `begin` |
| `fileAway` | One finished card going green and collapsing into itself during "Clear Completed Flashcards". Climbs across the sweep — see "The combo" |
| `correct` | A right answer in a run: quiz, flashcard "Got it". Climbs endlessly across a run — see "The combo". Not the collect check — see "Collecting a card" |
| `fix` | A past mistake answered right: a question in the Fix mistakes step of Today's session, or in a quiz launched from the results' **Fix these N** or a Practice Exam debrief's section (`fix=1`, `isFixAttempt` in `lib/sessionSteps.ts`). The old answer struck out in pencil, under `correct`'s own note, which still climbs the run. Only where `correct` would play: revealed answers, never a miss |
| `addToDeck` | A card filed into the study deck ("Add to Flashcards") |
| `collect` | A flashcard landing in the deck via the collect ceremony — a lone card; in a grid of several, each landing is a `levelUpStep` rung |
| `levelUp` | A concept climbing the mastery ladder — a lone one, on the quiz-completion ceremony |
| `levelUpStep` | One card landing in the grid when a *run* of concepts levels up on the same ceremony — a rung higher per card instead of repeating `levelUp`. Climbs — see "The combo" |
| `crank`, then `levelClick` / `tick`, on Your concepts | The results' Your concepts played in turn (`YourConcepts` in `pages/Review.tsx`, `conceptFillPlan` in `lib/sessionResults.ts`): as each square fills, a crank's tooth (`crank`, a pawl over a wooden ratchet, no note) clicks each time it climbs a twelfth of the square, placed on the fill's own curve (`CONCEPT_FILL_CURVE`, which the CSS reads) so a tooth sounds as the fill passes it; a level up fills to the top and its new square pops in on a hard click (`levelClick`: two snaps, no note) with the level-up chime (`levelUpStep`, a rung higher for each level up in the list), its check after on the pencil `tick`. The cues start on the frame the animations do. The syllabus counts after the last has settled |
| `syllabusTick` | One point of the syllabus counted up on the results screen (`components/session/SyllabusGain.tsx`): a tally counter's wheel clicking over, a short wooden note a rung higher per point. Climbs — see "The combo" |
| `checkOff` | One of Today's ticks landing after a quiz (`hooks/useDoneReveal.ts`): a crisp snap of a wooden checkbox clicking shut and a short wooden note a rung higher per tick, so a session's concepts ticking off one after another climb. A concept's line still has the ruler's `strikeThrough` under it. Climbs — see "The combo" |
| `reward` | Gems paid out — quest collect, study-plan bonus, a store purchase. Glass beads in a dish |
| `streak` | The daily streak growing. A candle lit: two wooden notes rising and a crackle |
| `complete` | A quiz or study session finishing. The book closed, the desk bell rung once |
| `begin` | Pressing Start Quiz — every button in the app that opens one. The book set down and one struck note |
| `launch` | The *second* Start Quiz, on the pre-quiz collect gate: the press that puts a question on screen. `begin`'s note with the fifth on top |
| `study` | Opening the flashcard study view: the Study toggle, a card's "Study" action, "Study again" |
| `buzz` · `countIn` · `go` · `lockIn` · `opponentIn` · `steal` · `clockTick` · `reaction` · `matchFound` | Quiz Battle's own cues — see "Quiz Battle" below. `clockTick` also sounds once as a Practice Exam's timer turns amber |

The desk's hundred small sounds, one per moment (a stamp on a date, an adding machine when a tool's answer settles, a sticker peeled), are listed with their cue names in [sound-ideas.md](sound-ideas.md); their recipes are `lib/soundDesk.ts`.

Some cues are reused for moments outside their family: `page` turns a quiz's
question (Next, the arrow keys and a swipe alike) and chooses an exam in the
switcher.

## The loupe

Looking closer at something already on the page — a figure tapped open
(`components/wiki/ImageGalleryModal.tsx`), an equation in math focus
(`components/MathFocusOverlay.tsx`), a PDF page zoomed — has its own family,
a magnifying loupe over glossy prints, so stepping through figures never
sounds like stepping through a reading.

- **Opening and closing** is the loupe set down and lifted off (`focusOpen`,
  `focusClose`). Both viewers carry `data-overlay-sound="lens"`, and
  `OverlaySound` plays it; their close buttons are `data-sound="none"`, so
  putting the loupe away is one sound. A sheet arriving or leaving in the same
  batch outranks it.
- **Next and previous** are a tap each (`viewNext`,
  `viewPrev`), from the arrow keys, the chevrons and the thumbnails alike. The
  arrow buttons are `data-sound="none"` so the step is the one sound.
- **An arrow key at the end** knocks against the end of the stack
  (`viewEdge`). A disabled button can't be pressed, so only the keys reach
  it. It's no mistake, so nothing sour. The PDF reader's page keys do the
  same; its page turns stay `ruffle`, because a PDF is read, not looked at.
- **Zoom** is the lens moving (`lensIn`, `lensOut`), on the Community and Jobs
  globe too (its + and − buttons are `data-sound="none"`, so the lens is the
  one sound), where a flight across the globe to a city is `globeSpin`. A pinch or a wheel zooms
  sixty times a second, so `zoomCue` in `lib/soundInteractions.ts` cuts the
  range into half-octave steps (1×, 1.41×, 2×, 2.83×, 4×, counted from the
  page's fit in the PDF reader) and only crossing one is heard: a slow pinch is
  a ratchet. A key press (`+`, `−`, `0`) is a step and always sounds; math focus has only the
  keys, with no zoom control on screen.

## Windows, menus and folds

Opening used to be wired surface by surface and closing almost never was, so
Escape, a tap on the backdrop and a sheet pulled down by its handle closed in
silence. Now one observer, `components/OverlaySound.tsx`, hears every overlay
come and go, the way `OverlayExit` draws their leaving: anything with
`paper-scrim`, `paper-fade`, `paper-drop` or `concept-popup-aside`, a
`role="menu"` or `role="listbox"`, or a `data-overlay-sound`. A surface wires
none of it.

| What | Arriving | Leaving |
| --- | --- | --- |
| A sheet: `Popup`, `InfoSheet`, a dialog, the reader, the PDF reader | `open` | `close`, or `dismiss` when its handle pulled it away |
| A menu: a dropdown, a `paper-drop` panel, a More menu (`<Popup sound="menu">`) | `lift` | `lay` |

`lib/overlaySound.ts` is the decision, pure and tested:

- **One batch, one cue.** An arrival outranks a leaving (a menu row that opens
  a popup is heard as the popup opening), and a sheet outranks a menu.
- **Content changing in place is silent.** The same kind arriving where it
  left (the exam switcher stepping to its next question, a menu to its next
  level) plays nothing.
- **A page move takes its overlays with it**, and has its own cue, so the
  observer is quiet for `PAGE_MOVE_QUIET_MS` after the address changes.
- **Nothing before the first gesture**, so a popup restored from the address
  at load doesn't try to play before the page may.

It runs under reduced motion and during a page move, unlike `OverlayExit`:
less motion is not less sound. A Close button inside an overlay (an
`aria-label` starting "Close") plays no press, since the leaving is its cue.

**Folds** are the press listener's: a control with `aria-expanded` (and no
`aria-haspopup`, which marks a menu's or a dialog's trigger, heard by what it
opens) or a `<summary>` plays `unfold` or `fold` by the state it is leaving.
When one objective shuts as another opens, only the press sounds, so only
`unfold`. Show more unfolds when pressed and is silent when it loads by
itself.

**A moment's cue can cover what it causes.** Removing something (`discard`)
and choosing an exam in the switcher (`page`) each close a sheet or a menu and
may move the page; `holdFollowUps` in `soundEngine.ts` keeps that `close`,
`lay` and page-move cue quiet for a moment, the way `begin` already covers
`navigate`.

**Dragging** plays `pickUp` once the drag is past the touch slop and
`putDown` when the card settles; nothing while it travels. Where a drop does
something bigger (a connection in Concept Craft) that cue plays instead.

### Silent by design

| Moment | Why |
| --- | --- |
| A toast arriving | The action that caused it already sounded (Add to Flashcards is `addToDeck`) |
| An error, a failed load, no results | Mistakes are silent, and an error is not something the reader did |
| The Tutor's bubble appearing unasked | Its quiet rules are the feature; tapping the Tutor sounds its panel |
| The daily goal met | It is met at the end of a quiz, where `complete` already rings |
| A sheet resized by its handle | A drag, like scrolling: only letting it go off the edge sounds |
| Podcast play and pause | The voice starting or stopping is the feedback |
| A timed quiz running out of time | The clock counts on; a sound there would be the buzzer rule 8 forbids |
| Show more loading as the list nears its foot | Nothing the reader pressed |
| A wait the loading mark doesn't show for | Under 300 ms nothing is drawn, so nothing is heard ("Waiting") |
| A count tweening, content arriving, a list or a pick sliding | Each follows a press or a page move that already sounded (Audit, 2026-12-19) |
| Spotlight's focus moving | It moves with the scroll |
| Scrubbing the podcast | The voice moving is the feedback |

## Waiting

A page's chunk or its data reports no progress, so the app shows a wait only
as "working": the loading mark (`components/LoadingMark.tsx`), which fades in
after 300 ms, or a spinner beside a "Loading…" line. One observer,
`components/LoadingSound.tsx`, hears them the way `OverlaySound` hears
popups, and `lib/loadingSound.ts` is the decision, pure and tested.

- **A wait is a drawer, not a sound that runs.** `loading` is a wooden drawer
  pulled out to look for the sheet, once, as the wait shows; `loaded` is the
  drawer pushed home when it ends. Nothing plays in between: the rules forbid
  ambience, and a loop under a slow connection is the worst place for one.
- **A wait too short to show is silent.** The observer waits as long as the
  mark does (`LOADING_HEARD_MS`, 300 ms) before it is heard, so a fast load
  draws nothing and sounds nothing.
- **`loaded` answers a `loading`.** A wait that was never heard (before the
  first gesture, over `begin`'s note, while a moment's cue holds the
  follow-ups) ends silently too.
- **A wait the reader left ends silently.** If the page changed under it, the
  move has its own cue.
- **One wait at a time.** Several loading lines on screen at once, or one
  swapped for another in the same batch, are one wait.
- **A spinner inside a control is the control's.** Save, Join or Redeem
  showing a spinner is heard by what it does when it finishes, not as a wait.
  Anything else opts in with `data-loading-sound` on it or around it, and
  `data-loading-sound="none"` opts out: Quiz Battle's "Waiting for …" lines
  do, since the battle has its own cues for the other player arriving.

## The cues that start something

Everything else in the catalogue marks a thing that already happened, which is
why everything else can be a chime. `begin`, `launch` and `study` mark a thing
about to happen, and that needs a different shape.

**`begin` and `launch` are one phrase across two presses.** Start Quiz opens the
quiz, and when it covers concepts that are still New the collect gate's own
Start Quiz is what puts a question on screen. The same cue twice made the first
press sound like it hadn't worked, so they differ: `begin` is the book set down
with one wooden note, a D, left hanging, and `launch` is that note struck again
with the **fifth** on top. Not the octave: a quiz is being opened, not
concluded, and resolving home is `complete`'s shape. A quiz without the gate
hears only the first.

Both had a run-up of taps until 2027-01-02. It put three and four sounds after
one press, so it went.

**`study` needs to not be a reward.** The tempting move is to reuse a
celebration cue for the Study button, and it's wrong twice over: opening your own
deck is not an achievement, and a cue that congratulates you for a press you make
twenty times a session wears out fast. So `study` has no triad and no third in
it — just an open fifth on wood, the interval with no mood attached — pulled warm
(the lowpass is the darkest in the catalogue). It begins with the deck squared off
on the desk, like the rest of the flashcard family.

All three are pinned by tests — the one note and the
fifth that joins it, the missing third, and the loudness window that keeps them above the
interface and under `complete`.

### The session intro

Today's Start plays `begin` and opens the session intro
(`components/today/SessionIntro.tsx`), which is heard from end to end on cues
the desk already has. Nothing new was written for it:

| Moment | Cue |
| --- | --- |
| Today's card grows into the screen | nothing: `begin`'s note is still ringing |
| Today's concepts land, all at once | `deal`, once |
| How many questions there are on them | `putDown` |
| A question that covers a concept first (the first twelve) | `tick` |
| Each question slid onto the session (the first twelve) | `fileAway`, a rung higher each time |
| Every concept covered, on the closing count | `planForm`, the open fifth |
| The intro ends, or is skipped | `launch` |

So the intro sits inside the Start phrase: `begin` leaves its D hanging, the
questions climb, and `launch` strikes it again with the fifth on top as the first question opens. A skip ends it the same way.

**It keeps time.** Every step lands on a grid of eighths at 84 bpm, the tempo of
the battle music.
The clock runs against when the intro opened, not timer after timer, so a late
timer never pushes the rest off the beat. The questions drop in a dotted
sixteenth apart, or a sixteenth or thirty-second when there are many, all
within seven eighths;
past twenty or so they land faster and silently rather than running long. The step sizes are always longer than
the cue's throttle, so no cue is swallowed. With reduced motion the steps don't
play and only `launch` is heard.

## Stepping through a sequence

Six surfaces share the same footer — a position bar over Previous / Next — and
all six make the same sound when you move through them: the concept popup,
the exam-PDF reader, flashcard study, the concept detail modal, mistakes
review and math focus. Math focus's own Previous / Next and arrow keys are the
loupe's (`viewNext` / `viewPrev`, see "The loupe"); a drag along its bar is
still `ruffle`.

That sound is `ruffle`, and it is written around one fact: the bar is
*scrubbable*, so it fires **while a finger is still moving**. Dragging through a
423-page examiner's report crosses a stop every few pixels, a dozen-plus times
a second until the throttle catches it. Nothing else in the app is asked to
repeat like that.

So it is built to be survived rather than noticed:

- **The quietest cue in the catalogue** — under the press transient it shares a
  footer with, pinned by a test. If thumbing through a document is the loudest
  thing on screen, the cue is wrong.
- **Three short brushes, not one.** A single burst repeated quickly reads
  as a stutter of the same sound; three flicking past read
  as sheets moving against each other. That is the difference between a drag
  sounding like thumbing a stack and sounding like a machine gun.
- **Dark and over in 70 ms**, so consecutive stops overlap into a riffle rather
  than queueing up as separate events.
- **Falling, not arriving.** The brushes drop in pitch and fade as they go.
  Nothing about moving one stop should feel like an event.

The cue lives in `NavProgressBar` itself (`moveTo`), so every scrubbable bar
gets it without opting in, and each footer's own Previous / Next plays the same
cue — stepping one item and dragging past ten are then the same gesture at
different speeds. The bar keeps `data-sound="none"` so the delegated listener
can't stack a press cue on the first stop of a drag.

A quiz's own bar, `SessionProgress` (`components/session/`), is drawn
differently but scrubs the same way, so it plays the same `ruffle` per question
crossed (and for Home / End). A quiz's Next, arrow keys and swipe stay `page`:
those turn one question; the bar jumps.

`page` is what's left over for a single sheet actually turning: a flashcard
flipping over, a stacked page being returned to. (An image gallery stepping on
is the loupe's `viewNext`.)

## Collecting a card

Collecting is the longest ceremony in the app — a modal opens, a check is
answered, a card spins, dissolves and lands — and it is also a flow you run
*five times in a row* off the pre-quiz collect gate. That combination is what
makes rule 10 load-bearing here: every cue stacked onto it is heard five times
before the quiz has even started.

So the whole flow makes four sounds, one per thing that actually happened:

| | |
| --- | --- |
| The modal opens | `open` — the same knock every modal in the app gets |
| An option is tapped | `select` — the reader's own press |
| **The card lands** | **`collect` — the one success chime** |
| The modal closes | `close` |

Two cues used to sit on top of that and both are gone:

- **`unlock`**, a 1.5-second drone that swelled under the `open` as the check
  appeared. Two cues for one event (rule 10), and the one carrying the mood was
  the longer of the two, so opening five checks in a row was five overlapping
  drones. The cue is deleted, not just unhooked — nothing else played it.
- **`correct`**, fired the instant the right option was tapped, a beat ahead of
  `collect`. It made passing a one-question gate sound like two separate wins.
  The check is the *door* to the ceremony, not a reward beside it, so the
  landing keeps the chime and the answer keeps only its press.

Dropping `correct` here also fixes something quieter. `correct` climbs a combo,
and a climb only means anything if something ends it — which is why the quiz and
the flashcard rating both call `resetSoundCombo` on their failure paths. The
collect check has no such path: a wrong answer is deliberately silent and shuts
the card behind a lockout. So a collect dropped into the middle of a quiz was
walking the streak's pitch up without being part of the streak.

The reduced-motion path skips the spin and the bloom, so `collect` fires
immediately instead of after the spin — same one chime, just sooner.

## Quiz Battle

A battle (`docs/quiz-battle.md`) is a race, and it needs a few things a quiz
doesn't: a buzzer, a count-in that sounds like a clock, the other player's
moves heard without being mistaken for your own verdict, and music. The cues
live in `BATTLE_RECIPES` in `soundConfig.ts` and keep every rule above;
`soundConfig.test.ts`'s *battle cues* pins the ones particular to them:

- **The moments and the things under them** (rule 8). `buzz`, `steal`, `go` and
  `matchFound` are moments and ring in the room; `countIn`, `lockIn` and
  `clockTick` keep time and are dry. What sits *under* a verdict — `lockIn`,
  `opponentIn`, `clockTick`, `reaction` — is quieter than `correct`; a `steal`
  is louder, because taking a question off the other player is the best thing
  that happens in a buzzer battle.
- **Rising phrases.** `buzz` is a fourth up over a low glide, `steal` a line
  that climbs past `correct`, `matchFound` a fifth up; `go` lands an octave over
  the count-in's G4, so the count-in and the question read as one phrase.
- **The other player has no pitch.** `opponentIn` is two soft knocks of noise
  and `clockTick` is noise too, so neither can be heard as a right or wrong
  answer. There is still no cue for a miss, a wrong buzz or a lost round (rule 7).

### The music

`lib/battleMusic.ts` writes a generative score — 84 bpm, an eight-bar harmony
under a marimba line drawn fresh each beat — at three intensities the game moves
it between (calm, play, pressure); `lib/battleMusicPlayer.ts` plays it with the
standard Web Audio look-ahead scheduler onto the same output and room as the
cues (`soundGraph()` in `soundEngine.ts`). It is held to the same rules as the
catalogue, and tested for them: every note from the pentatonic (rule 11 — a
cue landing on the music can't clash with it) and nothing that sustains above
1 kHz (rule 6). Its bus sits about 9 dB under a right answer and through a
2.2 kHz low-pass: the music is the room the game happens in, never something
competing with it. It is off with the app's mute, off with its own switch
(`actuarial-notes-battle-music`), and off while the tab is hidden.

## The soundtrack

**Built, not shipped** (2026-12-19): `SOUNDTRACK_ENABLED` in
`lib/featureFlags.ts` is off, so Settings has no Soundtrack row and the player
is never fetched. The voice below ships without it. With the flag on:

The rest of the app has music too, and it is **off until the reader turns it
on** (Settings → Sound → Soundtrack; `soundtrackSwitch.ts`, stored under
`actuarial-notes-soundtrack`). Turning it on with the app's sound off turns
the sound on as well; the app's mute silences it. The player is a chunk of its
own, fetched only once the switch is on, so a reader who never asks for music
downloads none of it.

It is written as a **documentary score**: a small ensemble that sounds like
someone working something out. A marimba keeps a figure of eight eighths going
(it mutates one step a bar, about a bar in three, so it is never quite the same
twice); a string section holds the chord, bowed in slowly, three detuned saws
with a low-pass that follows the pitch and a vibrato that arrives late; cellos
sit under it; pizzicato walks when the music has somewhere to go
(`musicVoices.ts`: `marimba`, `strings`, `cello`, `pizz`, beside the battle's
voices). The harmony is six pentatonic chords, quartal and suspended, so
nothing ever fully resolves until it is asked to (`CHORDS` in
`lib/soundtrack.ts`), at the same 84 bpm the session intro keeps time to.

**Curiosity** is two motifs. A **question** is four string notes rising and
stopping off the root, so the ear waits for the rest; an **answer** falls onto
the root, with a pizzicato under its last note. Opening a page (`navigate`,
`pageStack`) asks; something learned (`levelUp`, `collect`, `planForm`,
`streak`, `addToDeck`) answers. Learn also asks on its own every eight bars, as
a reader turns things over. A finished session (`complete`) owes a
**cadence**: the whole section on C, the cellos low, the answer falling home,
on the next bar line. What is owed waits for a beat that can take it, and a
cadence outranks an answer, which outranks a question.

**Where the reader is** sets the mood (`moodFor`, `SCORES`):

| Mood | Where | What plays |
| --- | --- | --- |
| `read` | Learn | The sparest and darkest: Am, Esus, C, a question chord, two bars each, the marimba on one and three, and the question every eight bars |
| `today` | Today, You and the rest | C, G6, Am, Dsus, two bars each, the figure light |
| `practice` | Practice and its sheets | A chord every bar, the figure on every beat |
| `session` | A quiz | Eight chords, a bar each, and the run below |
| `results` | The results | The cadence, then a slow two-bar walk home |
| `apply` | Apply, Tools, Workflows | A chord every bar from Dsus, a little brighter |
| none | Quiz Battle, a class | The battle has its own score and a class its voice |

A move between places changes the mood on the next bar line, from the new
mood's top, its first two bars at half intensity: a page move is heard as the
next phrase, never a cut.

**The ensemble comes in by layers** as the intensity rises (`composeScoreBeat`):

| From | What joins |
| --- | --- |
| 0 | The strings, the cellos, the marimba on one and three |
| 0.3 | The marimba on every beat |
| 0.45 | Pizzicato on one and three; the figure in eighths at 0.5 |
| 0.6 | Violins an octave over the chord; a felt pulse in a quiz |
| 0.7 | Pizzicato on every beat; in a quiz the cellos drive in eighths |
| 0.8 | Sixteenths echoing the figure; the pulse on every beat |
| 0.9 | A shaker on the off-beats (a quiz, or pressure) |

In a quiz each `correct` or `fix` lifts the **energy**, which reaches the top
after eight in a row (`STREAK_FULL`), climbing a quarter a beat and falling
twice as fast. A miss is heard the way the `correct` climb hears it
(`resetSoundCombo`) and the energy falls back; still no cue for a miss (rule 8),
the music only stops building. A timed quiz turning amber (`clockTick`) is
**pressure**: 0.85 or more, whatever the run. `begin` clears all of it.

**The time of day** colours it (`timeOfDay`): a touch brighter before 11, softer
after 10 at night, the marimba's figure a fifth lower.

It rests whenever any of these fail: the switch on, the app's sound on, the tab
showing, a touch, key or scroll in the last two minutes (`IDLE_MS`), no battle
score playing, and no voice holding the speaker (the podcast, a class, a
Community episode; `audioClaimed()` in `lib/audioFocus.ts`). It fades in over
three seconds and out over a second and a half, and ducks to 0.3 under the
guide's voice.

It keeps every rule the battle score does, and `soundtrack.test.ts` pins them:
every note from the pentatonic in every mood and time of day, nothing held
above 1 kHz (`TOP_MIDI`), the off switch by default, the moods' order of
busyness (reading the sparest, a quiz on a run the busiest), the layers coming
in, the question ending off the root and the answer on it. Its bus sits at 0.1,
under the battle score's 0.13.

### The voice

**Not shipped for now (2026-12-20):** `GUIDE_VOICE_ENABLED` in
`lib/featureFlags.ts` is off, so the Settings row is hidden and
`GuideVoice.tsx` never fetches the listener, whatever the stored choice says.
With the flag on, everything below holds.

A voice says one short line at a few moments. It is **off until the reader
turns it on** (Settings → Sound → *Voice at key moments*; `isGuideOn` in
`soundtrackSwitch.ts`, stored under `actuarial-notes-voice`), and it does not
need the soundtrack. `components/GuideVoice.tsx` fetches its listener
(`lib/guideListener.ts`) only once it is on; the listener hears the cues the
app plays (`onSoundPlayed`), counts a run (`runAfter`) and tells it the page
arrived on. Every line is a fixed sentence, `GUIDE_BRIDGES` in
`lib/guideLines.ts`; no model writes anything. The moments (`momentForCue`,
`momentForPath` in `lib/soundtrackGuide.ts`):

| Moment | When |
| --- | --- |
| `today`, `learn` | Arriving on Today (`/dashboard`) or anywhere in Learn |
| `begin` | A quiz starts |
| `run5`, `run10` | Five and ten right in a row |
| `level` | A concept goes up a level |
| `finish` | A session ends |
| `plan` | A study plan forms |
| `streak` | The streak grows |
| `back` | A tap, a key or the tab shown again after ten minutes without one |

It is meant to be rare. A minute between lines (twenty seconds before one that
ends something: `finish`, `level`, `streak`), each moment only so often a day
(`DAILY`), twelve lines a day in all, and a moment's lines taken in turn; the
diary is kept in the browser (`actuarial-notes-guide-diary`). It never speaks
over another voice, a hidden tab, a muted app or the browser's own speech, and
nothing is said for a miss. Each line waits for its cue to ring out
(`DELAY_MS`), and the soundtrack, where it plays, ducks under it.

The voice is Ami's, the podcast's: the lines are `bridge/guide-…` clips that
`quiz/scripts/podcast-segments.mjs sync` records with the rest, checked against
their text's hash like every clip (`bridgeText` in `lib/podcast.ts`). Until a
line is recorded, or where the bucket can't be reached, the browser's own voice
says it, preferring a natural English one (`pickVoice` in `lib/guideVoice.ts`).
`soundtrackGuide.test.ts` holds the rules: every moment has a line, every line
is a bridge, short and without an exclamation mark.

## The exam themes

Adding an exam plays its theme while its cover draws in (`style-guide.md` §14.6): a tune of its own
for each of the 55 exams that can be added. Asked for by the maintainer on 2026-12-30, and made
simple on 2027-01-01: the first version had up to four instruments and two dozen notes to a theme.

| File | Role |
| --- | --- |
| `lib/examThemes.ts` | The score, as data: one line of notes each, a word a step. Pure and tested |
| `lib/examThemePlayer.ts` | Plays it once on `soundGraph()`, so the volume and the mute are the cues' own, in a hall of its own. Fetched, and the hall built, while the reader chooses |
| `scripts/exam_swells.py` | Renders the orchestra's three chords into `quiz/src/assets/exam-swells/` |

**A theme is one idea on one instrument.** Two to six notes on a kalimba. What accompanies it
is the hall and one orchestral swell, the same for every exam but for its chord. If a new tune needs a second line to make sense, it is the
wrong tune.

- **On the ladder, each exam has a tune that draws what it is about.** Exam P is a coin: high, low,
  then the average between them. Exam 5 is the claims triangle: three notes, two, one. The comment
  above each says what it draws.
- **Off the ladder, a series is one tune, started a note higher for each exam**, as it is one colour,
  brighter for each (`EXAM_SERIES`). Write the first exam's tune and the rest follow.

`examThemes.test.ts` holds the rest: every exam with a colour has a theme; the notes are the key's,
from C4 to A5, where a phone plays them; no two tunes have the same shape; a theme lands 0.85 to
1.5 s in, once the name has settled on the cover, and has rung out 2.1 s later.

**The place it is played in** (the maintainer's request, 2027-01-01: better sound, a reverb that moves,
immersive). The tune stayed as simple as it was; what changed is the room around it, all of it in
`examThemePlayer.ts` and pinned as data in `examThemes.ts`:

- **A hall of its own** (`HALL`, `hallImpulse`): 1.8 s where the cues' study is 0.6 s, its walls
  further off, and six single reflections ahead of the tail, alternating sides. A theme may have it
  because it is heard once an exam; a cue heard forty times an hour may not (rule 6's room stays small).
- **The hall follows the tune.** A note with another close behind it is sent almost dry, so a run is
  heard as it is played; a note left alone is given to the hall, which fills the quiet after it; the
  last note gets the most, half of itself (`wet` on each note of `themeNotes`). The hall's return also steps back by
  half as each note is struck and comes up behind it, and its top end opens from 2.2 to 3.8 kHz once
  the tune has landed.
- **The last note echoes once**, quietly, from the far side, darker.
- **Each note stands where its tine would**, low to the left and high to the right, no further than a
  third of the way out (`pan`), so a phone's one speaker loses nothing that matters.
- **No two plays are alike**: each note is up to 4 ms early or late and 4% harder or softer.

**The instrument is a kalimba**, the maintainer's choice by ear on 2027-01-02 from nine built for the
purpose (five imitations, four synthesizers; the other eight were deleted). A steel tine on a wooden
box: overtones far off the harmonic series and gone in a tenth of a second, the box answering an
octave below, and the thumb. It is drawn in `examThemePlayer.ts` and is the themes' alone.

**The tunes are played rubato** (the maintainer's request, 2027-01-02: slower, and freer). A theme is written in
even steps and played by `playedAt`: about half as slow again, lingering over the opening, moving on through the
middle and holding back before the last note. The time taken is given back, so the rhythm bends and never breaks.

**An orchestra swells behind it** (the same day, in three goes: strings and a horn; then a double bass,
jazzier chords and more reverb; then truer strings). One chord, held once: basses and cellos, then violas, violins and
a horn, up from almost nothing, let go over two seconds, and left ringing in the hall. The tune stays in front.

- **It is a recording.** String sections, a double bass, a solo violin and a horn from VS Chamber Orchestra, Community
  Edition (Versilian Studios, CC0), mixed by `scripts/exam_swells.py`. The synth strings in `musicVoices.ts`
  are not used. Never hand-edit the files: change the script and run it again.
- **What makes it people and not a pad.** Each note is two desks from two recordings, never one twice, a hair apart
  in pitch, place, entry, crest and release. Each starts with its own bow catching the string, and is only
  half levelled, so its own swelling is kept. As it rises the loud recordings take over from the
  soft ones, so it grows brighter as well as louder. One solo violin sits on the top line, just heard.
- **Three chords, chosen by the note the tune lands on** (`themeSwell`): C major nine for E or G, F major
  nine for C or A, G six-nine for D. They are the one place a theme leaves the pentatonic, for B and F, and no
  chord has a note a semitone from the landing. A new tune needs nothing more.
- **The bass is for headphones, and its octave for a phone.** It plays the root, C2 to G2, and the cellos double it an
  octave up, where a phone can sound it. It goes past the tune's 200 Hz floor, so it is held down instead: set to one
  level under every chord, and never above 0.04 of full scale, a quarter of what `complete` puts down there.
- **It crests 0.35 s after the last note, never with it** (`SWELL_AFTER`), as the note dies away. The
  ending a phone broke up on was everything arriving at once. A theme that lands early starts partway
  up the swell, so the crest is always on time.
- **Its hall is a real one**: the Arvedi Auditorium in Cremona, built for string instruments and measured with a
  source at each chair of a quartet, so each section answers from its own place on the stage. It rings for 1.4 s; it
  is let ring longer, with a soft generated tail (4.6 s) under it. CC BY 4.0: the credit is in
  `quiz/src/assets/exam-swells/CREDITS.md` and stays with the files. More reverb goes here, not on the
  kalimba, whose last note is kept light (below). A hall is set by what it gives back of a held note (`as_loud`); set by
  its energy, it drowned the strings and made each chord's level a matter of luck.
- **No cymbal.** A cymbal roll is a band of noise that swells, which rule 5 forbids.
- **104 KB, and only the chord needed**, fetched once the exam is picked. If it hasn't arrived when the
  theme starts, the tune plays alone; it never comes in late.

**The ending is kept light** (the same day: on the maintainer's phone the last note's reverb was too
strong, and the speaker broke up). The last note had been given the whole hall, a loud echo and an
octave under it, all at once. Now it gets half the hall, a quiet echo and no low note; the hall's
return is a third lower and opens to 3.8 kHz, not 6.5; and nothing of the tune plays under 200 Hz,
which a phone can't sound and is only shaken by. Don't add to the ending without a phone in hand.

**Measured, not heard.** Rendered through the engine in Chromium: every theme peaks 2 to 8 dB under
`complete` (A-weighted, loudest tenth of a second), around the level of `correct`, and never above
0.17 of full scale. The tune's hall after the last note is 16 to 20 dB under the notes, 8 dB less than
before it was lightened. At its crest the orchestra is 2 to 6 dB under the loudest
of the tune (5 in the middle).

**When it plays.** Once, as the exam is added, motion or not. It fades when the reader picks a button
on the cover. It is silent with the sound off, under a voice (`audioClaimed`), and while the browser
is holding audio back, since notes queued then would sound later over something else. The date card
on a question page and on Today (`ExamDateAsk`) plays neither cover nor theme.

## Concept Craft

The board (`docs/concept-craft.md`) adds no cues of its own; it says what
happened with the catalogue's. A connection that makes new concepts is
`collect` — cards landing on the board, the find worth keeping — and one that
adds a line alone `correct`, climbing the combo like a run of right answers; a
pair nothing connects calls `resetCombo` and plays nothing (rule 7), the card
going back being the whole of the feedback. A topic's last connection is
`complete`; picking a deck card up to play it by tapping is `select`, and a card dragged
and dropped on the board, not on another card, is `pickUp` then `putDown`. The board's own cards, its strengths and the deck's tiles carry
`data-sound="none"`: a tap and the start of a drag are the same press, and the
cue belongs to what the press turns out to have done.

## Audit, 2026-12-19

A pass over every surface that moves (anything animating, dragging, zooming or
counting) for one that moves in silence. The desk cues were already wired to
all but two moments (`partTurn`, whose moment the app doesn't have, and
`abacus`, whose Solve for strip Template v4 removed). What moved with no sound:

| Moment | Now |
| --- | --- |
| Clips: the screen dimmed, a box dragged, the clip taken | The dimmed layer is a `lens` overlay (`focusOpen` / `focusClose`, Cancel silent so the leaving is its cue); letting go of a box is `snip` |
| The Community and Jobs globe zoomed (wheel, pinch, double tap, + and −) | `lensIn` / `lensOut` through `zoomCue`, a ratchet for a pinch; the buttons are silent so the lens is the one sound |
| The globe flying across the world to a city | `globeSpin` as it sets off (not on the small corner map) |
| A tool's slider dragged (the template, the simple tool, the card and a grid's cell), or a number box dragged sideways | `sliderDetent` at a round value (1, 2, 5 × 10ⁿ), as the distribution simulator does; the answer settling is still `addingMachine` |

Silent on purpose, and added to "Silent by design":

| Moment | Why |
| --- | --- |
| A figure counting to a new value (`AnimatedNumber`) | The press that changed it sounded; a count is its echo |
| Content rising in (`ArriveIn`), a list's items sliding (`useFlipList`), a pick's fill sliding (`PickSlide`) | Each follows a press or a page move that has its cue |
| Spotlight moving to the next block | It moves with the scroll, and scrolling is silent |
| Scrubbing the podcast or Read along | The voice moving is the feedback, as with play and pause |
| The year range on the Resources heatmap | Behind the Research flag; it joins the slider rule when it returns |

## Wiring a new interaction

Most of the time you don't: a `<button>` gets `click` for free from the
delegated listener, and a `role="checkbox"` gets `tick` (or `untick` when it
is already ticked). Nothing pressable goes unheard: a press on a `<label>` is
a press on its control, and an element that is none of the tags or roles the
listener knows but is drawn with the pointer cursor (a row with its own click
handler) gets `click` too. Beyond that,

- **A different cue for one control** — add `data-sound="ruffle"` (any cue name).
- **A row in a picker that isn't a checkbox** — the topic and concept lists are
  built from plain `<button>`s, so they carry `data-sound="tick"` (or
  `tickAll` for a row that picks a group) and state their ticked state, so a
  press on a ticked row rubs it out, to join the
  checkboxes. Do the same for any new list of choices.
- **A press that should land with weight** — `data-sound="press"`. The `Button`
  component already does this for its solid variants, so only raw `<button>`s
  running a committing action need it.
- **Silence one control** — `data-sound="none"`. Use it when something else
  already plays a better cue for that action, so the two don't stack.
- **A popup, sheet or menu** — nothing to wire: `OverlaySound` hears it by
  its class (`paper-scrim`, `paper-drop`, …) or role. Draw a new overlay with
  one of those classes, or give it `data-overlay-sound="sheet"` / `"menu"`
  (`"none"` opts it out; `"lens"` for a viewer that only looks closer, see
  "The loupe"); `Popup` and `InfoSheet` take `sound="menu"` for a
  More menu drawn as a popup. Give a menu's trigger `aria-haspopup` so its
  `aria-expanded` isn't heard as a fold.
- **A cue that belongs to a surface, not a button** — a celebration rather
  than a window: `useSoundOnMount('streak')` for a conditionally-rendered
  overlay, `useSoundOnToggle(active, …)` for one held mounted behind a prop. This is right whenever the
  surface can be opened from several places (the concept popup is reachable
  from wiki links, search, the dashboard and a keyboard shortcut).
- **A cue for a keyboard path** — the delegated listener sees pointer presses
  and Enter/Space activation, but not custom shortcuts. Call
  `playSound(...)` directly there, as Quiz does for its 1–4 answer keys.
- **A zoom** — pass the old and new zoom through `zoomCue` and play what it
  returns; never a cue per change.
- **A slider** — play `sliderDetent` when the value lands on a round one
  (`isSliderDetent` in `lib/distributionPlot.ts`); the rest of the drag is
  quiet.
- **The soundtrack** — nothing to wire: it hears the cues. A new page gets the
  mood of its place from `moodFor`; a page with its own audio returns null
  there.
- **A loading state** — nothing to wire: draw it with `LoadingMark` or a
  spinner outside a control, and `LoadingSound` hears it. A wait drawn some
  other way takes `data-loading-sound`; `"none"` opts one out.
- **Arrow keys in a radiogroup** — the press listener hears clicks, not
  arrows, so a group that moves its pick with the arrows plays `select`
  itself when the pick changes (`SegmentedControl`, `ExamStrip`).

Nearest-wins: `data-sound` on a wrapper only applies to presses on the wrapper
itself, so a button inside a `data-sound="none"` card still clicks.

## Notes

- Disabled controls are always silent, whatever their `data-sound` says.
- A press only sounds if it activates something — on touch that is decided at
  release, so a scroll that begins on a button is silent. See "When a press
  counts as a press".
- Each cue has a `throttleMs` so rapid clicking can't machine-gun it.
- A route change plays the cue of the move the page draws (`routeCue` in
  `soundInteractions.ts`, over `paperMove`): `navigate` for a push, `back` for
  a pop, `slide` between places, nothing for a redirect. Not in the ~1.4 s
  after a `begin` (starting a quiz navigates, and a second cue landing inside
  the launch's run-up smears the count-in; `msSinceSound` in `soundEngine.ts`
  is what `SoundEffects` asks), and not while a moment's cue covers it
  (`followUpsHeld`).
- A cue with a `space` keeps its nodes alive for the length of the reverb tail
  so the decay isn't cut off mid-ring.
- Everything degrades to silence: no Web Audio support, a blocked autoplay
  policy or a failed localStorage read never throws into a click handler.
- Sound is on by default and persists in `actuarial-notes-sounds` /
  `actuarial-notes-sound-volume`. The soundtrack is off by default
  (`actuarial-notes-soundtrack`). `M` toggles it during a quiz.
- To swap a synthesized cue for a real recording, drop the file into
  `quiz/public/sounds/` and add the path to `SOUND_PATHS` in `soundConfig.ts`.
