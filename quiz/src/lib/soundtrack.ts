// **The soundtrack**: the app's own music, as data (docs/sound-design.md,
// "The soundtrack"). Off by default.
//
// It is written like a documentary score about mathematics: a marimba turning
// over a short figure that changes one note at a time, strings bowed in under
// it, cellos at the bottom, pizzicato when it walks. The curiosity is in the
// harmony and the motifs. Chords are open and stacked in fourths, so they never
// quite say where home is, and a *question* motif rises and stops short of the
// root; the *answer* falls onto it. Learn asks questions every few bars; a
// level gained, a card collected, a plan formed is answered; a finished
// session lands on a cadence.
//
// It is **contextual** in four ways:
//
// - **The place** (`moodFor`): each has its own progression, figure, register
//   and pace. Learn is the most open and the slowest to change chord, a quiz
//   the tightest.
// - **What the reader is doing** (`onCue`): it hears the cues the app plays. A
//   run of right answers lifts a quiz's intensity layer by layer (the figure
//   fills into eighths and then sixteenths, pizzicato walks, the cellos drive,
//   a felt pulse arrives); a miss lets it fall back; a timed quiz turning amber
//   is pressure; opening a page in Learn asks a question.
// - **The hour** (`timeOfDay`): a little brighter in the morning, softer and
//   lower at night.
// - **Arriving**: a mood starts quietly for its first two bars, so a move
//   between places is heard as a new phrase coming in.
//
// The rules are the catalogue's: every note from C major's pentatonic, so no
// cue can clash with it; nothing held above 1 kHz (a marimba's strike may
// reach higher for an instant, as a cue's partials do); a mood change only on a
// bar line; and nothing under an idle app (rule 15). Everything here is pure.

import { BEATS_PER_BAR, type MusicNote } from './battleMusic'
import { placeOf } from './places'

export type SoundtrackMood = 'today' | 'read' | 'practice' | 'session' | 'results' | 'apply'

/** No touch, key or scroll for this long and the soundtrack rests. */
export const IDLE_MS = 120_000

/** Right answers in a run for a quiz's energy to reach the top. */
export const STREAK_FULL = 8

/** The highest note held: rule 6, nothing sustained above 1 kHz. */
export const TOP_MIDI = 81 // A5, 880 Hz

const PENTATONIC = [0, 2, 4, 7, 9]

export function midiHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12)
}

export function inKey(midi: number): boolean {
  return PENTATONIC.includes(((Math.round(midi) % 12) + 12) % 12)
}

/** Every pentatonic note between two MIDI numbers, low to high. */
export function pentatonicRange(lo: number, hi: number): number[] {
  const out: number[] = []
  for (let m = lo; m <= hi; m++) if (inKey(m)) out.push(m)
  return out
}

// ── The harmony ─────────────────────────────────────────────────────────────

export interface ScoreChord {
  name: string
  /** The cellos' note. */
  bass: number
  /** The section's voicing, low to high. */
  strings: number[]
  /** The chord's own notes, as pitch classes, the root first: what the marimba may play. */
  pcs: number[]
}

// Every chord is a handful of the five notes, so the harmony moves by which of
// them leads and which sits in the bass. Esus and Aq are stacked fourths.
export const CHORDS: Record<string, ScoreChord> = {
  C: { name: 'C6/9', bass: 36, strings: [48, 55, 62, 64], pcs: [0, 4, 7, 2] },
  Am: { name: 'Am7', bass: 33, strings: [52, 57, 60, 67], pcs: [9, 0, 4, 7] },
  Dsus: { name: 'D7sus', bass: 38, strings: [50, 57, 60, 67], pcs: [2, 7, 9, 0] },
  G6: { name: 'G6/9', bass: 31, strings: [55, 62, 64, 69], pcs: [7, 9, 2, 4] },
  Esus: { name: 'E quartal', bass: 40, strings: [52, 57, 62, 67], pcs: [4, 9, 2, 7] },
  Aq: { name: 'A quartal', bass: 33, strings: [57, 62, 67, 72], pcs: [9, 2, 7, 0] },
}

