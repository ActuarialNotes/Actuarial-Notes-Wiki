import { describe, expect, it } from 'vitest'
import { EXAM_HUES, EXAM_SERIES } from './examColors'
import { EXAM_THEMES, THEME_RING, themeLanding, themeNotes } from './examThemes'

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

  it('stays simple: two to six strikes, one instrument and the one low note it lands on', () => {
    for (const [key, theme] of themes) {
      const strikes = words(key).filter(w => w !== '.')
      expect(strikes.length, key).toBeGreaterThanOrEqual(2)
      expect(strikes.length, key).toBeLessThanOrEqual(6)
      const notes = themeNotes(theme)
      expect(notes.filter(n => n.voice !== 'marimba').map(n => n.voice), key).toEqual(['bass'])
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

  it('lands as the name settles on the cover, and is over well inside three seconds', () => {
    for (const [key, theme] of themes) {
      expect(themeLanding(theme), key).toBeGreaterThanOrEqual(0.55)
      expect(themeLanding(theme), key).toBeLessThanOrEqual(0.95)
      const end = Math.max(...themeNotes(theme).map(n => n.at + n.dur))
      expect(end, key).toBeCloseTo(themeLanding(theme) + THEME_RING, 5)
    }
  })
})
