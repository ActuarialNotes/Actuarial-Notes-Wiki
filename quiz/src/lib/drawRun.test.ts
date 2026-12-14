import { describe, expect, it } from 'vitest'
import { cardsDealt, drawGap, drawSchedule, DRAW_LEAD_MS, DRAW_MAX_GAP_MS, DRAW_MIN_GAP_MS } from './drawRun'
import { SOUND_RECIPES } from './soundConfig'

describe('drawSchedule', () => {
  it('deals one card for every question drawn', () => {
    for (const n of [0, 1, 3, 10, 25, 60, 200]) expect(drawSchedule(n)).toHaveLength(n)
  })

  it('starts as the riffle ends and never goes backwards', () => {
    const s = drawSchedule(40)
    expect(s[0]).toBe(DRAW_LEAD_MS)
    for (let i = 1; i < s.length; i++) expect(s[i]).toBeGreaterThan(s[i - 1])
  })

  it('deals a big draw faster, within the gaps a card can be heard in', () => {
    expect(drawGap(5)).toBe(DRAW_MAX_GAP_MS)
    expect(drawGap(30)).toBeLessThan(drawGap(10))
    expect(drawGap(500)).toBe(DRAW_MIN_GAP_MS)
  })

  it('never deals faster than the cue lets itself be played', () => {
    expect(SOUND_RECIPES.draw.throttleMs ?? 60).toBeLessThan(DRAW_MIN_GAP_MS)
  })
})

describe('cardsDealt', () => {
  it('counts the cards landed by a moment', () => {
    const s = drawSchedule(4)
    expect(cardsDealt(s, 0)).toBe(0)
    expect(cardsDealt(s, s[0])).toBe(1)
    expect(cardsDealt(s, s[3] + 1)).toBe(4)
  })
})
