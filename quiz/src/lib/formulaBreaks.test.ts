import { describe, expect, it } from 'vitest'
import { bracketRuns } from './formulaBreaks'

describe('bracketRuns', () => {
  it('finds the pieces a bracket spans', () => {
    // E[X] − | 1 + | P(N = | 0)
    expect(bracketRuns([0, 0, 1, -1])).toEqual([[2, 3]])
    // E[aX + | bY] = | aE[X] + | bE[Y]
    expect(bracketRuns([1, -1, 0, 0])).toEqual([[0, 1]])
  })

  it('takes brackets inside brackets with the outer one', () => {
    // E[(X − | a)(Y − | b)]
    expect(bracketRuns([2, 0, -2])).toEqual([[0, 2]])
  })

  it('leaves a formula with no bracket across its pieces, or one never closed', () => {
    expect(bracketRuns([0, 0, 0])).toEqual([])
    expect(bracketRuns([1, 0])).toEqual([])
    expect(bracketRuns([-1, 0, 1, -1])).toEqual([[2, 3]])
  })
})
