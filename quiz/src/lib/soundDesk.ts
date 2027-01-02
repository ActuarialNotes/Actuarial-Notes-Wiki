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
    { ...T(at, dur, f, gain), attack: 0.002 } as Voice,
    { ...T(at, dur * 0.12, f * 2, gain * 0.05), attack: 0.002 } as Voice,
    { ...T(at, Math.min(0.06, dur * 0.16), f * 4, gain * 0.1), attack: 0.001 } as Voice,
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

/** A tap on wood or plastic, as `tap` in soundConfig.ts: bands of noise, no sine. */
function tap(at: number, note: string, gain = 0.2): Voice[] {
  const f = hz(note)
  return [
    N(at, 0.035, f, undefined, 2.2, Math.min(1, gain * 4.5)),
    N(at, 0.016, f * 2.7, undefined, 1.8, gain * 2.6),
    N(at, 0.003, 4200, undefined, 0.7, gain * 1.4, 0, 'highpass'),
  ]
}

/** Paper moving: a swelling sweep. */
function paper(at: number, dur: number, gain = 0.2, from = 900, to = 2400): Voice {
  return N(at, dur, from, to, 0.8, gain, 0.4)
}

/** A snap: the bright edge of a key, a latch, a clip. */
function click(at: number, gain = 0.2): Voice {
  return N(at, 0.005, 4500, undefined, 0.7, gain, 0, 'highpass')
}

