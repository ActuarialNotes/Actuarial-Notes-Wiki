import { describe, expect, it } from 'vitest'
import { revealAt, revealEnd, revealLine, revealPlan } from './analysisReveal'

describe('revealAt', () => {
  const full = revealPlan(false)
  const quick = revealPlan(true)

  it('opens on reading the map, nothing grown and no rows', () => {
    expect(revealAt(0, 10, full)).toEqual({ step: 'reading', grow: 0, rows: 0, progress: 0 })
  })

  it('measures, growing the squares, then ranks', () => {
    const mid = revealAt((full.measureAt + full.rankAt) / 2, 10, full)
    expect(mid.step).toBe('measuring')
    expect(mid.grow).toBeGreaterThan(0)
    expect(mid.grow).toBeLessThan(1)
    expect(revealAt(full.rankAt, 10, full)).toMatchObject({ step: 'ranking', grow: 1, rows: 0 })
  })

  it('shows the rows one at a time', () => {
    expect(revealAt(full.rowsAt, 10, full).rows).toBe(1)
    expect(revealAt(full.rowsAt + full.rowGap * 3, 10, full).rows).toBe(4)
    expect(revealAt(full.rowsAt + full.rowGap * 50, 10, full).rows).toBe(10)
  })

  it('is done at the end, with every row', () => {
    expect(revealAt(revealEnd(full, 10), 10, full)).toEqual({ step: 'done', grow: 1, rows: 10, progress: 1 })
    expect(revealAt(revealEnd(full, 0), 0, full).step).toBe('done')
  })

  it('skips reading when only the measure changed', () => {
    expect(revealAt(0, 10, quick).step).toBe('measuring')
    expect(revealEnd(quick, 10)).toBeLessThan(revealEnd(full, 10))
  })

  it('never moves backwards', () => {
    let last = revealAt(0, 10, full)
    for (let t = 0; t <= revealEnd(full, 10); t += 16) {
      const f = revealAt(t, 10, full)
      expect(f.grow).toBeGreaterThanOrEqual(last.grow)
      expect(f.rows).toBeGreaterThanOrEqual(last.rows)
      expect(f.progress).toBeGreaterThanOrEqual(last.progress)
      last = f
    }
  })
})

describe('revealLine', () => {
  it('names each step', () => {
    expect(revealLine('reading', 'Torque', 48, 1)).toBe('Reading 48 concepts and 1 link')
    expect(revealLine('measuring', 'Reach efficiency', 0, 0)).toBe('Measuring reach efficiency')
    expect(revealLine('ranking', 'Torque', 0, 0)).toBe('Putting them in order')
    expect(revealLine('done', 'Torque', 0, 0)).toBe('')
  })
})
