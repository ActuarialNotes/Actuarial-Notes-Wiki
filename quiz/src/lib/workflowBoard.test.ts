import { describe, expect, it } from 'vitest'
import { STEP, overlaps } from './workflowGrid'
import { TEMPLATES, fromTemplate, newWorkflow, type Workflow } from './workflow'
import { boardOf } from './workflowBoard'

const template = (id: string) => boardOf(fromTemplate(TEMPLATES.find(t => t.id === id)!, 'wf', 0))
const place = (b: ReturnType<typeof boardOf>, id: string) => {
  const c = b.cards.find(x => x.id === id)!
  return [c.col / STEP.cols, c.row / STEP.rows]
}

describe('a workflow drawn as a board', () => {
  it('gives each step a column past the furthest it uses, level with it', () => {
    const b = template('reserve-review')
    expect(['n1', 'n2', 'n3', 'n4'].map(id => place(b, id))).toEqual([[0, 0], [1, 0], [2, 0], [2, 1]])
    expect(b.lines.filter(l => l.kind === 'link').map(l => `${l.from}>${l.to}`)).toEqual(['n1>n2', 'n1>n3', 'n2>n3', 'n1>n4', 'n2>n4'])
  })

  it('draws a concept once, in front of the first step that rests on it', () => {
    const b = template('reserve-review')
    expect(place(b, 'concepts:Chain Ladder Method')).toEqual([-1, 0])
    const two: Workflow = { ...newWorkflow('w', 0), steps: ['a', 'b'].map(id => ({ id, kind: 'tool' as const, ref: 'finance.annuity', concepts: ['Annuity'], documents: ['doc'] })) }
    const drawn = boardOf(two, () => 'A guideline')
    expect(drawn.cards.map(c => c.kind)).toEqual(['tool', 'tool', 'concept', 'source'])
    expect(drawn.cards[3].name).toBe('A guideline')
    expect(drawn.lines.filter(l => l.kind === 'informs')).toHaveLength(4)
  })

  it.each(TEMPLATES)('$title: no two cards overlap', t => {
    const { cards } = boardOf(fromTemplate(t, 'wf', 0))
    for (const a of cards) for (const b of cards) if (a !== b) expect(overlaps(a, b), `${a.id} ${b.id}`).toBe(false)
  })
})
