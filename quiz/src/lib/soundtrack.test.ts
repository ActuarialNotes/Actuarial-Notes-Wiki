import { describe, expect, it } from 'vitest'
import {
  CHORDS,
  IDLE_MS,
  SCORES,
  START_STATE,
  STREAK_FULL,
  TOP_MIDI,
  answerMotif,
  cadence,
  chordFor,
  composeScoreBeat,
  easeEnergy,
  energyTarget,
  evolveFigure,
  intensity,
  isIdle,
  midiHz,
  moodFor,
  onCue,
  questionMotif,
  startBeat,
  timeOfDay,
  type ScoreBeat,
  type ScoreContext,
  type SoundtrackMood,
  type TimeOfDay,
} from './soundtrack'
import { guideFromStored, soundtrackFromStored } from './soundtrackSwitch'
import type { MusicNote } from './battleMusic'

const MOODS = Object.keys(SCORES) as SoundtrackMood[]

/** C major's pentatonic: C D E G A, in any octave. */
function inKey(freq: number): boolean {
  const semis = Math.round(12 * Math.log2(freq / 261.6256))
  return [0, 2, 4, 7, 9].includes(((semis % 12) + 12) % 12)
}
const pc = (freq: number) => ((Math.round(12 * Math.log2(freq / 261.6256)) % 12) + 12) % 12

