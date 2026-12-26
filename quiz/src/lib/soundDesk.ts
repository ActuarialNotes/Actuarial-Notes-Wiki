/**
 * The desk's small sounds: one cue for each moment in docs/sound-ideas.md.
 *
 * Every cue is an object on the desk, built from the same parts as
 * `soundConfig.ts` (filtered pink noise, struck wooden bars) and held to the
 * same rules: mistakes are silent, every note is from C major's pentatonic,
 * and metal (`bell`) is for the two rare Concept Craft medals alone. Each
 * recipe is a list of voices that `cue` splits into tones and noise.
 *
 * Kept apart from `soundConfig.ts`, which spreads these into SOUND_RECIPES, so
 * this module imports only types from it (a value import would be circular).
 */

import type { NoiseSpec, SoundRecipe, ToneSpec } from './soundConfig'

type Voice = ({ kind: 'tone' } & ToneSpec) | ({ kind: 'noise' } & NoiseSpec)

const SEMITONE: Record<string, number> = { C: 0, D: 2, E: 4, G: 7, A: 9 }

/** A pentatonic note by name ('G4'), or a frequency in Hz as given. */
function hz(note: string | number): number {
  if (typeof note === 'number') return note
  const midi = SEMITONE[note[0]] + 12 * (Number(note.slice(1)) + 1)
  return 440 * Math.pow(2, (midi - 69) / 12)
}

/** Filtered noise: `from` → `to` Hz across `dur`. */
function N(at: number, dur: number, from: number, to?: number, q = 1, gain = 0.2, swell = 0, type: BiquadFilterType = 'bandpass'): Voice {
  return { kind: 'noise', at, dur, from, to, q, gain, swell, type }
}

/** A sine, optionally gliding. */
function T(at: number, dur: number, freq: string | number, gain = 0.3, glide?: string | number, attack = 0.006): Voice {
  return { kind: 'tone', at, dur, freq: hz(freq), gain, glide: glide === undefined ? undefined : hz(glide), type: 'sine', attack }
}

/** The mallet on a wooden bar: felt, not a stick. */
function mallet(at = 0, gain = 0.16): Voice {
  return N(at, 0.016, 1100, 500, 0.7, gain)
}

/** A soft mallet on a tuned wooden bar, as `bar` in soundConfig.ts. */
function bar(note: string, at: number, dur: number, gain = 0.5): Voice[] {
  const f = hz(note)
  return [
    { ...T(at, dur, f, gain), attack: 0.004 } as Voice,
    { ...T(at, dur * 0.2, f * 2, gain * 0.1), attack: 0.003 } as Voice,
    { ...T(at, Math.min(0.03, dur * 0.1), f * 4, gain * 0.05), attack: 0.002 } as Voice,
    mallet(at),
  ]
}

/** The brass bell: a note and its three partials, the higher dying first. Medals only. */
function bell(note: string, at: number, dur: number, gain = 0.3): Voice[] {
  const f = hz(note)
  return [[1, 1, 1], [2, 0.6, 0.35], [2.76, 0.35, 0.25], [5.4, 0.15, 0.1]].map(([m, d, g]) =>
    ({ ...T(at, dur * d, f * m, gain * g), attack: 0.003 } as Voice))
}

/** A knock of wood: a narrow band, too short to carry a pitch. */
function knock(at: number, gain = 0.2, f = 800): Voice {
  return N(at, 0.025, f, f * 0.85, 5, gain)
}

/** A snap: the bright edge of a key, a latch, a clip. */
function click(at: number, gain = 0.2): Voice {
  return N(at, 0.005, 4500, undefined, 0.7, gain, 0, 'highpass')
}

/** A thud: a book or a stamp set down — low noise and a falling sine too short to be a note. */
function thud(at: number, gain = 0.4): Voice[] {
  return [N(at, 0.05, 700, undefined, 0.7, gain, 0, 'lowpass'), T(at, 0.09, 'G2', gain * 0.5, 'C2', 0.002)]
}

/** Paper moving: a swelling sweep. */
function paper(at: number, dur: number, gain = 0.2, from = 900, to = 2400): Voice {
  return N(at, dur, from, to, 0.8, gain, 0.4)
}

