import { describe, expect, it } from 'vitest'
import {
  IDLE_MS,
  SCORES,
  START_STATE,
  STREAK_FULL,
  composeSoundtrackBeat,
  easeEnergy,
  energyTarget,
  isIdle,
  moodFor,
  nextSoundtrackBeat,
  onCue,
  pulseBeats,
  type SoundtrackBeat,
  type SoundtrackMood,
} from './soundtrack'
import { soundtrackFromStored } from './soundtrackSwitch'
import type { MusicNote } from './battleMusic'

const MOODS = Object.keys(SCORES) as SoundtrackMood[]

/** C major's pentatonic: C D E G A, in any octave. */
function inKey(freq: number): boolean {
  const semis = Math.round(12 * Math.log2(freq / 261.6256))
  return [0, 2, 4, 7, 9].includes(((semis % 12) + 12) % 12)
}

function seeded(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

/** Every note a mood plays across `bars` bars at an energy. */
function play(mood: SoundtrackMood, bars: number, energy = 0, pressure = false, seed = 1): MusicNote[] {
  const random = seeded(seed)
  let at: SoundtrackBeat = { bar: 0, beat: 0, lineIndex: 2 }
  const notes: MusicNote[] = []
  for (let i = 0; i < bars * 4; i++) {
    const out = composeSoundtrackBeat(at, mood, energy, pressure, false, random)
    notes.push(...out.notes)
    at = nextSoundtrackBeat(at, out.lineIndex)
  }
  return notes
}

describe('the switch', () => {
  it('is off until the reader turns it on', () => {
    expect(soundtrackFromStored(null)).toBe(false)
    expect(soundtrackFromStored('false')).toBe(false)
    expect(soundtrackFromStored('true')).toBe(true)
  })
})

describe('moodFor', () => {
  it('gives each place its mood', () => {
    expect(moodFor('/dashboard')).toBe('desk')
    expect(moodFor('/wiki/concept/probability')).toBe('read')
    expect(moodFor('/')).toBe('practice')
    expect(moodFor('/apply')).toBe('desk')
    expect(moodFor('/you')).toBe('desk')
    expect(moodFor('/quiz')).toBe('session')
    expect(moodFor('/review')).toBe('results')
  })

  it('leaves a battle and a class to their own sound', () => {
    expect(moodFor('/battle')).toBeNull()
    expect(moodFor('/class/Exam 5 (CAS)')).toBeNull()
  })
})

describe('the cues it hears', () => {
  it('builds a run on right answers and fixes, and a miss ends it', () => {
    let s = onCue(START_STATE, 'correct', 'play')
    s = onCue(s, 'fix', 'play')
    expect(s.streak).toBe(2)
    s = onCue(s, 'correct', 'reset')
    expect(s.streak).toBe(0)
  })

  it('hears a timed quiz turn amber as pressure, and a finished session as a cadence', () => {
    let s = onCue(START_STATE, 'clockTick', 'play')
    expect(s.pressure).toBe(true)
    s = onCue(s, 'complete', 'play')
    expect(s).toEqual({ streak: 0, pressure: false, cadence: true })
    expect(onCue(s, 'begin', 'play')).toEqual(START_STATE)
  })

  it('ignores the rest of the desk', () => {
    expect(onCue(START_STATE, 'click', 'play')).toBe(START_STATE)
    expect(onCue(START_STATE, 'fileAway', 'reset')).toBe(START_STATE)
  })
})

describe('energy', () => {
  it('reaches the top at a full run', () => {
    expect(energyTarget({ ...START_STATE, streak: STREAK_FULL })).toBe(1)
    expect(energyTarget({ ...START_STATE, streak: STREAK_FULL * 3 })).toBe(1)
    expect(energyTarget(START_STATE)).toBe(0)
  })

  it('climbs a step at a time and falls faster than it climbs', () => {
    expect(easeEnergy(0, 1)).toBe(0.25)
    expect(easeEnergy(1, 0)).toBe(0.5)
    expect(easeEnergy(0.9, 1)).toBe(1)
  })

  it('brings the pulse in as a run builds, on every beat under pressure', () => {
    expect(pulseBeats('session', 0, false)).toEqual([])
    expect(pulseBeats('session', 0.4, false)).toEqual([0, 2])
    expect(pulseBeats('session', 0.8, false)).toEqual([0, 1, 2, 3])
    expect(pulseBeats('session', 0, true)).toEqual([0, 1, 2, 3])
    expect(pulseBeats('read', 1, true)).toEqual([])
  })

  it('fills the line in a quiz as the run builds', () => {
    const calm = play('session', 32, 0).filter(n => n.voice === 'arp').length
    const hot = play('session', 32, 1).filter(n => n.voice === 'arp').length
    expect(hot).toBeGreaterThan(calm * 1.5)
  })
})

describe('the rules', () => {
  it('keeps every note in C major’s pentatonic', () => {
    for (const mood of MOODS) {
      for (const n of play(mood, 16, 1, true)) if (n.voice !== 'shaker') expect(inKey(n.freq), `${mood} ${n.voice} ${n.freq}`).toBe(true)
    }
    const cadence = composeSoundtrackBeat({ bar: 3, beat: 0, lineIndex: 2 }, 'results', 0, false, true)
    expect(cadence.cadenced).toBe(true)
    for (const n of cadence.notes) expect(inKey(n.freq)).toBe(true)
  })

  it('holds nothing above 1 kHz', () => {
    for (const mood of MOODS) {
      for (const n of play(mood, 16, 1, true)) if (n.dur > 1 && n.voice !== 'shaker') expect(n.freq).toBeLessThanOrEqual(1000)
    }
  })

  it('reads sparest of all, and a quiz is busier than the desk', () => {
    const count = (m: SoundtrackMood) => play(m, 32, 0.5).length
    expect(count('read')).toBeLessThan(count('desk'))
    expect(count('desk')).toBeLessThan(count('session'))
  })

  it('sits under the battle score', () => {
    for (const mood of MOODS) expect(SCORES[mood].level).toBeLessThanOrEqual(1)
  })

  it('rests on an idle app', () => {
    expect(isIdle(0, IDLE_MS - 1)).toBe(false)
    expect(isIdle(0, IDLE_MS)).toBe(true)
  })

  it('holds a chord as long as its mood does', () => {
    const pads = play('read', 4).filter(n => n.voice === 'pad')
    expect(pads.length).toBe(3) // one chord, held all four bars
    expect(pads[0].dur).toBeGreaterThanOrEqual(16)
  })
})
