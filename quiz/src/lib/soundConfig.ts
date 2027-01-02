/**
 * Sound catalogue.
 *
 * Every sound in the app is described here as plain data and rendered by the
 * Web Audio synth in `soundEngine.ts`. Nothing is fetched over the network:
 * each cue is a handful of oscillators and filtered noise bursts, so the whole
 * system costs zero bytes of assets and stays tweakable in one file.
 *
 * The sound is **the desk** (docs/sound-design.md): every cue is an object on
 * the desk the app already draws. Keep new cues in line with these:
 *   • Name the object first. A wooden key (`click`), a rubber stamp (`press`),
 *     a pencil (`tick`, and before a right answer), a brass latch (the
 *     toggles), paper (anything that moves), a carbon pad (`copy`), a
 *     loupe over glossy prints (an image or an equation up close), a wooden bar (every note), glass
 *     beads (gems), a desk bell (a finished session).
 *   • Interface feedback is quiet, short and dry. Only `press` lands with a
 *     body; no everyday cue carries a third of its weight.
 *   • Wood for what is frequent, metal for what is rare. Every note is a soft
 *     mallet on a wooden bar (`bar`): round, nothing sustained above 1 kHz,
 *     in a small room. Only `reward` and `complete` are metal and bright.
 *   • Weight survives a small speaker: every thud has a felt, an edge or a
 *     knock on top of it that a phone still plays.
 *   • Mistakes make no sound. There is deliberately no `wrong` cue; a miss is
 *     heard as the `correct` climb starting over.
 *   • One key. Every note and every thud is from the pentatonic of C major
 *     (`KEY`), so no two cues can clash however they overlap.
 *   • Nothing plays the same twice (`playVariation`).
 */

import { DESK_RECIPES, type DeskSound } from './soundDesk'

export type SoundEvent =
  // — the desk's small sounds, one per moment (lib/soundDesk.ts) —
  | DeskSound
  // — interface —
  /** Generic press: any control, down and back up. */
  | 'click'
  /** Its two halves, for a mouse: the button going down, and coming up when it is let go. */
  | 'clickDown'
  | 'clickUp'
  /** A weighty press: the solid, primary-action buttons. `click` plus a thump. */
  | 'press'
  /** Checking an answer in a quiz: a thump of the stamp and the click of its catch. */
  | 'check'
  /** Picking one of several things (answer option, list row, tab). */
  | 'select'
  /** Ticking an item in a list of choices — a topic, a concept, a question. */
  | 'tick'
  /** …and unticking it: the tick rubbed out with the pencil's eraser. */
  | 'untick'
  /** Ticking a whole group at once (a topic of many questions): the pencil run down a column. */
  | 'tickAll'
  /** …and clearing a group or every pick: the eraser swept across the column. */
  | 'untickAll'
  | 'toggleOn'
  | 'toggleOff'
  /** Moving to a page deeper in: a sheet laid over the one being read. */
  | 'navigate'
  /** Going back: the top sheet lifted off. `navigate` falling. */
  | 'back'
  /** Moving between the four places: the whole desk pushed sideways. */
  | 'slide'
  /** A menu or a dropdown opening: an index card lifted off the pile. */
  | 'lift'
  /** …and closing: the card laid back. */
  | 'lay'
  /** Something folded open: an objective, a chapter, a `<details>`. */
  | 'unfold'
  /** …and folded shut. */
  | 'fold'
  /** Something removed: a card from the deck, an exam, a workflow. Slid into the tray. */
  | 'discard'
  /** A drag starting: a card picked up off the desk. */
  | 'pickUp'
  /** …and the card set down where the drag ended. */
  | 'putDown'
  /** Two workflow steps connected: a wooden peg tapped home. */
  | 'connect'
  /** Something copied to the clipboard: a slip torn off a carbon pad. */
  | 'copy'
  /** A file taken in (a CSV, a project file): a sheet dropped into the in-tray. */
  | 'fileIn'
  /**
   * A wait long enough to show the loading mark: a desk drawer pulled out to
   * look for the sheet. Played by `LoadingSound`, never by a surface.
   */
  | 'loading'
  /** …and what was waited for arriving: the drawer pushed home, the sheet on the desk. */
  | 'loaded'
  // — the loupe: an image or an equation looked at up close —
  /** An image or an equation brought up to look at: a loupe set down on the page. */
  | 'focusOpen'
  /** …and the loupe lifted off again. */
  | 'focusClose'
  /** The next image or equation under the loupe: a glossy print slid aside. */
  | 'viewNext'
  /** …the one before: the print slid back on top. */
  | 'viewPrev'
  /** Asking past the first or the last: the print nudged against the end of the stack. */
  | 'viewEdge'
  /** Zooming in a step: the loupe brought closer to the page. */
  | 'lensIn'
  /** …and out a step: the loupe drawn back. */
  | 'lensOut'
  // — paper —
  /** A panel or modal slides in. */
  | 'open'
  /** …and slides back out. */
  | 'close'
  /** A sheet pulled shut by its handle: flicked off the desk, so it never lands. */
  | 'dismiss'
  /** A flick between pages of the same surface (a flashcard turning over). */
  | 'page'
  /**
   * Stepping through a sequence: a Previous / Next footer, or a drag along the
   * position bar above it. The quietest cue in the catalogue — it fires on
   * every stop a drag crosses.
   */
  | 'ruffle'
  /** Riffling the flashcard deck into a new order. */
  | 'shuffle'
  /** A finished card sliding off the deck during "Clear Completed Flashcards". */
  | 'fileAway'
  /** One question dealt off the deck by Shuffle: one per question drawn. */
  | 'draw'
  // — reward —
  /** The friendly two-note arpeggio: a right answer, anywhere. */
  | 'correct'
  /**
   * A past mistake answered right (Fix mistakes, Fix these N): the old answer
   * scribbled out in pencil, scritch-scratch, before `correct` marks the new one.
   */
  | 'fix'
  /** A card is filed into the study deck (no ceremony — that's `collect`). */
  | 'addToDeck'
  /** A flashcard lands in the deck via the collect ceremony. */
  | 'collect'
  /** A concept climbs the mastery ladder. */
  | 'levelUp'
  /**
   * One card in a run of several concepts leveling up on the same
   * quiz-completion ceremony. Climbs a rung per card instead of repeating the
   * `levelUp` fanfare — see `combo`.
   */
  | 'levelUpStep'
  /**
   * One point of the syllabus counted up on the results screen: a wooden
   * counter's wheel clicking over. Climbs a rung per point — see `combo`.
   */
  | 'syllabusTick'
  /**
   * One tooth of a crank turned as a level square fills on the results (Your
   * concepts): the pawl snapping over a wooden ratchet. No note.
   */
  | 'crank'
  /**
   * A level square's new level landing on the results (Your concepts): a
   * mechanism snapping home. Sharper and louder than the switch latch.
   */
  | 'levelClick'
  /**
   * One of Today's ticks landing (`hooks/useDoneReveal.ts`): a snap and a
   * wooden note a rung higher per tick, so a run of them climbs.
   */
  | 'checkOff'
  /** Gems / quest rewards paid out. */
  | 'reward'
  /** The daily streak grows. */
  | 'streak'
  /** A quiz or study session is finished. */
  | 'complete'
  /**
   * Pressing Start Quiz — every button in the app that opens one. The count-in
   * and the single note it strikes; the phrase is finished by `launch`.
   */
  | 'begin'
  /**
   * The *second* Start Quiz: the one on the pre-quiz concept list, which is
   * what actually drops you into the questions. Picks the phrase `begin` left
   * hanging up a fourth and lands it.
   */
  | 'launch'
  /** Settling in to study: entering the flashcard study view. */
  | 'study'
  /** One day of a new study plan filled in on the calendar: a pencil stroke. */
  | 'planStroke'
  /** The new plan finished, at the end of Add an exam: the fifth `study` strikes. */
  | 'planForm'
  // — Quiz Battle —
  /** Buzzing in: a player claims the question (docs/quiz-battle.md). */
  | 'buzz'
  /** Each number of the 3-2-1 before a question. */
  | 'countIn'
  /** The question laid on the table — the count-in's answer, an octave up. */
  | 'go'
  /** This player's answer, locked in (online). */
  | 'lockIn'
  /** The other player has locked in — heard, not seen. */
  | 'opponentIn'
  /** A steal: the right answer after the other player missed. Replaces `correct`. */
  | 'steal'
  /** The last seconds of a question, one per second: a clock's escapement. */
  | 'clockTick'
  /** Matchmaking paired this player with an opponent. */
  | 'matchFound'
  /** A reaction arriving from the other player. */
  | 'reaction'
  /** A card dealt onto the table — the draft's deal, one per card. */
  | 'deal'
  /** A card struck from a hand onto the discard. */
  | 'strike'
  /** A coin round's coin, flicked up. */
  | 'coinToss'
  /** …and landing on one card's topic. */
  | 'coinLand'

export interface ToneSpec {
  /** Start offset from the cue's own start, in seconds. */
  at: number
  /** Hold time in seconds — the envelope decays to silence across it. */
  dur: number
  freq: number
  /** Optional glide target; pitch ramps `freq` → `glide` across `dur`. */
  glide?: number
  type?: OscillatorType
  /** Relative level within the cue (0–1). */
  gain?: number
  /** Attack time in seconds. Longer = rounder, softer onset. */
  attack?: number
  /**
   * Seconds held at full level after the attack, before the decay starts —
   * carved out of `dur`, not added to it. Zero (the default) gives the natural
   * decay of a struck bar; a landing note wants a little hold so the fanfare
   * arrives somewhere instead of immediately falling away.
   */
  hold?: number
}

