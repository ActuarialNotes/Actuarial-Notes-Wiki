// A short theme for each exam, played once as the exam is added, while its
// cover draws in (docs/sound-design.md, "The exam themes").
//
// Simple on purpose: two to six notes on a kalimba, one idea each, so a
// tune can be hummed after one hearing. An exam on the ladder has a tune of its
// own that draws what the exam is about. The exams off it share one by series,
// the way they share a colour (`EXAM_SERIES`, examColors.ts): where each later
// exam is a shade brighter, its tune is the same one started a note higher.
//
// Under the tune an orchestra swells once: one held chord, chosen by the note
// the tune lands on (`themeSwell`). It is a recording; the tune is not.
//
// This module is the score, as data; `examThemePlayer.ts` plays it.

import { EXAM_SERIES } from './examColors'
import { roomImpulse, type RoomShape } from './soundEngine'

export interface ExamTheme {
  /** Seconds a step, as written: it is played slower, and not evenly (`playedAt`). */
  step: number
  /** One word a step: `E5` strikes a note, `E4+A4` two at once, `.` lets the last one ring. */
  tune: string
}

/** The ladder: a tune of its own each. */
const LADDER: Readonly<Record<string, ExamTheme>> = {
  // Probability. A coin: high, low, then the average, between them.
  P: { step: 0.17, tune: 'G5 . D5 . E5' },
  // Financial mathematics. Compound interest: each rise comes sooner than the last.
  FM: { step: 0.09, tune: 'C4 . . . G4 . . C5 . E5 G5' },
  // Actuarial mathematics, much of it on lives. A heartbeat, and another.
  FAM: { step: 0.13, tune: 'G4 G4 . . . D5 D5' },
  // Regression. A straight line.
  SRM: { step: 0.19, tune: 'C4 E4 A4 D5' },
  // Predictive analytics. A tree: from the trunk one way, from the trunk the other.
  PA: { step: 0.14, tune: 'G4 D4 . . G4 D5' },
  // Long-term mathematics. A long wait between two notes.
  ALTAM: { step: 0.16, tune: 'G4 . . . . D5' },
  // Short-term mathematics. Small claims, and one far out in the tail.
  ASTAM: { step: 0.12, tune: 'D4 D4 D4 . . . . A5' },
  // Statistics I. Arrivals at random moments.
  'MAS-I': { step: 0.1, tune: 'A4 . . A4 A4 . . . . E5' },
  // Statistics II. Credibility: two far apart, meeting in the middle.
  'MAS-II': { step: 0.17, tune: 'C4+A5 . E4+D5 . A4' },
  // Ratemaking and reserving. The claims triangle: three, two, one.
  'CAS-5': { step: 0.125, tune: 'E5 D5 C5 . E5 D5 . E5' },
  // Predictive analytics as a project. A machine, ticking over evenly.
  'CAS-PCPA': { step: 0.14, tune: 'C5 G4 C5 G4 C5 E5' },
  // Regulation and financial reporting. A fanfare, in order.
  'CAS-6': { step: 0.12, tune: 'G4 . G4 C5 . . G5' },
  // Advanced estimation of claims liabilities. One estimate, then the range around it.
  'CAS-7': { step: 0.19, tune: 'G4 . E4+A4 . D4+D5' },
  // Advanced ratemaking. One figure, moved up to another class.
  'CAS-8': { step: 0.14, tune: 'C4 E4 G4 . D4 G4 A4' },
  // Risk management. Risk and return: one leap, then a longer one.
  'CAS-9': { step: 0.15, tune: 'C4 G4 . . C4 A5' },
}

