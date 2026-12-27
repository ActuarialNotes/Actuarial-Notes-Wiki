import { describe, expect, it } from 'vitest'
import { earnedLines, recentAwards, reasonLabel, spentLines } from './gemLedger'
import { ALL_ITEMS } from './gemShop'
import { CUSTOM_BANNER_PRICE, CUSTOM_BANNER_PURCHASE_ID } from './banners'

const award = (reason: string, amount: number, created_at = '2026-12-01T00:00:00Z') => ({ reason, amount, created_at })

describe('earnedLines', () => {
  it('groups payments by what paid, biggest first', () => {
    const lines = earnedLines([award('session', 100), award('podcast', 20), award('session', 50), award('plan_bonus', 80)], 250)
    expect(lines.map(l => [l.label, l.gems, l.count])).toEqual([
      ['Quiz answers', 150, 2],
      ['Today’s Study Plan', 80, 1],
      ['Daily podcast', 20, 1],
    ])
  })

  it('puts what no row accounts for on a line of its own', () => {
    const lines = earnedLines([award('session', 100)], 400)
    expect(lines.at(-1)).toMatchObject({ key: 'earlier', gems: 300 })
  })

  it('adds no such line when the rows cover the total', () => {
    expect(earnedLines([award('session', 100)], 100).some(l => l.key === 'earlier')).toBe(false)
  })

  it('names an unknown reason Other', () => {
    expect(reasonLabel('mystery')).toBe('Other')
  })
})

describe('spentLines', () => {
  const paid = ALL_ITEMS.filter(i => i.price > 0)
  const skin = paid.find(i => i.kind === 'skin')!
  const accessory = paid.find(i => i.kind === 'accessory')!

  it('counts what is owned at the shop’s prices, by shelf', () => {
    const owned = new Set([skin.id, accessory.id, CUSTOM_BANNER_PURCHASE_ID])
    const total = skin.price + accessory.price + CUSTOM_BANNER_PRICE
    const lines = spentLines(owned, total)
    expect(lines.reduce((s, l) => s + l.gems, 0)).toBe(total)
    expect(lines.some(l => l.key === 'other')).toBe(false)
  })

  it('puts the rest of the spending on one line', () => {
    const lines = spentLines(new Set([skin.id]), skin.price + 500)
    expect(lines.at(-1)).toMatchObject({ key: 'other', gems: 500 })
  })

  it('draws no negative rest when prices rose', () => {
    expect(spentLines(new Set([skin.id]), 1).some(l => l.key === 'other')).toBe(false)
  })
})

describe('recentAwards', () => {
  it('lists the newest first', () => {
    const list = recentAwards([award('session', 1, '2026-12-01'), award('session', 2, '2026-12-03'), award('podcast', 3, '2026-12-02')], 2)
    expect(list.map(a => a.amount)).toEqual([2, 3])
  })
})
