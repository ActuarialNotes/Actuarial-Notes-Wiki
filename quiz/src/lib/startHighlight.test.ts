import { describe, expect, it } from 'vitest'
import type { SessionStep } from './todaySession'
import {
  HIGHLIGHT_HOLD_MS,
  HIGHLIGHT_RUN_MS,
  HIGHLIGHT_STEP_MS,
  highlightOrder,
  highlightStepMs,
  highlightTotalMs,
} from './startHighlight'

const step = (kind: SessionStep['kind'], items: { key: string; concept: string | null; achieved?: boolean }[]): SessionStep => ({
  kind,
  items: items.map(i => ({ key: i.key, concept: i.concept, attempted: false, achieved: i.achieved ?? false })),
  count: items.length,
  of: null,
  attempted: 0,
  achieved: 0,
  finished: false,
})

describe('highlightOrder', () => {
  it('lists the concepts still to test, in the card order', () => {
    const steps = [
      step('fix', [{ key: 'q1', concept: 'Loss Ratio' }, { key: 'q2', concept: null }]),
      step('learn', [{ key: 'Ratemaking', concept: 'Ratemaking' }, { key: 'Exposure Base', concept: 'Exposure Base', achieved: true }]),
      step('review', [{ key: 'Trend', concept: 'Trend' }]),
    ]
    expect(highlightOrder(steps)).toEqual(['fix:q1', 'learn:Ratemaking', 'review:Trend'])
  })
})

describe('pacing', () => {
  it('keeps the full step for a short list', () => {
    expect(highlightStepMs(3)).toBe(HIGHLIGHT_STEP_MS)
    expect(highlightTotalMs(3)).toBe(2 * HIGHLIGHT_STEP_MS + HIGHLIGHT_HOLD_MS)
  })
  it('holds a long list to the run', () => {
    expect((40 - 1) * highlightStepMs(40)).toBeLessThanOrEqual(HIGHLIGHT_RUN_MS)
  })
  it('waits for nothing with nothing to light', () => {
    expect(highlightTotalMs(0)).toBe(0)
  })
})
