// A short theme for each exam, played once as the exam is added, with its
// cover (docs/sound-design.md, "The exam themes"). Each is a small picture of
// what the exam is about: Exam P is a coin landing one side and then the other
// until it settles between them, Exam FM a climb whose steps come sooner each
// time.
//
// This module is the score, as data; `examThemePlayer.ts` plays it. The exams
// off the ladder share a colour by series (`EXAM_SERIES`, examColors.ts), and
// they share a tune the same way: one opening per series, and an answer of
// each exam's own.
//
// Every note is from the pentatonic of C major, so a cue landing on a theme
// can't clash with it, and no melody ends on C: adding an exam starts
// something, so its theme stays open.

import { CHORDS, type MusicNote, type MusicVoice } from './battleMusic'

/**
 * A line, one word a step: `E5` strikes a note, `E4+A4` two at once, `-` holds
 * what was struck, `.` rests (a held or struck note rings into it), `x` is a
 * breath of the shaker.
 */
export type ThemeLine = string

export interface ExamTheme {
  /** Seconds a step. */
  step: number
  /** What carries the melody. */
  voice: MusicVoice
  melody: ThemeLine
  /** What plays under it. */
  under?: readonly (readonly [MusicVoice, ThemeLine])[]
  /** The chord that opens under the melody's last note. */
  land: keyof typeof CHORDS
}

// ── The ladder: a tune of its own each ──────────────────────────────────────

const LADDER: Readonly<Record<string, ExamTheme>> = {
  // Probability. A coin: high, low, no order to it, until it settles on the note between.
  P: {
    step: 0.11, voice: 'marimba', land: 'Am',
    melody: 'G5 . D5 D5 . G5 . D5 G5 G5 . D5 . E5',
  },
  // Financial mathematics. Compound interest: each step up comes sooner than the last.
  FM: {
    step: 0.075, voice: 'pizz', land: 'G6',
    melody: 'C4 . . . . . D4 . . . . E4 . . . G4 . . A4 . C5 D5 E5 G5',
    under: [['cello', 'C3 - - - - - - - - - - - - - - - - - - - - - - -']],
  },
  // Life and short-term insurance together: a heartbeat, and a long line over it.
  FAM: {
    step: 0.12, voice: 'strings', land: 'Dsus',
    melody: 'E4 - - - G4 - - - D5 - - A4',
    under: [['pulse', 'C3 C3 . . . . C3 C3 . . . .']],
  },
  // Regression. Points above and below, and the straight line through them.
  SRM: {
    step: 0.1, voice: 'marimba', land: 'G6',
    melody: 'G4 C4 . A4 D4 . D5 G4 . E5 A4 . G5',
    under: [['strings', 'D4 - - E4 - - G4 - - C5 - - D5']],
  },
  // Predictive analytics. A tree: one branch, then two, then four.
  PA: {
    step: 0.115, voice: 'marimba', land: 'Am',
    melody: 'G4 . . . E4 C5 . . C4 E4 A4 D5 . E5',
  },
  // Long-term mathematics. Lives and long promises: one line, bowed without a break.
  ALTAM: {
    step: 0.13, voice: 'strings', land: 'Dsus',
    melody: 'G4 - - - E5 - - C5 - - D5',
    under: [['cello', 'C3 - - - - - A2 - - - -']],
  },
  // Short-term mathematics. Severity: many small claims close together, then one far out in the tail.
  ASTAM: {
    step: 0.09, voice: 'marimba', land: 'Dsus',
    melody: 'D4 E4 D4 G4 . E4 D4 . E4 . . . . . . A5',
    under: [['pulse', '. . . . . . . . . . . . . . . D3']],
  },
  // Statistics I. Poisson arrivals: an even clock, and a count that goes up when it likes.
  'MAS-I': {
    step: 0.1, voice: 'arp', land: 'Dsus',
    melody: 'A4 . . C5 D5 . . . . . E5 G5 . . A5',
    under: [['shaker', 'x . x . x . x . x . x . x . x']],
  },
  // Statistics II. Credibility: two voices far apart, each giving way until they agree.
  'MAS-II': {
    step: 0.11, voice: 'arp', land: 'Dsus',
    melody: 'A5 . . G5 . . E5 . . D5 . . A4',
    under: [['pizz', 'C4 . . D4 . . E4 . . G4 . . A4']],
  },
  // Ratemaking and reserving. The claims triangle: each row one shorter than the row above.
  'CAS-5': {
    step: 0.1, voice: 'marimba', land: 'Am',
    melody: 'C5 D5 E5 G5 . A4 C5 D5 . G4 A4 . E4',
    under: [['cello', 'C3 - - - - A2 - - - G2 - - -']],
  },
  // Predictive analytics as a project: a machine running, even to the end.
  'CAS-PCPA': {
    step: 0.095, voice: 'pizz', land: 'G6',
    melody: 'C5 G4 E5 G4 C5 G4 E5 G4 D5 A4 E5 A4 G5',
    under: [['shaker', '. x . x . x . x . x . x .']],
  },
  // Regulation and financial reporting. A formal march.
  'CAS-6': {
    step: 0.11, voice: 'marimba', land: 'G6',
    melody: 'G4 . G4 C5 . . . G4 C5 . D5 . G5',
    under: [
      ['cello', 'C3 - - - - - - - - - G2 - -'],
      ['pulse', 'C3 . . . C3 . . . C3 . . . G2'],
    ],
  },
  // Advanced estimation of claims liabilities. One estimate opening into the range around it.
  'CAS-7': {
    step: 0.125, voice: 'strings', land: 'Am',
    melody: 'G4 - - - E4+A4 - - - D4+C5 - - C4+E5',
  },
  // Advanced ratemaking. One figure, taken class by class to its own level.
  'CAS-8': {
    step: 0.095, voice: 'pizz', land: 'G6',
    melody: 'C4 D4 G4 . D4 E4 A4 . G4 A4 D5 . A4 D5 G5',
  },
  // Risk management. Risk and return: from the same ground, a longer leap each time.
  'CAS-9': {
    step: 0.115, voice: 'marimba', land: 'Dsus',
    melody: 'C4 . G4 . C4 . D5 . . C4 . . A5',
    under: [
      ['strings', 'C4 - G4 - C4 - D5 - - C4 - - A5'],
      ['cello', 'C3 - - - A2 - - - - G2 - - -'],
      ['pulse', 'C3 . . . A2 . . . . G2 . . D3'],
    ],
  },
}