/** Off the ladder: each series' tune, by its first exam, as that exam plays it. */
const SERIES_TUNES: Readonly<Record<string, ExamTheme>> = {
  // The five subjects of the preliminary exams: the five notes of the key, once each.
  'CIA-ACIA-CAPSTONE': { step: 0.14, tune: 'C5 D5 E5 G5 A5' },
  // Aimed at the same note twice, nearer the second time, as a boosted model is.
  ATPA: { step: 0.14, tune: 'D4 A4 . . G4 A4' },
  // The DISCs. A box ticked.
  'CAS-IA': { step: 0.15, tune: 'E4 E4 . . G4' },
  // Cross Practice. Two hands crossing.
  'FSA-CP311': { step: 0.15, tune: 'C4 A4 . E4 C5' },
  // Corporate Finance and ERM. Unhurried.
  'FSA-CFE101': { step: 0.14, tune: 'G4 . . D5 . . C5' },
  // Group and Health. A steady pulse.
  'FSA-GH101': { step: 0.15, tune: 'G4 . G4 . G4 C5' },
  // Group Benefits. Two voices together.
  'CIA-F1GB': { step: 0.17, tune: 'E4+G4 . . . G4+C5' },
  // General Insurance. Knocked down, and built back up.
  'FSA-GI101': { step: 0.14, tune: 'A4 C4 . . E4 A4' },
  // Property and Casualty. A fall, a wait, and back to where it stood.
  'CIA-F1PC': { step: 0.12, tune: 'D5 A4 E4 . . . . D5' },
  // Individual Life and Annuities. A cradle rocking.
  'FSA-ILA101': { step: 0.13, tune: 'E4 . G4 . . E4 . A4' },
  'CIA-F1ILA': { step: 0.13, tune: 'C5 . G4 . . C5 . E4' },
  // Investment. A price flickering, then up.
  'FSA-INV101': { step: 0.1, tune: 'A4 C5 A4 . . . E5' },
  // Finance, Investments and ERM. A price flickering, then down.
  'CIA-F1FIE': { step: 0.1, tune: 'D5 C5 D5 . . . G4' },
  // Retirement Benefits. The sun going down.
  'FSA-RET101': { step: 0.17, tune: 'D5 . C5 . . G4' },
  'CIA-F1RET': { step: 0.17, tune: 'E5 . . D5 . A4' },
}

/** The notes a theme may use, low to high: the key every cue in the app is in. */
const SCALE = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5'] as const
const SEMITONES_FROM_A4 = [-9, -7, -5, -2, 0, 3, 5, 7, 10, 12] as const

function degree(note: string): number {
  const at = (SCALE as readonly string[]).indexOf(note)
  if (at < 0) throw new Error(`Not a note a theme may use: ${note}`)
  return at
}

/** The tune started `by` notes up the scale. */
function raised(theme: ExamTheme, by: number): ExamTheme {
  const word = (w: string) => w === '.' ? w : w.split('+').map(note => {
    const up = SCALE[degree(note) + by]
    if (!up) throw new Error(`${note} can't be raised by ${by}`)
    return up
  }).join('+')
  return { ...theme, tune: theme.tune.split(' ').map(word).join(' ') }
}

/** Every exam's theme, by its `exam_progress` key: each exam that can be added has one. */
export const EXAM_THEMES: Readonly<Record<string, ExamTheme>> = {
  ...LADDER,
  ...Object.fromEntries(EXAM_SERIES.flatMap(({ keys }) => {
    const first = SERIES_TUNES[keys[0]]
    return first ? keys.map((key, i) => [key, raised(first, i)]) : []
  })),
}

/** How long the last note rings, in seconds. */
export const THEME_RING = 2.1
/** How long a note before it rings, in seconds: a tine goes on sounding under the next. */
const NOTE_RING = 1.3

/** How much slower a theme is played than it is written. */
const SLOWER = 1.55
/** How freely: the opening and the last step are this much longer than an even one, the middle that much shorter. */
export const RUBATO = 0.3

/**
 * When step `i` of a theme is struck, in seconds. **Played rubato**, as a
 * person would: it lingers over the opening, moves on through the middle and
 * holds back before the last note. The time taken is given back, so how long a
 * theme lasts is its tempo's business alone, and no step is ever out of order.
 */
function playedAt(theme: ExamTheme, i: number): number {
  const steps = theme.tune.split(' ').length - 1
  const through = i / steps
  const eased = through + RUBATO * Math.sin(2 * Math.PI * through) / (2 * Math.PI)
  return eased * steps * theme.step * SLOWER
}

/** When the last note is struck, in seconds: the moment the theme lands. */
export function themeLanding(theme: ExamTheme): number {
  return playedAt(theme, theme.tune.split(' ').length - 1)
}

/** A note of a theme, and where it stands: the stage is `examThemePlayer.ts`'s. */
export interface ThemeNote {
  /** Seconds from the start, and how long it rings. */
  at: number
  dur: number
  /** Hz. */
  freq: number
  /** Level, 0 to 1. */
  gain: number
  /** Left to right, -1 to 1: low notes sit a little left and high ones a little right, as on the instrument. */
  pan: number
  /** How much of it is sent to the hall, 0 to 1. */
  wet: number
  /** The note the theme lands on. */
  last: boolean
}

/** How far to either side the notes reach. Narrow: a phone held upright has one speaker. */
const WIDTH = 0.35
/** Notes nearer than this are a run (seconds). */
const CLOSE = 0.2
/** The least of a note the hall hears, and how much more for each second of quiet after a run's pace. */
const WET_FLOOR = 0.14
const WET_PER_SECOND = 0.7
const WET_CEILING = 0.42
/**
 * The last note's share. The most of any, but not all of it: sent whole, with
 * the hall open under it, the ending was the loudest and densest moment of the
 * theme and broke up on a phone's speaker (the maintainer, 2027-01-02).
 */
