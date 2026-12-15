import { formatValue } from '../format'
import { ToolInputError, type TableRow, type ToolSpec } from '../types'
import { UNTOOLS, rating } from './untools'

/** The six bones Untools suggests for a fishbone; a cause may name any other. */
export const ISHIKAWA_CATEGORIES = ['People', 'Methods', 'Equipment', 'Materials', 'Measurement', 'Environment'] as const

const CATEGORY = { key: 'category', label: 'Category', kind: 'text' as const, placeholder: 'People, Methods…' }
const CAUSE = { key: 'cause', label: 'Possible cause', kind: 'text' as const }
const BELIEF = { key: 'belief', label: 'Chance it is a root cause', kind: 'number' as const, unit: 'percent' as const, judgment: true }
const COST = { key: 'cost', label: 'Effort to test', kind: 'number' as const, unit: 'count' as const, judgment: true, placeholder: '1–5' }

export const ishikawaDiagram: ToolSpec = {
  id: 'thinking.ishikawa_diagram',
  version: '1.0.0',
  name: 'Ishikawa Diagram',
  area: 'thinking',
  answers: 'Of the possible causes of a problem, which should be tested first?',
  aka: ['untools', 'fishbone', 'cause and effect', 'root cause analysis', 'five whys'],
  fields: [
    {
      kind: 'table', key: 'causes', label: 'Possible causes', minRows: 1, maxRows: 40,
      description: 'Each possible cause of the problem under its category (a bone of the fishbone: People, Methods, Equipment, Materials, Measurement, Environment, or your own), with the chance you give it of being a root cause and the effort of testing it from 1 (a quick check) to 5 (a study). Both are judgments.',
      columns: [CATEGORY, CAUSE, BELIEF, COST],
      default: [
        { category: 'Methods', cause: 'Case reserving practice changed', belief: 0.4, cost: 2 },
        { category: 'Measurement', cause: 'The claims system migration counted some payments twice', belief: 0.25, cost: 1 },
        { category: 'People', cause: 'New adjusters set higher case reserves', belief: 0.2, cost: 2 },
        { category: 'Environment', cause: 'Repair costs rose faster than expected', belief: 0.3, cost: 3 },
        { category: 'Materials', cause: 'The data feed lost the closed-claim flag', belief: 0.1, cost: 1 },
      ],
    },
  ],
  notation: () => 'priority = p / e',
  view: 'table',
  grid: 'causes',
  compute: input => {
    const rows = input.causes as TableRow[]
    const fail = (msg: string): never => { throw new ToolInputError('causes', msg) }
    const out = rows.map(r => {
      const name = String(r.cause) || 'A row'
      if (!String(r.cause)) fail('Every row needs a possible cause.')
      const p = Number(r.belief)
      if (!(p >= 0 && p <= 1)) fail(`"${name}": the chance must be from 0% to 100%.`)
      const e = rating(r.cost, 'effort to test', name, fail)
      return { category: String(r.category) || 'Other', cause: name, belief: p, cost: e, priority: p / e }
    })
    const ranked = [...out].sort((a, b) => b.priority - a.priority || b.belief - a.belief)
    const categories = [...new Set(out.map(r => r.category))]
    const empty = ISHIKAWA_CATEGORIES.filter(c => !categories.some(k => k.toLowerCase() === c.toLowerCase()))
    const warnings: string[] = []
    if (empty.length) warnings.push(`No cause under ${empty.join(', ')} yet. Ask "why is this happening?" there before you start testing.`)
    const firstPick = ranked[0]
    const likeliest = [...out].sort((a, b) => b.belief - a.belief)[0]
    if (likeliest !== firstPick) warnings.push(`"${firstPick.cause}" comes first because it is quick to test, though "${likeliest.cause}" is the likelier cause.`)
    if (out.every(r => r.belief < 0.2)) warnings.push('You give every cause less than a 20% chance. The root cause may not be on the diagram yet.')
    const share = categories.map(c => out.filter(r => r.category === c).reduce((s, r) => s + r.belief, 0))
    return {
      tiles: [
        { symbol: '①', label: 'Test first', value: 0, unit: 'plain', text: firstPick.cause },
        { symbol: 'p', label: 'Its chance', value: firstPick.belief, unit: 'percent' },
        { symbol: 'k', label: 'Bones with a cause', value: categories.length, unit: 'count' },
      ],
      table: {
        columns: [
          CATEGORY, CAUSE, BELIEF, COST,
          { key: 'priority', label: 'Priority', kind: 'number', unit: 'factor', computed: true, formula: '{belief} / {cost}' },
          { key: 'rank', label: 'Test order', kind: 'number', unit: 'count', computed: true },
        ],
        rows: ranked.map((r, k) => ({ ...r, rank: k + 1 })),
        highlight: 0,
      },
      trace: ranked.map((r, k) => ({ label: `${k + 1}. ${r.cause}`, formula: `${formatValue(r.belief, 'percent')} / ${r.cost}`, result: r.priority, unit: 'factor' as const })),
      warnings,
      values: {
        first: firstPick.cause,
        order: ranked.map(r => r.cause),
        categories,
        belief_by_category: Object.fromEntries(categories.map((c, k) => [c, share[k]])),
      },
      summary: `Test "${firstPick.cause}" first (${formatValue(firstPick.belief, 'percent')} chance, effort ${firstPick.cost} of 5).`,
    }
  },
  method: {
    concepts: ['Risk Assessment', 'Data Diagnostic Analysis', 'Actual vs Expected Analysis', 'Risk Identification'],
    readings: [],
    after: UNTOOLS('ishikawa-diagram'),
  },
}