// ── The exams in no series of more than one ─────────────────────────────────

const SINGLE: Readonly<Record<string, ExamTheme>> = {
  // Each pass starts nearer the mark than the one before, as a boosted model does.
  ATPA: {
    step: 0.095, voice: 'arp', land: 'Dsus',
    melody: 'C4 A4 . . D4 A4 . . E4 A4 . . G4 A4 D5',
  },
  // Everything the preliminary exams taught: Exam P's coin, Exam FM's climb, then both at once.
  'CIA-ACIA-CAPSTONE': {
    step: 0.095, voice: 'marimba', land: 'G6',
    melody: 'G5 D5 . G5 . C4 D4 E4 G4 A4 . D5+G5 . E5',
    under: [['strings', '. . . . . C4 - - - - - G4 - -']],
  },
}

// ── The series: a shared opening, and an answer each ────────────────────────

interface ThemeSeries extends Omit<ExamTheme, 'melody'> {
  opening: ThemeLine
  answers: Readonly<Record<string, ThemeLine>>
}

const SERIES: readonly ThemeSeries[] = [
  // The DISCs. Boxes ticked down a form.
  {
    step: 0.115, voice: 'arp', land: 'Am',
    opening: 'C5 C5 . E5 . D5 .',
    answers: {
      'CAS-IA': 'C5 . A4',
      'CAS-DA': 'E5 G5 . D5',
      'CAS-RM': 'E5 . G5 . A5',
    },
    under: [['pizz', 'C4 . . . A3 . .']],
  },
  // Cross Practice. Two hands crossing.
  {
    step: 0.105, voice: 'pizz', land: 'Dsus',
    opening: 'C4 G4 . D4 A4 . E4 C5 .',
    answers: {
      'FSA-CP311': 'G4 . D5',
      'FSA-CP312': 'C5 D5 . E5',
      'FSA-CP321': 'A4 . G4 . D5',
      'FSA-CP341': 'E4 D5 . G4 E5',
      'FSA-CP351': 'G4+D5 . A4+E5 . D5+G5',
    },
  },
  // Corporate Finance and ERM. A board sitting down to it: low, level, unhurried.
  {
    step: 0.125, voice: 'marimba', land: 'G6',
    opening: 'G4 . . A4 G4 .',
    answers: {
      'FSA-CFE101': 'D5 . . E5',
      'FSA-CFE201': 'C5 D5 . . G5',
    },
    under: [['cello', 'G2 - - - - -']],
  },
  // Group and Health. A steady pulse.
  {
    step: 0.115, voice: 'arp', land: 'Dsus',
    opening: 'E5 E5 . . E5 E5 . .',
    answers: {
      'FSA-GH101': 'G5 . D5',
      'FSA-GH201': 'G5 . E5 D5 . A4',
      'FSA-GH301': 'G5 A5 . G5 . E5',
    },
    under: [['pulse', 'C3 C3 . . C3 C3 . .']],
  },
  // Group Benefits. The same pulse, with people singing over it.
  {
    step: 0.12, voice: 'strings', land: 'Am',
    opening: 'E4 - - - G4 - - -',
    answers: {
      'CIA-F1GB': 'A4 - D5',
      'CIA-F2GB': 'C5 - A4 - D5',
      'CIA-F3GB': 'C5 - D5 - E5',
    },
    under: [['pulse', 'C3 C3 . . C3 C3 . .']],
  },
  // General Insurance. A storm comes down, and what it took is built back up.
  {
    step: 0.1, voice: 'marimba', land: 'G6',
    opening: 'G5 E5 D5 A4 G4 . . .',
    answers: {
      'FSA-GI101': 'A4 . D5',
      'FSA-GI201': 'A4 C5 . E5',
      'FSA-GI301': 'A4 C5 D5 . G5',
      'FSA-GI302': 'A4 C5 D5 E5 . A5',
    },
    under: [['pulse', '. . . . G2 . . .']],
  },
  // Property and Casualty. The same storm, heard from inside the house.
  {
    step: 0.1, voice: 'pizz', land: 'Dsus',
    opening: 'E5 D5 A4 G4 E4 . . .',
    answers: {
      'CIA-F1PC': 'G4 . A4 . D5',
      'CIA-F2PC': 'G4 A4 D5 . E5',
      'CIA-F3PC': 'G4 D5 . E5 . G5',
    },
    under: [['cello', 'C3 - - - A2 - - -']],
  },
  // Individual Life and Annuities. A lullaby, in three.
  {
    step: 0.12, voice: 'arp', land: 'Am',
    opening: 'C5 G4 G4 E5 G4 G4',
    answers: {
      'FSA-ILA101': 'D5 G4 G4 A4',
      'FSA-ILA201': 'D5 A4 A4 G5 . E5',
    },
  },
  {
    step: 0.125, voice: 'strings', land: 'G6',
    opening: 'E4 - - G4 - -',
    answers: {
      'CIA-F1ILA': 'C5 - - D5',
      'CIA-F2ILA': 'D5 - C5 A4',
      'CIA-F3ILA': 'A4 - - C5 - E5',
    },
    under: [['pizz', 'C4 G4 G4 C4 G4 G4']],
  },
  // Investment. A ticker, and the price moving.
  {
    step: 0.09, voice: 'pizz', land: 'Am',
    opening: 'A4 A4 C5 A4 . D5 D5 E5 D5 .',
    answers: {
      'FSA-INV101': 'C5 . E5',
      'FSA-INV201': 'E5 D5 G5 E5 . A5',
    },
    under: [['shaker', 'x . x . x . x . x .']],
  },
  // Finance, Investments and ERM. The same ticker on the way down before it turns.
  {
    step: 0.09, voice: 'marimba', land: 'Dsus',
    opening: 'D5 D5 E5 D5 . A4 A4 C5 A4 .',
    answers: {
      'CIA-F1FIE': 'C5 . D5',
      'CIA-F2FIE': 'C5 D5 E5 . G5',
    },
    under: [['shaker', 'x . x . x . x . x .']],
  },
  // Retirement Benefits. The end of a day, going down slowly.
  {
    step: 0.13, voice: 'strings', land: 'Am',
    opening: 'G5 - - E5 - -',
    answers: {
      'FSA-RET101': 'C5 - - D5',
      'FSA-RET201': 'D5 - C5 - A4',
      'FSA-RET301': 'D5 - A4 - - E5',
    },
    under: [['cello', 'C3 - - - - -']],
  },
  {
    step: 0.13, voice: 'marimba', land: 'G6',
    opening: 'E5 . . D5 . .',
    answers: {
      'CIA-F1RET': 'C5 . G4',
      'CIA-F2RET': 'C5 . A4 . D5',
      'CIA-F3RET': 'A4 . C5 . . E5',
    },
    under: [['cello', 'A2 - - G2 - -']],
  },
]

