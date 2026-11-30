import { describe, expect, it } from 'vitest'
import {
  AWARDS, DEVELOPMENT_PATTERN, ageToUltimate, developedAt, filledShare, isFullyDeveloped, passedExam,
  triangleCells, wavesFilled, TRIANGLE_SIZE,
} from './awards'
import { GIFT_BANNER_ID } from './banners'

describe('the awards', () => {
  it('include the gift banner, each with its own id and a short form for the rail', () => {
    expect(AWARDS.map(a => a.id)).toContain(GIFT_BANNER_ID)
    expect(new Set(AWARDS.map(a => a.id)).size).toBe(AWARDS.length)
    for (const a of AWARDS) expect(a.short.length).toBeLessThanOrEqual(10)
  })

  it('name the exam when they know it and still read without it', () => {
    const ultimate = AWARDS.find(a => a.id === 'ultimate_loss')!
    expect(ultimate.title('Exam P')).toBe('Exam P took the loss')
    expect(ultimate.title(null)).toBe('The exam took the loss')
    const developed = AWARDS.find(a => a.id === 'fully_developed')!
    expect(developed.body('Exam P', false)).toContain('Exam P syllabus')
    expect(developed.body(null, false)).not.toContain('null')
  })
})

describe('what earns them', () => {
  it('a passed exam, by its name', () => {
    expect(passedExam({ P: 'completed', FM: 'in_progress' })).toBe('Exam P')
    expect(passedExam({ FM: 'in_progress' })).toBeNull()
  })

  it('a syllabus with every concept at Level 3, never an empty one', () => {
    expect(isFullyDeveloped({ total: 40, level3: 40 })).toBe(true)
    expect(isFullyDeveloped({ total: 40, level3: 39 })).toBe(false)
    expect(isFullyDeveloped({ total: 0, level3: 0 })).toBe(false)
  })
})

describe('the triangle', () => {
  it('opens with the upper-left triangle known and fills the rest a diagonal at a time', () => {
    const cells = triangleCells()
    expect(cells).toHaveLength(TRIANGLE_SIZE ** 2)
    expect(cells.filter(c => c.known)).toHaveLength((TRIANGLE_SIZE * (TRIANGLE_SIZE + 1)) / 2)
    expect(wavesFilled(0)).toBe(0)
    expect(wavesFilled(1)).toBe(TRIANGLE_SIZE - 1)
    expect(filledShare(0)).toBeCloseTo(21 / 36)
    expect(filledShare(TRIANGLE_SIZE - 1)).toBe(1)
  })
})

describe('the development curve', () => {
  it('climbs to exactly ultimate, never back', () => {
    expect(developedAt(0)).toBe(DEVELOPMENT_PATTERN[0])
    expect(developedAt(1)).toBe(1)
    let last = 0
    for (let t = 0; t <= 1; t += 0.02) {
      expect(developedAt(t)).toBeGreaterThanOrEqual(last)
      last = developedAt(t)
    }
    expect(ageToUltimate(1)).toBe('1.000')
    expect(ageToUltimate(0.5)).toBe('2.000')
  })
})