export interface NoiseSpec {
  at: number
  dur: number
  gain?: number
  /** Filter sweep in Hz: `from` → `to` across `dur`. */
  from: number
  to?: number
  type?: BiquadFilterType
  q?: number
  /**
   * Fraction of `dur` spent swelling in (0 = instant transient like a click,
   * 0.5 = a slow shhhh like paper sliding across a desk).
   */
  swell?: number
}

/**
 * A cue whose pitch climbs while the player keeps succeeding — the coin-combo
 * mechanic, borrowed from platformers and used here on `correct`.
 *
 * Consecutive plays walk up `steps` (semitones from the written pitch); a gap
 * longer than `resetMs`, or an explicit `resetSoundCombo` when the user gets
 * one wrong, drops back to the root. This is the app's answer to the oldest
 * problem in game audio: a cue that fires forty times an hour stops
 * registering. It also does the job a buzzer would, without the punishment —
 * after a miss you *hear* the climb start over.
 *
 * The climb never ends. `steps` is one octave of a ladder that wraps forever,
 * and the wrap is hidden by the Shepard voicing in `comboVoicing` — so a run of
 * thirty right answers rises for all thirty without ever leaving the register
 * it started in, and without a ceiling to bump into on the twentieth.
 */
export interface ComboSpec {
  /**
   * One octave of the ladder, in semitones from the written pitch. Must start
   * at 0, ascend, and stay *under* 12 — the rung after the last one is the
   * first one an octave up, which is where the climb wraps.
   */
  steps: number[]
  /** A gap this long (ms) between plays starts the climb over. */
  resetMs: number
  /**
   * How much more room the cue rings in once a run is going (1 = none). Pitch
   * alone can't tell you how long a streak is — the whole point of the Shepard
   * wrap is that it sounds the same every octave — so the reverb send opens up
   * across the first octave and then holds there. It's what makes a run *feel*
   * like a run, and what you hear close back down after a miss.
   */
  bloom?: number
}

/** One octave-transposed copy of a cue, sounded as part of the climb. */
export interface ComboVoice {
  /** Frequency multiplier applied to every tone in the recipe. */
  pitch: number
  /** Level multiplier applied to every tone in the recipe. */
  gain: number
}

/** Below this a layer isn't worth the oscillators — it's inaudible. */
const QUIET_VOICE = 0.005

/** How far up its octave the climb sits after `plays`, as a fraction (0–1). */
function comboOctave(combo: ComboSpec | undefined, plays: number): number {
  if (!combo || combo.steps.length === 0) return 0
  const length = combo.steps.length
  const index = ((Math.trunc(plays) % length) + length) % length
  return combo.steps[index] / 12
}

/**
 * How a cue is voiced after `plays` consecutive plays — a **Shepard tone**, the
 * barber's-pole illusion, which is the only honest way to rise forever.
 *
 * The problem with a climb is that it has to stop somewhere. Walk up far enough
 * and the cue is shrill; cap it and every answer past the fifth sounds the
 * same, which is the repetition the climb existed to fix.
 *
 * The way out is to stop treating pitch as one thing. A note carries a *height*
 * (which octave it's in) and a *chroma* (where in the octave — C, D, E…), and
 * only chroma has to keep rising for the ear to hear a climb. So each play is
 * sounded twice, an octave apart, under a loudness window that is fixed in
 * absolute frequency: as the ladder walks up, the upper copy fades out of the
 * top of the window exactly as fast as the lower one fades in at the bottom.
 * Chroma marches up and up; height goes nowhere. After a full octave the cue is
 * bit-for-bit what it was at the root, and the next answer rises out of it just
 * like all the others.
 *
 * The window is `cos²`, so the two layers' gains sum to exactly 1 at every
 * point of the climb — the cue never gets louder than it is written, and the
 * headroom the catalogue is tuned for holds all the way up.
 */
export function comboVoicing(combo: ComboSpec | undefined, plays: number): ComboVoice[] {
  const octave = comboOctave(combo, plays)
  // At the root of the climb there is nothing to cross-fade with, and the cue
  // sounds exactly as written.
  if (octave === 0) return [{ pitch: 1, gain: 1 }]
  const upper = Math.pow(Math.cos((Math.PI * octave) / 2), 2)
  const voices: ComboVoice[] = []
  if (upper > QUIET_VOICE) voices.push({ pitch: Math.pow(2, octave), gain: upper })
  if (1 - upper > QUIET_VOICE) voices.push({ pitch: Math.pow(2, octave - 1), gain: 1 - upper })
  return voices
}

/**
 * How far the cue's reverb send has opened up after `plays` — 1 at the root,
 * `combo.bloom` once a full octave has been climbed, and held there.
 *
 * Saturating inside the first octave is deliberate: it has to stop changing
 * before the pitch wraps, or the wrap stops being seamless.
 */
export function comboBloom(combo: ComboSpec | undefined, plays: number): number {
  if (!combo?.bloom || combo.steps.length < 2) return 1
  const reach = Math.min(Math.max(plays, 0), combo.steps.length - 1) / (combo.steps.length - 1)
  return 1 + (combo.bloom - 1) * reach
}

export interface SoundRecipe {
  /** Overall level of the cue relative to the master volume (0–1). */
  gain: number
  tones?: ToneSpec[]
  noise?: NoiseSpec[]
  /** Master lowpass for the cue in Hz — this is the "round" in round arpeggio. */
  lowpass?: number
  /** Minimum gap between two plays of this cue, in ms. */
  throttleMs?: number
  /**
   * How much of the cue is sent to the shared reverb (0–1). Depth: it's the
   * difference between a chime happening *at* you and one happening in a room
   * you're standing in. Reward cues use it; interface and paper cues stay dry,
   * because a tail on something you press forty times an hour turns into mud.
   */
  space?: number
  /** Optional pitch climb across consecutive plays. */
  combo?: ComboSpec
}

/**
 * How far along the climb the next play sits, given the gap since the last one.
 * Long gap → back to the root; otherwise one rung further, forever. Nothing
 * caps it: the ladder wraps (`comboOctave`) and the register doesn't move
 * (`comboVoicing`), so an unbounded count is a bounded sound.
 */
export function nextComboIndex(previous: number, elapsedMs: number, combo: ComboSpec): number {
  if (elapsedMs > combo.resetMs) return 0
  return previous + 1
}

/**
 * How far one play of a cue may drift from the play before it — the reason no
 * two presses in the app are the same sound.
 *
 * A synthesizer gives itself away by being perfect: the fortieth click of an
 * afternoon is bit-for-bit the first, and the ear files a sound that never
 * changes as a machine. Nothing tapped, brushed or struck in a room sounds the
 * same twice, so every play is nudged — a fraction of a decibel in level, a
 * few cents in pitch, a few percent in where the paper's noise sits.
 *
 * The tuned part is on a very short leash. Three cents is well under what
 * anyone hears as out of tune, and it moves the whole cue together, so the
 * intervals inside a cue stay pure and two cues ringing at once stay in the
 * key. Noise has no pitch to protect, so it can wander a lot further.
 */
export const VARIATION = {
  /** Level of the whole cue, ± dB. */
  gainDb: 0.8,
  /** Every tone in the cue, moved together, ± cents. */
  toneCents: 3,
  /** Every noise filter in the cue, moved together, ± cents. */
  noiseCents: 80,
} as const

/** One play's drift, as multipliers — all three are 1 for a play exactly as written. */
export interface PlayVariation {
  /** Level multiplier for the whole cue. */
  gain: number
  /** Frequency multiplier for every tone. */
  pitch: number
  /** Frequency multiplier for every noise filter. */
  grain: number
}

/** Draw one play's drift. `random` is injectable so the bounds can be tested. */
export function playVariation(random: () => number = Math.random): PlayVariation {
  const spread = () => Math.min(1, Math.max(-1, random() * 2 - 1))
  return {
    gain: Math.pow(10, (spread() * VARIATION.gainDb) / 20),
    pitch: Math.pow(2, (spread() * VARIATION.toneCents) / 1200),
    grain: Math.pow(2, (spread() * VARIATION.noiseCents) / 1200),
  }
}

/**
 * One key for the whole app: C major.
 *
 * Cues overlap all the time — a press lands in a chime's tail, a level-up
 * rings out over the session fanfare, a combo climbs over its own reverb — and
 * two sounds that are each lovely on their own can still be sour together. So
 * every note in the catalogue is written from the pentatonic of one key: C D
 * E G A, the five notes with no semitone between any two of them. However the
 * cues stack, there is no pair that can clash.
 *
 * A climb transposes a cue, so on its upper rungs a cue can reach the rest of
 * the scale — `correct`'s fifth, walked up the pentatonic, touches B — but
 * never leaves it. The struck partials are exempt from both rules: an octave
 * and a twelfth above a note are that note's own harmonics, consonant with it
 * by definition. `soundConfig.test.ts` holds every recipe to this.
 */
export const KEY = {
  /** C major, in semitones above C. Every note, on every rung of every climb. */
  scale: [0, 2, 4, 5, 7, 9, 11],
  /** Its pentatonic. Every note as written. */
  pentatonic: [0, 2, 4, 7, 9],
} as const

