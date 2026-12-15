import { formatValue } from '../format'
import { ToolInputError, type TableRow, type ToolSpec } from '../types'
import { UNTOOLS } from './untools'

const EFFECT = { key: 'effect', label: 'Effect', kind: 'text' as const }
const ORDER = { key: 'order', label: 'Order', kind: 'number' as const, unit: 'count' as const }
const SCORE = { key: 'score', label: 'Good or bad', kind: 'number' as const, unit: 'plain' as const, judgment: true, placeholder: '−5 to 5' }
const CHANCE = { key: 'chance', label: 'Chance', kind: 'number' as const, unit: 'percent' as const, optional: true, judgment: true, placeholder: '100%' }

const ORDINAL = ['1st', '2nd', '3rd', '4th', '5th']

export const secondOrderThinking: ToolSpec = {
  id: 'thinking.second_order_thinking',
  version: '1.0.0',
  name: 'Second-Order Thinking',
  area: 'thinking',
  answers: 'Does a decision still look good once its later consequences are counted?',
  aka: ['untools', 'and then what', 'consequences', 'ripple effects'],
  fields: [
    {
      kind: 'table', key: 'effects', label: 'Consequences', minRows: 1, maxRows: 30,
      description: 'Each consequence of the decision: its order (1 for an immediate effect, 2 for what that leads to, and so on up to 5), how good or bad it is from −5 to 5, and its chance of happening (blank for certain). Scores and chances are judgments.',
      columns: [EFFECT, ORDER, SCORE, CHANCE],
      default: [
        { effect: 'A garden', order: 1, score: 2, chance: null },
        { effect: 'Grow your own herbs and vegetables', order: 2, score: 1, chance: 0.6 },
        { effect: 'More room for the family', order: 1, score: 3, chance: null },
        { effect: 'More rooms to clean', order: 2, score: -1, chance: null },
        { effect: 'More stress from an untidy home', order: 3, score: -2, chance: 0.5 },
        { effect: 'An hour from work', order: 1, score: -1, chance: null },
        { effect: 'Buy a car', order: 2, score: -2, chance: 0.9 },
        { effect: 'Two hours a day in the car', order: 3, score: -3, chance: 0.9 },
      ],
    },
  ],
  notation: () => 'Nₖ = Σ pᵢ · vᵢ over the effects of order k',
  view: 'table',
  grid: 'effects',
  compute: input => {
    const rows = input.effects as TableRow[]
    const out = rows.map(r => {
      const order = Number(r.order)
      if (!Number.isInteger(order) || order < 1 || order > 5) throw new ToolInputError('effects', `"${r.effect}": the order must be a whole number from 1 to 5; got ${r.order}.`)
      const v = Number(r.score)
      if (v < -5 || v > 5) throw new ToolInputError('effects', `"${r.effect}": the score must be from −5 (very bad) to 5 (very good); got ${r.score}.`)
      const p = r.chance == null ? 1 : Number(r.chance)
      if (p < 0 || p > 1) throw new ToolInputError('effects', `"${r.effect}": the chance must be from 0% to 100%.`)
      return { ...r, order, expected: p * v }
    })
    const deepest = Math.max(...out.map(r => r.order))
    const byOrder = Array.from({ length: deepest }, (_, k) => out.filter(r => r.order === k + 1).reduce((s, r) => s + r.expected, 0))
    const first = byOrder[0]
    const all = byOrder.reduce((s, n) => s + n, 0)
    const weight = out.reduce((s, r) => s + Math.abs(r.expected), 0)
    const later = weight > 0 ? out.filter(r => r.order > 1).reduce((s, r) => s + Math.abs(r.expected), 0) / weight : 0
    const warnings: string[] = []
    if (!out.some(r => r.order === 1)) warnings.push('No consequence is of the first order. Start with what the decision does straight away.')
    for (let k = 2; k <= deepest; k++) {
      if (!out.some(r => r.order === k)) warnings.push(`There are effects of order ${deepest} but none of order ${k}. Each later effect follows from one before it.`)
    }
    if (deepest === 1) warnings.push('Every effect is of the first order. Ask "and then what?" of each one.')
    if (first !== 0 && all !== 0 && Math.sign(first) !== Math.sign(all)) {
      warnings.unshift(`The later effects turn the verdict around: ${first > 0 ? 'good' : 'bad'} at first (${formatValue(first, 'plain')}), ${all > 0 ? 'good' : 'bad'} overall (${formatValue(all, 'plain')}).`)
    }
    let running = 0
    const cumulative = byOrder.map(n => (running += n))
    return {
      tiles: [
        { symbol: 'N₁', label: 'First-order net', value: first, unit: 'plain' },
        { symbol: 'N', label: 'Net, every order', value: all, unit: 'plain' },
        { symbol: 'L', label: 'Weight in later orders', value: later, unit: 'percent' },
      ],
      table: {
        columns: [
          EFFECT, ORDER, SCORE, CHANCE,
          { key: 'expected', label: 'Expected', kind: 'number', unit: 'plain', computed: true, formula: '{chance} · {score}' },
        ],
        rows: out,
        footer: { effect: 'Net', order: null, score: null, chance: null, expected: all },
      },
      trace: byOrder.map((n, k) => ({ label: `${ORDINAL[k]} order`, formula: `Σ p·v = ${formatValue(n, 'plain')}; running total ${formatValue(cumulative[k], 'plain')}`, result: n, unit: 'plain' as const })),
      warnings,
      values: { first_order: first, net: all, by_order: byOrder, cumulative, later_share: later, reverses: Math.sign(first) !== Math.sign(all) && first !== 0 && all !== 0 },
      summary: `First-order net ${formatValue(first, 'plain')}; net of every order ${formatValue(all, 'plain')}, ${formatValue(later, 'percent')} of it from later orders.`,
    }
  },
  method: {
    concepts: ['Ripple Effect', 'Stress Testing'],
    readings: [],
    after: UNTOOLS('second-order-thinking'),
  },
}
