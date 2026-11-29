import { describe, expect, it } from 'vitest'
import { readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { SMEAR_CUT, SMEAR_FROM, SMEAR_LINEAR, SMEAR_TO, cubicBezier, smearAt, smearLinear } from './motion'

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

describe('cubicBezier', () => {
  it('matches the straight line for a linear curve', () => {
    for (const x of [0, 0.25, 0.5, 0.9, 1]) expect(cubicBezier([0, 0, 1, 1], x)).toBeCloseTo(x, 5)
  })
})

describe('smearAt', () => {
  it('starts at rest and ends in place', () => {
    expect(smearAt(0)).toBe(0)
    expect(smearAt(-1)).toBe(0)
    expect(smearAt(1)).toBe(1)
    expect(smearAt(2)).toBe(1)
  })
  it('only ever moves forward, and never overshoots', () => {
    let last = 0
    for (let t = 0; t <= 1.0001; t += 0.01) {
      const p = smearAt(t)
      expect(p).toBeGreaterThanOrEqual(last)
      expect(p).toBeLessThanOrEqual(1)
      last = p
    }
  })
  it('skips the middle of the journey in one jump at the cut', () => {
    expect(smearAt(SMEAR_CUT - 1e-6)).toBeCloseTo(SMEAR_FROM, 3)
    expect(smearAt(SMEAR_CUT)).toBeCloseTo(SMEAR_TO, 6)
    // Nothing is ever drawn between the two.
    for (let t = 0; t <= 1; t += 0.001) {
      const p = smearAt(t)
      expect(p > SMEAR_FROM + 1e-6 && p < SMEAR_TO - 1e-6).toBe(false)
    }
  })
})

describe('smearLinear', () => {
  it('draws the cut as two points at the same time', () => {
    expect(SMEAR_LINEAR).toContain(`${SMEAR_FROM} ${SMEAR_CUT * 100}%, ${SMEAR_TO} ${SMEAR_CUT * 100}%`)
    expect(SMEAR_LINEAR.startsWith('linear(0, ')).toBe(true)
    expect(SMEAR_LINEAR.endsWith(', 1)')).toBe(true)
  })
  it('is sampled from smearAt', () => {
    const points = smearLinear().slice('linear('.length, -1).split(', ').slice(1, -1)
    for (const point of points) {
      const [value, at] = point.split(' ')
      const t = parseFloat(at) / 100
      // The point after the cut is the far side of the jump.
      const expected = t === SMEAR_CUT && Number(value) === SMEAR_FROM ? SMEAR_FROM : smearAt(t)
      expect(Number(value)).toBeCloseTo(expected, 2)
    }
  })
  it('is the curve index.css holds as --paper-ease', () => {
    const css = readFileSync(path.join(SRC, 'index.css'), 'utf-8')
    expect(css).toContain(`--paper-ease: ${SMEAR_LINEAR};`)
  })
})
