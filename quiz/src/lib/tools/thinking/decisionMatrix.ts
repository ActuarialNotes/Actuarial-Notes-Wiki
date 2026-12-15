import { formatValue } from '../format'
import { ToolInputError, type TableColumn, type TableRow, type ToolSpec } from '../types'
import { UNTOOLS } from './untools'

const MAX_FACTORS = 6
const SCORE_KEYS = Array.from({ length: MAX_FACTORS }, (_, j) => `s${j + 1}`)

const FACTOR = { key: 'factor', label: 'Factor', kind: 'text' as const }
const WEIGHT = { key: 'weight', label: 'Weight', kind: 'number' as const, unit: 'plain' as const, judgment: true }
const OPTION = { key: 'option', label: 'Option', kind: 'text' as const }
const SCORES: TableColumn[] = SCORE_KEYS.map((key, j) => ({
  key, label: `Score ${j + 1}`, kind: 'number', unit: 'plain', optional: true, judgment: true, placeholder: j === 0 ? 'score' : undefined,
}))

interface Ranked { option: string; total: number; scores: number[]; parts: number[] }

/**
 * The weighted totals, highest first. Exported for the test that holds the
 * tool to Untools' own example (Sketch 37, Figma 42, Framer 44).
 */
export function weightedTotals(factors: TableRow[], options: TableRow[]): Ranked[] {
  return options
    .map(o => {
      const scores = factors.map((_, j) => Number(o[SCORE_KEYS[j]]) || 0)
      const parts = factors.map((f, j) => Number(f.weight) * scores[j])
      return { option: String(o.option), total: parts.reduce((s, p) => s + p, 0), scores, parts }
    })
    .sort((a, b) => b.total - a.total)
}

