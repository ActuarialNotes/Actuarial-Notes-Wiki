import { formatValue } from '../format'
import { ToolInputError, type TableRow, type ToolSpec } from '../types'
import { LEVEL_WORDS, UNTOOLS, rating, riskLevel } from './untools'

const FAILURE = { key: 'failure', label: 'Why it failed', kind: 'text' as const }
const LIKELIHOOD = { key: 'likelihood', label: 'Likelihood', kind: 'number' as const, unit: 'count' as const, judgment: true, placeholder: '1–5' }
const IMPACT = { key: 'impact', label: 'Impact', kind: 'number' as const, unit: 'count' as const, judgment: true, placeholder: '1–5' }
const FIX = { key: 'fix', label: 'What would prevent it', kind: 'text' as const, placeholder: 'a fix' }
const AFTER = { key: 'after', label: 'Likelihood after', kind: 'number' as const, unit: 'count' as const, optional: true, judgment: true, placeholder: 'same' }

export const preMortem: ToolSpec = {
  id: 'thinking.pre_mortem',
  version: '1.0.0',
  name: 'Pre-mortem',
  area: 'thinking',
  answers: 'If the project has failed, which causes matter most, and how much would the fixes take off?',
  aka: ['untools', 'inversion', 'premortem', 'risk register', 'likelihood and impact', 'risk map'],
  fields: [
    {
      kind: 'table', key: 'failures', label: 'Ways it failed', minRows: 1, maxRows: 30,
      description: 'Imagine it is six months on and the project has failed. Each row is one reason why: its likelihood and impact from 1 (very low) to 5 (very high), a fix, and the likelihood once the fix is in place (blank if the fix changes nothing). Every rating is a judgment.',
      columns: [FAILURE, LIKELIHOOD, IMPACT, FIX, AFTER],
      default: [
        { failure: 'The data the new rating plan was fitted to was not representative', likelihood: 3, impact: 4, fix: 'Hold out the latest year and test on it', after: 2 },
        { failure: 'Renewal customers left over large rate changes', likelihood: 4, impact: 3, fix: 'Cap each policy\'s change at 10%', after: 2 },
        { failure: 'The regulator rejected the filing', likelihood: 2, impact: 5, fix: 'Meet the regulator before filing', after: 1 },
        { failure: 'IT could not build the new variables in time', likelihood: 3, impact: 3, fix: '', after: null },
      ],
    },
  ],
  notation: () => 'R = L × I,  R′ = L′ × I',
  view: 'table',
  grid: 'failures',
  compute: input => {
    const rows = input.failures as TableRow[]
    const fail = (msg: string): never => { throw new ToolInputError('failures', msg) }
    const out = rows.map(r => {
      const name = String(r.failure) || 'A row'
      const L = rating(r.likelihood, 'likelihood', name, fail)
      const I = rating(r.impact, 'impact', name, fail)
      const La = r.after == null ? L : rating(r.after, 'likelihood after the fix', name, fail)
      return { failure: name, fix: String(r.fix), after: r.after, score: L * I, level: LEVEL_WORDS[riskLevel(L, I)], residual: La * I, level_after: LEVEL_WORDS[riskLevel(La, I)], L, I, La }
    })
    const ranked = [...out].sort((a, b) => b.score - a.score)
    const before = out.reduce((s, r) => s + r.score, 0)
    const after = out.reduce((s, r) => s + r.residual, 0)
    const cut = before > 0 ? (before - after) / before : 0
    const warnings: string[] = []
    for (const r of out) {
      if (r.La > r.L) warnings.push(`"${r.failure}": the likelihood after the fix is higher than before it.`)
      if (r.I >= 4 && !String(r.fix)) warnings.push(`"${r.failure}" has a high impact and no fix yet.`)
    }
    const top = ranked[0]
    if (top.residual >= 15) warnings.unshift(`"${top.failure}" is still ${top.level_after.toLowerCase()} after its fix (${top.residual} of 25).`)
    if (out.length < 3) warnings.push('A pre-mortem usually finds more than two ways to fail. Ask each person on the team for theirs before you score them.')
    return {
      tiles: [
        { symbol: 'R', label: 'Total risk now', value: before, unit: 'count' },
        { symbol: 'R′', label: 'After the fixes', value: after, unit: 'count' },
        { symbol: 'Δ', label: 'Taken off', value: cut, unit: 'percent' },
      ],
      table: {
        columns: [
          FAILURE, LIKELIHOOD, IMPACT,
          { key: 'score', label: 'Score', kind: 'number', unit: 'count', computed: true, formula: '{likelihood} × {impact}' },
          { key: 'level', label: 'Level', kind: 'text', computed: true },
          FIX, AFTER,
          { key: 'residual', label: 'Score after', kind: 'number', unit: 'count', computed: true, formula: '{after} × {impact}' },
          { key: 'level_after', label: 'Level after', kind: 'text', computed: true },
        ],
        rows: ranked.map(r => ({ failure: r.failure, likelihood: r.L, impact: r.I, score: r.score, level: r.level, fix: r.fix, after: r.after, residual: r.residual, level_after: r.level_after })),
        footer: { failure: 'Total', likelihood: null, impact: null, score: before, level: '', fix: '', after: null, residual: after, level_after: '' },
        highlight: 0,
      },
      trace: ranked.map(r => ({ label: String(r.failure), formula: `${r.L} × ${r.I} → ${r.La} × ${r.I}`, result: r.residual, unit: 'count' as const })),
      warnings,
      values: {
        total: before,
        total_after: after,
        reduction: cut,
        top: top.failure,
        grid: out.map(r => ({ likelihood: r.L, impact: r.I, likelihood_after: r.La })),
      },
      summary: `Total risk ${before} of ${25 * out.length}, ${after} after the fixes (${formatValue(cut, 'percent')} taken off). The biggest: ${top.failure} (${top.score}, ${top.level.toLowerCase()}).`,
    }
  },
  method: {
    concepts: ['Risk Identification', 'Reverse Stress Testing', 'Qualitative Risk Analysis', 'Risk Assessment', 'Cognitive Bias'],
    readings: [],
    after: UNTOOLS('inversion'),
  },
}
