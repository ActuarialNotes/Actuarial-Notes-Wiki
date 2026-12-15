import type { TableRow, ToolSpec } from '../types'
import { UNTOOLS, rated } from './untools'

export const ishikawaDiagram: ToolSpec = {
  id: 'thinking.ishikawa_diagram',
  version: '2.0.0',
  name: 'Ishikawa Diagram',
  area: 'thinking',
  answers: 'Which possible cause should be checked first?',
  aka: ['untools', 'fishbone', 'cause and effect', 'root cause analysis'],
  fields: [{
    kind: 'table', key: 'causes', label: 'Possible causes', minRows: 1, maxRows: 40,
    description: 'Each possible cause under its category (People, Methods, Equipment, Materials, Measurement, Environment, or your own), rated 1–5 for how likely it is the root cause.',
    columns: [{ key: 'category', label: 'Category', kind: 'text' }, { key: 'cause', label: 'Cause', kind: 'text' }, rated('likelihood', 'Likelihood')],
    default: [
      { category: 'Methods', cause: 'Case reserving practice changed', likelihood: 4 },
      { category: 'Measurement', cause: 'Payments counted twice', likelihood: 3 },
      { category: 'Environment', cause: 'Repair costs rose', likelihood: 2 },
    ],
  }],
  notation: () => 'check the likeliest first',
  view: 'none',
  compute: input => {
    const rows = [...(input.causes as TableRow[])].sort((a, b) => Number(b.likelihood) - Number(a.likelihood))
    const by: Record<string, number> = {}
    for (const r of rows) by[String(r.category) || 'Other'] = (by[String(r.category) || 'Other'] ?? 0) + Number(r.likelihood)
    return {
      tiles: [{ symbol: '①', label: 'Check first', value: Number(rows[0].likelihood), unit: 'count', text: String(rows[0].cause) }],
      trace: rows.map((r, k) => ({ label: `${k + 1}. ${r.cause}`, formula: String(r.category), result: Number(r.likelihood), unit: 'count' as const })),
      warnings: [],
      values: { first: rows[0].cause, order: rows.map(r => r.cause), by_category: by },
      summary: `Check "${rows[0].cause}" first.`,
    }
  },
  method: { concepts: ['Risk Assessment', 'Data Diagnostic Analysis'], readings: [], after: UNTOOLS('ishikawa-diagram') },
}