export interface MoodScore {
  /** The chords, round and round. */
  form: readonly (keyof typeof CHORDS)[]
  /** Bars each chord is held. */
  barsPerChord: number
  /** Where the intensity sits before anything happens, 0–1. */
  base: number
  /** The bus's level against the battle score's, 0–1. */
  level: number
  /** The music's low-pass. */
  lowpass: number
  /** The marimba's figure: eight eighths, each an index into the chord's notes in `register`. */
  figure: readonly number[]
  /** The marimba's register, MIDI low to high. */
  register: readonly [number, number]
  /** A question every this many bars, or never. */
  questionEvery: number | null
}

export const SCORES: Record<SoundtrackMood, MoodScore> = {
  read: { form: ['Am', 'Esus', 'C', 'Aq'], barsPerChord: 2, base: 0.28, level: 0.6, lowpass: 2400, figure: [0, 3, 1, 4, 2, 5, 3, 1], register: [64, 81], questionEvery: 8 },
  today: { form: ['C', 'G6', 'Am', 'Dsus'], barsPerChord: 2, base: 0.36, level: 0.7, lowpass: 2800, figure: [0, 2, 4, 2, 1, 3, 5, 3], register: [60, 79], questionEvery: 16 },
  practice: { form: ['Am', 'C', 'G6', 'Dsus'], barsPerChord: 1, base: 0.46, level: 0.75, lowpass: 3000, figure: [0, 2, 4, 5, 4, 2, 1, 3], register: [60, 79], questionEvery: null },
  session: { form: ['C', 'Am', 'Dsus', 'G6', 'Am', 'Esus', 'G6', 'Dsus'], barsPerChord: 1, base: 0.4, level: 0.8, lowpass: 3200, figure: [0, 2, 4, 2, 0, 3, 5, 3], register: [62, 81], questionEvery: null },
  results: { form: ['C', 'G6', 'Am', 'C'], barsPerChord: 2, base: 0.42, level: 0.7, lowpass: 2800, figure: [5, 3, 1, 3, 4, 2, 0, 2], register: [60, 79], questionEvery: null },
  apply: { form: ['Dsus', 'C', 'Am', 'G6'], barsPerChord: 1, base: 0.5, level: 0.7, lowpass: 2600, figure: [0, 1, 2, 4, 2, 1, 0, 3], register: [57, 76], questionEvery: null },
}

/** The mood a page wants, or null for a page with its own sound. */
export function moodFor(pathname: string): SoundtrackMood | null {
  if (pathname === '/battle' || pathname.startsWith('/battle/') || pathname.startsWith('/class/')) return null
  if (pathname === '/quiz' || pathname === '/sprint') return 'session'
  if (pathname === '/review') return 'results'
  switch (placeOf(pathname)) {
    case 'learn': return 'read'
    case 'practice': return 'practice'
    case 'apply': return 'apply'
    default: return 'today'
  }
}

export function chordFor(mood: SoundtrackMood, bar: number): ScoreChord {
  const { form, barsPerChord } = SCORES[mood]
  const at = Math.floor(bar / barsPerChord)
  return CHORDS[form[((at % form.length) + form.length) % form.length]]
}

/** The chord's notes in a register, low to high: the marimba's keys for this bar. */
export function chordNotes(chord: ScoreChord, lo: number, hi: number): number[] {
  return pentatonicRange(lo, Math.min(hi, TOP_MIDI)).filter(m => chord.pcs.includes(((m % 12) + 12) % 12))
}

// ── What the desk did ───────────────────────────────────────────────────────

/** A moment the score answers, on its next beat (a cadence on its next bar). */
export type ScoreMoment = 'question' | 'answer' | 'cadence'

export interface SoundtrackState {
  /** Right answers in the current run. */
  streak: number
  /** A timed quiz in its last tenth. */
  pressure: boolean
  /** What the score owes the reader next. */
  moment: ScoreMoment | null
}

export const START_STATE: SoundtrackState = { streak: 0, pressure: false, moment: null }

const RANK: Record<ScoreMoment, number> = { question: 1, answer: 2, cadence: 3 }

function owe(state: SoundtrackState, moment: ScoreMoment): SoundtrackState {
  if (state.moment && RANK[state.moment] >= RANK[moment]) return state
  return { ...state, moment }
}

