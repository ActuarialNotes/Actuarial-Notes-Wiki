// **The soundtrack** — the app's own music, as data (docs/sound-design.md,
// "The soundtrack"). Off by default.
//
// It is the battle score's instruments and harmony (`battleMusic.ts`) written
// for the rest of the app, and it follows two things:
//
// - **Where the reader is** (`moodFor`): a mood per place. Learn is the
//   sparest (a page is being read), Today and Apply a slow desk, Practice
//   steadier, a quiz a pulse, the results a cadence and then rest. A battle and
//   a class have no mood: the battle has its own music and a class its voice.
// - **What the desk just did** (`onCue`): it listens to the cues the app
//   already plays, so nothing is wired twice. Each right answer in a run lifts
//   the quiz's energy (the line fills in, then the pulse, then the shaker), a
//   miss lets it fall back with the `correct` climb, a timed quiz turning amber
//   is the pressure, and a finished session lands on a cadence.
//
// The rules are the catalogue's: every note from C major's pentatonic, nothing
// held above 1 kHz, no mood change mid-bar, and **nothing under an idle app**
// (rule 15): after `IDLE_MS` without a touch, a key or a scroll the player fades
// out, and it comes back on the next one. All of this module is pure.

import { BEATS_PER_BAR, CHORDS, type MusicChord, type MusicNote } from './battleMusic'
import { placeOf } from './places'

export type SoundtrackMood = 'desk' | 'read' | 'practice' | 'session' | 'results'

/** No touch, key or scroll for this long and the soundtrack rests. */
export const IDLE_MS = 120_000

/** Right answers in a run for the quiz's energy to reach the top. */
export const STREAK_FULL = 8

const { C, Am, Dsus, G6 } = CHORDS

export interface MoodScore {
  /** The chords, round and round. */
  form: readonly MusicChord[]
  /** How many bars each chord is held. */
  barsPerChord: number
  /** The bus's level against the battle score's, 0–1. */
  level: number
  /** Where the music's low-pass sits: darker for reading. */
  lowpass: number
}

export const SCORES: Record<SoundtrackMood, MoodScore> = {
  read: { form: [Am, C, Am, G6], barsPerChord: 4, level: 0.55, lowpass: 1300 },
  desk: { form: [C, Am, Dsus, G6], barsPerChord: 2, level: 0.7, lowpass: 1700 },
  practice: { form: [C, Am, Dsus, G6, Am, C, G6, Dsus], barsPerChord: 1, level: 0.75, lowpass: 2000 },
  session: { form: [C, Am, Dsus, G6, Am, C, G6, Dsus], barsPerChord: 1, level: 0.8, lowpass: 2200 },
  results: { form: [C, G6, Am, C], barsPerChord: 2, level: 0.7, lowpass: 1800 },
}

/** The mood a page wants, or null for a page with its own sound. */
export function moodFor(pathname: string): SoundtrackMood | null {
  if (pathname === '/battle' || pathname.startsWith('/battle/') || pathname.startsWith('/class/')) return null
  if (pathname === '/quiz') return 'session'
  if (pathname === '/review') return 'results'
  switch (placeOf(pathname)) {
    case 'learn': return 'read'
    case 'practice': return 'practice'
    default: return 'desk'
  }
}

// ── What the desk did ───────────────────────────────────────────────────────

export interface SoundtrackState {
  /** Right answers in the current run. */
  streak: number
  /** A timed quiz in its last tenth. */
  pressure: boolean
  /** A session just finished: the next bar is a cadence. */
  cadence: boolean
}

export const START_STATE: SoundtrackState = { streak: 0, pressure: false, cadence: false }

/**
 * The state after a cue: `play` for a cue sounded, `reset` for a climb sent
 * back to its root (`resetSoundCombo`, which is how a miss is heard).
 */