// Equal-tempered reference pitches (Hz), so the recipes below read musically.
// All of them are in the key's pentatonic — see `KEY`.
const A1 = 55.0
const C2 = 65.41
const D2 = 73.42
const E2 = 82.41
const G2 = 98.0
const A2 = 110.0
const C3 = 130.81
const D3 = 146.83
const E3 = 164.81
const G3 = 196.0
const A3 = 220
const C4 = 261.63
const D4 = 293.66
const G4 = 392.0
const A4 = 440.0
const C5 = 523.25
const D5 = 587.33
const E5 = 659.25
const G5 = 783.99
const A5 = 880.0
const C6 = 1046.5
const D6 = 1174.66
const E6 = 1318.51
const G6 = 1567.98
const A6 = 1760.0
const C7 = 2093.0

/**
 * One struck note — the voice every chime is built from: a soft mallet on a
 * tuned wooden bar, closer to a marimba than to a bell.
 *
 * What makes a note read as *hit* rather than generated is its first few
 * milliseconds, not its tail. So the fundamental — a sine, the roundest tone
 * there is — carries almost everything, and two quiet partials sit on top of
 * it for the strike alone: the octave for the first fifth of the note, and the
 * double octave for its first few hundredths of a second. That second one is
 * a marimba's own overtone (a bar is cut so its second mode sits two octaves
 * up), and it is what the ear hears as wood. Both are gone long before the
 * note is, so what rings is a plain round tone.
 *
 * The bell this replaced held its partials up for a third of every note and
 * stacked sine sparkle an octave over the landings. That read as metal, and
 * metal ringing between 1 and 3 kHz — right where the ear is most sensitive —
 * is what turns a chime from sweet to sharp. See rule 6 in
 * `docs/sound-design.md`.
 */
function strike(
  freq: number,
  opts: { at: number; dur: number; gain?: number; attack?: number; hold?: number },
): ToneSpec[] {
  const { at, dur, gain = 0.6, attack = 0.008, hold } = opts
  return [
    { at, dur, freq, type: 'sine', gain, attack, hold },
    { at, dur: dur * 0.2, freq: freq * 2, type: 'sine', gain: gain * 0.1, attack: attack * 0.7 },
    { at, dur: Math.min(0.03, dur * 0.1), freq: freq * 4, type: 'sine', gain: gain * 0.05, attack: 0.002 },
  ]
}

/**
 * The mallet itself: a few milliseconds of low, wide noise at the moment of
 * the strike — felt on wood, not a stick on metal. Inaudible as its own event,
 * but without it the notes fade up out of nowhere and lose their sense of
 * impact. Pitched well under 1 kHz so it lands as a soft knock rather than a
 * tick on the front of every chime.
 */
function mallet(at = 0, gain = 0.16): NoiseSpec {
  return { at, dur: 0.016, from: 1100, to: 500, type: 'bandpass', q: 0.7, gain, swell: 0 }
}

/**
 * The desk's wooden bar: its note, and the mode two octaves up that a real
 * marimba bar is carved to, knocked out of it and gone in a twentieth of a second. Every note of the
 * everyday rewards (a right answer, a card collected, a level-up) is one of
 * these, struck with `mallet` at the same moment.
 */
function bar(
  freq: number,
  opts: { at: number; dur: number; gain?: number; hold?: number },
): ToneSpec[] {
  const { at, dur, gain = 1, hold } = opts
  return [
    { at, dur, freq, type: 'sine', gain, hold, attack: 0.002 },
    { at, dur: dur * 0.12, freq: freq * 2, type: 'sine', gain: gain * 0.05, attack: 0.002 },
    { at, dur: Math.min(0.06, dur * 0.16), freq: freq * 4, type: 'sine', gain: gain * 0.1, attack: 0.001 },
  ]
}

/**
 * A brass bell's partials, as multiples of its note. Not harmonics: 2.76 and
 * 5.4 are what make a bell a bell rather than a bar. The two rare cues that
 * use metal (the gems' glass beads and the session's desk bell) are built on
 * them, and `soundConfig.test.ts` treats them as a note's own partials.
 */
export const BELL_PARTIALS = [2, 2.76, 5.4] as const

/** The brass desk bell `complete` rings once: a note and its three partials, the higher ones dying first. */
function bell(freq: number, opts: { at: number; dur: number; gain: number }): ToneSpec[] {
  const { at, dur, gain } = opts
  return [
    { at, dur, freq, type: 'sine', gain, attack: 0.003 },
    { at, dur: dur * 0.6, freq: freq * BELL_PARTIALS[0], type: 'sine', gain: gain * 0.35, attack: 0.003 },
    { at, dur: dur * 0.35, freq: freq * BELL_PARTIALS[1], type: 'sine', gain: gain * 0.25, attack: 0.003 },
    { at, dur: dur * 0.15, freq: freq * BELL_PARTIALS[2], type: 'sine', gain: gain * 0.1, attack: 0.003 },
  ]
}

/** The glass beads `reward` drops: when each lands and its note, unevenly, like a handful let go. */
const BEADS: ReadonlyArray<readonly [number, number]> = [
  [0, E6], [0.06, C7], [0.13, G6], [0.18, A6], [0.26, D6], [0.31, G6],
]

/** How long after going down the button comes back up, when it isn't held: a quick mouse click's. */
export const CLICK_UP_AT = 0.085

const CLICK_GAIN = 0.5

/**
 * The button going down: a quiet mouse's (the maintainer's pick of three,
 * 2027-01-02). The snap is muffled and the knock under it is the button meeting
 * the bottom. Noise all through: a tone in it is a beep.
 */
const KEY_DOWN: { noise: NoiseSpec[]; tones: ToneSpec[] } = {
  noise: [
    { at: 0, dur: 0.003, from: 4000, type: 'highpass', gain: 0.3, swell: 0 },
    { at: 0, dur: 0.014, from: 1400, type: 'bandpass', q: 2.5, gain: 0.9, swell: 0 },
    { at: 0.001, dur: 0.026, from: 600, type: 'bandpass', q: 2.5, gain: 0.9, swell: 0 },
  ],
  tones: [],
}

/** …and springing back up: the same switch, lighter and higher, with nothing to land on. */
const KEY_UP: { noise: NoiseSpec[]; tones: ToneSpec[] } = {
  noise: [
    { at: 0, dur: 0.003, from: 4500, type: 'highpass', gain: 0.22, swell: 0 },
    { at: 0, dur: 0.01, from: 2000, type: 'bandpass', q: 2.5, gain: 0.7, swell: 0 },
  ],
  tones: [],
}

const later = <T extends { at: number }>(voice: T): T => ({ ...voice, at: voice.at + CLICK_UP_AT })

/**
 * A tap on wood or plastic, for the small layers over the click. All noise, in
 * the bands a small hard thing rings in when it is knocked: its body, a
 * shorter band well above it that isn't in tune with it, and the contact. A
 * sine here, however short, is heard as a beep (the maintainer, 2027-01-02:
 * "make it sound more physical than digital").
 */
const tap = (at: number, freq: number, gain: number, dur = 0.04): NoiseSpec[] => [
  { at, dur, from: freq, type: 'bandpass', q: 2.2, gain: Math.min(1, gain * 4.5), swell: 0 },
  { at, dur: dur * 0.45, from: freq * 2.7, type: 'bandpass', q: 1.8, gain: gain * 2.6, swell: 0 },
  { at, dur: 0.003, from: 4200, type: 'highpass', gain: gain * 1.4, swell: 0 },
]
/** The bright edge of the thing tapped. */
const edge = (at: number, gain: number, from = 3800): NoiseSpec =>
  ({ at, dur: 0.005, from, type: 'highpass', gain, swell: 0 })

/**
 * A mouse button's click, kept for Quiz Battle's coin: the snap of
 * the contact and the knock of the housing, all noise. The study app's own
 * press is the desk's wooden key (`click` below).
 */
const CLICK_SNAP: NoiseSpec = { at: 0, dur: 0.005, from: 3600, to: 2400, type: 'bandpass', q: 0.9, gain: 0.38, swell: 0 }

/**
 * Quiz Battle's cues (docs/quiz-battle.md). A battle is a game, not a study
 * session, so it gets a few sounds a quiz doesn't — a buzzer, a count-in, a
 * clock — but they are built from the same parts and held to the same rules:
 * struck notes from the one key, rounded off, in the small room or dry. A
 * wrong answer is still silent; a race has no buzzer for a miss either.
 */
const BATTLE_RECIPES: Record<
  'buzz' | 'countIn' | 'go' | 'lockIn' | 'opponentIn' | 'steal' | 'clockTick' | 'matchFound' | 'reaction'
    | 'deal' | 'strike' | 'coinToss' | 'coinLand',
  SoundRecipe
