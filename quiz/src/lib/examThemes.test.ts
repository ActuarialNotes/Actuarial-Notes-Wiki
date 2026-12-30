import { describe, expect, it } from 'vitest'
import { EXAM_ADDED_MS } from '@/stores/examAdded'
import { EXAM_HUES, EXAM_SERIES } from './examColors'
import { EXAM_THEMES, THEME_RING, noteFrequency, themeLanding, themeNotes } from './examThemes'

const themes = Object.entries(EXAM_THEMES)
const words = (line: string) => line.split(' ')

describe('the exam themes', () => {
  it('gives every exam that can be added a theme, and no other', () => {
    expect(Object.keys(EXAM_THEMES).sort()).toEqual(Object.keys(EXAM_HUES).sort())
  })

  it('gives no two exams the same tune', () => {
    expect(new Set(themes.map(([, t]) => t.melody)).size).toBe(themes.length)
  })

  it('opens every exam of a series the same way, on the same instrument', () => {
    for (const { keys } of EXAM_SERIES) {
      const openings = keys.map(key => words(EXAM_THEMES[key].melody).slice(0, 6).join(' '))
      expect(new Set(openings).size, keys.join()).toBe(1)
      expect(new Set(keys.map(key => EXAM_THEMES[key].voice)).size, keys.join()).toBe(1)
    }
  })

  it('plays only notes of the key', () => {
    expect(noteFrequency('A4')).toBe(440)
    expect(noteFrequency('C5')).toBeCloseTo(523.25, 1)
    expect(() => noteFrequency('F4')).toThrow()
    for (const [, theme] of themes) expect(() => themeNotes(theme)).not.toThrow()
  })

  it('keeps every melody where a phone plays it, and nothing held above 1 kHz', () => {
    for (const [key, theme] of themes) {
      for (const word of words(theme.melody).filter(w => w !== '.' && w !== '-')) {
        for (const pitch of word.split('+')) {
          expect(noteFrequency(pitch), key).toBeGreaterThan(260)
          expect(noteFrequency(pitch), key).toBeLessThan(1000)
        }
      }
    }
  })

  it('never comes home to C, and always lands on a note', () => {
    // The top note, where two are struck together.
    for (const [key, theme] of themes) expect(words(theme.melody).at(-1)?.split('+').at(-1), key).toMatch(/^[DEGA]\d$/)
  })

  it('lands as the cover gives way, and is over soon after', () => {
    for (const [key, theme] of themes) {
      const landing = themeLanding(theme) * 1000
      expect(landing, key).toBeGreaterThanOrEqual(EXAM_ADDED_MS - 200)
      expect(landing, key).toBeLessThanOrEqual(EXAM_ADDED_MS + 640)
      const end = Math.max(...themeNotes(theme).map(n => n.at + n.dur))
      expect(end, key).toBeCloseTo(themeLanding(theme) + THEME_RING, 5)
    }
  })

  it('lets nothing under the melody run past where it lands', () => {
    for (const [key, theme] of themes) {
      for (const [, line] of theme.under ?? []) {
        expect(words(line).length, key).toBeLessThanOrEqual(words(theme.melody).length)
      }
    }
  })
})