/** The cues that are answered: something learned, kept or planned. */
const ANSWERED = new Set(['levelUp', 'collect', 'planForm', 'streak', 'addToDeck'])
/** The cues that ask: a page opened to read. */
const ASKED = new Set(['navigate', 'pageStack'])

/**
 * The state after a cue: `play` for a cue sounded, `reset` for a climb sent
 * back to its root (`resetSoundCombo`, which is how a miss is heard).
 */
export function onCue(state: SoundtrackState, cue: string, kind: 'play' | 'reset'): SoundtrackState {
  if (kind === 'reset') return cue === 'correct' && state.streak !== 0 ? { ...state, streak: 0 } : state
  if (cue === 'correct' || cue === 'fix') return { ...state, streak: state.streak + 1 }
  if (cue === 'begin') return { ...START_STATE }
  if (cue === 'clockTick') return state.pressure ? state : { ...state, pressure: true }
  if (cue === 'complete') return owe({ ...state, streak: 0, pressure: false }, 'cadence')
  if (ANSWERED.has(cue)) return owe(state, 'answer')
  if (ASKED.has(cue)) return owe(state, 'question')
  return state
}

/** Where the run puts the energy, 0–1. */
export function energyTarget(state: SoundtrackState): number {
  return Math.min(1, state.streak / STREAK_FULL)
}

/** One beat's move toward the target: up a quarter at a time, down twice as fast. */
export function easeEnergy(current: number, target: number): number {
  if (target > current) return Math.min(target, current + 0.25)
  return Math.max(target, current - 0.5)
}

/** Whether the reader has gone quiet long enough for the music to rest. */
export function isIdle(lastActivity: number, now: number): boolean {
  return now - lastActivity >= IDLE_MS
}

export type TimeOfDay = 'morning' | 'day' | 'night'

export function timeOfDay(hour: number): TimeOfDay {
  if (hour >= 22 || hour < 6) return 'night'
  if (hour < 11) return 'morning'
  return 'day'
}

/**
 * How much of the ensemble plays, 0–1: the place's own level, a quiz's run on
 * top of it, pressure at least 0.85, a little more in the morning and less at
 * night, and half for a mood's first two bars.
 */
export function intensity(mood: SoundtrackMood, energy: number, pressure: boolean, time: TimeOfDay, bar: number): number {
  let i = SCORES[mood].base
  if (mood === 'session') i += 0.55 * energy
  if (pressure && mood === 'session') i = Math.max(i, 0.85)
  if (time === 'morning') i += 0.04
  if (time === 'night') i -= 0.12
  if (bar < 2) i *= 0.5 + bar * 0.25
  return Math.min(1, Math.max(0, i))
}

// ── The motifs ──────────────────────────────────────────────────────────────

const MOTIF_NOTES = pentatonicRange(64, TOP_MIDI)

/**
 * The question: four notes rising from a note of the chord, the last a leap,
 * held, and never the chord's root. It is the sound of something not yet
 * explained.
 */
export function questionMotif(chord: ScoreChord): MusicNote[] {
  const start = Math.max(0, MOTIF_NOTES.findIndex(m => m >= 67 && chord.pcs.includes(m % 12)))
  const steps = [0, 1, 2, 4].map(k => Math.min(MOTIF_NOTES.length - 1, start + k))
  if (MOTIF_NOTES[steps[3]] % 12 === chord.pcs[0]) steps[3] = Math.max(steps[2] + 1, Math.min(MOTIF_NOTES.length - 1, steps[3] - 1))
  const times = [0, 0.75, 1.5, 2.5]
  const lens = [0.9, 0.9, 1.1, 3.5]
  return steps.map((s, i) => ({ voice: 'strings', at: times[i], dur: lens[i], freq: midiHz(MOTIF_NOTES[s]), gain: i === 3 ? 0.11 : 0.09, attack: 0.12 }))
}

