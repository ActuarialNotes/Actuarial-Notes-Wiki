import { describe, expect, it } from 'vitest'
import { LOADING_HEARD_MS, isWait, waitStep, type Wait } from '@/lib/loadingSound'

describe('isWait', () => {
  it('hears the loading mark and a spinner on its own', () => {
    expect(isWait({ classes: 'loading-mark flex', inControl: false })).toBe(true)
    expect(isWait({ classes: 'lucide lucide-loader-circle h-4 w-4 animate-spin', inControl: false })).toBe(true)
  })

  it('leaves a spinner inside a control to the control', () => {
    expect(isWait({ classes: 'h-4 w-4 animate-spin', inControl: true })).toBe(false)
  })

  it('takes an explicit opt-in or opt-out over the class', () => {
    expect(isWait({ explicit: 'none', classes: 'loading-mark', inControl: false })).toBe(false)
    expect(isWait({ explicit: 'none', classes: 'animate-spin', inControl: false })).toBe(false)
    expect(isWait({ explicit: 'wait', classes: '', inControl: true })).toBe(true)
  })

  it('ignores anything else', () => {
    expect(isWait({ classes: 'animate-spinner-ish loading-marker', inControl: false })).toBe(false)
  })
})

describe('waitStep', () => {
  const at = (since: number, heard = false, path = '/a'): Wait => ({ since, path, heard })

  it('starts a wait silently', () => {
    expect(waitStep(null, true, 1000, '/a', true)).toEqual({ wait: at(1000), cue: null })
  })

  it('is heard once the mark shows, and only once', () => {
    expect(waitStep(at(1000), true, 1000 + LOADING_HEARD_MS - 1, '/a', true).cue).toBeNull()
    const shown = waitStep(at(1000), true, 1000 + LOADING_HEARD_MS, '/a', true)
    expect(shown).toEqual({ wait: at(1000, true), cue: 'loading' })
    expect(waitStep(shown.wait, true, 5000, '/a', true).cue).toBeNull()
  })

  it('answers a heard wait when it ends', () => {
    expect(waitStep(at(1000, true), false, 2000, '/a', true)).toEqual({ wait: null, cue: 'loaded' })
  })

  it('ends a wait too short to show in silence', () => {
    expect(waitStep(at(1000), false, 1100, '/a', true)).toEqual({ wait: null, cue: null })
  })

  it('stays quiet when it may not play, and then answers nothing', () => {
    const muted = waitStep(at(1000), true, 2000, '/a', false)
    expect(muted.cue).toBeNull()
    expect(waitStep(muted.wait, false, 3000, '/a', true).cue).toBeNull()
  })

  it('ends a wait the reader left in silence, and starts a new one on the new page', () => {
    expect(waitStep(at(1000, true), false, 2000, '/b', true).cue).toBeNull()
    expect(waitStep(at(1000, true), true, 2000, '/b', true)).toEqual({ wait: at(2000, false, '/b'), cue: null })
  })
})