export const decisionMatrix: ToolSpec = {
  id: 'thinking.decision_matrix',
  version: '1.0.0',
  name: 'Decision Matrix',
  area: 'thinking',
  answers: 'Which option scores best once each factor is weighted, and how close is the call?',
  aka: ['untools', 'weighted scoring', 'Pugh matrix', 'multi-criteria decision'],
  fields: [
    {
      kind: 'table', key: 'factors', label: 'Factors', minRows: 1, maxRows: MAX_FACTORS,
      description: 'The factors the decision turns on, in order, each with its weight (a judgment: how much it matters). Row n is scored in each option\'s "Score n" column.',
      columns: [FACTOR, WEIGHT],
      default: [
        { factor: 'Cost', weight: 5 },
        { factor: 'Prototyping', weight: 4 },
        { factor: 'Collaboration', weight: 3 },
      ],
    },
    {
      kind: 'table', key: 'options', label: 'Options', minRows: 2, maxRows: 10,
      description: 'Each option with its score on each factor, Score 1 for the first factor and so on (a judgment, from 1 for worst to the top of the scale for best). A blank counts as 0 and is named in a warning.',
      columns: [OPTION, ...SCORES],
      default: [
        { option: 'Sketch', s1: 4, s2: 2, s3: 3 },
        { option: 'Figma', s1: 3, s2: 3, s3: 5 },
        { option: 'Framer', s1: 3, s2: 5, s3: 3 },
      ],
    },
    {
      kind: 'number', key: 'top', label: 'Top of the scale', symbol: 'smax', unit: 'count', min: 1, max: 100, step: 1, integer: true, default: 5,
      description: 'The best score an option can get on a factor (Untools scores 1 to 5).',
    },
  ],
  notation: () => 'S = Σ wⱼ · sⱼ',
  view: 'table',
  resultLabel: 'Weighted scores',
  compute: input => {
    const factors = input.factors as TableRow[]
    const options = input.options as TableRow[]
    const top = Number(input.top)
    factors.forEach(f => {
      if (!String(f.factor)) throw new ToolInputError('factors', 'Every factor needs a name.')
      if (!(Number(f.weight) >= 0)) throw new ToolInputError('factors', `"${f.factor}" needs a weight of 0 or more.`)
    })
    const warnings: string[] = []
    for (const o of options) {
      if (!String(o.option)) throw new ToolInputError('options', 'Every option needs a name.')
      factors.forEach((f, j) => {
        const s = o[SCORE_KEYS[j]]
        if (s == null) warnings.push(`${o.option} has no score for ${f.factor}, so it counts as 0.`)
        else if (Number(s) < 0 || Number(s) > top) throw new ToolInputError('options', `"${o.option}": the score for ${f.factor} must be from 0 to ${top}; got ${s}.`)
      })
      SCORE_KEYS.slice(factors.length).forEach((k, j) => {
        if (o[k] != null) warnings.push(`${o.option} has a Score ${factors.length + j + 1} but there is no factor ${factors.length + j + 1}, so it is left out.`)
      })
    }
    const ranked = weightedTotals(factors, options)
    const [best, second] = ranked
    const lead = best.total - second.total
    const weights = factors.map(f => Number(f.weight))
    const heaviest = Math.max(...weights)
    const heavy = factors[weights.indexOf(heaviest)]
    // How far one score on the heaviest factor must move for the runner-up to catch up.
    const flip = heaviest > 0 ? lead / heaviest : Infinity
    if (lead === 0) warnings.unshift(`${best.option} and ${second.option} tie at ${formatValue(best.total, 'plain')}. The matrix can't choose between them.`)
    else if (flip <= 1) warnings.unshift(`A change of ${formatValue(flip, 'plain')} point${flip === 1 ? '' : 's'} in one score on ${heavy.factor} would put ${second.option} level with ${best.option}. The call is close: check that score before relying on it.`)
    const possible = top * weights.reduce((s, w) => s + w, 0)
    const columns: (TableColumn & { computed?: boolean })[] = [
      OPTION,
      ...factors.map((f, j) => ({ key: `w${j + 1}`, label: `${f.factor} ×${formatValue(Number(f.weight), 'plain')}`, kind: 'number' as const, unit: 'plain' as const, computed: true })),
      { key: 'total', label: 'Total', kind: 'number', unit: 'plain', computed: true, formula: 'Σ weight × score' },
      { key: 'share', label: 'Of best possible', kind: 'number', unit: 'percent', computed: true },
      { key: 'rank', label: 'Rank', kind: 'number', unit: 'count', computed: true },
    ]
    const rows: TableRow[] = ranked.map((r, k) => ({
      option: r.option,
      ...Object.fromEntries(r.parts.map((p, j) => [`w${j + 1}`, p])),
      total: r.total,
      share: possible > 0 ? r.total / possible : 0,
      rank: k + 1,
    }))
    return {
      tiles: [
        { symbol: '★', label: 'Best option', value: 0, unit: 'plain', text: lead === 0 ? `${best.option} or ${second.option}` : best.option },
        { symbol: 'S', label: 'Its score', value: best.total, unit: 'plain' },
        { symbol: 'Δ', label: `Lead over ${second.option}`, value: lead, unit: 'plain' },
      ],
      table: { columns, rows, highlight: 0 },
      trace: ranked.map(r => ({
        label: r.option,
        formula: factors.map((f, j) => `${formatValue(Number(f.weight), 'plain')}×${formatValue(r.scores[j], 'plain')}`).join(' + '),
        result: r.total,
        unit: 'plain' as const,
      })),
      warnings,
      values: {
        best: best.option,
        best_score: best.total,
        runner_up: second.option,
        lead,
        points_to_flip: flip,
        ranking: ranked.map(r => ({ option: r.option, total: r.total })),
      },
      summary: lead === 0
        ? `${best.option} and ${second.option} tie at ${formatValue(best.total, 'plain')}.`
        : `${best.option} scores ${formatValue(best.total, 'plain')}, ${formatValue(lead, 'plain')} ahead of ${second.option}.`,
    }
  },
  method: {
    concepts: ['Decision Analysis', 'Decision Tree', 'Decision-Making', 'Risk-Informed Decision Making (RIDM)'],
    readings: [],
    after: UNTOOLS('decision-matrix'),
  },
}
