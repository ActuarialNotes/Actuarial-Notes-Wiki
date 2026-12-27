import { describe, expect, it } from 'vitest'
import { BA_READY, BA_RESET } from '@/lib/calculator/ba2plus'
import { parseKept } from './calculator'

describe('what the calculator remembers', () => {
  it('opens on the BA II Plus for Exam FM and the TI-30XS elsewhere, set up for the keys', () => {
    expect(parseKept(null)).toEqual({ models: { fm: 'ba', other: 'xs' }, settings: BA_READY })
  })

  it('reads back what was kept', () => {
    const kept = { models: { fm: 'xs', other: 'ba' }, settings: BA_RESET }
    expect(parseKept(JSON.stringify(kept))).toEqual(kept)
  })

  it('leaves out what it can’t read', () => {
    expect(parseKept('not json').settings).toEqual(BA_READY)
    expect(parseKept('null').models.fm).toBe('ba')
    expect(parseKept('{"models":{"fm":"hp"},"settings":{"py":0,"dec":12,"bgn":"yes"}}')).toEqual(parseKept(null))
  })
})
