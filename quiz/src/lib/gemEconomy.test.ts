// The gem economy's two copies held together: the prices the shop prints
// against the rows the database charges (supabase/migrations/20261130_gem_economy.sql),
// and the rules both follow.

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { ALL_ITEMS, SHOP_ITEMS } from './gemShop'
import { CUSTOM_BANNER_PRICE, CUSTOM_BANNER_PURCHASE_ID } from './banners'
import {
  GEMS_PER_POINT, MAX_SESSION_GEMS, MAX_STREAK_FREEZES, PODCAST_GEMS, STREAK_FREEZE_PRICE,
  daysAway, gemPace, gemsForAnswers,
} from './gemEconomy'

const SQL = readFileSync(resolve(__dirname, '../../../supabase/migrations/20261130_gem_economy.sql'), 'utf8')

function block(name: string): string {
  const start = SQL.indexOf(`-- @${name}-start`)
  const end = SQL.indexOf(`-- @${name}-end`)
  expect(start).toBeGreaterThan(-1)
  return SQL.slice(start, end)
}

const PRICE_ROW = /\('([^']+)',\s*(\d+),\s*(NULL|'[^']+'),\s*(true|false)\)/g
const prices = [...block('gem-prices').matchAll(PRICE_ROW)].map(m => ({
  id: m[1], price: Number(m[2]), requires: m[3] === 'NULL' ? null : m[3].slice(1, -1), mythical: m[4] === 'true',
}))

describe('the prices', () => {
  it('are the same in the shop and the database, item for item', () => {
    const sold = ALL_ITEMS.filter(i => i.price > 0 && !i.proOnly)
      .map(i => ({ id: i.id, price: i.price }))
      .concat([{ id: CUSTOM_BANNER_PURCHASE_ID, price: CUSTOM_BANNER_PRICE }])
    expect(prices.map(p => ({ id: p.id, price: p.price })).sort((a, b) => a.id.localeCompare(b.id)))
      .toEqual(sold.sort((a, b) => a.id.localeCompare(b.id)))
  })

  it('make a skin need its character, unless the character is free', () => {
    for (const item of SHOP_ITEMS.filter(i => i.kind === 'skin')) {
      const row = prices.find(p => p.id === item.id)!
      const character = SHOP_ITEMS.find(c => c.kind === 'character' && c.animal === item.animal)!
      expect(row.requires).toBe(character.price > 0 ? character.id : null)
    }
  })

  it('mark the mythical characters as the shop does', () => {
    for (const item of SHOP_ITEMS.filter(i => i.kind === 'character' && i.price > 0)) {
      expect(prices.find(p => p.id === item.id)!.mythical).toBe(!!item.mythical)
    }
  })

  it('sell a streak freeze at the price and limit the shop prints', () => {
    expect(SQL).toMatch(new RegExp(`freeze_price constant integer := ${STREAK_FREEZE_PRICE};`))
    expect(SQL).toMatch(new RegExp(`max_freezes  constant integer := ${MAX_STREAK_FREEZES};`))
  })
})

describe('a quiz\'s gems', () => {
  it('pay 10 a point of credit', () => {
    expect(GEMS_PER_POINT).toBe(10)
    expect(gemsForAnswers([{ credit: 1, points: 1 }, { credit: 0, points: 1 }, { credit: 1, points: 1 }])).toBe(20)
    // A written part graded Partial on a 2.5-point question.
    expect(gemsForAnswers([{ credit: 0.5, points: 2.5 }])).toBe(13)
  })

  it('cap a question at 10 points and a quiz at 1000 gems, as the database does', () => {
    expect(gemsForAnswers([{ credit: 1, points: 40 }])).toBe(100)
    expect(gemsForAnswers(Array.from({ length: 200 }, () => ({ credit: 1, points: 1 })))).toBe(MAX_SESSION_GEMS)
    expect(SQL).toContain(`least(${MAX_SESSION_GEMS}, round(${GEMS_PER_POINT} *`)
    expect(gemsForAnswers([{ credit: 2, points: 1 }, { credit: -1, points: 1 }])).toBe(10)
  })
})

describe('the pace', () => {
  const now = new Date('2026-11-30T12:00:00Z')
  const at = (daysAgo: number) => new Date(now.getTime() - daysAgo * 86_400_000).toISOString()

  it('is the gems per day that paid anything, over two weeks', () => {
    expect(gemPace([
      { amount: 200, created_at: at(0) },
      { amount: 100, created_at: at(0) },
      { amount: 150, created_at: at(3) },
      { amount: 999, created_at: at(20) },
    ], now)).toBe(225)
    expect(gemPace([], now)).toBeNull()
  })

  it('turns a gap into days of study', () => {
    expect(daysAway(450, 225)).toBe(2)
    expect(daysAway(10, 225)).toBe(1)
    expect(daysAway(0, 225)).toBe(0)
    expect(daysAway(450, null)).toBeNull()
  })
})

describe('the podcast', () => {
  it('pays what the database pays', () => {
    const podcastSql = readFileSync(resolve(__dirname, '../../../supabase/migrations/20261214_podcast_gems.sql'), 'utf8')
    expect(podcastSql).toContain(`podcast_gems constant integer := ${PODCAST_GEMS};`)
  })
})
