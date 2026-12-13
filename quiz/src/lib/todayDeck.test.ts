import { describe, expect, it } from 'vitest'
import { gotCount, gotFromRaw, gotToRaw, openingDeck, todayDeckDone, todayDeckFromRaw, todayDeckKey, todayDeckLabel } from './todayDeck'

describe('todayDeckFromRaw', () => {
  const kept = JSON.stringify({
    day: '2026-12-09', choice: 25, minutes: 25, fix: ['q1'],
    learn: ['Force of Interest', 'Nominal Interest Rate'], review: ['Present Value', 'force of interest'],
  })

  it('reads Learn then Review in the session’s order, each concept once', () => {
    expect(todayDeckFromRaw(kept, '2026-12-09')).toEqual({
      learn: ['Force of Interest', 'Nominal Interest Rate'],
      review: ['Present Value'],
    })
  })

  it('is empty for another day, nothing kept, or what cannot be read', () => {
    expect(todayDeckFromRaw(kept, '2026-12-10')).toEqual({ learn: [], review: [] })
    expect(todayDeckFromRaw(null, '2026-12-09')).toEqual({ learn: [], review: [] })
    expect(todayDeckFromRaw('{oops', '2026-12-09')).toEqual({ learn: [], review: [] })
  })
})

describe('Got it today', () => {
  it('round-trips for the same day and is empty on another', () => {
    const raw = gotToRaw(new Set(['present value']), '2026-12-09')
    expect([...gotFromRaw(raw, '2026-12-09')]).toEqual(['present value'])
    expect(gotFromRaw(raw, '2026-12-10').size).toBe(0)
    expect(gotFromRaw('nope', '2026-12-09').size).toBe(0)
  })

  it('counts case-insensitively and is done only when every card is marked', () => {
    const deck = { learn: ['A'], review: ['B'] }
    expect(gotCount(['A', 'B'], new Set(['a']))).toBe(1)
    expect(todayDeckDone(deck, new Set(['a']))).toBe(false)
    expect(todayDeckDone(deck, new Set(['a', 'b']))).toBe(true)
    expect(todayDeckDone({ learn: [], review: [] }, new Set())).toBe(false)
  })

  it('keys by account and exam', () => {
    expect(todayDeckKey('u1', 'FM')).toBe('actuarial_today_deck_v1:u1:FM')
    expect(todayDeckKey(null, 'FM')).toBe('actuarial_today_deck_v1:visitor:FM')
  })
})

describe('openingDeck', () => {
  it('opens on Today while today has cards, unless My deck was asked for', () => {
    expect(openingDeck({ learn: ['A'], review: [] }, false)).toBe('today')
    expect(openingDeck({ learn: [], review: [] }, false)).toBe('mine')
    expect(openingDeck({ learn: ['A'], review: [] }, true)).toBe('mine')
  })
})

describe('todayDeckLabel', () => {
  const deck = { learn: ['A', 'B'], review: ['C'] }
  it('counts the cards marked Got it today', () => {
    expect(todayDeckLabel(deck, new Set())).toBe('Today · 0 of 3')
    expect(todayDeckLabel(deck, new Set(['b']))).toBe('Today · 1 of 3')
  })
  it('says Done once every card is marked, and nothing for an empty day', () => {
    expect(todayDeckLabel(deck, new Set(['a', 'b', 'c']))).toBe('Today · Done')
    expect(todayDeckLabel({ learn: [], review: [] }, new Set())).toBe('Today')
  })
})
