import { describe, expect, it } from 'vitest'
import { SCROLL_UP_BAR_FROM, SCROLL_UP_BAR_START, nextScrollUpBar, type ScrollUpBarState } from './scrollUpBar'

const run = (ys: number[], from: ScrollUpBarState = SCROLL_UP_BAR_START) =>
  ys.reduce(nextScrollUpBar, from)

describe('nextScrollUpBar', () => {
  it('stays hidden while scrolling down the page', () => {
    expect(run([50, 200, 400, 800]).shown).toBe(false)
  })

  it('shows on a scroll up once the title is off screen', () => {
    expect(run([400, 800, 760]).shown).toBe(true)
  })

  it('hides again on a scroll down', () => {
    expect(run([800, 700, 760]).shown).toBe(false)
  })

  it('never shows near the top, where the title is on screen', () => {
    expect(run([800, 700, SCROLL_UP_BAR_FROM - 1]).shown).toBe(false)
  })

  it('ignores a jitter of a few pixels', () => {
    const shown = run([800, 700])
    expect(nextScrollUpBar(shown, 703)).toBe(shown)
  })

  it('returns the same state when nothing changed', () => {
    const s = run([800])
    expect(nextScrollUpBar(s, 800)).toBe(s)
  })
})
