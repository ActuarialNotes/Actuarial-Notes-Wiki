import { describe, expect, it } from 'vitest'
import { parseWeights, toggleWeight, weightTally } from './briefWeights'

describe('briefWeights', () => {
  it('reads only the notes the brief has, and only the two weights', () => {
    expect(parseWeights('{"0":"relevant","1":"maybe","7":"doubtful","2":"doubtful"}', 4)).toEqual({ 0: 'relevant', 2: 'doubtful' })
    expect(parseWeights('not json', 4)).toEqual({})
    expect(parseWeights(null, 4)).toEqual({})
  })

  it('takes a weight off when it is picked again', () => {
    const once = toggleWeight({}, 1, 'relevant')
    expect(once).toEqual({ 1: 'relevant' })
    expect(toggleWeight(once, 1, 'doubtful')).toEqual({ 1: 'doubtful' })
    expect(toggleWeight(once, 1, 'relevant')).toEqual({})
  })

  it('counts what is sorted and what is left', () => {
    expect(weightTally({}, 4)).toBe('4 to sort')
    expect(weightTally({ 0: 'relevant' }, 4)).toBe('1 sorted · 3 to go')
    expect(weightTally({ 0: 'relevant', 1: 'doubtful', 2: 'relevant', 3: 'relevant' }, 4)).toBe('All 4 sorted')
  })
})