/** The answer: four notes falling onto the chord's root, the marimba doubling the strings. */
export function answerMotif(chord: ScoreChord): MusicNote[] {
  const roots = MOTIF_NOTES.map((m, i) => (m % 12 === chord.pcs[0] && i + 3 < MOTIF_NOTES.length ? i : -1)).filter(i => i >= 0)
  const end = roots[roots.length - 1] ?? 0
  const notes: MusicNote[] = []
  const times = [0, 0.5, 1, 1.5]
  ;[3, 2, 1, 0].forEach((k, i) => {
    const freq = midiHz(MOTIF_NOTES[end + k])
    notes.push({ voice: 'strings', at: times[i], dur: i === 3 ? 3.5 : 0.7, freq, gain: i === 3 ? 0.11 : 0.08, attack: 0.08 })
    notes.push({ voice: 'marimba', at: times[i], dur: 1.4, freq, gain: i === 3 ? 0.2 : 0.15 })
  })
  return notes
}

/** The cadence a finished session lands on: the whole section on C, the cellos low, the answer falling home. */
export function cadence(): MusicNote[] {
  const home = CHORDS.C
  const notes: MusicNote[] = [48, 55, 64, 67, 72].map(m => ({ voice: 'strings', at: 0, dur: BEATS_PER_BAR * 2, freq: midiHz(m), gain: 0.1, attack: 0.6 }))
  notes.push({ voice: 'cello', at: 0, dur: BEATS_PER_BAR * 2, freq: midiHz(home.bass), gain: 0.16, attack: 0.5 })
  notes.push({ voice: 'pizz', at: 0, dur: 1, freq: midiHz(home.bass + 12), gain: 0.22 })
  return [...notes, ...answerMotif(home)]
}

// ── The score, a beat at a time ─────────────────────────────────────────────

export interface ScoreBeat {
  /** Bars since the mood began. */
  bar: number
  beat: number
  /** The marimba's figure as it stands: it changes a note now and then. */
  figure: number[]
}

export function startBeat(mood: SoundtrackMood): ScoreBeat {
  return { bar: 0, beat: 0, figure: [...SCORES[mood].figure] }
}

/**
 * Change one note of the figure by a step, now and then, at a bar line: the
 * minimalist's process, so the same eight notes are never quite the same
 * eight bars running. Stays within the chord's notes.
 */
export function evolveFigure(figure: readonly number[], random: () => number): number[] {
  const next = [...figure]
  if (random() < 0.35) {
    const i = Math.floor(random() * next.length)
    next[i] = Math.max(0, Math.min(6, next[i] + (random() < 0.5 ? -1 : 1)))
  }
  return next
}

export interface ScoreContext {
  mood: SoundtrackMood
  energy: number
  pressure: boolean
  time: TimeOfDay
  /** A moment owed: played on this beat if it can be. */
  moment: ScoreMoment | null
}

/**
 * The notes of one beat, the beat after it, and whether the moment owed was
 * played. The ensemble comes in by layers as `intensity` rises:
 *
 * | From | What joins |
 * | --- | --- |
 * | 0 | The strings, a chord held as long as the mood holds it; the cellos under it; the marimba on beats one and three |
 * | 0.3 | The marimba on every beat |
 * | 0.45 | Pizzicato on one and three, the figure in eighths at 0.5 |
 * | 0.6 | Violins an octave over the chord; a felt pulse in a quiz |
 * | 0.7 | Pizzicato on every beat; in a quiz the cellos drive in eighths |
 * | 0.8 | Sixteenths echoing the figure; the pulse on every beat |
 * | 0.9 | A shaker on the off-beats (a quiz, or pressure) |
 */