/** One pencil stroke, pushed (rising) or pulled (falling). */
function stroke(at: number, dur: number, gain = 0.28, up = true): Voice {
  return N(at, dur, up ? 2400 : 3600, up ? 3600 : 2300, 1.5, gain, 0.15)
}

/** Strokes back and forth, as `fix` scribbles; `back` runs them in reverse. */
function scribble(at: number, n = 3, gain = 0.28, back = false): Voice[] {
  return Array.from({ length: n }, (_, i) =>
    stroke(at + (back ? n - 1 - i : i) * 0.045, 0.035, gain * (1 - i * 0.05), (i % 2 === 0) !== back))
}

/** A fixed, repeatable scatter: the same cue is written the same every load. */
function seeded(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

let grainSeed = 1

/** Grains: a tear, an eraser, a rattle — tiny bursts scattered across `dur`. */
function crackle(at: number, dur: number, count: number, gain = 0.2, lo = 1500, hi = 3500): Voice[] {
  const r = seeded(grainSeed++ * 7919)
  return Array.from({ length: count }, () => {
    const f = lo + r() * (hi - lo)
    return N(at + r() * dur, 0.004 + r() * 0.006, f, undefined, 3, gain * (0.5 + r() * 0.5))
  })
}

/** A bubble popping: a sine bent upwards and a tap on its front. */
function pop(at: number, from: string, to: string, gain = 0.3): Voice[] {
  return [T(at, 0.12, from, gain, to, 0.008), N(at, 0.01, 1600, 1100, 1.2, 0.15)]
}

/** A pentatonic pitch for a run of keys, the same every load. */
const typeKeys = seeded(42)

/**
 * A recipe from a list of voices. Dry, unless a note longer than a tenth of a
 * second rings in it: then the small room, like every chime.
 */
function cue(voices: Voice[], extra: Partial<SoundRecipe> = {}): SoundRecipe {
  const tones: ToneSpec[] = []
  const noise: NoiseSpec[] = []
  for (const { kind, ...v } of voices) {
    if (kind === 'tone') tones.push(v as ToneSpec)
    else noise.push(v as NoiseSpec)
  }
  const rings = tones.some(t => t.dur > 0.1 && t.freq > 200)
  return {
    gain: 0.6,
    throttleMs: 80,
    lowpass: rings ? 6000 : 9000,
    ...(rings ? { space: 0.18 } : {}),
    ...(tones.length ? { tones } : {}),
    ...(noise.length ? { noise } : {}),
    ...extra,
  }
}

export const DESK_RECIPES = {

  // ── Fixing mistakes ──
  /** Answer changed before Check: An eraser rubbed over the old mark. Change answer on the question screen. */
  eraseAnswer: cue([...crackle(0, 0.2, 16, 0.22, 1400, 2800), N(0, 0.2, 1700, 2300, 1, 0.16, 0.5)]),
  /** A repeat offender fixed: Crossed out twice, then ticked. A fix on a question under Missed more than once. */
  fixAgain: cue([...scribble(0, 3, 0.3), ...scribble(0.2, 3, 0.26)]),
  /** To fix emptied: Eraser crumbs brushed off the page. Results after Fix these N with nothing left to fix. */
  fixesCleared: cue([N(0, 0.35, 3000, 1200, 0.6, 0.22, 0.6), ...crackle(0.05, 0.25, 10, 0.12, 2500, 4500)]),
  /** A Forgotten concept revived: Dust blown off an old card. First right answer on a concept that decayed. */
  dustOff: cue([N(0, 0.4, 600, 3500, 0.5, 0.2, 0.7, 'highpass'), ...bar('E5', 0.3, 0.4, 0.4)]),
  /** Marked Full: A red pen ringing the answer. Self-grading a written part Full. */
  gradeFull: cue([N(0, 0.12, 2200, 3600, 2, 0.28, 0.2), N(0.11, 0.14, 3600, 2000, 2, 0.26, 0.2)]),
  /** Marked Partial: Half a tick, the pen lifted early. Self-grading a written part Partial. */
  gradePartial: cue([stroke(0, 0.05, 0.26, false)]),
  /** A grade suggested: A pencil tapped twice on the line. GradeSuggestion outlines a button. */
  gradeHint: cue([knock(0, 0.22, 2400), knock(0.09, 0.18, 2400)]),
  /** Checklist complete: A paperclip slid onto the sheet. Every point of an essay checklist ticked. */
  checklistDone: cue([N(0, 0.08, 3500, 5000, 3, 0.18, 0.3), click(0.08, 0.3), T(0.08, 0.05, 2637, 0.05)]),
  /** Try a similar one: A fresh card slid off the pile. The button after a miss. */
  similarCard: cue([paper(0, 0.12, 0.24, 900, 2400), knock(0.12, 0.2, 800)]),
  /** Fix mistakes step done: The corrected page stamped. Last question of the step in Today's session. */
  fixStepDone: cue([...thud(0, 0.5), knock(0, 0.25, 1300), ...bar('E4', 0.05, 0.35, 0.35)]),

  // ── Today ──
  /** A week scrolled: A desk calendar page flipped. The week row on Today. */
  weekFlip: cue([paper(0, 0.1, 0.26, 1500, 3500), knock(0.09, 0.12, 700)]),
  /** A concept struck through: A ruler-straight pencil line. The done-reveal on Today's card. */
  strikeThrough: cue([N(0, 0.24, 2700, 3000, 2, 0.2, 0.1)]),
  /** Daily goal reached: A rubber band snapped round the cards. XP crossing the goal mid-session. */
  goalReached: cue([click(0, 0.25), T(0, 0.22, 98, 0.3, 147, 0.002)]),
  /** Streak freeze used: A glass paperweight set on the day. A missed day covered. */
  freezeUsed: cue([...thud(0, 0.55), ...bar('A5', 0.01, 0.18, 0.12)]),
  /** A day off booked: A sticky note pressed on the calendar. Study vacation in Your plan. */
  dayOff: cue([N(0, 0.05, 600, 400, 1, 0.3, 0, 'lowpass'), N(0.04, 0.1, 1200, 900, 1, 0.12, 0.4)]),
  /** Plan refreshed: The calendar squared on the desk. Refresh plan. */
  planRefresh: cue([knock(0, 0.3, 600), knock(0.11, 0.26, 650)]),
  /** Exam date set: A pin pushed into cork. When is your exam?. */
  examDatePin: cue([click(0, 0.2), N(0.01, 0.06, 500, 300, 1, 0.3, 0, 'lowpass')]),
  /** A day picked: A pencil point tapped on a square. Tapping a day in the week row. */
  dayPick: cue([knock(0, 0.18, 2600)]),
  /** A reading ticked: A ribbon bookmark laid in. The Read step. */
  readingTick: cue([N(0, 0.2, 1800, 900, 0.8, 0.14, 0.5)]),
  /** Midnight with the app open: A tear-off calendar page torn. The day rolling over. */
  newDay: cue([...crackle(0, 0.22, 24, 0.2, 1800, 4200), paper(0.2, 0.12, 0.12, 2000, 800)]),
  /** Passed: A certificate embossed. How did the exam go? answered Passed. */
  examPassed: cue([...crackle(0, 0.08, 10, 0.3, 600, 1400), ...thud(0, 0.4), ...bar('C4', 0.15, 0.6, 0.35), ...bar('G4', 0.15, 0.6, 0.3), ...bar('E5', 0.3, 0.8, 0.4)]),
  /** Waiting for results: An envelope set aside. The outcome notice put off. */
  resultsWait: cue([paper(0, 0.18, 0.2, 1400, 700)]),

  // ── The session ──
  /** Question flagged: A sticky tab pressed on the page edge. Flag in the More menu. */
  flagOn: cue([N(0, 0.03, 900, 700, 2, 0.26, 0), N(0.02, 0.06, 1500, 1100, 1, 0.1, 0.3)]),
  /** Flag removed: The tab peeled off. Unflag. */
  flagOff: cue(crackle(0, 0.12, 12, 0.18, 2000, 4000)),
  /** Come back later: A bookmark laid in and the book closed. Leaving a quiz open. */
  quizBookmark: cue([N(0, 0.12, 1600, 800, 0.8, 0.14, 0.4), ...thud(0.14, 0.4)]),
  /** Return to quiz: The book opened at its bookmark. The resume pill. */
  quizResume: cue([paper(0, 0.2, 0.22, 700, 1800)]),
  /** Next part: A page corner turned. A multi-part question's next lettered part. */
  partTurn: cue([paper(0, 0.08, 0.2, 2000, 3200)]),
  /** Spreadsheet opened: A ledger's heavy cover laid open. Open in spreadsheet. */
  ledgerOpen: cue([...thud(0, 0.45), paper(0.05, 0.25, 0.2, 800, 2600)]),
  /** Cell inserted: A numbering stamp's wheel clicking round. Insert H3 under an answer box. */
  cellStamp: cue([click(0, 0.18), click(0.03, 0.16), click(0.06, 0.2), knock(0.1, 0.24, 900)]),
  /** Practice Exam handed in: The envelope sealed. Finishing a Practice Exam. */
  examSealed: cue([paper(0, 0.15, 0.2, 2500, 1000), N(0.15, 0.18, 700, 500, 1, 0.22, 0.5, 'lowpass')]),
  /** Estimated grade shown: The envelope torn open. The debrief's grade. */
  gradeReveal: cue([...crackle(0, 0.3, 30, 0.22, 1500, 4500), ...bar('D4', 0.3, 0.5, 0.3)]),
  /**
   * New concepts listed: One card dealt onto the desk per question of the quiz,
   * on the Level up list before it. One card a play, unthrottled, so the run is as long as the list
   * (`drawSchedule` paces it).
   */
  conceptDeal: cue([paper(0, 0.05, 0.18, 1200, 2600), knock(0.045, 0.2, 700)], { throttleMs: 0 }),
  /** Concept tapped in a question: An index tab lifted. A concept-mention button. */
  mentionTab: cue([N(0, 0.05, 1600, 2600, 1.2, 0.18, 0.3)]),
  /** Question info: A library card pulled from its pocket. Question info sheet. */
  infoCard: cue([paper(0, 0.16, 0.2, 2200, 1400)]),
  /** To fix underlined: A pencil underline. Each row of To fix on the results. */
  fixUnderline: cue([N(0, 0.16, 2500, 2900, 2, 0.16, 0.1)]),

  // ── Learn ──
  /** A page stacked: A sheet laid at an angle on the last. A link followed in the concept popup. */
  pageStack: cue([paper(0, 0.12, 0.22, 2600, 1200)]),
  /** A page folded: Paper creased under a thumbnail. The page behind folding to its title bar. */
  pageCrease: cue([...crackle(0, 0.06, 8, 0.2, 800, 1800), N(0.04, 0.1, 900, 600, 1, 0.14, 0.3)]),
  /** Listen started: A pocket recorder's play key. Listen on a concept page. */
  listenPlay: cue([click(0, 0.22), knock(0.01, 0.3, 500)]),
  /** Listen paused: The key popping back up. Pause in Listen. */
  listenPause: cue([knock(0, 0.24, 650), click(0.03, 0.16)]),
  /** Highlight jump: A highlighter's felt tip. The reader scrolling to a mention. */
  highlightSwipe: cue([N(0, 0.18, 1200, 1500, 6, 0.24, 0.2)]),
  /** Figure hidden: A photo slid into an envelope. Hide on a figure. */
  figureHide: cue([paper(0, 0.2, 0.2, 2400, 900)]),
  /** Figure shown: The photo slid back out. Show on a folded figure. */
  figureShow: cue([paper(0, 0.2, 0.2, 900, 2400)]),
  /** Verified: A notary's embosser. Fact Check opened on a verified page. */
  verifiedSeal: cue([...crackle(0, 0.07, 9, 0.3, 500, 1200), ...thud(0, 0.35)]),
  /** Report sent: A slip through a suggestion box's slot. Report an issue, sent. */
  reportSent: cue([paper(0, 0.12, 0.2, 2000, 1200), knock(0.2, 0.18, 500)]),
  /** Official syllabus opened: A binder's rings snapped open. The exam page's syllabus button. */
  binderOpen: cue([click(0, 0.3), T(0, 0.04, 2093, 0.05), click(0.05, 0.26)]),
  /** PDF page turned: A heavy page of a report. The PDF reader. */
  pdfTurn: cue([paper(0, 0.22, 0.24, 600, 1800), N(0.2, 0.05, 500, 400, 1, 0.15, 0, 'lowpass')]),
  /** Chapter crossed: A divider tab brushed. Scrubbing past a chapter mark. */
  chapterTab: cue([N(0, 0.02, 2200, 1800, 2, 0.2, 0)]),
  /** Monte Carlo run: Wooden dice rattled and rolled. The distribution simulator's histogram. */
  diceRun: cue([...crackle(0, 0.25, 14, 0.25, 600, 1400), knock(0.3, 0.3, 900), knock(0.38, 0.22, 1000), knock(0.43, 0.16, 950)]),
  /** Slider at a round value: A slide rule's detent. A distribution parameter landing on 1, 2, 5…. */
  sliderDetent: cue([click(0, 0.14)]),
  /** Country changed: A desk globe spun. Get a copy's country row. */
  globeSpin: cue([N(0, 0.5, 900, 400, 0.8, 0.2, 0.1), ...[0, 0.06, 0.13, 0.21, 0.31].map(t => click(t, 0.08))]),

  // ── Practice ──
  /** Focus mode on: A desk lamp's pull chain. Focus on Flashcards. */
  focusOn: cue([click(0, 0.24), T(0, 0.03, 1760, 0.04), N(0.04, 0.3, 500, 260, 0.6, 0.06, 0.7, 'lowpass')]),
  /** Focus mode off: The chain pulled again. Leaving focus mode. */
  focusOff: cue([click(0, 0.22), T(0, 0.03, 1568, 0.04)]),
  /** Count up: A thumb tally counter. The plus on the quiz card. */
  countUp: cue([click(0, 0.22), knock(0.01, 0.12, 1800)]),
  /** Count down: The counter turned back. The minus on the quiz card. */
  countDown: cue([click(0, 0.2), knock(0.01, 0.12, 1300)]),
  /** Questions drawn at random: Dice tumbling from a cup. Practice's count of 3, drawn. */
  diceDraw: cue([...crackle(0, 0.15, 10, 0.24, 700, 1500), knock(0.18, 0.24, 1000), knock(0.24, 0.18, 1100)]),
  /** Today's deck done: The deck squared: tap, tap, tap. The done screen of the Today deck. */
  deckSquare: cue([knock(0, 0.24, 700), knock(0.08, 0.2, 750), knock(0.16, 0.28, 650), ...bar('G4', 0.2, 0.4, 0.3)]),
  /** Deck in Edit: A pencil rolled into the hand. Edit in the Deck popup. */
  pencilUp: cue([...[0, 0.04, 0.08, 0.12].map((t, i) => knock(t, 0.12 - i * 0.02, 1600))]),
  /** Past paper opened: An exam booklet's seal broken. Start Practice Exam on a sitting. */
  paperSeal: cue([...crackle(0, 0.09, 12, 0.26, 1600, 3600), paper(0.08, 0.2, 0.18, 800, 2000)]),
  /** Search opened: A card catalogue drawer slid out. Ctrl K, or the magnifier. */
  searchDrawer: cue([N(0, 0.22, 500, 900, 1, 0.22, 0.4), knock(0.21, 0.2, 600)]),
  /** Result opened: A card pulled up from the drawer. Enter on a search result. */
  resultPull: cue([paper(0, 0.1, 0.18, 1200, 2600)]),
  /** Practice these N: The cards squared and banded. The one search's Practice button. */
  cardsBanded: cue([knock(0, 0.24, 700), click(0.08, 0.22), T(0.08, 0.15, 110, 0.25, 147, 0.002)]),

  // ── Apply ──
  /** Answer recomputed: An adding machine's crank: ka-chunk. A tool's answer card updating. */
  addingMachine: cue([...[0, 0.02, 0.04, 0.06].map(t => click(t, 0.14)), ...thud(0.1, 0.4), knock(0.1, 0.24, 900)]),
  /** Keypad digit: A desk calculator key. The value sheet's keypad. */
  keypadKey: cue([knock(0, 0.24, 1100), click(0, 0.1)]),
  /** Keypad clear: C pressed twice. Clear on the keypad. */
  keypadClear: cue([knock(0, 0.22, 1000), knock(0.07, 0.22, 1000)]),
  /** Solve for switched: Abacus beads slid across. Bond Price's Solve for strip. */
  abacus: cue([...[0, 0.03, 0.055, 0.075].map(t => knock(t, 0.2, 1400)), knock(0.11, 0.3, 1200)]),
  /** A figure from the bank: A ledger's index tab flipped to. From… on a number field. */
  ledgerTab: cue([paper(0, 0.08, 0.2, 2200, 1400), knock(0.08, 0.16, 1000)]),
  /** A value down a link: A pneumatic tube: whoosh, thunk. A workflow link carrying a figure. */
  pneumaticTube: cue([N(0, 0.3, 380, 1800, 0.8, 0.2, 0.8), ...thud(0.3, 0.4)]),
  /** Sub-workflow opened: A manila folder's flap. Open on a sub-workflow step. */
  folderFlap: cue([paper(0, 0.14, 0.24, 600, 1600), knock(0.13, 0.14, 500)]),
  /** Column mapped: A card punched. A CSV column onto a tool input. */
  cardPunch: cue([click(0, 0.3), ...thud(0.01, 0.3)]),
  /** Code running: A burst of typewriter keys. Run in a project's workspace. */
  typewriter: cue([...[0, 0.07, 0.12, 0.2, 0.26, 0.31].map(t => knock(t, 0.18, 1500 + typeKeys() * 300))]),
  /** Clean run: The carriage returned, no bell. Submission's clean run passing. */
  carriageReturn: cue([N(0, 0.28, 500, 1200, 0.8, 0.2, 0.5), knock(0.28, 0.3, 700), ...bar('C5', 0.3, 0.4, 0.3)]),
  /** Appendix added: A paperclip on the bundle. The report's appendices. */
  paperclip: cue([click(0, 0.24), T(0.005, 0.05, 2637, 0.05)]),
  /** Project submitted: An envelope through a mail slot. Submit. */
  mailSlot: cue([paper(0, 0.14, 0.2, 2000, 1000), knock(0.16, 0.3, 500), click(0.2, 0.18)]),
  /** Clip taken: A pair of scissors closing on the box. Letting go of the clip box. */
  snip: cue([N(0, 0.035, 2600, 4200, 2, 0.16, 0.3), click(0.032, 0.24), knock(0.036, 0.12, 1300)]),

  // ── You ──
  /** Sticker unlocked: Peeled off its backing and rubbed down. StickerToast. */
  stickerPeel: cue([...crackle(0, 0.2, 22, 0.2, 2000, 4800), N(0.24, 0.16, 700, 900, 1, 0.16, 0.4), ...bar('A5', 0.4, 0.4, 0.35)]),
  /** Sticker book page: An album page and its glassine. Turning the sticker book. */
  albumPage: cue([paper(0, 0.22, 0.2, 900, 2200), ...crackle(0.05, 0.15, 10, 0.08, 3000, 6000)]),
  /** Promoted: A pennant snapping in the wind. The league's Monday rollover, promoted. */
  pennant: cue([N(0, 0.07, 400, 900, 0.8, 0.3, 0.2), N(0.09, 0.07, 500, 1000, 0.8, 0.26, 0.2), ...bar('D5', 0.18, 0.5, 0.4)]),
  /** League joined: A name card slid into its holder. Join on the league. */
  nameCard: cue([paper(0, 0.14, 0.2, 1400, 2400), click(0.14, 0.14)]),
  /** Light or dark: A desk lamp switched. The account menu's theme row. */
  lampSwitch: cue([click(0, 0.3), knock(0, 0.2, 1400)]),
  /** Signed in: A key turned in a drawer lock. Sign in. */
  lockOpen: cue([click(0, 0.18), click(0.05, 0.2), knock(0.09, 0.22, 900)]),
  /** Signed out: The drawer locked behind you. Sign out. */
  lockShut: cue([knock(0, 0.24, 700), click(0.06, 0.2)]),
  /** Name changed: A fountain pen signature. Settings, your name. */
  signature: cue([N(0, 0.1, 1200, 1800, 3, 0.16, 0.2), N(0.1, 0.08, 1800, 1300, 3, 0.14, 0.2), N(0.18, 0.12, 1300, 2000, 3, 0.16, 0.2)]),
  /** Credit claimed: A transcript date-stamped. Your path, Add. */
  dateStamp: cue([click(0, 0.16), ...thud(0.02, 0.4), knock(0.02, 0.2, 1100)]),
  /** Credential chosen: A pin in the route map. Your path's credential view. */
  mapPin: cue([click(0, 0.2), N(0.01, 0.05, 500, 300, 1, 0.26, 0, 'lowpass'), ...bar('G4', 0.05, 0.35, 0.25)]),

  // ── Games ──
  /** Gold medal: The brass desk bell, struck three times rising. Concept Craft. */
  medalGold: cue([...bell('C5', 0, 0.9, 0.3), ...bell('E5', 0.14, 0.9, 0.3), ...bell('G5', 0.28, 1.2, 0.34)]),
  /** Silver medal: The bell once. Concept Craft. */
  medalSilver: cue([...bell('G5', 0, 1, 0.32)]),
  /** Bronze medal: A wooden fifth. Concept Craft. */
  medalBronze: cue([...bar('C4', 0, 0.5, 0.35), ...bar('G4', 0.1, 0.6, 0.38)]),
  /** Board fitted: The chair rolled back from the desk. Fit on Craft's map buttons. */
  chairBack: cue([N(0, 0.4, 360, 260, 1, 0.16, 0.4, 'lowpass'), ...crackle(0, 0.4, 12, 0.06, 400, 900)]),
  /** Points off a line: A soap-bubble pop. Craft's points popping. */
  bubblePop: cue([...pop(0, 'G5', 'C6', 0.3)]),
  /** Someone arrives: A chair pulled up to the table. Quiz Battle's lobby. */
  chairUp: cue([N(0, 0.25, 260, 560, 1, 0.22, 0.4, 'lowpass'), knock(0.25, 0.2, 440)]),
  /** Rematch: The cards gathered and riffled. After a battle. */
  regather: cue([paper(0, 0.12, 0.18, 1500, 800), ...crackle(0.15, 0.3, 20, 0.16, 1500, 3000)]),
  /** Draft card revealed: A card flipped face up. The draft, both hands in. */
  cardReveal: cue([N(0, 0.05, 1500, 3200, 1, 0.24, 0.2), knock(0.05, 0.22, 900)]),

  // ── Classes, podcast and Tutor ──
  /** Vote cast: A ballot dropped in a wooden box. A class's vote. */
  ballot: cue([paper(0, 0.08, 0.18, 1800, 1000), knock(0.12, 0.24, 450)]),
  /** Vote decided: A gavel on its block. The sitting's leader decides. */
  gavel: cue([...thud(0, 0.4), knock(0, 0.36, 650)]),
  /** Chat message: A folded note slid across the desk. A class's chat. */
  noteSlide: cue([N(0, 0.22, 1400, 900, 0.8, 0.14, 0.5)]),
  /** The Tutor speaks: Two light taps on the shoulder. Its one line. */
  shoulderTap: cue([knock(0, 0.16, 500), knock(0.12, 0.14, 520)]),
  /** Episode over: A tape reel spinning down. The daily podcast's last clip. */
  reelDown: cue([N(0, 0.6, 1400, 380, 2, 0.12, 0.05), ...bar('C4', 0.5, 0.5, 0.25)]),
  /** Clip skipped: Tape fast-forward chirp. Next in the podcast player. */
  tapeSkip: cue([N(0, 0.12, 1500, 4500, 3, 0.16, 0.1)]),

  // ── Everywhere ──
  /** A toast: A sticky note slapped on the screen. Any toast at the foot. */
  stickyNote: cue([N(0, 0.03, 1200, 700, 1, 0.3, 0), N(0.02, 0.06, 400, 300, 1, 0.24, 0, 'lowpass')]),
  /** Undo: The scribble run backwards. An undo anywhere. */
  unerase: cue(scribble(0, 3, 0.26, true)),
  /** First quiz ever: A new notebook's spine cracked open. A new account's first finish. */
  spineCrack: cue([...crackle(0, 0.14, 14, 0.24, 500, 1600), paper(0.12, 0.3, 0.2, 700, 2000), ...bar('C5', 0.35, 0.6, 0.3)]),
} satisfies Record<string, SoundRecipe>

/** A cue on the desk: every moment in docs/sound-ideas.md. */
export type DeskSound = keyof typeof DESK_RECIPES
