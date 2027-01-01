// A short theme for each exam, played once as the exam is added, while its
// cover draws in (docs/sound-design.md, "The exam themes").
//
// Simple on purpose: two to six strikes on one wooden bar, one idea each, so a
// tune can be hummed after one hearing. An exam on the ladder has a tune of its
// own that draws what the exam is about. The exams off it share one by series,
// the way they share a colour (`EXAM_SERIES`, examColors.ts): where each later
// exam is a shade brighter, its tune is the same one started a note higher.
//
// This module is the score, as data; `examThemePlayer.ts` plays it.

import type { MusicNote } from './battleMusic'
import { EXAM_SERIES } from './examColors'

export interface ExamTheme {
  /** Seconds a step. */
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
export const THEME_RING = 1.5
/** How long a note before it rings, in seconds: wood goes on sounding under the next. */
const NOTE_RING = 0.8

/** When the last note is struck, in seconds: the moment the theme lands. */
export function themeLanding(theme: ExamTheme): number {
  return (theme.tune.split(' ').length - 1) * theme.step
}

/**
 * The theme as notes, with times and lengths in seconds. The last note is
 * struck hardest, with its own octave under it for warmth: the one thing in a
 * theme that isn't the tune.
 */
export function themeNotes(theme: ExamTheme): MusicNote[] {
  const words = theme.tune.split(' ')
  return words.flatMap((word, i): MusicNote[] => {
    if (word === '.') return []
    const last = i === words.length - 1
    const at = i * theme.step
    const dur = last ? THEME_RING : NOTE_RING
    const freqs = word.split('+').map(note => 440 * 2 ** (SEMITONES_FROM_A4[degree(note)] / 12))
    const gain = (last ? 1 : 0.72) / Math.sqrt(freqs.length)
    return [
      ...freqs.map((freq): MusicNote => ({ voice: 'marimba', at, dur, freq, gain })),
      ...(last ? [{ voice: 'bass', at, dur, freq: freqs[0] / 2, gain: 0.3 } as const] : []),
    ]
  })
}