> = {
  buzz: {
    // Claiming the question. It has to cut through a room of two people
    // thinking hard, so it is the quickest rise in the catalogue: a hard knock
    // and two struck notes a fourth apart, 50 ms between them, with a low G
    // glide under it that gives the press its weight. Up, and out of the way.
    gain: 0.46,
    throttleMs: 150,
    lowpass: 3200,
    space: 0.12,
    noise: [
      { at: 0, dur: 0.02, from: 2200, to: 1200, type: 'bandpass', q: 1, gain: 0.3, swell: 0 },
      mallet(0, 0.2),
    ],
    tones: [
      ...strike(G4, { at: 0, dur: 0.18, gain: 0.55 }),
      ...strike(C5, { at: 0.05, dur: 0.4, gain: 0.66, hold: 0.02 }),
      { at: 0, dur: 0.3, freq: G2, glide: C3, type: 'sine', gain: 0.2, attack: 0.005 },
    ],
  },
  countIn: {
    // The 3, 2, 1: a woodblock on G4, dry and short — three of them, a second
    // apart, then `go` an octave up. The oldest count-in there is, because
    // everyone already knows what it means.
    gain: 0.3,
    throttleMs: 300,
    lowpass: 3600,
    noise: [mallet(0, 0.24)],
    tones: [...strike(G4, { at: 0, dur: 0.12, gain: 0.56 })],
  },
  go: {
    // The question on the table: the count-in's note an octave up, held a moment,
    // over a low G. The one bright moment of a round's start; everything after it
    // is the players' to fill.
    gain: 0.42,
    throttleMs: 300,
    lowpass: 3400,
    space: 0.14,
    noise: [
      mallet(0, 0.18),
    ],
    tones: [
      ...strike(G5, { at: 0, dur: 0.45, gain: 0.62, hold: 0.03 }),
      { at: 0, dur: 0.5, freq: G3, type: 'sine', gain: 0.16, attack: 0.02 },
    ],
  },
  lockIn: {
    // An answer committed where the other player can't see it: under the
    // button's click, a low struck D — the sound of a latch, not of a result. It says
    // nothing about right or wrong, because nothing is known yet.
    gain: 0.28,
    throttleMs: 120,
    lowpass: 3000,
    tones: [
      ...strike(D4, { at: 0.004, dur: 0.14, gain: 0.5 }),
      { at: 0, dur: 0.05, freq: G3, glide: D3, type: 'sine', gain: 0.22, attack: 0.002 },
    ],
  },
  opponentIn: {
    // The other player has locked in: two soft knocks, felt more than heard,
    // and no note at all — it's pressure, not news. Quieter than a click.
    gain: 0.26,
    throttleMs: 300,
    lowpass: 2400,
    noise: [
      { at: 0, dur: 0.02, from: 1000, to: 700, type: 'bandpass', q: 2.2, gain: 0.5, swell: 0 },
      { at: 0.09, dur: 0.02, from: 900, to: 600, type: 'bandpass', q: 2.2, gain: 0.42, swell: 0 },
    ],
  },
  steal: {
    // Taking it off the other player. `correct` would undersell it, so this
    // replaces it: a fifth struck and landed on A, the most a single right answer
    // ever gets.
    gain: 0.52,
    throttleMs: 200,
    lowpass: 3200,
    space: 0.2,
    noise: [mallet(0, 0.2)],
    tones: [
      ...strike(E5, { at: 0, dur: 0.26, gain: 0.52 }),
      ...strike(A5, { at: 0.08, dur: 0.46, gain: 0.64, hold: 0.03 }),
      { at: 0, dur: 0.5, freq: A2, type: 'sine', gain: 0.16, attack: 0.02 },
    ],
  },
  clockTick: {
    // The last seconds of a question: a clock's escapement, once a second. A
    // tick and the knock of the case under it, pure noise like the click it
    // is kin to — a pitch here would be a note sounding every second.
    gain: 0.6,
    throttleMs: 400,
    lowpass: 5000,
    noise: [
      { at: 0, dur: 0.008, from: 3000, to: 2400, type: 'bandpass', q: 1.6, gain: 0.95, swell: 0 },
      { at: 0.002, dur: 0.03, from: 1400, to: 900, type: 'bandpass', q: 2.4, gain: 1, swell: 0 },
    ],
  },
  matchFound: {
    // Someone to play: two struck notes a fifth apart, D up to A, the second held.
    // Brighter than a level-up, which is about you; this is about somebody
    // arriving.
    gain: 0.36,
    throttleMs: 400,
    lowpass: 3200,
    space: 0.22,
    noise: [
      mallet(0, 0.18),
      mallet(0.12, 0.16),
    ],
    tones: [
      ...strike(D5, { at: 0, dur: 0.26, gain: 0.52 }),
      ...strike(A5, { at: 0.12, dur: 0.55, gain: 0.64, hold: 0.05 }),
      { at: 0, dur: 0.66, freq: D3, type: 'sine', gain: 0.16, attack: 0.03 },
    ],
  },
  reaction: {
    // An emoji from the other player: a small bubble — a sine that bends from
    // C up to G as it pops, with the faintest tap on the front. Friendly, brief,
    // and well under anything that means the game moved.
    gain: 0.28,
    throttleMs: 250,
    lowpass: 3000,
    noise: [{ at: 0, dur: 0.01, from: 1600, to: 1100, type: 'bandpass', q: 1.2, gain: 0.2, swell: 0 }],
    tones: [
      { at: 0, dur: 0.14, freq: C5, glide: G5, type: 'sine', gain: 0.5, attack: 0.01 },
      { at: 0, dur: 0.16, freq: C2, type: 'sine', gain: 0.08, attack: 0.01 },
    ],
  },
  deal: {
    // A card dealt onto the table: the soft knock of it landing, no note at all.
    // The deal lays half a dozen of these down in a run, and a pitch would turn
    // the run into a tune that means nothing.
    gain: 0.91,
    throttleMs: 60,
    lowpass: 4200,
    noise: [
      { at: 0, dur: 0.02, from: 900, to: 600, type: 'bandpass', q: 2, gain: 0.32, swell: 0 },
    ],
  },
  strike: {
    // A card struck onto the discard: a low thud where it lands. Not a loss, it's
    // a move, so it has weight but no fall of a melody, and it stays dry.
    gain: 0.75,
    throttleMs: 200,
    lowpass: 3200,
    noise: [
      mallet(0, 0.2),
    ],
    tones: [{ at: 0, dur: 0.12, freq: G2, type: 'sine', gain: 0.18, attack: 0.004 }],
  },
  coinToss: {
    // The coin flicked up off a thumb: a click, then nothing while it's in the
    // air. The landing is its own cue.
    gain: 0.24,
    throttleMs: 400,
    lowpass: 4600,
    noise: [
      { ...CLICK_SNAP, gain: 0.3 },
    ],
  },
  coinLand: {
    // The coin landing on the table and settling: a knock and one struck G
    // with a D above it, quick and level — it tells you what the round is on,
    // not whether that's good, so it neither climbs to a reward nor falls.
    gain: 0.3,
    throttleMs: 400,
    lowpass: 3400,
    space: 0.1,
    noise: [mallet(0, 0.22)],
    tones: [
      ...strike(G4, { at: 0, dur: 0.16, gain: 0.46 }),
      ...strike(D5, { at: 0.07, dur: 0.24, gain: 0.46 }),
    ],
  },
}

/** The narrowest band of noise a press may use: tighter than this it whistles. */
const TIGHTEST_Q = 2.5

const unringing = (n: NoiseSpec): NoiseSpec =>
  (n.q ?? 1) > TIGHTEST_Q ? { ...n, q: TIGHTEST_Q, gain: (n.gain ?? 1) * Math.sqrt(TIGHTEST_Q / n.q!) } : n

