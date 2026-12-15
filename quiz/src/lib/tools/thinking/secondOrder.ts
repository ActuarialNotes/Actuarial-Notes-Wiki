import type { TableRow, ToolSpec } from '../types'
import { UNTOOLS } from './untools'

export const secondOrderThinking: ToolSpec = {
  id: 'thinking.second_order_thinking',
  version: '2.0.0',
  name: 'Second-Order Thinking',
  area: 'thinking',
  answers: 'Is the decision still good once its later effects count?',
  aka: ['untools', 'and then what', 'consequences', 'ripple effects'],
  fields: [{
    kind: 'table', key: 'effects', label: 'Effects', minRows: 1, maxRows: 30,
    description: 'Each effect of the decision: its order (1 now, 2 what that leads to, and so on) and how good or bad it is, from −5 to 5.',
    columns: [
      { key: 'effect', label: 'Effect', kind: 'text' },
      { key: 'order', label: 'Order', kind: 'number', unit: 'count' },
      { key: 'score', label: 'Good or bad', kind: 'number', unit: 'plain', judgment: true, placeholder: '−5 to 5' },
    ],
    default: [
      { effect: 'A bigger house', order: 1, score: 3 },
      { effect: 'An hour from work', order: 1, score: -1 },
      { effect: 'Buy a car', order: 2, score: -2 },
      { effect: 'Two hours a day driving', order: 3, score: -3 },
    ],
  }],
  notation: () => 'N = Σ v',
  view: 'none',
  compute: input => {
    const rows = input.effects as TableRow[]
    const sum = (f: (r: TableRow) => boolean) => rows.filter(f).reduce((s, r) => s + Number(r.score), 0)
    const first = sum(r => Number(r.order) === 1)
    const net = sum(() => true)
    const deepest = Math.max(...rows.map(r => Number(r.order)))
    const cumulative = Array.from({ length: deepest }, (_, k) => sum(r => Number(r.order) <= k + 1))
    const flips = Math.sign(first) * Math.sign(net) < 0
    return {
      tiles: [
        { symbol: 'N₁', label: 'At first', value: first, unit: 'plain' },
        { symbol: 'N', label: 'In the end', value: net, unit: 'plain' },
      ],
      trace: cumulative.map((n, k) => ({ label: `Through order ${k + 1}`, formula: 'Σ v', result: n, unit: 'plain' as const })),
      warnings: flips ? ['The later effects reverse the verdict.'] : [],
      values: { first_order: first, net, cumulative, reverses: flips },
      summary: `${first} at first, ${net} in the end.`,
    }
  },
  method: { concepts: ['Ripple Effect', 'Stress Testing'], readings: [], after: UNTOOLS('second-order-thinking') },
}
