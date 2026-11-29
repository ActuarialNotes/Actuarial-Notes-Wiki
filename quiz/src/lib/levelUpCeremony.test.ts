import { describe, it, expect } from 'vitest'
import { readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  GRID, GRID_MD_MAX, HOLD_MS, LONE_TRACE_MS, TRACE_MS, ceremonyCardSize, ceremonyTimeline,
} from './levelUpCeremony'

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

describe('ceremonyTimeline', () => {
  it('is empty for no cards', () => {
    expect(ceremonyTimeline(0)).toEqual({ staggerMs: 0, traceMs: 0, appearAt: [], landAt: [], doneAt: 0 })
  })

  it('gives a lone card the slower trace', () => {
    const t = ceremonyTimeline(1)
    expect(t.traceMs).toBe(LONE_TRACE_MS)
    expect(t.appearAt).toEqual([0])
    expect(t.landAt).toEqual([LONE_TRACE_MS])
    expect(t.doneAt).toBe(LONE_TRACE_MS + HOLD_MS)
  })

  it('lands each card of a grid one trace after it arrives', () => {
    const t = ceremonyTimeline(5)
    t.appearAt.forEach((at, i) => expect(t.landAt[i]).toBe(at + TRACE_MS))
  })

  it('brings the first card in at once and the rest in order', () => {
    const t = ceremonyTimeline(6)
    expect(t.appearAt[0]).toBe(0)
    for (let i = 1; i < t.appearAt.length; i++) expect(t.appearAt[i]).toBeGreaterThan(t.appearAt[i - 1])
  })

  it('never spaces a short run wider than the ripple allows', () => {
    const t = ceremonyTimeline(2)
    expect(t.staggerMs).toBe(GRID.maxStaggerMs)
    expect(t.appearAt).toEqual([0, GRID.maxStaggerMs])
  })

  it('squeezes a long run into the same cascade', () => {
    for (const n of [9, 20, 60]) {
      const t = ceremonyTimeline(n)
      expect(t.appearAt[n - 1]).toBeLessThanOrEqual(GRID.cascadeMs)
      expect(t.doneAt).toBeLessThanOrEqual(GRID.cascadeMs + TRACE_MS + HOLD_MS)
    }
  })
})

describe('ceremonyCardSize', () => {
  it('draws one card large, a short run at md and a long one at sm', () => {
    expect(ceremonyCardSize(1)).toBe('lg')
    expect(ceremonyCardSize(2)).toBe('md')
    expect(ceremonyCardSize(GRID_MD_MAX)).toBe('md')
    expect(ceremonyCardSize(GRID_MD_MAX + 1)).toBe('sm')
  })
})

// The ceremony's timers wait on the trace in CSS; the two have to agree or a
// card lands before its edge has closed.
describe('index.css', () => {
  const css = readFileSync(path.join(SRC, 'index.css'), 'utf-8')

  it('traces a grid card for TRACE_MS on the smear cut', () => {
    const m = css.match(/\.ceremony-trace\s*\{[^}]*animation:\s*ceremony-trace\s+(\d+)ms\s+var\(--paper-ease\)/)
    expect(m && Number(m[1])).toBe(TRACE_MS)
  })

  it('traces a lone card for LONE_TRACE_MS', () => {
    const m = css.match(/\.ceremony-card--lone \.ceremony-trace\s*\{[^}]*animation-duration:\s*(\d+)ms/)
    expect(m && Number(m[1])).toBe(LONE_TRACE_MS)
  })
})