const WRITTEN_RECIPES: Record<SoundEvent, SoundRecipe> = {
  // ---- interface ----------------------------------------------------------
  //
  // The desk's small objects. Nothing here rings: every press is over in a few
  // hundredths of a second, dry, and made of noise with at most a knock of
  // wood under it too short to carry a pitch.
  click: {
    // THE click, both beats: every button in the app, and the strike under
    // every layer (`pressCues` in soundInteractions.ts). Played whole for a
    // finger and a key, whose press is only known once it is over. A mouse
    // plays the two halves as the button goes down and comes up.
    gain: CLICK_GAIN,
    throttleMs: 35,
    noise: [...KEY_DOWN.noise, ...KEY_UP.noise.map(later)],
    tones: [...KEY_DOWN.tones, ...KEY_UP.tones.map(later)],
  },
  clickDown: { gain: CLICK_GAIN, throttleMs: 35, ...KEY_DOWN },
  clickUp: { gain: CLICK_GAIN, throttleMs: 35, ...KEY_UP },
  press: {
    // The layer on a committing action (Finish, Save, Delete): a rubber stamp
    // brought down under the click. A low thud gone inside a tenth of a
    // second, and the felt of the stamp, which a phone still plays.
    gain: 0.5,
    throttleMs: 40,
    lowpass: 9000,
    noise: [{ at: 0.004, dur: 0.06, from: 900, type: 'lowpass', gain: 0.8, swell: 0 }],
    tones: [{ at: 0, dur: 0.09, freq: A2, glide: A1, type: 'sine', gain: 0.5, attack: 0.003 }],
  },
  check: {
    // The layer on Check, under a quiz question: the answer locked in. A small
    // latch snapping shut, its tongue and the plate it catches on. It was a
    // heavy thump until 2027-01-02, which the maintainer didn't like, so there
    // is nothing low in it.
    gain: 0.6,
    throttleMs: 60,
    lowpass: 9000,
    noise: [
      { at: 0, dur: 0.004, from: 4200, type: 'highpass', gain: 0.6, swell: 0 },
      { at: 0, dur: 0.022, from: 2500, type: 'bandpass', q: 2.5, gain: 0.9, swell: 0 },
      { at: 0.008, dur: 0.034, from: 1350, type: 'bandpass', q: 2.5, gain: 1, swell: 0 },
    ],
  },
  select: {
    // The layer on picking an answer, a tab, a row: the card under the click
    // pushed home, one small bright tap of its edge just after.
    gain: 0.6,
    throttleMs: 35,
    lowpass: 9000,
    noise: [...tap(0.03, C6, 0.16, 0.035), edge(0.03, 0.2)],
  },
  tick: {
    // Ticking a row in a list — a topic, a concept, a question: a tick drawn
    // in pencil. Two strokes, the short one down and the long one up, the
    // second rising as the lead lifts off the paper. No tone in it.
    gain: 0.6,
    throttleMs: 30,
    lowpass: 9000,
    noise: [
      { at: 0, dur: 0.04, from: 3000, to: 2200, type: 'bandpass', q: 1.4, gain: 0.26, swell: 0.2 },
      { at: 0.045, dur: 0.09, from: 2200, to: 4200, type: 'bandpass', q: 1.4, gain: 0.31, swell: 0.2 },
    ],
  },
  untick: {
    // Unticking a row: one short, dull rub of the eraser on the pencil's end,
    // lower than the lead. No tone in it, like the tick.
    gain: 0.6,
    throttleMs: 30,
    lowpass: 6000,
    noise: [
      { at: 0, dur: 0.035, from: 1700, to: 1400, type: 'bandpass', q: 1.1, gain: 0.24, swell: 0.3 },
    ],
  },
  tickAll: {
    // Ticking a group (a topic and every question under it): the pencil run
    // down a column, three quick marks and the lift off the last, each a
    // little higher, so it is the tick, several times over.
    gain: 0.78,
    throttleMs: 60,
    lowpass: 9000,
    noise: [
      { at: 0, dur: 0.025, from: 2800, to: 2400, type: 'bandpass', q: 1.4, gain: 0.2, swell: 0.2 },
      { at: 0.04, dur: 0.025, from: 3000, to: 2600, type: 'bandpass', q: 1.4, gain: 0.22, swell: 0.2 },
      { at: 0.08, dur: 0.025, from: 3200, to: 2800, type: 'bandpass', q: 1.4, gain: 0.24, swell: 0.2 },
      { at: 0.115, dur: 0.08, from: 2400, to: 4400, type: 'bandpass', q: 1.4, gain: 0.3, swell: 0.2 },
    ],
  },
  untickAll: {
    // Clearing a group or every pick: the eraser dabbed down the column, three
    // short rubs, each lower than the last.
    gain: 0.78,
    throttleMs: 60,
    lowpass: 6000,
    noise: [
      { at: 0, dur: 0.035, from: 1800, to: 1500, type: 'bandpass', q: 1.1, gain: 0.3, swell: 0.1 },
      { at: 0.055, dur: 0.035, from: 1600, to: 1300, type: 'bandpass', q: 1.1, gain: 0.27, swell: 0.1 },
      { at: 0.11, dur: 0.035, from: 1400, to: 1100, type: 'bandpass', q: 1.1, gain: 0.24, swell: 0.1 },
    ],
  },
  toggleOn: {
    // A brass latch, closed: the snap, then the tongue clicking home a note
    // higher. Off is the same latch opened, so its second click falls.
    gain: 0.6,
    throttleMs: 40,
    lowpass: 9000,
    noise: [
      { at: 0, dur: 0.004, from: 3000, type: 'highpass', gain: 0.4, swell: 0 },
      { at: 0, dur: 0.025, from: 1300, type: 'bandpass', q: 8, gain: 0.44, swell: 0 },
      { at: 0.035, dur: 0.02, from: 2100, type: 'bandpass', q: 8, gain: 0.31, swell: 0 },
    ],
  },
  toggleOff: {
    gain: 0.6,
    throttleMs: 40,
    lowpass: 9000,
    noise: [
      { at: 0, dur: 0.004, from: 3000, type: 'highpass', gain: 0.4, swell: 0 },
      { at: 0, dur: 0.025, from: 1500, type: 'bandpass', q: 8, gain: 0.44, swell: 0 },
      { at: 0.035, dur: 0.025, from: 950, type: 'bandpass', q: 8, gain: 0.35, swell: 0 },
    ],
  },
  navigate: {
    // Moving to a page deeper in. A page move is an event (the soundtrack listens
    // for it) with nothing to play: it was a sheet drawn across the desk, and the
    // maintainer took the whooshes out (2027-01-02). The button that moved the
    // page has clicked.
    gain: 0.5,
    throttleMs: 80,
  },
  back: {
    // Going back. Silent, as `navigate` is.
    gain: 0.5,
    throttleMs: 80,
  },
  slide: {
    // A move between the four places. Silent, as `navigate` is.
    gain: 0.5,
    throttleMs: 80,
  },
  lift: {
    // A menu opening: an index card lifted off the pile, only the tick of its
    // edge. The trigger has already clicked, and a menu opens far more often than
    // a popup.
    gain: 0.55,
    throttleMs: 60,
    lowpass: 9000,
    noise: [...tap(0, A5, 0.1, 0.03), edge(0, 0.1)],
  },
  lay: {
    // …and the card laid back on the pile: the tap of it settling.
    gain: 0.55,
    throttleMs: 60,
    lowpass: 9000,
    noise: [...tap(0, D5, 0.12, 0.03), edge(0, 0.06)],
  },
  unfold: {
    // A folded sheet opened along its crease: the crease crackling.
    gain: 0.55,
    throttleMs: 60,
    lowpass: 9000,
    noise: [...tap(0, E5, 0.08, 0.025), ...tap(0.03, A5, 0.1, 0.03), edge(0, 0.1, 3200), edge(0.018, 0.1, 3500)],
  },
  fold: {
    // …and folded back: the crease pressed down with a fingertip.
    gain: 0.55,
    throttleMs: 60,
    lowpass: 9000,
    noise: [...tap(0, A5, 0.08, 0.025), ...tap(0.03, E5, 0.11, 0.03), edge(0, 0.1, 3500), edge(0.018, 0.1, 3200)],
  },
  discard: {
    // Something removed: a card dropped off the edge of the desk into the tray
    // below. The tick of its edge and a muffled knock underneath. No note, since
    // removing is no reward, and nothing sour, since it is no mistake either.
    gain: 0.74,
    throttleMs: 90,
    lowpass: 8000,
    noise: [
      { at: 0.01, dur: 0.004, from: 3800, type: 'highpass', gain: 0.16, swell: 0 },
      { at: 0.07, dur: 0.04, from: 420, type: 'bandpass', q: 2.5, gain: 0.8, swell: 0 },
      { at: 0.07, dur: 0.05, from: 300, type: 'lowpass', gain: 0.5, swell: 0 },
    ],
  },
  pickUp: {
    // A drag starting: a card picked up off the desk, the tick of its edge.
    gain: 0.55,
    throttleMs: 80,
    lowpass: 9000,
    noise: [...tap(0, A5, 0.14, 0.03), edge(0, 0.16)],
  },
  putDown: {
    // …and set down where the drag ended: a soft knock on the desk.
    gain: 0.55,
    throttleMs: 80,
    lowpass: 9000,
    noise: [
      { at: 0, dur: 0.03, from: 700, type: 'lowpass', gain: 0.36, swell: 0 },
      { at: 0, dur: 0.02, from: 900, type: 'bandpass', q: 3, gain: 0.2, swell: 0 },
    ],
    tones: [{ at: 0, dur: 0.04, freq: A2, glide: E2, type: 'sine', gain: 0.12, attack: 0.003 }],
  },
  connect: {
    // Two workflow steps joined: a wooden peg tapped into a board, two
    // knocks, the second higher as it goes home. No note and no climb: a
    // connection is building, not a right answer.
    gain: 1,
    throttleMs: 90,
    lowpass: 9000,
    noise: [
      { at: 0, dur: 0.02, from: 700, type: 'bandpass', q: 5, gain: 0.44, swell: 0 },
      { at: 0.07, dur: 0.022, from: 1050, type: 'bandpass', q: 6, gain: 0.48, swell: 0 },
    ],
    tones: [
      { at: 0, dur: 0.022, freq: E3, glide: A2, type: 'sine', gain: 0.066, attack: 0.002 },
      { at: 0.07, dur: 0.03, freq: A3, glide: E3, type: 'sine', gain: 0.077, attack: 0.002 },
    ],
  },

  copy: {
    // Copied to the clipboard: a slip torn off a carbon pad. Two short rubs
    // of the pencil pressing the copy through, then the slip torn along its
    // perforation, a row of tiny crackles falling in pitch. No note: copying
    // is filing a duplicate, not winning anything.
    gain: 0.72,
    throttleMs: 200,
    lowpass: 9000,
    noise: [
      { at: 0, dur: 0.035, from: 1800, to: 2600, type: 'bandpass', q: 1.3, gain: 0.22, swell: 0.3 },
      { at: 0.045, dur: 0.035, from: 2000, to: 2800, type: 'bandpass', q: 1.3, gain: 0.2, swell: 0.3 },
      { at: 0.1, dur: 0.006, from: 4200, type: 'bandpass', q: 3, gain: 0.2, swell: 0 },
      { at: 0.112, dur: 0.006, from: 3800, type: 'bandpass', q: 3, gain: 0.18, swell: 0 },
      { at: 0.126, dur: 0.006, from: 3500, type: 'bandpass', q: 3, gain: 0.16, swell: 0 },
      { at: 0.142, dur: 0.006, from: 3200, type: 'bandpass', q: 3, gain: 0.13, swell: 0 },
    ],
  },

  fileIn: {
    // A file taken in (a CSV on a workflow, files uploaded into a project): a
    // sheet dropped into the in-tray, the light tap of it landing on the sheets
    // already there. No note: taking a file in is filing, not winning.
    gain: 1,
    throttleMs: 200,
    lowpass: 9000,
    noise: [
      { at: 0, dur: 0.015, from: 950, type: 'bandpass', q: 4, gain: 0.41, swell: 0 },
      { at: 0, dur: 0.05, from: 600, type: 'lowpass', gain: 0.22, swell: 0 },
    ],
  },

  // ---- waiting ------------------------------------------------------------
  //
  // A page's chunk or data taking long enough that the loading mark shows
  // (`components/LoadingMark.tsx`, after 300 ms). `components/LoadingSound.tsx`
  // hears it, once at the start and once at the end, and never in between:
  // the rules forbid ambience, so a wait is a drawer pulled out and pushed
  // home, not a sound that runs while it lasts. A wait too short to show the
  // mark makes no sound at all.
  loading: {
    // A wooden drawer opened to look for the sheet: two faint ticks of the runner
    // over its joints. No note and no knock: nothing has landed yet.
    gain: 1,
    throttleMs: 600,
    lowpass: 5000,
    noise: [
      { at: 0, dur: 0.008, from: 1150, type: 'bandpass', q: 5, gain: 0.19, swell: 0 },
      { at: 0.1, dur: 0.008, from: 1250, type: 'bandpass', q: 5, gain: 0.16, swell: 0 },
    ],
  },
  loaded: {
    // …and the drawer pushed home: the soft knock of its front closing. Lighter
    // than `open`, since the page was already on its way.
    gain: 0.55,
    throttleMs: 600,
    lowpass: 8000,
    noise: [...tap(0, C5, 0.2, 0.04), { at: 0, dur: 0.022, from: 650, type: 'bandpass', q: 4, gain: 0.5, swell: 0 }],
    tones: [{ at: 0, dur: 0.04, freq: A2, glide: E2, type: 'sine', gain: 0.1, attack: 0.003 }],
  },

  // ---- the loupe ----------------------------------------------------------
  //
  // An image or an equation looked at up close (`ImageGalleryModal`,
  // `MathFocusOverlay`, and the PDF reader's zoom): a magnifying loupe on the
  // desk, over glossy prints. Its own family, so stepping through figures
  // never sounds like stepping through a reading, and a zoom is heard as
  // the lens moving rather than as a press. Dry, short and in the paper
  // cues' register: you step through a dozen of these in a row.
  focusOpen: {
    // The loupe set down on the page: the soft knock of its wooden rim. Lighter
    // than `open`: a thing is only looked at more closely.
    gain: 1,
    throttleMs: 150,
    lowpass: 8000,
    noise: [
      { at: 0, dur: 0.022, from: 760, type: 'bandpass', q: 5, gain: 0.69, swell: 0 },
      { at: 0, dur: 0.004, from: 4200, type: 'highpass', gain: 0.13, swell: 0 },
    ],
  },
  focusClose: {
    // …and lifted off: the rim leaving the paper with a small tick.
    gain: 1,
    throttleMs: 150,
    lowpass: 8000,
    noise: [
      { at: 0, dur: 0.012, from: 1100, type: 'bandpass', q: 4, gain: 0.36, swell: 0 },
    ],
  },
  viewNext: {
    // The next print: the photograph under it tapped into view, two taps of a
    // corner on the desk, the second higher.
    gain: 0.5,
    throttleMs: 60,
    lowpass: 8000,
    noise: [...tap(0, D5, 0.12, 0.035), ...tap(0.05, A5, 0.14, 0.035), edge(0, 0.1), edge(0.05, 0.1)],
  },
  viewPrev: {
    // …the one before: the same two taps, falling.
    gain: 0.5,
    throttleMs: 60,
    lowpass: 8000,
    noise: [...tap(0, A5, 0.12, 0.035), ...tap(0.05, D5, 0.16, 0.035), edge(0, 0.1), edge(0.05, 0.1)],
  },
  viewEdge: {
    // Past the first or the last: the print nudged against the end of the
    // stack and going nowhere. One dull, muffled knock, no slide. Not a
    // mistake, so nothing sour: only the sense of a wall.
    gain: 0.45,
    throttleMs: 250,
    lowpass: 3000,
    noise: [
      { at: 0, dur: 0.028, from: 520, type: 'bandpass', q: 3, gain: 0.4, swell: 0 },
      { at: 0.004, dur: 0.03, from: 900, to: 600, type: 'bandpass', q: 2, gain: 0.16, swell: 0 },
    ],
  },
  lensIn: {
    // A zoom step in: the loupe's ring turned one stop, the brighter of the pair.
    // Quiet, because a pinch can cross several steps in a second.
    gain: 0.4,
    throttleMs: 90,
    lowpass: 7000,
    noise: [...tap(0, E6, 0.08, 0.02), edge(0, 0.12)],
  },
  lensOut: {
    // …and a stop back.
    gain: 0.4,
    throttleMs: 90,
    lowpass: 7000,
    noise: [...tap(0, A5, 0.1, 0.02), edge(0, 0.12)],
  },

  // ---- paper --------------------------------------------------------------
  open: {
    // A sheet set down on the desk: the soft knock of it landing, a falling sine
    // too short to be a note, at a pitch a phone can still play the top of.
    gain: 0.6,
    throttleMs: 120,
    lowpass: 9000,
    noise: [...tap(0, D5, 0.3, 0.05), { at: 0, dur: 0.03, from: 600, type: 'bandpass', q: 3, gain: 0.5, swell: 0 }, edge(0, 0.1)],
    tones: [{ at: 0, dur: 0.06, freq: A2, glide: D2, type: 'sine', gain: 0.22, attack: 0.004 }],
  },
  close: {
    // The same sheet pressed flat: a lower, firmer knock than it opened with.
    gain: 0.51,
    throttleMs: 120,
    lowpass: 9000,
    noise: [...tap(0, C5, 0.36, 0.055), { at: 0, dur: 0.04, from: 500, type: 'bandpass', q: 3, gain: 0.6, swell: 0 }],
    tones: [{ at: 0, dur: 0.08, freq: A2, glide: C2, type: 'sine', gain: 0.33, attack: 0.004 }],
  },
  dismiss: {
    // A sheet pulled shut by its handle: one light tap as it goes. Quieter than
    // `close`: the reader's own hand did the moving.
    gain: 0.5,
    throttleMs: 120,
    lowpass: 9000,
    noise: [...tap(0, C5, 0.17, 0.035), edge(0, 0.1)],
  },
  page: {
    // A page turned: the sheet sweeping over, the flick of its edge as it
    // goes past, and the soft fall onto the page under it.
    gain: 0.5,
    throttleMs: 70,
    lowpass: 9000,
    noise: [
      { at: 0, dur: 0.16, from: 1500, to: 4000, type: 'bandpass', q: 0.8, gain: 0.31, swell: 0.5 },
      { at: 0.13, dur: 0.03, from: 5000, type: 'highpass', gain: 0.13, swell: 0 },
      { at: 0.17, dur: 0.05, from: 500, type: 'lowpass', gain: 0.22, swell: 0 },
    ],
  },
  ruffle: {
    // Stepping through a sequence — the Previous / Next footers and the
    // position bar above them. It fires on every stop a drag crosses, so it
    // is the quietest cue in the app: the corner of a stack thumbed past, three
    // card edges flicking, falling and over in 60 ms.
    gain: 0.3,
    throttleMs: 40,
    lowpass: 7000,
    noise: [
      { at: 0, dur: 0.012, from: 2600, to: 1800, type: 'bandpass', q: 1.4, gain: 0.16, swell: 0 },
      { at: 0.022, dur: 0.012, from: 2400, to: 1700, type: 'bandpass', q: 1.4, gain: 0.12, swell: 0 },
      { at: 0.042, dur: 0.011, from: 2200, to: 1600, type: 'bandpass', q: 1.4, gain: 0.08, swell: 0 },
    ],
  },
  shuffle: {
    // Riffling the deck: card edges flicking past, then the deck
    // squared off with one knock on the desk.
    gain: 1,
    throttleMs: 150,
    lowpass: 9000,
    noise: [
      { at: 0, dur: 0.02, from: 3000, to: 2100, type: 'bandpass', q: 1.2, gain: 0.24, swell: 0 },
      { at: 0.03, dur: 0.02, from: 3200, to: 2200, type: 'bandpass', q: 1.2, gain: 0.22, swell: 0 },
      { at: 0.06, dur: 0.018, from: 3300, to: 2300, type: 'bandpass', q: 1.2, gain: 0.2, swell: 0 },
      { at: 0.085, dur: 0.018, from: 3200, to: 2300, type: 'bandpass', q: 1.2, gain: 0.17, swell: 0 },
      { at: 0.108, dur: 0.016, from: 3000, to: 2200, type: 'bandpass', q: 1.2, gain: 0.13, swell: 0 },
      { at: 0.15, dur: 0.04, from: 700, type: 'lowpass', gain: 0.3, swell: 0 },
    ],
  },
  draw: {
    // One question dealt off the riffled deck onto the quiz card. Shuffle
    // plays one per question drawn, so the run is as long as the draw: a short
    // flick of paper and a soft knock, no note (sixty of them would be a tune
    // that means nothing), and quieter than `deal` because it comes in runs.
    gain: 0.5,
    // Unthrottled: the run's own schedule paces it (`lib/drawRun.ts`), and a
    // dropped play would make the run shorter than the draw.
    throttleMs: 0,
    lowpass: 4200,
    noise: [
      { at: 0, dur: 0.035, from: 1300, to: 2600, type: 'bandpass', q: 0.9, gain: 0.2, swell: 0.3 },
      { at: 0.03, dur: 0.015, from: 900, to: 600, type: 'bandpass', q: 2, gain: 0.28, swell: 0 },
    ],
  },
  fileAway: {
    // One finished card dropped into the tray, during "Clear Completed
    // Flashcards": a small wooden note, a rung higher per card so the run rises
    // all the way down the deck. Dry, and quiet, because it fires once per card in
    // a run that can be twenty long.
    gain: 0.4,
    throttleMs: 55,
    lowpass: 6000,
    combo: { steps: [0, 2, 4, 7, 9], resetMs: 1500 },
    noise: [
      mallet(0, 0.12),
    ],
    tones: [...bar(C5, { at: 0, dur: 0.18, gain: 0.3 })],
  },

  // ---- reward -------------------------------------------------------------
  //
  // Wood for what happens often, metal for the two moments that are rare.
  // Every right answer, collected card and level-up is a soft mallet on a
  // wooden bar (`bar`): round, short, in a small room. The gems are glass
  // beads dropped in a dish and a finished session rings a brass desk bell,
  // and those two are allowed to be bright because they come once a session.
  correct: {
    // The cue that fires most: one wooden note, with the flick
    // of a pencil's tick on its front edge. One note, not two: forty a
    // session is a lot of melody.
    //
    // The note climbs. A right answer after a right answer comes back a rung
    // higher up the pentatonic, without end (the Shepard wrap in
    // `comboVoicing`), and the room opens a little as a run goes. A miss
    // calls `resetSoundCombo` and the next one starts again from G.
    gain: 0.5,
    throttleMs: 90,
    lowpass: 6000,
    space: 0.12,
    combo: { steps: [0, 2, 4, 7, 9], resetMs: 90_000, bloom: 1.5 },
    noise: [
      { at: 0, dur: 0.04, from: 3000, to: 2200, type: 'bandpass', q: 1.4, gain: 0.26, swell: 0.2 },
      { at: 0.045, dur: 0.09, from: 2200, to: 4200, type: 'bandpass', q: 1.4, gain: 0.31, swell: 0.2 },
      mallet(0.1, 0.6),
      ...tap(0.1, 640, 0.17, 0.05),
    ],
    tones: [...bar(G4, { at: 0.1, dur: 0.24, gain: 0.34 })],
  },
  fix: {
    // A mistake put right: the old answer scribbled out in pencil before the
    // new one is ticked. Scritch — three quick strokes back and forth, the
    // lead rising as it is pushed and falling as it is pulled — then scratch,
    // one firmer stroke across the lot. All paper and graphite, no note: the
    // note is `correct`'s, which lands with it and keeps the
    // run's climb going. Never played for a miss — a mistake is still silent.
    gain: 0.55,
    throttleMs: 300,
    lowpass: 8000,
    noise: [
      { at: 0, dur: 0.035, from: 2400, to: 3600, type: 'bandpass', q: 1.5, gain: 0.42, swell: 0.15 },
      { at: 0.045, dur: 0.035, from: 3600, to: 2300, type: 'bandpass', q: 1.5, gain: 0.38, swell: 0.15 },
      { at: 0.09, dur: 0.035, from: 2500, to: 3800, type: 'bandpass', q: 1.5, gain: 0.41, swell: 0.15 },
      { at: 0.16, dur: 0.06, from: 3900, to: 2400, type: 'bandpass', q: 1.5, gain: 0.45, swell: 0.15 },
    ],
  },
  addToDeck: {
    // A card filed into the study deck: the card set down on the pile and one
    // small wooden note. Lighter than `collect`, which is the ceremony.
    gain: 0.5,
    throttleMs: 90,
    lowpass: 6000,
    space: 0.1,
    noise: [
      mallet(0, 0.16),
    ],
    tones: [...bar(D5, { at: 0, dur: 0.22, gain: 0.44 })],
  },
  collect: {
    // A card landing in the deck: it snaps into the stack with a bright edge and a
    // knock, and one wooden note rings over it.
    gain: 0.76,
    throttleMs: 150,
    lowpass: 6000,
    space: 0.2,
    noise: [
      { at: 0, dur: 0.008, from: 3500, type: 'highpass', gain: 0.44, swell: 0 },
      { at: 0, dur: 0.03, from: 1100, type: 'bandpass', q: 5, gain: 0.55, swell: 0 },
      mallet(0.01, 0.2),
    ],
    tones: [...bar(A4, { at: 0.01, dur: 0.4, gain: 0.4 })],
  },
  levelUp: {
    // A concept climbing the ladder: a stamp on the page, then the pickup and
    // the octave above it struck on wood, the fifth sounding under the
    // landing. Weight is register and the stamp, not brightness.
    gain: 0.6,
    throttleMs: 200,
    lowpass: 6000,
    space: 0.3,
    noise: [
      { at: 0, dur: 0.04, from: 1800, type: 'lowpass', gain: 0.66, swell: 0 },
      mallet(0.07, 0.16),
      mallet(0.19, 0.26),
    ],
    tones: [
      { at: 0, dur: 0.07, freq: D3, glide: E2, type: 'sine', gain: 0.46, attack: 0.003 },
      ...bar(C4, { at: 0.07, dur: 0.3, gain: 0.32 }),
      ...bar(C5, { at: 0.19, dur: 0.6, gain: 0.5, hold: 0.06 }),
      { at: 0.19, dur: 0.5, freq: G4, type: 'sine', gain: 0.18, attack: 0.004 },
    ],
  },
  levelUpStep: {
    // A run of concepts levelling up on one ceremony: one wooden note per
    // card, a rung higher each time. The climb is the ceremony.
    gain: 0.33,
    throttleMs: 150,
    lowpass: 6000,
    space: 0.18,
    combo: { steps: [0, 2, 4, 7, 9], resetMs: 2500 },
    noise: [mallet(0, 0.24)],
    tones: [...bar(C5, { at: 0, dur: 0.4, gain: 0.5, hold: 0.02 })],
  },
  checkOff: {
    // Today's ticks landing, one after another: a box ticked with a crisp
    // snap, like a wooden checkbox clicking shut. A bright, very short snap
    // of the catch, a dry knock of the box under it, and a short wooden note
    // a rung up the pentatonic per tick, so a session's concepts ticking off
    // are heard as a run that climbs. The climb outlasts the stagger between
    // ticks (REVEAL_STEP_MS) and is back at its root by the next visit.
    gain: 0.5,
    throttleMs: 40,
    lowpass: 6000,
    space: 0.12,
    combo: { steps: [0, 2, 4, 7, 9], resetMs: 1500, bloom: 1.4 },
    noise: [
      { at: 0, dur: 0.004, from: 3600, type: 'highpass', gain: 0.34, swell: 0 },
      { at: 0, dur: 0.022, from: 1600, type: 'bandpass', q: 7, gain: 0.4, swell: 0 },
      mallet(0.006, 0.22),
    ],
    tones: [...bar(G4, { at: 0.008, dur: 0.22, gain: 0.44 })],
  },
  syllabusTick: {
    // The syllabus counted up on the results, one point at a time: the wheel
    // of a wooden tally counter clicking over. A dry knock of the wheel and a
    // short, small wooden note a rung higher per point, so a gain of five is
    // heard as five steps up. Quieter and shorter than `levelUpStep`, which
    // can ring just before it: a run of these is a ratchet, not a melody.
    gain: 0.42,
    throttleMs: 45,
    lowpass: 6000,
    space: 0.1,
    combo: { steps: [0, 2, 4, 7, 9], resetMs: 1200, bloom: 1.3 },
    noise: [
      { at: 0, dur: 0.006, from: 3200, to: 2600, type: 'bandpass', q: 1.6, gain: 0.22, swell: 0 },
      mallet(0, 0.2),
    ],
    tones: [...bar(C5, { at: 0.004, dur: 0.18, gain: 0.42 })],
  },
  crank: {
    // A level square filling on the results, turned like a crank: each tooth
    // of a wooden ratchet passing under the pawl, a dry snap and a small
    // knock, played a tooth at a time on the fill's own curve. No note, and
    // quieter than the latch that ends a level up.
    gain: 0.57,
    throttleMs: 12,
    lowpass: 7000,
    noise: [
      { at: 0, dur: 0.004, from: 3600, type: 'highpass', gain: 0.24, swell: 0 },
      { at: 0.001, dur: 0.014, from: 1500, type: 'bandpass', q: 5, gain: 0.4, swell: 0 },
    ],
  },
  levelClick: {
    // The crank's ratchet reaching its stop as a new level lands: a hard
    // snap with no note. Two strikes close together, the trigger and the
    // part it releases, each a hard edge (highpass) over a narrow, bright
    // knock, and a dry low body under the first so a phone speaker still
    // hears the weight.
    gain: 0.6,
    throttleMs: 60,
    lowpass: 12000,
    noise: [
      { at: 0, dur: 0.003, from: 5000, type: 'highpass', gain: 0.55, swell: 0 },
      { at: 0, dur: 0.012, from: 2400, type: 'bandpass', q: 9, gain: 0.6, swell: 0 },
      { at: 0.018, dur: 0.002, from: 6000, type: 'highpass', gain: 0.45, swell: 0 },
      { at: 0.018, dur: 0.01, from: 3200, type: 'bandpass', q: 10, gain: 0.5, swell: 0 },
    ],
    tones: [{ at: 0, dur: 0.03, freq: E3, glide: A2, type: 'sine', gain: 0.12, attack: 0.001 }],
  },
  reward: {
    // Gems paid out: glass beads dropped into a dish. Six of them, uneven, in
    // the octave above the chimes, each a tick of glass and a short bright
    // ring with the clink of a bell's partial on it. Bright on purpose: it
    // is the rare sound and it should glint.
    gain: 0.41,
    throttleMs: 60,
    lowpass: 9000,
    space: 0.25,
    noise: BEADS.map(([at]) => ({ at, dur: 0.004, from: 6000, type: 'highpass' as const, gain: 0.11, swell: 0 })),
    tones: BEADS.flatMap(([at, freq]) => [
      { at, dur: 0.14, freq, type: 'sine' as const, gain: 0.32, attack: 0.002 },
      { at, dur: 0.04, freq: freq * BELL_PARTIALS[1], type: 'sine' as const, gain: 0.1, attack: 0.002 },
    ]),
  },
  streak: {
    // The daily streak growing: a candle lit. Two warm wooden notes rising a
    // fifth, and a few crackles as the wick settles.
    gain: 0.4,
    throttleMs: 200,
    lowpass: 9000,
    space: 0.14,
    noise: [
      mallet(0, 0.2),
      mallet(0.11, 0.18),
      { at: 0.16, dur: 0.006, from: 4000, type: 'highpass', gain: 0.3, swell: 0 },
      { at: 0.22, dur: 0.006, from: 4000, type: 'highpass', gain: 0.24, swell: 0 },
      { at: 0.29, dur: 0.006, from: 4000, type: 'highpass', gain: 0.26, swell: 0 },
      { at: 0.36, dur: 0.006, from: 4000, type: 'highpass', gain: 0.18, swell: 0 },
    ],
    tones: [
      ...bar(D4, { at: 0, dur: 0.3, gain: 0.44 }),
      ...bar(A4, { at: 0.11, dur: 0.45, gain: 0.52, hold: 0.03 }),
    ],
  },
  complete: {
    // A session finished: the book closed, and the desk bell rung once. The
    // close is a low thud with the pages' breath in front of it; the bell
    // rings out over a second and a half, the one cue in the app allowed to.
    gain: 0.55,
    throttleMs: 250,
    lowpass: 9000,
    space: 0.3,
    noise: [
      { at: 0, dur: 0.09, from: 1200, type: 'lowpass', gain: 0.66, swell: 0.1 },
      { at: 0.24, dur: 0.004, from: 5000, type: 'highpass', gain: 0.14, swell: 0 },
    ],
    tones: [
      { at: 0.05, dur: 0.14, freq: G2, glide: A1, type: 'sine', gain: 0.62, attack: 0.004 },
      ...bell(G5, { at: 0.24, dur: 1.5, gain: 0.35 }),
    ],
  },
  begin: {
    // Start: the book set down on the desk, its latch, and one wooden note,
    // all at once. `launch` adds the fifth when the quiz's own Start puts a
    // question on screen.
    gain: 0.47,
    throttleMs: 260,
    lowpass: 6000,
    space: 0.25,
    noise: [
      { at: 0, dur: 0.03, from: 2500, type: 'lowpass', gain: 0.44, swell: 0 },
      { at: 0, dur: 0.004, from: 4000, type: 'highpass', gain: 0.44, swell: 0 },
      { at: 0, dur: 0.03, from: 1800, type: 'bandpass', q: 10, gain: 0.48, swell: 0 },
      mallet(0, 0.5),
      ...tap(0, 560, 0.14, 0.05),
    ],
    tones: [
      { at: 0, dur: 0.05, freq: C3, glide: E2, type: 'sine', gain: 0.4, attack: 0.003 },
      ...bar(D4, { at: 0, dur: 0.4, gain: 0.34, hold: 0.03 }),
    ],
  },
  launch: {
    // The second Start, on the pre-quiz concept list: one tap, and the
    // note `begin` left hanging struck again with the fifth on top of it. Opening a quiz, not finishing one, so it
    // doesn't resolve home.
    gain: 0.52,
    throttleMs: 260,
    lowpass: 6000,
    space: 0.22,
    noise: [
      { at: 0, dur: 0.03, from: 2500, type: 'lowpass', gain: 0.4, swell: 0 },
      mallet(0.02, 0.16),
      mallet(0.12, 0.5),
      ...tap(0.12, 640, 0.14, 0.05),
    ],
    tones: [
      { at: 0, dur: 0.05, freq: C3, glide: E2, type: 'sine', gain: 0.35, attack: 0.003 },
      ...bar(D4, { at: 0.02, dur: 0.28, gain: 0.34 }),
      ...bar(A4, { at: 0.12, dur: 0.42, gain: 0.38, hold: 0.05 }),
    ],
  },
  study: {
    // Opening the flashcard deck: the deck squared off on the desk, and an
    // open fifth struck on wood with no third in it, so it congratulates
    // nobody. The darkest cue in the catalogue.
    gain: 0.21,
    throttleMs: 220,
    lowpass: 2400,
    space: 0.14,
    noise: [
      { at: 0, dur: 0.04, from: 700, type: 'lowpass', gain: 0.3, swell: 0 },
      mallet(0.05, 0.14),
    ],
    tones: [
      ...bar(A4, { at: 0.05, dur: 0.28, gain: 0.44 }),
      ...bar(E5, { at: 0.15, dur: 0.5, gain: 0.56, hold: 0.04 }),
      { at: 0, dur: 0.6, freq: A2, type: 'sine', gain: 0.18, attack: 0.05 },
    ],
  },

  planStroke: {
    // One day of a new study plan drawn onto the calendar: a short stroke of
    // the pencil. The forming plays one per day as the sweep fills it, so it
    // is as quiet as `ruffle` and thinned by its throttle when days go by
    // faster than strokes can.
    gain: 0.45,
    throttleMs: 45,
    lowpass: 7000,
    noise: [{ at: 0, dur: 0.028, from: 2400, to: 3400, type: 'bandpass', q: 1.4, gain: 0.14, swell: 0.2 }],
  },
  planForm: {
    // …and the plan finished: the pencil set down and an open fifth struck on
    // wood. The plan is a beginning, so it doesn't resolve, and the fifth,
    // like `study`'s, carries no mood.
    gain: 0.55,
    throttleMs: 1500,
    lowpass: 3200,
    space: 0.15,
    noise: [
      { at: 0, dur: 0.03, from: 700, type: 'lowpass', gain: 0.28, swell: 0 },
      mallet(0.02, 0.16),
    ],
    tones: [
      ...bar(D4, { at: 0.02, dur: 0.8, gain: 0.38, hold: 0.06 }),
      ...bar(A4, { at: 0.02, dur: 0.8, gain: 0.32, hold: 0.06 }),
    ],
  },

  // ---- Quiz Battle --------------------------------------------------------
  ...BATTLE_RECIPES,

  // ---- the desk's small sounds (docs/sound-ideas.md) ----------------------
  ...DESK_RECIPES,
}

