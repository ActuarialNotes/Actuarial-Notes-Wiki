import { describe, expect, it } from 'vitest'
import { normalizeSession, sessionRank } from './examSession'

describe('normalizeSession', () => {
  it('reads the seasons and the FSA courses’ months', () => {
    expect(normalizeSession('spring')).toBe('Spring')
    expect(normalizeSession('Fall')).toBe('Fall')
    expect(normalizeSession('March')).toBe('March')
    expect(normalizeSession('july')).toBe('July')
    expect(normalizeSession('November')).toBe('November')
  })
})

describe('sessionRank', () => {
  it('puts a year’s latest sitting first', () => {
    const order = (['March', 'November', 'July'] as const).slice().sort((a, b) => sessionRank(a) - sessionRank(b))
    expect(order).toEqual(['November', 'July', 'March'])
  })
})