/** Every exam's theme, by its `exam_progress` key: each exam that can be added has one. */
export const EXAM_THEMES: Readonly<Record<string, ExamTheme>> = {
  ...LADDER,
  ...SINGLE,
  ...Object.fromEntries(SERIES.flatMap(({ opening, answers, ...shared }) =>
    Object.entries(answers).map(([key, answer]) => [key, { ...shared, melody: `${opening} ${answer}` }]))),
}

// ── From the score to notes ─────────────────────────────────────────────────

/** How long the last note and its chord ring, in seconds. */
export const THEME_RING = 1.6
/** The least a struck or plucked note rings, in seconds: the step is when it starts, not how long the wood sounds. */
const STRUCK_RING = 0.5

/** Each instrument's level, set by measurement (docs/sound-design.md) so a melody is about as loud on one as on another. */
const LEVEL: Record<MusicVoice, number> = {
  marimba: 0.5, arp: 0.5, pizz: 0.68, strings: 1.05, cello: 0.65, pad: 0.1, bass: 0.22, pulse: 0.7, shaker: 0.26,
}
/** How far a line under the melody steps back. */
const UNDER = 0.6
const BOWED: ReadonlySet<MusicVoice> = new Set<MusicVoice>(['strings', 'cello'])
const SHAKER_HZ = 2600
const SEMITONES: Readonly<Record<string, number>> = { C: 0, D: 2, E: 4, G: 7, A: 9 }

