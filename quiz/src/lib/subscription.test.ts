import { describe, expect, it } from 'vitest'
import { NO_SUBSCRIPTION, isActivePro, readSubscription } from './subscription'

const NOW = Date.parse('2026-12-07T12:00:00Z')
const LATER = '2027-01-07T12:00:00Z'
const EARLIER = '2026-11-07T12:00:00Z'

describe('isActivePro', () => {
  it('keeps Pro while a renewal is being retried', () => {
    expect(isActivePro('premium', 'active', LATER, NOW)).toBe(true)
    expect(isActivePro('premium', 'past_due', LATER, NOW)).toBe(true)
  })
  it('ends Pro when the retries are over, the period has passed, or the tier is free', () => {
    expect(isActivePro('premium', 'inactive', LATER, NOW)).toBe(false)
    expect(isActivePro('premium', 'active', EARLIER, NOW)).toBe(false)
    expect(isActivePro('free', 'canceled', LATER, NOW)).toBe(false)
  })
})

describe('readSubscription', () => {
  it('reads no row as no subscription', () => {
    expect(readSubscription(null, NOW)).toEqual(NO_SUBSCRIPTION)
  })
  it('reads a paying subscriber', () => {
    expect(readSubscription({ tier: 'premium', status: 'active', current_period_end: LATER, stripe_subscription_id: 'sub_1', cancel_at_period_end: false }, NOW))
      .toMatchObject({ isPro: true, hasBilling: true, paymentDue: false, endsAtPeriodEnd: false })
  })
  it('reads a subscription cancelled at the end of its period', () => {
    expect(readSubscription({ tier: 'premium', status: 'active', current_period_end: LATER, stripe_subscription_id: 'sub_1', cancel_at_period_end: true }, NOW))
      .toMatchObject({ isPro: true, hasBilling: true, endsAtPeriodEnd: true })
  })
  it('reads a row from before the cancel_at_period_end column as renewing', () => {
    expect(readSubscription({ tier: 'premium', status: 'active', current_period_end: LATER, stripe_subscription_id: 'sub_1' }, NOW))
      .toMatchObject({ isPro: true, endsAtPeriodEnd: false })
  })
  it('reads a failed renewal as Pro with a payment due', () => {
    expect(readSubscription({ tier: 'premium', status: 'past_due', current_period_end: LATER, stripe_subscription_id: 'sub_1' }, NOW))
      .toMatchObject({ isPro: true, hasBilling: true, paymentDue: true })
  })
  it('reads retries given up on (unpaid) as no Pro, still a bill to pay', () => {
    expect(readSubscription({ tier: 'premium', status: 'inactive', current_period_end: LATER, stripe_subscription_id: 'sub_1' }, NOW))
      .toMatchObject({ isPro: false, hasBilling: true, paymentDue: true })
  })
  it('reads a code’s Pro as no bill', () => {
    expect(readSubscription({ tier: 'premium', status: 'active', current_period_end: LATER, stripe_subscription_id: null }, NOW))
      .toMatchObject({ isPro: true, hasBilling: false, paymentDue: false, endsAtPeriodEnd: false })
  })
  it('reads an ended subscription as nothing to manage', () => {
    expect(readSubscription({ tier: 'free', status: 'canceled', current_period_end: EARLIER, stripe_subscription_id: 'sub_1', cancel_at_period_end: true }, NOW))
      .toMatchObject({ isPro: false, hasBilling: false, paymentDue: false, endsAtPeriodEnd: false })
  })
  it('reads an unknown status as inactive', () => {
    expect(readSubscription({ tier: 'premium', status: 'weird', current_period_end: null }, NOW).status).toBe('inactive')
  })
})

describe('a pass', () => {
  const row = { tier: 'premium', status: 'active', current_period_end: LATER, stripe_subscription_id: null }
  it('reads Pro with no bill, from a pass when one was bought', () => {
    expect(readSubscription(row, NOW, true)).toMatchObject({ isPro: true, hasBilling: false, fromPass: true })
    expect(readSubscription(row, NOW).fromPass).toBe(false)
  })
  it('is not a pass once it has ended, nor beside a subscription', () => {
    expect(readSubscription({ ...row, current_period_end: EARLIER }, NOW, true).fromPass).toBe(false)
    expect(readSubscription({ ...row, stripe_subscription_id: 'sub_1' }, NOW, true).fromPass).toBe(false)
  })
})