/**
 * Escape hatch: to replace a synthesized cue with your own audio file,
 *   1. drop the file into `quiz/public/sounds/` (e.g. `correct.mp3`)
 *   2. add the matching path here, e.g. `correct: '/sounds/correct.mp3'`
 * Anything left out uses the synthesized recipe above.
 */
/** A page turned is the one thing that still sweeps (the maintainer, 2027-01-02: "not really a woosh"). */
export const PAGE_TURNS = ['page', 'pdfTurn', 'albumPage', 'partTurn'] as const satisfies readonly SoundEvent[]

/**
 * The cues allowed to run on for more than one hit: something won, or something
 * that arrives by itself. Everything else can sit on a press, and a press is
 * two beats, never three.
 */
export const RUNS_ON: ReadonlySet<SoundEvent> = new Set<SoundEvent>([
  'click', 'loading', 'levelUp', 'levelClick', 'streak', 'planForm',
  'opponentIn', 'steal', 'matchFound', 'coinLand', 'goalReached', 'newDay', 'examPassed',
  'gradeReveal', 'chairUp', 'medalGold', 'medalBronze', 'reelDown', 'shoulderTap',
  // A sheet turning over: one movement, heard from lifting to landing.
  ...PAGE_TURNS,
])

/** The widest a cue's parts can sit apart and still be heard as one hit, in seconds. */
export const ONE_HIT = 0.012

