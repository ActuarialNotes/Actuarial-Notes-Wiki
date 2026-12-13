import { describe, expect, it } from 'vitest'
import {
  DEMO_AGES,
  DEMO_SCENES,
  DEMO_TRIANGLE,
  demoSegment,
  demoSelectionRange,
  demoSelections,
  demoUltimateFactor,
  nextDemoStep,
} from './projectDemo'
import { PROJECT_LOOP } from './projectPreview'

describe('projectDemo', () => {
  it('goes round the four steps', () => {
    expect(nextDemoStep(0)).toBe(1)
    expect(nextDemoStep(3)).toBe(0)
  })

  it('fills the progress bar up to the step playing', () => {
    expect([0, 1, 2, 3].map(i => demoSegment(i, 2))).toEqual(['done', 'done', 'current', 'todo'])
  })

  it('has a picture for every step', () => {
    expect(DEMO_SCENES).toHaveLength(PROJECT_LOOP.length)
  })

  it('draws a triangle: each accident year one age shorter than the one before', () => {
    expect(DEMO_TRIANGLE[0].factors).toHaveLength(DEMO_AGES.length)
    DEMO_TRIANGLE.slice(1).forEach((row, i) => {
      expect(row.factors.length).toBe(DEMO_TRIANGLE[i].factors.length - 1)
    })
  })

  it('selects each age’s average, then the tail, and multiplies them to ultimate', () => {
    expect(demoSelections()).toEqual([1.85, 1.22, 1.06, 1.03, 1.02])
    expect(demoUltimateFactor()).toBe(2.51)
  })

  it('names the cells the selections are in', () => {
    expect(demoSelectionRange()).toBe('B6:F6')
  })
})
