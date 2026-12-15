import { ToolInputError, type ToolSpec } from '../types'
import { UNTOOLS } from './untools'

/** The four kinds of decision, in the order of the figure's cells: top left, top right, bottom left, bottom right. */
export const HARD_CHOICE_KINDS = [
  { name: 'Hard choice', approach: 'Weigh the factors, and test small first if you can', high: true, easy: false },
  { name: 'Big choice', approach: 'Gather the facts and compare them carefully', high: true, easy: true },
  { name: 'Apples and oranges', approach: 'Go with your priorities today', high: false, easy: false },
  { name: 'No-brainer', approach: 'Decide now', high: false, easy: true },
] as const

const scale = (key: string, label: string, symbol: string, description: string, value: number) => ({
  kind: 'number' as const, key, label, symbol, unit: 'count' as const, min: 1, max: 5, step: 1, integer: true, judgment: true, default: value, description,
})

export const hardChoiceModel: ToolSpec = {
  id: 'thinking.hard_choice_model',
  version: '1.0.0',
  name: 'Hard Choice Model',
  area: 'thinking',
  answers: 'What kind of decision is this, and how much care does it deserve?',
  aka: ['untools', 'decision type', 'impact and comparability'],
  fields: [
    scale('impact', 'Impact', 'I', 'How much the outcome matters, from 1 (little) to 5 (a great deal). A judgment.', 4),
    scale('comparability', 'Comparability', 'C', 'How easy the options are to compare, from 1 (they share no measure) to 5 (one number settles it). A judgment.', 2),
  ],
  notation: input => `I = ${input.impact},  C = ${input.comparability}`,
  view: 'none',
  compute: input => {
    const I = Number(input.impact)
    const C = Number(input.comparability)
    if (!Number.isInteger(I) || !Number.isInteger(C)) throw new ToolInputError('impact', 'Both ratings are whole numbers from 1 to 5.')
    // On the midpoint, the careful side: a 3 for impact counts as high, a 3 for comparability as hard.
    const high = I >= 3
    const easy = C >= 4
    const index = HARD_CHOICE_KINDS.findIndex(k => k.high === high && k.easy === easy)
    const kind = HARD_CHOICE_KINDS[index]
    const warnings: string[] = []
    if (I === 3) warnings.push('An impact of 3 is on the line between low and high. It is read as high, so the decision gets the more careful treatment.')
    if (C === 3) warnings.push('A comparability of 3 is on the line between hard and easy. It is read as hard, which asks you to weigh the factors rather than trust one figure.')
    return {
      tiles: [
        { symbol: '◇', label: 'Kind of decision', value: index, unit: 'plain', text: kind.name },
        { symbol: '→', label: 'What to do', value: index, unit: 'plain', text: kind.approach },
      ],
      trace: [
        { label: 'Impact', formula: `${I} of 5: ${high ? 'high (3 or more)' : 'low (below 3)'}`, result: I, unit: 'plain' },
        { label: 'Comparability', formula: `${C} of 5: ${easy ? 'easy to compare (4 or more)' : 'hard to compare (below 4)'}`, result: C, unit: 'plain' },
      ],
      warnings,
      values: { kind: kind.name, approach: kind.approach, high_impact: high, easy_to_compare: easy, quadrant: index },
      summary: `A ${kind.name.toLowerCase()} (impact ${I}, comparability ${C}): ${kind.approach.toLowerCase()}.`,
    }
  },
  method: {
    concepts: ['Decision-Making', 'Decision Analysis', 'Decision Tree', 'Risk-Informed Decision Making (RIDM)'],
    readings: [],
    after: UNTOOLS('hard-choice-model'),
  },
  next: [{ tool: 'thinking.decision_matrix', label: 'Decision Matrix', build: () => ({}) }],
}
