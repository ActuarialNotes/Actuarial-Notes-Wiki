import type { TableRow, ToolSpec } from '../types'
import { UNTOOLS, rated } from './untools'

export const preMortem: ToolSpec = {
  id: 'thinking.pre_mortem',
  version: '2.0.0',
  name: 'Pre-mortem',
  area: 'thinking',
  answers: 'If the project failed, which cause matters most?',
  aka: ['untools', 'inversion', 'premortem', 'risk register', 'likelihood and impact'],
  fields: [{
    kind: 'table', key: 'failures', label: 'Why it failed', minRows: 1, maxRows: 30,
    description: 'Imagine the project has failed. Each reason why, rated 1–5 for likelihood and for impact.',
    columns: [{ key: 'failure', label: 'Why it failed', kind: 'text' }, rated('likelihood', 'Likelihood'), rated('impact', 'Impact')],
    default: [
      { failure: 'The model was fitted to unrepresentative data', likelihood: 3, impact: 4 },
      { failure: 'Customers left over large rate changes', likelihood: 4, impact: 3 },
      { failure: 'The regulator rejected the filing', likelihood: 2, impact: 5 },
    ],
  }],
  notation: () => 'R = L × I',
  view: 'table',
  grid: 'failures',
  compute: input => {
    const rows = (input.failures as TableRow[]).map(r => ({ failure: String(r.failure), likelihood: Number(r.likelihood), impact: Number(r.impact), score: Number(r.likelihood) * Number(r.impact) })).sort((a, b) => b.score - a.score)
    return {
      tiles: [
        { symbol: '!', label: 'Biggest risk', value: rows[0].score, unit: 'count', text: String(rows[0].failure) },
        { symbol: 'R', label: 'Its score of 25', value: rows[0].score, unit: 'count' },
      ],
      table: {
        columns: [{ key: 'failure', label: 'Why it failed', kind: 'text' }, rated('likelihood', 'Likelihood'), rated('impact', 'Impact'), { key: 'score', label: 'Score', kind: 'number', unit: 'count', computed: true, formula: '{likelihood} × {impact}' }],
        rows,
        highlight: 0,
      },
      trace: rows.map(r => ({ label: String(r.failure), formula: `${r.likelihood} × ${r.impact}`, result: r.score, unit: 'count' as const })),
      warnings: [],
      values: { top: rows[0].failure, scores: rows.map(r => ({ failure: r.failure, score: r.score })), grid: rows.map(r => ({ likelihood: Number(r.likelihood), impact: Number(r.impact) })) },
      summary: `Biggest risk: ${rows[0].failure} (${rows[0].score} of 25).`,
    }
  },
  method: { concepts: ['Risk Identification', 'Reverse Stress Testing', 'Risk Assessment'], readings: [], after: UNTOOLS('inversion') },
}