export function composeScoreBeat(
  at: ScoreBeat,
  ctx: ScoreContext,
  random: () => number = Math.random,
): { notes: MusicNote[]; next: ScoreBeat; played: boolean } {
  const score = SCORES[ctx.mood]
  const chord = chordFor(ctx.mood, at.bar)
  const i = intensity(ctx.mood, ctx.energy, ctx.pressure, ctx.time, at.bar)
  const notes: MusicNote[] = []
  const chordStarts = at.beat === 0 && at.bar % score.barsPerChord === 0
  const held = BEATS_PER_BAR * score.barsPerChord
  const quiz = ctx.mood === 'session'
  // At night the figure sits lower (its register's bounds move; the notes stay in the key).
  const nightDrop = ctx.time === 'night' ? -7 : 0

  // The moment owed, if this beat can take it: a cadence waits for a bar line.
  let played = false
  if (ctx.moment === 'cadence' && at.beat === 0) {
    return { notes: cadence(), next: advance(at, random), played: true }
  }
  if (ctx.moment === 'answer' || (ctx.moment === 'question' && ctx.mood === 'read')) {
    notes.push(...(ctx.moment === 'answer' ? answerMotif(chord) : questionMotif(chord)))
    played = true
  } else if (ctx.moment === 'question') {
    played = true // only Learn asks; anywhere else the moment passes
  } else if (score.questionEvery && at.beat === 0 && at.bar > 0 && at.bar % score.questionEvery === 0) {
    notes.push(...questionMotif(chord))
  }

  // The section and the cellos, bowed in as the chord arrives.
  if (chordStarts) {
    const bow = ctx.mood === 'read' ? 1.8 : 1.1
    for (const m of chord.strings) {
      notes.push({ voice: 'strings', at: 0, dur: held + 0.6, freq: midiHz(m), gain: 0.07 + 0.04 * i, attack: bow })
    }
    if (i >= 0.6) {
      const top = chord.strings[chord.strings.length - 1] + 12
      if (top <= TOP_MIDI) notes.push({ voice: 'strings', at: 0, dur: held + 0.4, freq: midiHz(top), gain: 0.035 + 0.03 * (i - 0.6), attack: bow * 1.2 })
    }
    if (!(quiz && i >= 0.7)) notes.push({ voice: 'cello', at: 0, dur: held, freq: midiHz(chord.bass + 12), gain: 0.13, attack: bow * 0.8 })
  }
  if (quiz && i >= 0.7) {
    // The cellos drive: the root in eighths, the fifth on the off (the fourth where the fifth is out of key).
    const off = inKey(chord.bass + 19) ? chord.bass + 19 : chord.bass + 17
    notes.push({ voice: 'cello', at: 0, dur: 0.45, freq: midiHz(chord.bass + 12), gain: 0.1, attack: 0.02 })
    notes.push({ voice: 'cello', at: 0.5, dur: 0.45, freq: midiHz(off), gain: 0.07, attack: 0.02 })
  }

  // Pizzicato walks.
  if (i >= 0.45 && (at.beat % 2 === 0 || i >= 0.7)) {
    const fifth = inKey(chord.bass + 7) ? 7 : 5
    const walk = [0, 12, fifth, 12][at.beat]
    notes.push({ voice: 'pizz', at: 0, dur: 1, freq: midiHz(chord.bass + 12 + walk), gain: at.beat === 0 ? 0.22 : 0.17 })
  }

  // The marimba's figure.
  const keys = chordNotes(chord, score.register[0] + nightDrop, score.register[1] + nightDrop)
  const key = (step: number) => keys[Math.min(keys.length - 1, at.figure[step % at.figure.length])]
  const slots = i >= 0.5 ? [0, 0.5] : i >= 0.3 || at.beat % 2 === 0 ? [0] : []
  for (const slot of slots) {
    if (i < 0.4 && random() < 0.15) continue // a low figure breathes
    const step = at.beat * 2 + slot * 2
    const accent = at.beat === 0 && slot === 0
    notes.push({ voice: 'marimba', at: slot, dur: 1.4, freq: midiHz(key(step)), gain: (accent ? 0.2 : 0.15) * (0.7 + 0.3 * i) })
    if (i >= 0.8) notes.push({ voice: 'marimba', at: slot + 0.25, dur: 0.9, freq: midiHz(key(step + 3)), gain: 0.07 })
  }

  // A quiz's felt pulse and shaker.
  if (quiz && (i >= 0.8 || (i >= 0.6 && at.beat % 2 === 0))) {
    notes.push({ voice: 'pulse', at: 0, dur: 0.4, freq: midiHz(chord.bass + 12), glide: midiHz(chord.bass), gain: ctx.pressure ? 0.3 : 0.24 })
  }
  if (quiz && (ctx.pressure || i >= 0.9)) notes.push({ voice: 'shaker', at: 0.5, dur: 0.12, freq: 2600, gain: 0.045 })

  return { notes, next: advance(at, random), played }
}

function advance(at: ScoreBeat, random: () => number): ScoreBeat {
  const beat = (at.beat + 1) % BEATS_PER_BAR
  if (beat !== 0) return { ...at, beat }
  return { bar: at.bar + 1, beat: 0, figure: evolveFigure(at.figure, random) }
}