/** `A4` in Hz. Only the five notes of the key can be written. */
export function noteFrequency(name: string): number {
  const semitone = SEMITONES[name[0]]
  const octave = Number(name.slice(1))
  if (semitone === undefined || !Number.isInteger(octave) || name.length !== 2) throw new Error(`Not a note of the key: ${name}`)
  return 440 * 2 ** ((semitone - 9) / 12 + octave - 4)
}

/** One line as notes, in seconds. The last one rings on past the end. */
function lineNotes(voice: MusicVoice, line: ThemeLine, step: number, end: number, level = LEVEL[voice]): MusicNote[] {
  const words = line.split(' ')
  const notes: MusicNote[] = []
  words.forEach((word, i) => {
    if (word === '-' || word === '.') return
    const at = i * step
    if (voice === 'shaker') {
      notes.push({ voice, at, dur: 0.1, freq: SHAKER_HZ, gain: level })
      return
    }
    let steps = 1
    while (words[i + steps] === '-') steps++
    const last = !words.slice(i + 1).some(w => w !== '-' && w !== '.')
    const held = steps * step
    // A bow overlaps the next note a little, so the line is unbroken.
    const dur = voice === 'pulse' ? 0.35
      : last ? end - at
      : BOWED.has(voice) ? held + 0.12
      : Math.max(STRUCK_RING, held)
    const pitches = word.split('+')
    for (const pitch of pitches) {
      const freq = noteFrequency(pitch)
      notes.push({
        voice, at, dur, freq,
        gain: level / Math.sqrt(pitches.length),
        ...(voice === 'pulse' ? { glide: freq / 2 } : {}),
        ...(BOWED.has(voice) ? { attack: 0.07 } : {}),
      })
    }
  })
  return notes
}

/** When the melody's last note is struck, in seconds: the moment the theme lands. */
export function themeLanding(theme: ExamTheme): number {
  return (theme.melody.split(' ').length - 1) * theme.step
}

/** The whole theme as notes, with times and lengths in seconds. */
export function themeNotes(theme: ExamTheme): MusicNote[] {
  const landing = themeLanding(theme)
  const end = landing + THEME_RING
  const chord = CHORDS[theme.land]
  return [
    ...lineNotes(theme.voice, theme.melody, theme.step, end),
    ...(theme.under ?? []).flatMap(([voice, line]) => lineNotes(voice, line, theme.step, end, LEVEL[voice] * UNDER)),
    // An octave over the score's bass, where a small speaker starts to hear it.
    { voice: 'bass', at: landing, dur: THEME_RING, freq: chord.bass * 2, gain: LEVEL.bass },
    ...chord.pad.map((freq): MusicNote => ({ voice: 'pad', at: landing, dur: THEME_RING, freq, gain: LEVEL.pad })),
  ]
}