export function onCue(state: SoundtrackState, cue: string, kind: 'play' | 'reset'): SoundtrackState {
  if (kind === 'reset') return cue === 'correct' && state.streak !== 0 ? { ...state, streak: 0 } : state
  switch (cue) {
    case 'correct':
    case 'fix':
      return { ...state, streak: state.streak + 1 }
    case 'begin':
      return { streak: 0, pressure: false, cadence: false }
    case 'clockTick':
      return state.pressure ? state : { ...state, pressure: true }
    case 'complete':
      return { streak: 0, pressure: false, cadence: true }
    default:
      return state
  }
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

// ── The score ───────────────────────────────────────────────────────────────

export interface SoundtrackBeat {
  /** Bars since the mood began. */
  bar: number
  beat: number
  lineIndex: number
}

export function chordFor(mood: SoundtrackMood, bar: number): MusicChord {
  const { form, barsPerChord } = SCORES[mood]
  const at = Math.floor(bar / barsPerChord)
  return form[((at % form.length) + form.length) % form.length]
}

/** How likely an eighth is to carry a note of the line. */
export function lineDensity(mood: SoundtrackMood, energy: number): number {
  switch (mood) {
    case 'read': return 0.08
    case 'desk': return 0.16
    case 'results': return 0.14
    case 'practice': return 0.26
    case 'session': return 0.22 + 0.45 * energy
  }
}

/** Which beats of the bar the pulse is on: none until a run builds, then two, then all four. */
export function pulseBeats(mood: SoundtrackMood, energy: number, pressure: boolean): readonly number[] {
  if (mood !== 'session') return []
  if (pressure || energy >= 0.7) return [0, 1, 2, 3]
  if (energy >= 0.3) return [0, 2]
  return []
}

/** The cadence a finished session lands on: the home chord, and the line rising to its fifth. */
function cadence(): MusicNote[] {
  const notes: MusicNote[] = C.pad.map(freq => ({ voice: 'pad', at: 0, dur: BEATS_PER_BAR * 2, freq, gain: 0.16 }))
  notes.push({ voice: 'bass', at: 0, dur: BEATS_PER_BAR * 2, freq: C.bass, gain: 0.3 })
  // G4, C5, E5, then G5 held: the climb with nowhere left to go.
  C.line.slice(0, 3).forEach((freq, i) => notes.push({ voice: 'arp', at: i * 0.5, dur: 1.2, freq, gain: 0.2 }))
  notes.push({ voice: 'arp', at: 1.5, dur: 3, freq: C.line[4], gain: 0.24 })
  return notes
}

/**
 * The notes of one beat in a mood, and where the line has walked to.
 *
 * A chord enters on the first beat of the bar it starts and is held for as
 * many bars as the mood holds it, so Learn changes harmony every four bars and
 * a quiz every bar. The line is drawn an eighth at a time, mostly by step.
 * `cadence` replaces a bar's first beat with the session's cadence.
 */
export function composeSoundtrackBeat(
  at: SoundtrackBeat,
  mood: SoundtrackMood,
  energy: number,
  pressure: boolean,
  playCadence: boolean,
  random: () => number = Math.random,
): { notes: MusicNote[]; lineIndex: number; cadenced: boolean } {
  if (playCadence && at.beat === 0) return { notes: cadence(), lineIndex: 2, cadenced: true }

  const score = SCORES[mood]
  const chord = chordFor(mood, at.bar)
  const notes: MusicNote[] = []
  const chordStarts = at.beat === 0 && at.bar % score.barsPerChord === 0
  const held = BEATS_PER_BAR * score.barsPerChord

  if (chordStarts) {
    const padGain = mood === 'read' ? 0.12 : 0.15
    for (const freq of chord.pad) notes.push({ voice: 'pad', at: 0, dur: held + 0.5, freq, gain: padGain })
  }
  const steady = mood === 'practice' || mood === 'session'
  if (steady) {
    if (at.beat === 0 || at.beat === 2) notes.push({ voice: 'bass', at: 0, dur: 1.8, freq: chord.bass, gain: at.beat === 0 ? 0.3 : 0.24 })
  } else if (chordStarts) {
    notes.push({ voice: 'bass', at: 0, dur: held - 0.2, freq: chord.bass, gain: mood === 'read' ? 0.2 : 0.28 })
  }

  let lineIndex = Math.min(Math.max(0, at.lineIndex), chord.line.length - 1)
  const density = lineDensity(mood, energy)
  // Reading leaves the off-beats empty: a note now and then, never a run.
  const slots = mood === 'read' ? [0] : [0, 0.5]
  for (const slot of slots) {
    if (random() >= density) continue
    const r = random()
    const step = r < 0.35 ? 1 : r < 0.7 ? -1 : r < 0.85 ? 0 : r < 0.93 ? 2 : -2
    lineIndex = Math.min(Math.max(0, lineIndex + step), chord.line.length - 1)
    const accent = at.beat === 0 && slot === 0
    notes.push({ voice: 'arp', at: slot, dur: mood === 'read' ? 2 : 1.2, freq: chord.line[lineIndex], gain: accent ? 0.24 : 0.18 })
  }

  if (pulseBeats(mood, energy, pressure).includes(at.beat)) {
    notes.push({ voice: 'pulse', at: 0, dur: 0.4, freq: chord.bass * 2, glide: chord.bass, gain: pressure ? 0.32 : 0.26 })
  }
  if (mood === 'session' && (pressure || energy >= 0.9)) {
    notes.push({ voice: 'shaker', at: 0.5, dur: 0.12, freq: 2600, gain: 0.05 })
  }
  return { notes, lineIndex, cadenced: false }
}

/** The beat after this one. */
export function nextSoundtrackBeat(at: SoundtrackBeat, lineIndex: number): SoundtrackBeat {
  const beat = (at.beat + 1) % BEATS_PER_BAR
  return { bar: beat === 0 ? at.bar + 1 : at.bar, beat, lineIndex }
}
