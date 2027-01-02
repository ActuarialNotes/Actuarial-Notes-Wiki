import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { EXAM_HUES, EXAM_SERIES } from './examColors'
import { EXAM_THEMES, HALL, HALL_SECONDS, SWELL_AFTER, SWELL_CREST, SWELL_SECONDS, THEME_RING, hallImpulse, themeLanding, themeNotes, themeSwell } from './examThemes'
import { ROOM } from './soundEngine'

const themes = Object.entries(EXAM_THEMES)
const words = (key: string) => EXAM_THEMES[key].tune.split(' ')
const SCALE = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5']

/** A tune with its height taken out: its rhythm, and how far each note is from the first. */
function shape(key: string): string {
  const first = SCALE.indexOf(words(key)[0].split('+')[0])
  return words(key).map(w => w === '.' ? w : w.split('+').map(n => SCALE.indexOf(n) - first).join('+')).join(' ')
}

describe('the exam themes', () => {
  it('gives every exam that can be added a theme, and no other', () => {
    expect(Object.keys(EXAM_THEMES).sort()).toEqual(Object.keys(EXAM_HUES).sort())
  })

  it('stays simple: two to six strikes, and no note added to the tune', () => {
    for (const [key, theme] of themes) {
      const strikes = words(key).filter(w => w !== '.')
      expect(strikes.length, key).toBeGreaterThanOrEqual(2)
      expect(strikes.length, key).toBeLessThanOrEqual(6)
      expect(themeNotes(theme).length, key).toBe(strikes.join('+').split('+').length)
    }
  })

  it('gives a series one tune, a note higher for each exam', () => {
    for (const { keys } of EXAM_SERIES) {
      expect(new Set(keys.map(shape)).size, keys.join()).toBe(1)
      const starts = keys.map(key => SCALE.indexOf(words(key)[0].split('+')[0]))
      expect(starts, keys.join()).toEqual(keys.map((_, i) => starts[0] + i))
    }
  })

  it('tells every tune apart by its shape, not its height alone', () => {
    const inSeries = new Set(EXAM_SERIES.flatMap(s => s.keys.slice(1)))
    const firsts = Object.keys(EXAM_THEMES).filter(key => !inSeries.has(key))
    expect(new Set(firsts.map(shape)).size).toBe(firsts.length)
  })

  it('is slow without keeping the reader: lands around a second in, and is over inside four', () => {
    for (const [key, theme] of themes) {
      expect(themeLanding(theme), key).toBeGreaterThanOrEqual(0.85)
      expect(themeLanding(theme), key).toBeLessThanOrEqual(1.5)
      const end = Math.max(...themeNotes(theme).map(n => n.at + n.dur))
      expect(end, key).toBeCloseTo(themeLanding(theme) + THEME_RING, 5)
    }
  })

  it('is played rubato: lingers over the opening, moves on, and holds back before the last note', () => {
    // Exam SRM's four notes are written evenly, and Exam PCPA's six.
    for (const key of ['SRM', 'CAS-PCPA']) {
      const at = themeNotes(EXAM_THEMES[key]).map(n => n.at)
      const gaps = at.slice(1).map((t, i) => t - at[i])
      const middle = gaps[Math.floor(gaps.length / 2)]
      expect(gaps[0], key).toBeGreaterThan(middle * 1.3)
      expect(gaps.at(-1), key).toBeGreaterThan(middle * 1.3)
    }
    // Compound interest still comes sooner each time: the rubato bends a rhythm, and never breaks it.
    const fm = themeNotes(EXAM_THEMES.FM).map(n => n.at)
    const rises = fm.slice(1).map((t, i) => t - fm[i])
    for (let i = 1; i < rises.length - 1; i++) expect(rises[i]).toBeLessThan(rises[i - 1])
  })

  it('gives the hall the notes left alone, and the most of the last one, but never all of it', () => {
    for (const [key, theme] of themes) {
      const notes = themeNotes(theme)
      const last = notes.filter(n => n.last)
      expect(last.length, key).toBeGreaterThan(0)
      for (const note of last) expect(note.wet, key).toBeLessThanOrEqual(0.5)
      for (const note of notes.filter(n => !n.last)) {
        expect(note.wet, key).toBeGreaterThan(0.1)
        expect(note.wet, key).toBeLessThan(last[0].wet)
      }
    }
    // Exam 5's three run together and stay dry; the note before each gap is wetter.
    const [, d, c] = themeNotes(EXAM_THEMES['CAS-5'])
    expect(c.wet).toBeGreaterThan(d.wet)
  })

  it('ends no harder than a phone can play: the last note is the strongest by little', () => {
    for (const [key, theme] of themes) {
      const notes = themeNotes(theme)
      const strength = (at: number) => Math.hypot(...notes.filter(n => n.at === at).map(n => n.gain))
      const landing = strength(themeLanding(theme))
      for (const note of notes) expect(landing / strength(note.at), key).toBeLessThan(1.25)
    }
  })

  it('swells to a crest behind the last note, never with it, on a chord that holds the note', () => {
    for (const [key, theme] of themes) {
      const { chord, from } = themeSwell(theme)
      expect(from, key).toBeGreaterThanOrEqual(0)
      // The crest, on the theme's own clock.
      expect(SWELL_CREST - from - themeLanding(theme), key).toBeCloseTo(SWELL_AFTER, 5)
      const landing = words(key).at(-1)!.split('+').at(-1)![0]
      expect({ c: 'EG', f: 'AC', g: 'D' }[chord], key).toContain(landing)
    }
  })

  it('crests where the recordings do', () => {
    const script = readFileSync(new URL('../../../scripts/exam_swells.py', import.meta.url), 'utf8')
    expect(Number(/^CREST = ([\d.]+)/m.exec(script)?.[1])).toBe(SWELL_CREST)
    expect(Number(/^LENGTH = ([\d.]+)/m.exec(script)?.[1])).toBe(SWELL_SECONDS)
  })

  it('stands low notes to the left and high ones to the right, never far out', () => {
    for (const [key, theme] of themes) {
      const bars = themeNotes(theme)
      for (const note of bars) expect(Math.abs(note.pan), key).toBeLessThanOrEqual(0.35)
      for (const a of bars) for (const b of bars) if (a.freq < b.freq) expect(a.pan, key).toBeLessThan(b.pan)
    }
  })

  it('rings in a hall larger than the desk\'s room, with the near walls heard first', () => {
    expect(HALL.rt60).toBeGreaterThan(ROOM.rt60 * 2)
    expect(HALL.preDelay).toBeGreaterThan(ROOM.preDelay)
    let seed = 1
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const [left, right] = hallImpulse(8000, random)
    expect(left.length).toBe(8000 * HALL_SECONDS)
    const power = (x: Float32Array, from: number, to: number) => x.slice(from * 8000, to * 8000).reduce((sum, v) => sum + v * v, 0)
    // Reflections before the tail, on both sides; then a tail that dies away and ends in silence.
    expect(power(left, 0, 0.02)).toBeGreaterThan(0)
    expect(power(right, 0, 0.02)).toBeGreaterThan(0)
    expect(power(left, 0.1, 0.5)).toBeGreaterThan(power(left, 1, 1.4) * 10)
    expect(left.at(-1)).toBe(0)
    // The two sides are different rooms' worth of noise: that is the width.
    let dot = 0
    for (let i = 400; i < left.length; i++) dot += left[i] * right[i]
    expect(Math.abs(dot) / Math.sqrt(power(left, 0.05, 2.4) * power(right, 0.05, 2.4))).toBeLessThan(0.2)
  })
})