/**
 * A cue as one hit: its parts drawn in until they land together, in the order
 * they were written. A crackle becomes a crunch, two taps a chord.
 */
export function asOneHit(recipe: SoundRecipe): SoundRecipe {
  const starts = [...(recipe.tones ?? []), ...(recipe.noise ?? [])].map(v => v.at)
  const first = Math.min(...starts)
  const span = Math.max(...starts) - first
  const squeeze = span > ONE_HIT ? ONE_HIT / span : 1
  const land = <T extends { at: number }>(voice: T): T => ({ ...voice, at: (voice.at - first) * squeeze })
  return { ...recipe, tones: recipe.tones?.map(land), noise: recipe.noise?.map(land).map(unringing) }
}

export const SOUND_RECIPES = Object.fromEntries(
  (Object.entries(WRITTEN_RECIPES) as [SoundEvent, SoundRecipe][])
    .map(([event, recipe]) => [event, RUNS_ON.has(event) ? recipe : asOneHit(recipe)]),
) as Record<SoundEvent, SoundRecipe>

export const SOUND_PATHS: Partial<Record<SoundEvent, string>> = {}

/** Default master volume (0–1) before the user touches the slider. */
export const DEFAULT_VOLUME = 0.6

/** Longest a single cue can ring, in seconds — used to schedule voice cleanup. */
export function recipeDuration(recipe: SoundRecipe): number {
  const ends = [
    ...(recipe.tones ?? []).map(t => t.at + t.dur),
    ...(recipe.noise ?? []).map(n => n.at + n.dur),
  ]
  return ends.length ? Math.max(...ends) : 0
}