function seeded(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

/** Every note a mood plays across `bars` bars. */
function play(mood: SoundtrackMood, bars: number, energy = 0, pressure = false, time: TimeOfDay = 'day', seed = 1): MusicNote[] {
  const random = seeded(seed)
  let at: ScoreBeat = startBeat(mood)
  const notes: MusicNote[] = []
  for (let i = 0; i < bars * 4; i++) {
    const out = composeScoreBeat(at, { mood, energy, pressure, time, moment: null }, random)
    notes.push(...out.notes)
    at = out.next
  }
  return notes
}

describe('the switches', () => {
  it('keeps the soundtrack off until the reader turns it on', () => {
    expect(soundtrackFromStored(null)).toBe(false)
    expect(soundtrackFromStored('true')).toBe(true)
  })

  it('has the voice on with the soundtrack unless turned off', () => {
    expect(guideFromStored(null)).toBe(true)
    expect(guideFromStored('false')).toBe(false)
  })
})

describe('moodFor', () => {
  it('gives each place its mood', () => {
    expect(moodFor('/dashboard')).toBe('today')
    expect(moodFor('/wiki/concept/probability')).toBe('read')
    expect(moodFor('/')).toBe('practice')
    expect(moodFor('/apply')).toBe('apply')
    expect(moodFor('/you')).toBe('today')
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
    expect(onCue(s, 'correct', 'reset').streak).toBe(0)
  })

  it('answers what was learned, asks when a page opens, and lands a finished session', () => {
    expect(onCue(START_STATE, 'levelUp', 'play').moment).toBe('answer')
    expect(onCue(START_STATE, 'navigate', 'play').moment).toBe('question')
    const done = onCue(onCue(START_STATE, 'clockTick', 'play'), 'complete', 'play')
    expect(done).toEqual({ streak: 0, pressure: false, moment: 'cadence' })
    // A cadence owed outranks a question asked after it.
    expect(onCue(done, 'navigate', 'play').moment).toBe('cadence')
    expect(onCue(done, 'begin', 'play')).toEqual(START_STATE)
  })

  it('ignores the rest of the desk', () => {
    expect(onCue(START_STATE, 'click', 'play')).toBe(START_STATE)
  })
})

describe('energy and intensity', () => {
  it('reaches the top at a full run, climbing a step at a time and falling faster', () => {
    expect(energyTarget({ ...START_STATE, streak: STREAK_FULL })).toBe(1)
    expect(easeEnergy(0, 1)).toBe(0.25)
    expect(easeEnergy(1, 0)).toBe(0.5)
  })

  it('lets only a quiz build on a run, and pressure hold it high', () => {
    expect(intensity('session', 1, false, 'day', 4)).toBeGreaterThan(intensity('session', 0, false, 'day', 4) + 0.4)
    expect(intensity('read', 1, false, 'day', 4)).toBe(intensity('read', 0, false, 'day', 4))
    expect(intensity('session', 0, true, 'day', 4)).toBeGreaterThanOrEqual(0.85)
  })

  it('is softer at night, and comes in quietly for a mood’s first bars', () => {
    expect(intensity('today', 0, false, 'night', 4)).toBeLessThan(intensity('today', 0, false, 'morning', 4))
    expect(intensity('today', 0, false, 'day', 0)).toBeLessThan(intensity('today', 0, false, 'day', 4))
    expect(timeOfDay(23)).toBe('night')
    expect(timeOfDay(8)).toBe('morning')
    expect(timeOfDay(15)).toBe('day')
  })

  it('adds the ensemble in layers as a run builds', () => {
    const voices = (energy: number) => new Set(play('session', 8, energy).map(n => n.voice))
    expect(voices(0).has('pizz')).toBe(false)
    expect(voices(0).has('pulse')).toBe(false)
    expect(voices(1).has('pizz')).toBe(true)
    expect(voices(1).has('pulse')).toBe(true)
    expect(voices(1).has('shaker')).toBe(true)
    expect(play('session', 16, 1).length).toBeGreaterThan(play('session', 16, 0).length * 1.8)
  })
})

describe('the motifs', () => {
  it('asks a question that stops short of the root, and answers onto it', () => {
    for (const chord of Object.values(CHORDS)) {
      const q = questionMotif(chord)
      expect(pc(q[q.length - 1].freq)).not.toBe(chord.pcs[0])
      expect(q[3].freq).toBeGreaterThan(q[0].freq)
      const a = answerMotif(chord).filter(n => n.voice === 'strings')
      expect(pc(a[a.length - 1].freq)).toBe(chord.pcs[0])
      expect(a[a.length - 1].freq).toBeLessThan(a[0].freq)
    }
  })

  it('asks in Learn every few bars, and nowhere it isn’t written to', () => {
    const questions = (mood: SoundtrackMood) => play(mood, 17).filter(n => n.voice === 'strings' && n.attack === 0.12).length
    expect(questions('read')).toBeGreaterThan(0)
    expect(questions('session')).toBe(0)
  })

  it('plays a moment on the next beat, a cadence only on a bar line', () => {
    const ctx = (moment: ScoreContext['moment']): ScoreContext => ({ mood: 'today', energy: 0, pressure: false, time: 'day', moment })
    expect(composeScoreBeat({ ...startBeat('today'), beat: 2 }, ctx('answer')).played).toBe(true)
    expect(composeScoreBeat({ ...startBeat('today'), beat: 2 }, ctx('cadence')).played).toBe(false)
    expect(composeScoreBeat(startBeat('today'), ctx('cadence')).played).toBe(true)
    // Only Learn asks; elsewhere a question passes without a note.
    const asked = composeScoreBeat({ ...startBeat('today'), beat: 1 }, ctx('question'))
    expect(asked.played).toBe(true)
    expect(asked.notes.some(n => n.attack === 0.12)).toBe(false)
  })
})

describe('the rules', () => {
  it('keeps every note in C major’s pentatonic', () => {
    for (const mood of MOODS) {
      for (const time of ['morning', 'day', 'night'] as const) {
        for (const n of play(mood, 16, 1, true, time)) if (n.voice !== 'shaker') expect(inKey(n.freq), `${mood} ${n.voice} ${n.freq}`).toBe(true)
      }
    }
    for (const n of cadence()) expect(inKey(n.freq)).toBe(true)
  })

  it('holds nothing above 1 kHz', () => {
    for (const mood of MOODS) {
      for (const n of [...play(mood, 16, 1, true), ...cadence()]) if (n.voice !== 'shaker') expect(n.freq).toBeLessThanOrEqual(midiHz(TOP_MIDI) + 0.01)
    }
  })

  it('reads sparest, and a quiz with a run is the busiest', () => {
    const count = (m: SoundtrackMood, e = 0) => play(m, 32, e).length
    expect(count('read')).toBeLessThan(count('practice'))
    for (const m of MOODS) expect(count('session', 1)).toBeGreaterThanOrEqual(count(m))
  })

  it('holds a chord as long as its mood does', () => {
    expect(chordFor('read', 0)).toBe(chordFor('read', 1))
    expect(chordFor('session', 0)).not.toBe(chordFor('session', 1))
  })

  it('changes the figure a note at a time, inside the chord’s notes', () => {
    const random = seeded(7)
    let figure = [...SCORES.session.figure]
    for (let i = 0; i < 200; i++) {
      const next = evolveFigure(figure, random)
      expect(next.filter((v, k) => v !== figure[k]).length).toBeLessThanOrEqual(1)
      for (const v of next) expect(v >= 0 && v <= 6).toBe(true)
      figure = next
    }
  })

  it('sits under the battle score, and rests on an idle app', () => {
    for (const mood of MOODS) expect(SCORES[mood].level).toBeLessThanOrEqual(1)
    expect(isIdle(0, IDLE_MS - 1)).toBe(false)
    expect(isIdle(0, IDLE_MS)).toBe(true)
  })
})