/** A thud: a book or a stamp set down — low noise and a falling sine too short to be a note. */
function thud(at: number, gain = 0.4): Voice[] {
  return [N(at, 0.05, 700, undefined, 0.7, gain, 0, 'lowpass'), T(at, 0.09, 'G2', gain * 0.5, 'C2', 0.002)]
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

/** The same voices, `k` times as loud, for a layer that has to be heard over the click. */
function louder(k: number, voices: Voice[]): Voice[] {
  return voices.map(v => ({ ...v, gain: Math.min(1, (v.gain ?? 1) * k) }))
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
  eraseAnswer: cue([N(0, 0.09, 1900, 1300, 1.4, 0.7, 0.15), ...crackle(0, 0.09, 6, 0.2, 1400, 2800)]),
  /** A repeat offender fixed: Crossed out twice, then ticked. A fix on a question under Missed more than once. */
  fixAgain: cue([...scribble(0, 3, 0.3), ...scribble(0.2, 3, 0.26)]),
  /** To fix emptied: The last eraser crumbs flicked off the page and one note. Results after Fix these N with nothing left to fix. */
  fixesCleared: cue([...crackle(0, 0.2, 14, 0.2, 2500, 4500), ...bar('E5', 0.16, 0.35, 0.34)]),
  /** A Forgotten concept revived: One clear note of wood. First right answer on a concept that decayed. */
  dustOff: cue([...bar('E5', 0, 0.4, 0.4)]),
  /** Marked Full: A quick pencil tick and one wooden note. Self-grading a written part Full. */
  gradeFull: cue([stroke(0.02, 0.035, 0.3, false), stroke(0.06, 0.05, 0.34), ...bar('E4', 0.1, 0.22, 0.2), ...tap(0.1, 'E5', 0.18)]),
  /** Marked Partial: Half the tick, one short stroke and a knock. Self-grading a written part Partial. */
  gradePartial: cue([stroke(0.02, 0.04, 0.34, false), ...tap(0.07, 'G5', 0.22)]),
  /** Marked None: One plain knock, neither up nor down, so it records the grade without judging it. Self-grading a written part None. */
  gradeNone: cue([...tap(0.03, 'C5', 0.26)]),
  /** A card kept in rotation: The card tapped back under the deck, two knocks falling. Again on Flashcards. */
  cardAgain: cue([...tap(0.03, 'A5', 0.16), ...tap(0.09, 'D5', 0.24)]),
  /** A grade suggested: A pencil tapped twice on the line. GradeSuggestion outlines a button. */
  gradeHint: cue(louder(1.8, [knock(0, 0.22, 2400), knock(0.09, 0.18, 2400)])),
  /** Checklist complete: A paperclip slid onto the sheet. Every point of an essay checklist ticked. */
  checklistDone: cue([N(0, 0.08, 3500, 5000, 3, 0.18, 0.3), click(0.08, 0.3), T(0.08, 0.05, 2637, 0.05)]),
  /** Try a similar one: A second card laid beside the first. The button after a miss. */
  similarCard: cue([...tap(0.03, 'D5', 0.18), ...tap(0.09, 'A5', 0.18)]),
  /** Fix mistakes step done: The corrected page stamped. Last question of the step in Today's session. */
  fixStepDone: cue([...thud(0, 0.5), knock(0, 0.25, 1300), ...bar('E4', 0.05, 0.35, 0.35)]),

  // ── Today ──
  /** A week scrolled: The week's card tapped over. The week row on Today. */
  weekFlip: cue([...tap(0, 'E5', 0.16)]),
  /** A concept struck through: A ruler-straight pencil line. The done-reveal on Today's card. */
  strikeThrough: cue([...scribble(0.02, 4, 0.28)]),
  /** Daily goal reached: A rubber band snapped round the cards. XP crossing the goal mid-session. */
  goalReached: cue([click(0, 0.25), T(0, 0.22, 98, 0.3, 147, 0.002), ...bar('G4', 0.12, 0.25, 0.36), ...bar('C5', 0.24, 0.45, 0.46)]),
  /** Streak freeze used: A glass paperweight set on the day. A missed day covered. */
  freezeUsed: cue([...thud(0, 0.55), ...bar('A5', 0.01, 0.18, 0.12)]),
  /** A day off booked: A sticky note pressed on the calendar. Study vacation in Your plan. */
  dayOff: cue(louder(2.0, [N(0, 0.05, 600, 400, 1, 0.3, 0, 'lowpass')])),
  /** Plan refreshed: The calendar squared on the desk. Refresh plan. */
  planRefresh: cue(louder(3.6, [knock(0, 0.3, 600), knock(0.11, 0.26, 650)])),
  /** Exam date set: A pin pushed into cork. When is your exam?. */
  examDatePin: cue(louder(2.0, [click(0, 0.2), N(0.01, 0.06, 500, 300, 1, 0.3, 0, 'lowpass')])),
  /** A day picked: A pencil point tapped on a square. Tapping a day in the week row. */
  dayPick: cue([knock(0, 0.18, 2600)]),
  /** A reading ticked: The reading ticked off in pencil. The Read step. */
  readingTick: cue([stroke(0.02, 0.04, 0.24, false), stroke(0.065, 0.07, 0.3)]),
  /** Midnight with the app open: A tear-off calendar page torn. The day rolling over. */
  newDay: cue(louder(1.8, [...crackle(0, 0.22, 24, 0.2, 1800, 4200)])),
  /** Passed: A certificate embossed. How did the exam go? answered Passed. */
  examPassed: cue([...crackle(0, 0.08, 10, 0.3, 600, 1400), ...thud(0, 0.4), ...bar('C4', 0.15, 0.6, 0.35), ...bar('G4', 0.15, 0.6, 0.3), ...bar('E5', 0.3, 0.8, 0.4)]),
  /** Waiting for results: The envelope set down to wait. The outcome notice put off. */
  resultsWait: cue([...thud(0.02, 0.4), ...tap(0.12, 'C5', 0.2)]),

  // ── The session ──
  /** Question flagged: A sticky tab pressed on the page edge. Flag in the More menu. */
  flagOn: cue([N(0.02, 0.03, 900, 700, 2, 0.4, 0), ...tap(0.03, 'E6', 0.14)]),
  /** Flag removed: The tab peeled off. Unflag. */
  flagOff: cue(crackle(0, 0.12, 12, 0.18, 2000, 4000)),
  /** Come back later: The book shut on its marker. Leaving a quiz open. */
  quizBookmark: cue([...thud(0.02, 0.45)]),
  /** Return to quiz: The book opened where the marker was left. The resume pill. */
  quizResume: cue([knock(0.02, 0.28, 620), ...bar('G4', 0.07, 0.3, 0.34)]),
  /** Next part: The next part's card tapped over. A multi-part question's next lettered part. */
  partTurn: cue([paper(0, 0.08, 0.2, 2000, 3200)]),
  /** Spreadsheet opened: A heavy ledger opened flat on the desk. Open in spreadsheet. */
  ledgerOpen: cue([...thud(0, 0.45)]),
  /** Cell inserted: A numbering stamp's wheel clicking round. Insert H3 under an answer box. */
  cellStamp: cue(louder(2.2, [click(0, 0.18), click(0.03, 0.16), click(0.06, 0.2), knock(0.1, 0.24, 900)])),
  /** Practice Exam handed in: The paper's envelope pressed shut. Finishing a Practice Exam. */
  examSealed: cue([click(0, 0.18), ...thud(0.02, 0.5), ...tap(0.13, 'G5', 0.24)]),
  /** Estimated grade shown: The envelope torn open. The debrief's grade. */
  gradeReveal: cue([...crackle(0, 0.3, 30, 0.22, 1500, 4500), ...bar('D4', 0.3, 0.5, 0.3)]),
  /**
   * New concepts listed: One card dealt onto the desk per question of the quiz,
   * on the Level up list before it. One card a play, unthrottled, so the run is as long as the list
   * (`drawSchedule` paces it).
   */
  conceptDeal: cue([...tap(0, 'E5', 0.16)], { throttleMs: 0 }),
  /** Concept tapped in a question: An index tab flicked. A concept-mention button. */
  mentionTab: cue([...tap(0.02, 'C6', 0.12)]),
  /** Question info: An index card set on the page. Question info sheet. */
  infoCard: cue([...tap(0, 'G5', 0.14)]),
  /** To fix underlined: A pencil underline. Each row of To fix on the results. */
  fixUnderline: cue([...scribble(0, 2, 0.24)]),

  // ── Learn ──
  /** A page stacked: A second page set on the first. A link followed in the concept popup. */
  pageStack: cue([...tap(0, 'G5', 0.12), ...tap(0.05, 'D5', 0.16)]),
  /** A page folded: Paper creased under a thumbnail. The page behind folding to its title bar. */
  pageCrease: cue(louder(1.8, [...crackle(0, 0.06, 8, 0.2, 800, 1800)])),
  /** Listen started: A pocket recorder's play key. Listen on a concept page. */
  listenPlay: cue(louder(2.6, [click(0, 0.22), knock(0.01, 0.3, 500)])),
  /** Listen paused: The key popping back up. Pause in Listen. */
  listenPause: cue(louder(2.4, [knock(0, 0.24, 650), click(0.03, 0.16)])),
  /** Highlight jump: A highlighter's felt tip. The reader scrolling to a mention. */
  highlightSwipe: cue([...tap(0, 'A5', 0.12), ...tap(0.04, 'C6', 0.1)]),
  /** Figure hidden: The plate turned face down. Hide on a figure. */
  figureHide: cue([...tap(0.02, 'D5', 0.18)]),
  /** Figure shown: The plate turned face up. Show on a folded figure. */
  figureShow: cue([...tap(0.02, 'A5', 0.16)]),
  /** Verified: A notary's embosser. Fact Check opened on a verified page. */
  verifiedSeal: cue([...crackle(0, 0.07, 9, 0.3, 500, 1200), ...thud(0, 0.35)]),
  /** Report sent: The note dropped through the letterbox. Report an issue, sent. */
  reportSent: cue([...tap(0.02, 'D5', 0.24), click(0.08, 0.2)]),
  /** Official syllabus opened: A binder's rings snapped open. The exam page's syllabus button. */
  binderOpen: cue([click(0, 0.3), T(0, 0.04, 2093, 0.05), click(0.05, 0.26)]),
  /** PDF page turned: The sheet's corner flicked and the page falling flat. The PDF reader. */
  pdfTurn: cue([paper(0, 0.22, 0.24, 600, 1800), N(0.2, 0.05, 500, 400, 1, 0.15, 0, 'lowpass')]),
  /** Chapter crossed: A divider tab brushed. Scrubbing past a chapter mark. */
  chapterTab: cue(louder(2.3, [N(0, 0.02, 2200, 1800, 2, 0.2, 0)])),
  /** Monte Carlo run: Wooden dice rattled and rolled. The distribution simulator's histogram. */
  diceRun: cue(louder(1.6, [...crackle(0, 0.25, 14, 0.25, 600, 1400), knock(0.3, 0.3, 900), knock(0.38, 0.22, 1000), knock(0.43, 0.16, 950)])),
  /** Slider at a round value: A slide rule's detent. A distribution parameter landing on 1, 2, 5…. */
  sliderDetent: cue([click(0, 0.14)]),
  /** Country changed: The ticks of a globe on its stand, slowing. Get a copy's country row. */
  globeSpin: cue(louder(2.2, [...[0, 0.06, 0.13, 0.21, 0.31].map(t => click(t, 0.14))])),

  // ── Practice ──
  /** Focus mode on: A desk lamp's pull chain. Focus on Flashcards. */
  focusOn: cue(louder(1.9, [click(0, 0.24), T(0, 0.03, 1760, 0.04)])),
  /** Focus mode off: The chain pulled again. Leaving focus mode. */
  focusOff: cue(louder(1.8, [click(0, 0.22), T(0, 0.03, 1568, 0.04)])),
  /** Count up: A thumb tally counter. The plus on the quiz card. */
  countUp: cue(louder(3.1, [click(0, 0.22), knock(0.01, 0.12, 1800)])),
  /** Count down: The counter turned back. The minus on the quiz card. */
  countDown: cue(louder(3.0, [click(0, 0.2), knock(0.01, 0.12, 1300)])),
  /** Questions drawn at random: Dice tumbling from a cup. Practice's count of 3, drawn. */
  diceDraw: cue(louder(2.9, [...crackle(0, 0.15, 10, 0.24, 700, 1500), knock(0.18, 0.24, 1000), knock(0.24, 0.18, 1100)])),
  /** Today's deck done: The deck squared: tap, tap, tap. The done screen of the Today deck. */
  deckSquare: cue([knock(0, 0.24, 700), knock(0.08, 0.2, 750), knock(0.16, 0.28, 650), ...bar('G4', 0.2, 0.4, 0.3)]),
  /** Deck in Edit: A pencil rolled into the hand. Edit in the Deck popup. */
  pencilUp: cue([...[0, 0.04, 0.08, 0.12].map((t, i) => knock(t, 0.12 - i * 0.02, 1600))]),
  /** Past paper opened: The seal on the paper torn. Start Practice Exam on a sitting. */
  paperSeal: cue([click(0, 0.14), ...crackle(0, 0.09, 12, 0.3, 1600, 3600), ...thud(0.1, 0.35)]),
  /** Search opened: The card drawer set down. Ctrl K, or the magnifier. */
  searchDrawer: cue([...tap(0, 'C5', 0.22)]),
  /** Result opened: The card lifted from the drawer. Enter on a search result. */
  resultPull: cue([...tap(0.03, 'A5', 0.16)]),
  /** Practice these N: The cards squared and banded. The one search's Practice button. */
  cardsBanded: cue(louder(1.9, [knock(0, 0.24, 700), click(0.08, 0.22), T(0.08, 0.15, 110, 0.25, 147, 0.002)])),

  // ── Apply ──
  /** Answer recomputed: An adding machine's crank: ka-chunk. A tool's answer card updating. */
  addingMachine: cue([...[0, 0.02, 0.04, 0.06].map(t => click(t, 0.14)), ...thud(0.1, 0.4), knock(0.1, 0.24, 900)]),
  /** Keypad digit: A desk calculator key. The value sheet's keypad. */
  keypadKey: cue([knock(0, 0.24, 1100), click(0, 0.1)]),
  /** Keypad clear: C pressed twice. Clear on the keypad. */
  keypadClear: cue([knock(0, 0.22, 1000), knock(0.07, 0.22, 1000)]),
  /** Solve for switched: Abacus beads slid across. Bond Price's Solve for strip. */
  abacus: cue(louder(1.9, [...[0, 0.03, 0.055, 0.075].map(t => knock(t, 0.2, 1400)), knock(0.11, 0.3, 1200)])),
  /** A figure from the bank: A ledger's index tab flipped to. From… on a number field. */
  ledgerTab: cue([...tap(0.03, 'G5', 0.18)]),
  /** A value down a link: The canister dropped in the tube. A workflow link carrying a figure. */
  pneumaticTube: cue([click(0, 0.2), ...thud(0.05, 0.45)]),
  /** Sub-workflow opened: A manila folder's flap. Open on a sub-workflow step. */
  folderFlap: cue([...tap(0, 'D5', 0.18)]),
  /** Column mapped: A card punched. A CSV column onto a tool input. */
  cardPunch: cue([click(0, 0.3), ...thud(0.01, 0.3)]),
  /** Code running: A burst of typewriter keys. Run in a project's workspace. */
  typewriter: cue(louder(2.3, [...[0, 0.07, 0.12, 0.2, 0.26, 0.31].map(t => knock(t, 0.18, 1500 + typeKeys() * 300))])),
  /** Clean run: The carriage knocking home, and its note. Submission's clean run passing. */
  carriageReturn: cue([knock(0, 0.3, 700), ...bar('C5', 0.02, 0.4, 0.3)]),
  /** Appendix added: A paperclip on the bundle. The report's appendices. */
  paperclip: cue(louder(1.7, [click(0, 0.24), T(0.005, 0.05, 2637, 0.05)])),
  /** Project submitted: A letter through the slot. Submit. */
  mailSlot: cue([...tap(0.02, 'C5', 0.24), click(0.07, 0.2)]),
  /** Clip taken: A pair of scissors closing on the box. Letting go of the clip box. */
  snip: cue(louder(1.6, [N(0, 0.035, 2600, 4200, 2, 0.16, 0.3), click(0.032, 0.24), knock(0.036, 0.12, 1300)])),

  // ── You ──
  /** Sticker unlocked: Peeled off its backing and rubbed down. StickerToast. */
  stickerPeel: cue([...crackle(0, 0.2, 22, 0.2, 2000, 4800), ...bar('A5', 0.24, 0.4, 0.35)]),
  /** Sticker book page: A stiff album page creaking over. Turning the sticker book. */
  albumPage: cue([paper(0, 0.22, 0.2, 900, 2200), ...crackle(0.05, 0.15, 10, 0.08, 3000, 6000)]),
  /** Promoted: A pennant pinned up, and one note. The league's Monday rollover, promoted. */
  pennant: cue([knock(0, 0.26, 620), ...bar('D5', 0.05, 0.5, 0.4)]),
  /** League joined: The name card slotted into its holder. Join on the league. */
  nameCard: cue([...tap(0.02, 'G5', 0.2), click(0.06, 0.18)]),
  /** Light or dark: A desk lamp switched. The account menu's theme row. */
  lampSwitch: cue(louder(2.1, [click(0, 0.3), knock(0, 0.2, 1400)])),
  /** Signed in: A key turned in a drawer lock. Sign in. */
  lockOpen: cue(louder(2.4, [click(0, 0.18), click(0.05, 0.2), knock(0.09, 0.22, 900)])),
  /** Signed out: The drawer locked behind you. Sign out. */
  lockShut: cue(louder(2.9, [knock(0, 0.24, 700), click(0.06, 0.2)])),
  /** Name changed: A fountain pen signature. Settings, your name. */
  signature: cue([...scribble(0.02, 5, 0.24)]),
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
  chairBack: cue(louder(3.5, [...crackle(0, 0.3, 12, 0.12, 400, 900)])),
  /** Points off a line: A soap-bubble pop. Craft's points popping. */
  bubblePop: cue([...pop(0, 'G5', 'C6', 0.3)]),
  /** Someone arrives: A chair set down at the table. Quiz Battle's lobby. */
  chairUp: cue([...tap(0, 'C5', 0.18), ...tap(0.07, 'D5', 0.18)]),
  /** Rematch: The cards gathered and riffled. After a battle. */
  regather: cue(louder(2.1, [click(0, 0.1), ...crackle(0, 0.3, 20, 0.16, 1500, 3000)])),
  /** Draft card revealed: A card turned face up with a tap. The draft, both hands in. */
  cardReveal: cue([...tap(0, 'G5', 0.2)]),

  // ── Classes, podcast and Tutor ──
  /** Vote cast: A slip dropped in the ballot box. A class's vote. */
  ballot: cue([click(0.02, 0.14), ...tap(0.06, 'C5', 0.24)]),
  /** Vote decided: A gavel on its block. The sitting's leader decides. */
  gavel: cue([...thud(0, 0.4), knock(0, 0.36, 650)]),
  /** Chat message: A note set down in front of the other person. A class's chat. */
  noteSlide: cue([...tap(0.03, 'G5', 0.2)]),
  /** The Tutor speaks: Two light taps on the shoulder. Its one line. */
  shoulderTap: cue([knock(0, 0.16, 500), knock(0.12, 0.14, 520)]),
  /** Episode over: A tape reel spinning down. The daily podcast's last clip. */
  reelDown: cue([N(0, 0.6, 1400, 380, 2, 0.12, 0.05), ...bar('C4', 0.5, 0.5, 0.25)]),
  /** Clip skipped: The tape deck's skip key. Next in the podcast player. */
  tapeSkip: cue([click(0.02, 0.2), ...tap(0.05, 'A5', 0.18)]),

  // ── Everywhere ──
  /** A toast: A sticky note slapped on the screen. Any toast at the foot. */
  stickyNote: cue(louder(1.3, [N(0, 0.03, 1200, 700, 1, 0.3, 0), N(0.02, 0.06, 400, 300, 1, 0.24, 0, 'lowpass')])),
  /** Undo: The scribble run backwards. An undo anywhere. */
  unerase: cue(scribble(0, 3, 0.26, true)),
  /** First quiz ever: A new notebook's spine cracked open. A new account's first finish. */
  spineCrack: cue([...crackle(0, 0.14, 14, 0.24, 500, 1600), ...bar('C5', 0.16, 0.6, 0.3)]),
} satisfies Record<string, SoundRecipe>

/** A cue on the desk: every moment in docs/sound-ideas.md. */
export type DeskSound = keyof typeof DESK_RECIPES
