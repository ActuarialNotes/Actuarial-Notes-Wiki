import { describe, it, expect, vi } from 'vitest'

vi.mock('@/lib/supabase', () => ({ supabase: {} }))
vi.mock('./supabase', () => ({ supabase: {} }))

import { mergeReadConcepts, reconcileReadConcepts, unsyncedReadConcepts } from './readConceptSync'

const m = (name: string, readAt: number) => ({ name, readAt })

describe('read marks across devices', () => {
  it('unions two sets by name, whatever the case, keeping the earlier time', () => {
    expect(mergeReadConcepts([m('Bonds', 5), m('Loans', 2)], [m('bonds', 3), m('Coupon', 9)]))
      .toEqual([m('Loans', 2), m('bonds', 3), m('Coupon', 9)])
  })

  it('sends only what the server lacks', () => {
    expect(unsyncedReadConcepts([m('Bonds', 5), m('Loans', 2)], [m('BONDS', 1)])).toEqual([m('Loans', 2)])
  })

  it('keeps a guest’s marks and the same reader’s at sign-in', () => {
    expect(reconcileReadConcepts([m('Loans', 2)], [m('Bonds', 5)], null, 'u1')).toEqual([m('Loans', 2), m('Bonds', 5)])
    expect(reconcileReadConcepts([m('Loans', 2)], [m('Bonds', 5)], 'u1', 'u1')).toEqual([m('Loans', 2), m('Bonds', 5)])
  })

  it('drops another reader’s marks when the account changes', () => {
    expect(reconcileReadConcepts([m('Loans', 2)], [m('Bonds', 5)], 'u1', 'u2')).toEqual([m('Bonds', 5)])
  })
})
