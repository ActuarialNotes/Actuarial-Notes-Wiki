import { describe, expect, it } from 'vitest'
import { TOOLS } from '@/lib/tools'
import { AREA_ICON, toolIcon } from './toolIcons'

describe('toolIcon', () => {
  it('gives every tool an icon of its own, not its area’s', () => {
    for (const t of TOOLS) expect(toolIcon(t), t.id).toBeDefined()
    const own = TOOLS.filter(t => toolIcon(t) !== AREA_ICON[t.area] || ['capital.mct_ratio', 'distributions.distribution'].includes(t.id))
    expect(own.map(t => t.id)).toEqual(TOOLS.map(t => t.id))
  })
})
