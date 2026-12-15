import type { TableColumn, TableRow, ToolSpec } from '../types'
import { UNTOOLS } from './untools'

const KEYS = ['s1', 's2', 's3', 's4', 's5']

/** Each option's weighted total, highest first. */
export function weightedTotals(factors: TableRow[], options: TableRow[]) {
  return options
    .map(o => ({ option: String(o.option), total: factors.reduce((s, f, j) => s + Number(f.weight) * (Number(o[KEYS[j]]) || 0), 0) }))
    .sort((a, b) => b.total - a.total)
}

export const decisionMatrix: ToolSpec = {
  id: 'thinking.decision_matrix',
  version: '2.0.0',
  name: 'Decision Matrix',
  area: 'thinking',
  answers: 'Which option scores best once each factor is weighted?',
  aka: ['untools', 'weighted scoring', 'multi-criteria decision'],
  fields: [
    {
      kind: 'table', key: 'factors', label: 'Factors', minRows: 1, maxRows: KEYS.length,
      description: 'What the decision turns on, each with a weight. Factor n is scored in each option\'s column n.',
      columns: [{ key: 'factor', label: 'Factor', kind: 'text' }, { key: 'weight', label: 'Weight', kind: 'number', unit: 'plain', judgment: true }],
      default: [{ factor: 'Cost', weight: 5 }, { factor: 'Prototyping', weight: 4 }, { factor: 'Collaboration', weight: 3 }],
    },
    {
      kind: 'table', key: 'options', label: 'Options', minRows: 2, maxRows: 10,
      description: 'Each option, scored 1 to 5 on each factor in order.',
      columns: [{ key: 'option', label: 'Option', kind: 'text' }, ...KEYS.map((key, j): TableColumn => ({ key, label: `${j + 1}`, kind: 'number', unit: 'plain', optional: true, judgment: true }))],
      default: [{ option: 'Sketch', s1: 4, s2: 2, s3: 3 }, { option: 'Figma', s1: 3, s2: 3, s3: 5 }, { option: 'Framer', s1: 3, s2: 5, s3: 3 }],
    },
  ],
  notation: () => 'S = Σ w · s',
  view: 'none',
  compute: input => {
    const ranked = weightedTotals(input.factors as TableRow[], input.options as TableRow[])
    return {
      tiles: [
        { symbol: '★', label: 'Best', value: ranked[0].total, unit: 'plain', text: ranked[0].option },
        { symbol: 'S', label: 'Score', value: ranked[0].total, unit: 'plain' },
      ],
      trace: ranked.map(r => ({ label: r.option, formula: 'Σ w · s', result: r.total, unit: 'plain' as const })),
      warnings: [],
      values: { best: ranked[0].option, ranking: ranked },
      summary: `${ranked[0].option} scores ${ranked[0].total}.`,
    }
  },
  method: { concepts: ['Decision Analysis', 'Decision Tree'], readings: [], after: UNTOOLS('decision-matrix') },
}
