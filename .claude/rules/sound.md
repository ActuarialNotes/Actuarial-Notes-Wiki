---
paths:
  - "quiz/src/lib/{sound,overlaySound,loadingSound,examTheme,musicVoices,audioFocus,guide}*"
  - "quiz/src/components/{Sound,OverlaySound,LoadingSound,GuideVoice}*"
---

# Sound

- **The maintainer's rules (2027-01-02).** *One click under everything*: every control plays the
  same `click`, and a press that changes something adds its own cue on the click's **second beat** (`pressCues`). Never
  three sounds in a row: every cue is one hit (`asOneHit`) unless it is named in `RUNS_ON`, and whatever
  a handler plays waits for the button to come up (`setSecondBeat`). So a
  recipe never contains the click, a control whose handler plays a cue carries `data-sound="click"`
  (not `"none"`), and a page shortcut goes through `playPress(layer)`. *Physical, not digital*: a press is
  noise (`tap`), with no sine but a thud and no band tighter than `TIGHTEST_Q`. *No whooshes*: no broad band
  of noise that swells or slides, in any recipe but a page turning (`PAGE_TURNS`); page moves are silent. A mouse plays the click's two halves as the button
  goes down and comes up (`clickDown`, `clickUp`). The rules are tested.

- `docs/sound-design.md` — the **sound-effects system**, **the desk** (chosen 2026-11-29): every
  cue is an object on the desk the app already draws — a mouse button, down and up, for a click, a rubber stamp
  for a committing press, a pencil tick for a ticked row, one wooden note for a right answer, a brass latch for a switch, a tap for anything that lands, glass beads for gems and a
  brass desk bell when a session ends (the only metal, and the only bright cues). The rules:
  quiet dry interface, silent mistakes, one key (every note and thud from C major's pentatonic),
  nothing playing the same twice, no ambience unless asked for, and every thud paired with something a phone
  speaker still plays. The loudness order is tested as an ear hears it (A-weighted, over a tenth
  of a second). Also what keeps the synth from sounding synthesized (rounded attacks, pink
  noise, per-play drift, a small room that darkens as it rings), the delegated `data-sound`
  listener that gives every control a press cue, **windows, menus and folds** (one observer,
  `components/OverlaySound.tsx` over `lib/overlaySound.ts`, hears every popup, sheet, menu and
  the reader arrive and leave — `open` / `close` / `dismiss`, `lift` / `lay` — so no surface wires
  its own; a disclosure's `aria-expanded` folds and unfolds; a page move is silent), **waiting** (one more observer, `components/LoadingSound.tsx` over
  `lib/loadingSound.ts`: a wait long enough to show the loading mark is a drawer pulled out,
  `loading`, and pushed home when it ends, `loaded`; nothing in between), what stays silent by design, how to wire a new interaction, and Quiz
  Battle's own cues and music (unchanged by the desk). **The soundtrack** (2026-12-19, built but
  not shipped: `SOUNDTRACK_ENABLED` is off): generative music for the rest of the app, a mood per place (`moodFor`
  in `lib/soundtrack.ts`, pure and tested) that builds through a run of right answers by hearing the
  cues the app plays (`onSoundPlayed` in `soundEngine.ts`), played by `lib/soundtrackPlayer.ts` (a
  chunk fetched only once the switch is on, `components/Soundtrack.tsx`) as a documentary score —
  marimba, strings, cellos, pizzicato (`lib/musicVoices.ts`) — with a *question* motif when a page
  opens and an *answer* when something is learned; it rests after two idle minutes, under a battle
  and under a voice (`audioClaimed` in `lib/audioFocus.ts`). Beside it, **the voice** (not shipped either: `GUIDE_VOICE_ENABLED` is off, 2026-12-20; off by
  default, Settings → Sound → Voice at key moments; `components/GuideVoice.tsx`, `lib/guideListener.ts`): one fixed line
  at a few moments (a quiz starting, a run of five, a level, a session ending; `GUIDE_BRIDGES` in
  `lib/guideLines.ts`, the rules in `lib/soundtrackGuide.ts`), recorded as podcast bridges in Ami's
  voice, the browser's voice until recorded (`lib/guideVoice.ts`). Read before adding or changing a
  sound.

- `soundConfig.ts` / `soundEngine.ts` / `soundInteractions.ts` — the sound system.
  `soundConfig.ts` is the cue catalogue as plain data (tones, noise,
  envelopes) — edit sounds there; `soundEngine.ts` holds the single AudioContext,
  the synth (its pink noise, room impulse and soft-clip output curve are pure and
  tested in `soundEngine.test.ts`) and the enabled/volume store; `soundInteractions.ts` is the pure
  press-cue decision table used by `components/SoundEffects.tsx`, the one
  delegated listener (mounted in `App`) that sounds every button in the app.
  Override per element with `data-sound="<cue>"` / `data-sound="none"`. Overlays sound
  themselves through `components/OverlaySound.tsx` (`data-overlay-sound="sheet" | "menu" |
  "none"`, `Popup`'s `sound` prop): don't add `useSoundOnMount('open')` to a new popup. Nothing
  plays for a wrong answer — that's deliberate and pinned by a test. See
  `docs/sound-design.md`.

- **An added exam plays its theme** (`lib/examThemes.ts`, played by `lib/examThemePlayer.ts`; the doc's
  "The exam themes"). Keep them simple: two to six notes on a kalimba, written in even steps and played rubato (`playedAt`). The richness is the
  hall they ring in (`HALL`), which follows the tune and is the themes' alone (the cues' room stays small), and one
  recorded orchestral swell behind them (`themeSwell`; three chords rendered by `scripts/exam_swells.py`, never
  hand-edited), which crests after the last note, never with it. Keep the ending light: a phone's speaker
  breaks up when the last note, its hall and an echo all arrive together. An
  exam promoted to beta needs a tune in `LADDER`, or its series' first exam one in `SERIES_TUNES`.
