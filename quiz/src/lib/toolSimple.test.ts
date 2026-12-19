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
