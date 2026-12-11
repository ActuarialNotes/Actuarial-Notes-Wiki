import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  PASS_PLANS, PRO_PLANS, formatDollars, monthlyEquivalent, offeredPlans, passEnd, planById, planFromParam, purchaseLine,
} from './proPlans'

const ROOT = join(__dirname, '../../..')

describe('the plans', () => {
  it('sells Pro monthly at $10, three months at $25 and six at $50', () => {
    expect(PRO_PLANS.map(p => [p.id, p.price, p.months])).toEqual([
      ['monthly', 10, null], ['3m', 25, 3], ['6m', 50, 6],
    ])
    expect(PASS_PLANS.map(p => p.id)).toEqual(['3m', '6m'])
  })
  it('says what a pass comes to a month, and nothing for the subscription', () => {
    expect(monthlyEquivalent(planById('3m'))).toBe('$8.33 a month')
    expect(monthlyEquivalent(planById('6m'))).toBe('$8.33 a month')
    expect(monthlyEquivalent(planById('monthly'))).toBeNull()
    expect(formatDollars(25)).toBe('$25')
  })
  it('tells a pass’s terms apart from the subscription’s', () => {
    expect(planById('monthly').terms).toMatch(/Cancel anytime/)
    for (const p of PASS_PLANS) {
      expect(p.terms).toMatch(/doesn’t renew/)
      expect(p.terms).toMatch(/invoice/)
      expect(p.terms).not.toMatch(/Cancel anytime/)
    }
  })
})

describe('planFromParam', () => {
  it('opens on the plan the address names, among those offered', () => {
    expect(planFromParam('6m').id).toBe('6m')
    expect(planFromParam(null).id).toBe('monthly')
    expect(planFromParam('12m').id).toBe('monthly')
    expect(planFromParam('monthly', PASS_PLANS).id).toBe('3m')
  })
})

describe('offeredPlans', () => {
  const base = { isPro: false, hasBilling: false, paymentDue: false, isBetaTester: false }
  it('offers every plan to an account without Pro', () => {
    expect(offeredPlans(base)).toBe(PRO_PLANS)
  })
  it('offers only passes to Pro that ends (a pass or a code)', () => {
    expect(offeredPlans({ ...base, isPro: true })).toBe(PASS_PLANS)
  })
  it('offers nothing to a subscriber, a failed payment or a beta tester', () => {
    expect(offeredPlans({ ...base, isPro: true, hasBilling: true })).toEqual([])
    expect(offeredPlans({ ...base, hasBilling: true, paymentDue: true })).toEqual([])
    expect(offeredPlans({ ...base, isPro: true, isBetaTester: true })).toEqual([])
  })
})

describe('passEnd', () => {
  const now = new Date('2026-12-11T12:00:00Z')
  it('counts the months from now without Pro left', () => {
    expect(passEnd(3, null, now).toISOString()).toBe('2027-03-11T12:00:00.000Z')
    expect(passEnd(6, '2026-01-01T00:00:00Z', now).toISOString()).toBe('2027-06-11T12:00:00.000Z')
  })
  it('adds them after the Pro the account has left', () => {
    expect(passEnd(3, '2027-03-11T12:00:00Z', now).toISOString()).toBe('2027-06-11T12:00:00.000Z')
  })
})

describe('purchaseLine', () => {
  it('names the pass, the day and what was paid', () => {
    const fmt = (iso: string) => iso.slice(0, 10)
    expect(purchaseLine({ pass: '3m', months: 3, amount_total: 2500, currency: 'usd', pro_until: 'x', created_at: '2026-12-11T00:00:00Z' }, fmt))
      .toBe('3-month pass, bought 2026-12-11, $25 USD')
    expect(purchaseLine({ pass: '6m', months: 6, amount_total: null, currency: null, pro_until: 'x', created_at: '2026-12-11T00:00:00Z' }, fmt))
      .toBe('6-month pass, bought 2026-12-11')
  })
})

describe('held to the server', () => {
  const shared = readFileSync(join(ROOT, 'supabase/functions/_shared/pass.ts'), 'utf8')
  const sql = readFileSync(join(ROOT, 'supabase/migrations/20261211_pro_passes.sql'), 'utf8')
  it('sells the same passes, for the same months, as the checkout and the database', () => {
    for (const p of PASS_PLANS) {
      expect(shared).toMatch(new RegExp(`'${p.id}': \\{ months: ${p.months},`))
      expect(sql).toContain(`WHEN '${p.id}' THEN ${p.months}`)
    }
  })
})