const WET_LAST = 0.5

/**
 * The theme as notes, with times and lengths in seconds. The last note is
 * struck a little harder and rings longer.
 *
 * **The hall follows the tune.** A note with another close behind it stays dry,
 * so a run is heard as clearly as it is played; a note left alone is given to
 * the hall, which fills the quiet after it; and the last note gets the most.
 */
export function themeNotes(theme: ExamTheme): ThemeNote[] {
  const words = theme.tune.split(' ')
  return words.flatMap((word, i): ThemeNote[] => {
    if (word === '.') return []
    const last = i === words.length - 1
    let quiet = 1
    while (words[i + quiet] === '.') quiet++
    const at = playedAt(theme, i)
    const wait = last ? 0 : playedAt(theme, i + quiet) - at
    const degrees = word.split('+').map(degree)
    return degrees.map(d => ({
      at,
      dur: last ? THEME_RING : NOTE_RING,
      freq: 440 * 2 ** (SEMITONES_FROM_A4[d] / 12),
      gain: (last ? 0.85 : 0.72) / Math.sqrt(degrees.length),
      pan: (d / (SCALE.length - 1) - 0.5) * 2 * WIDTH,
      wet: last ? WET_LAST : Math.min(WET_CEILING, WET_FLOOR + WET_PER_SECOND * Math.max(0, wait - CLOSE)),
      last,
    }))
  })
}

// ── The swell ───────────────────────────────────────────────────────────────

/** The chords an orchestra can hold under a theme: one file each, `assets/exam-swells/`. */
export type SwellChord = 'c' | 'f' | 'g'

/** The chord under each note a theme can land on. The chords are written out in `scripts/exam_swells.py`. */
const SWELL_UNDER: Readonly<Record<string, SwellChord>> = { C: 'f', D: 'g', E: 'c', G: 'c', A: 'f' }

/** Seconds into each file at which its swell is loudest. `CREST` in `scripts/exam_swells.py`: change both. */
export const SWELL_CREST = 2.1
/** How long each file is, its hall's tail included. `LENGTH` in the same script. */
export const SWELL_SECONDS = 7.5
/**
 * How long after the last note is struck the swell crests. Never together: the
 * strings are still rising as the note lands and are loudest as it dies, so the
 * ending is no harder for a phone's speaker than the note alone.
 */
export const SWELL_AFTER = 0.35

/** The orchestra under a theme: its chord, and how far into the file to begin so that it crests on time. */
export function themeSwell(theme: ExamTheme): { chord: SwellChord; from: number } {
  const words = theme.tune.split(' ')
  // Of two notes struck together, the upper one is the tune's.
  const landing = words[words.length - 1].split('+').pop() ?? ''
  return { chord: SWELL_UNDER[landing[0]], from: Math.max(0, SWELL_CREST - SWELL_AFTER - themeLanding(theme)) }
}

// ── The hall ────────────────────────────────────────────────────────────────

/**
 * The hall a theme rings in: larger than the cues' study (`ROOM`,
 * soundEngine.ts), because a theme is heard once an exam and a cue forty times
 * an hour. The walls are further off (a longer pre-delay), it rings for most
 * of two seconds, and it starts brighter.
 */
export const HALL: RoomShape = { preDelay: 0.024, onset: 0.012, rt60: 1.8, brightHz: 5200, darkHz: 700 }
export const HALL_SECONDS = 2.4

/** The first things a hall gives back: the near walls, one side and then the other. Seconds, level, side. */
const EARLY: readonly (readonly [number, number, 0 | 1])[] = [
  [0.007, 1, 0], [0.011, 0.9, 1], [0.017, 0.62, 0], [0.023, 0.55, 1], [0.031, 0.36, 0], [0.038, 0.3, 1],
]

/**
 * The hall's impulse response: the long tail `roomImpulse` draws, and ahead of
 * it six single reflections that alternate sides. The tail says how big the
 * place is; the reflections are what put the listener inside it.
 */
export function hallImpulse(sampleRate: number, random: () => number = Math.random): [Float32Array, Float32Array] {
  const channels = roomImpulse(sampleRate, HALL_SECONDS, random, HALL)
  // The reflections are set against the tail at its loudest, its first tenth of a second.
  const from = Math.floor(sampleRate * HALL.preDelay)
  const to = Math.min(channels[0].length, from + Math.floor(sampleRate * 0.1))
  let power = 0
  for (let i = from; i < to; i++) power += channels[0][i] ** 2
  const level = 3 * Math.sqrt(power / Math.max(1, to - from))
  for (const [seconds, gain, side] of EARLY) {
    const at = Math.floor(sampleRate * seconds)
    if (at < channels[side].length) channels[side][at] += level * gain
  }
  return channels
}
