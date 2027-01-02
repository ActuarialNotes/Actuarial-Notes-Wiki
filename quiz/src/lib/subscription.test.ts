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
  it('reads a pass until something else moves the end', () => {
    const pass = { tier: 'premium', status: 'active', current_period_end: LATER, pass_ends_at: '2027-01-07T12:00:00+00:00', stripe_subscription_id: null }
    expect(readSubscription(pass, NOW)).toMatchObject({ isPro: true, hasPass: true, hasBilling: false })
    expect(readSubscription({ ...pass, current_period_end: '2027-02-07T12:00:00Z' }, NOW).hasPass).toBe(false)
    expect(readSubscription({ ...pass, stripe_subscription_id: 'sub_1' }, NOW).hasPass).toBe(false)
    expect(readSubscription({ ...pass, current_period_end: EARLIER, pass_ends_at: EARLIER }, NOW)).toMatchObject({ isPro: false, hasPass: false })
  })
  it('reads an ended subscription as nothing to manage', () => {
    expect(readSubscription({ tier: 'free', status: 'canceled', current_period_end: EARLIER, stripe_subscription_id: 'sub_1', cancel_at_period_end: true }, NOW))
      .toMatchObject({ isPro: false, hasBilling: false, paymentDue: false, endsAtPeriodEnd: false })
  })
  it('reads an unknown status as inactive', () => {
    expect(readSubscription({ tier: 'premium', status: 'weird', current_period_end: null }, NOW).status).toBe('inactive')
  })
})
