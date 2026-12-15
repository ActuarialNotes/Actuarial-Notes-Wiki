import { describe, expect, it } from 'vitest'
import { runTool, toolById } from '../index'

const run = (id: string, input: unknown = {}) => runTool(toolById(id)!, input)

describe('Thinking tools', () => {
  it('Decision Matrix reproduces Untools\' example: Framer 44, Figma 42, Sketch 37', () => {
    expect(run('thinking.decision_matrix').values.ranking).toEqual([
      { option: 'Framer', total: 44 }, { option: 'Figma', total: 42 }, { option: 'Sketch', total: 37 },
    ])
  })

  it.each([[5, 1, 'Hard choice'], [5, 5, 'Big choice'], [1, 1, 'Apples and oranges'], [1, 5, 'No-brainer']])(
    'Hard Choice Model: impact %i, comparability %i is a %s', (impact, comparability, kind) => {
      expect(run('thinking.hard_choice_model', { impact, comparability }).values.kind).toBe(kind)
    })

  it('Second-Order Thinking finds the later effects reversing the verdict', () => {
    const r = run('thinking.second_order_thinking')
    expect([r.values.first_order, r.values.net, r.values.reverses]).toEqual([2, -3, true])
  })

  it('Pre-mortem ranks by likelihood × impact', () => {
    expect(run('thinking.pre_mortem').values.top).toBe('The model was fitted to unrepresentative data')
  })

  it('Ishikawa Diagram checks the likeliest cause first', () => {
    expect(run('thinking.ishikawa_diagram').values.first).toBe('Case reserving practice changed')
  })

  it.each([['obvious', 'Clear'], ['analysis', 'Complicated'], ['hindsight', 'Complex'], ['never', 'Chaotic']])(
    'Cynefin: %s is %s', (cause, domain) => {
      expect(run('thinking.cynefin_framework', { cause }).values.domain).toBe(domain)
    })
})
