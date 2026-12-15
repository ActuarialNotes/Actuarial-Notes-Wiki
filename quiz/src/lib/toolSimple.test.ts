import { describe, expect, it } from 'vitest'
import { toolById } from '@/lib/tools'
import { figureFor } from '@/lib/toolFigures'
import { runTool } from '@/lib/tools'
import { SIMPLE_TOOLS, isSimpleTool } from './toolSimple'

describe('simple tools', () => {
  it('names real tools, each with no grid and a picture of its answer', () => {
    for (const id of SIMPLE_TOOLS) {
      const spec = toolById(id)
      expect(spec, id).toBeDefined()
      // The simple card draws sliders and choices only: no table, triangle or date input.
      expect(spec!.fields.every(f => f.kind === 'number' || f.kind === 'choice'), id).toBe(true)
      // Its one picture is the answer: a tool with no figure would be a card of sliders.
      expect(figureFor(runTool(spec!, {})), id).not.toBeNull()
    }
  })

  it('leaves every other tool alone', () => {
    expect(isSimpleTool('reserving.chain_ladder')).toBe(false)
    expect(isSimpleTool('distributions.limited_expected_value')).toBe(true)
  })
})

import { niceStep, snapUnit, snapValue } from './toolSimple'

describe('snapping', () => {
  it('picks round steps', () => {
    expect(niceStep(0.75)).toBe(0.5)
    expect(niceStep(0.15)).toBe(0.1)
    expect(niceStep(0.25)).toBe(0.25)
    expect(niceStep(500)).toBe(500)
    expect(niceStep(480)).toBe(250)
  })

  it('snaps each simple tool input to a sensible unit', () => {
    const lev = toolById('distributions.limited_expected_value')!
    const field = (key: string) => lev.fields.find(f => f.key === key) as never
    expect(snapUnit(lev.id, field('u'))).toBe(250)
    expect(snapUnit(lev.id, field('theta'))).toBe(100)
    expect(snapUnit(lev.id, field('alpha'))).toBe(0.5)
    expect(snapUnit(lev.id, field('sigma'))).toBe(0.1)
    const ep = toolById('distributions.expected_payment')!
    expect(snapUnit(ep.id, ep.fields.find(f => f.key === 'deductible') as never)).toBe(250)
    // Every default is already on its unit, so turning snapping on never moves the example.
    for (const spec of [lev, ep]) {
      for (const f of spec.fields) {
        if (f.kind !== 'number') continue
        const u = snapUnit(spec.id, f)
        expect(snapValue(f.default, u, f), `${spec.id} ${f.key}`).toBeCloseTo(f.default, 9)
      }
    }
  })

  it('keeps a snapped value inside the bounds', () => {
    expect(snapValue(1460, 250, { min: 0, max: 1e12 })).toBe(1500)
    expect(snapValue(20, 100, { min: 1e-9, max: 1e12 })).toBe(100)
    expect(snapValue(0.3, 0.5, { min: 1e-6, max: 10 })).toBe(0.5)
    expect(snapValue(0.11, 0.1, { min: 0, max: 1 })).toBe(0.1)
  })
})
