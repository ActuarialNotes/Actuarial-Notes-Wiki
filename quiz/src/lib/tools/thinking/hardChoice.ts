import type { ToolSpec } from '../types'
import { UNTOOLS } from './untools'

/** In the figure's order: top left, top right, bottom left, bottom right. */
export const HARD_CHOICE_KINDS = [
  { name: 'Hard choice', approach: 'Weigh it, test small' },
  { name: 'Big choice', approach: 'Compare carefully' },
  { name: 'Apples and oranges', approach: 'Follow your priorities' },
  { name: 'No-brainer', approach: 'Decide now' },
]

const scale = (key: string, label: string, symbol: string, description: string, value: number) => ({
  kind: 'number' as const, key, label, symbol, unit: 'count' as const, min: 1, max: 5, step: 1, integer: true, judgment: true, default: value, description,
})

export const hardChoiceModel: ToolSpec = {
  id: 'thinking.hard_choice_model',
  version: '2.0.0',
  name: 'Hard Choice Model',
  area: 'thinking',
  answers: 'What kind of decision is this?',
  aka: ['untools', 'decision type', 'impact and comparability'],
  fields: [
    scale('impact', 'Impact', 'I', 'How much the outcome matters, 1 to 5.', 4),
    scale('comparability', 'Comparability', 'C', 'How easy the options are to compare, 1 to 5.', 2),
  ],
  notation: () => 'I ≥ 3: high,  C ≥ 3: easy',
  view: 'none',
  compute: input => {
    const index = (Number(input.impact) >= 3 ? 0 : 2) + (Number(input.comparability) >= 3 ? 1 : 0)
    const k = HARD_CHOICE_KINDS[index]
    return {
      tiles: [
        { symbol: '◇', label: 'Kind', value: index, unit: 'plain', text: k.name },
        { symbol: '→', label: 'So', value: index, unit: 'plain', text: k.approach },
      ],
      trace: [],
      warnings: [],
      values: { kind: k.name, approach: k.approach, quadrant: index },
      summary: `${k.name}: ${k.approach.toLowerCase()}.`,
    }
  },
  method: { concepts: ['Decision-Making', 'Decision Tree'], readings: [], after: UNTOOLS('hard-choice-model') },
  next: [{ tool: 'thinking.decision_matrix', label: 'Decision Matrix', build: () => ({}) }],
}
