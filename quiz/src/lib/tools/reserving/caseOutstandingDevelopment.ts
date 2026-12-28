import { formatValue } from '../format'
import { ToolInputError, type TableColumn, type TableRow, type ToolSpec, type Triangle } from '../types'
import { intervalLabel } from './ageToAge'
import { ORIGIN_COLUMN } from './chainLadder'

/**
 * Case Outstanding Development (docs/actuarial-tools.md §4.2): Wiser's method
 * as Friedland's Chapter 12 works it (Approach #1). Two ratios are read off the
 * triangles at each age, both over the case outstanding a year earlier: the
 * claims paid in the year, and the case outstanding left at its end. The
 * selected ratios run each origin's case outstanding off to the last age,
 * paying as they go, and the last case outstanding is paid at the ratio to
 * ultimate.
 */

const ROUNDING = [
  { value: 'none', label: 'Unrounded' },
  { value: 'three', label: '3 decimals' },
]

const example = (values: (number | null)[][]): Triangle => ({ origins: ['2021', '2022', '2023'], ages: [12, 24, 36], values })

const COLUMNS: (TableColumn & { computed?: boolean })[] = [
  ORIGIN_COLUMN,
  { key: 'paid', label: 'Paid', kind: 'number', unit: 'money' },
  { key: 'case', label: 'Case outstanding', kind: 'number', unit: 'money' },
  { key: 'ultimate', label: 'Ultimate', kind: 'number', unit: 'money', computed: true },
  { key: 'ibnr', label: 'IBNR', kind: 'number', unit: 'money', computed: true, formula: '{ultimate} − {paid} − {case}' },
  { key: 'unpaid', label: 'Unpaid', kind: 'number', unit: 'money', computed: true, formula: '{ultimate} − {paid}' },
]

/** Each origin's values up to its latest, refusing a gap or a shape the other triangle doesn't share. */
function filled(tri: Triangle, field: string, like?: Triangle): number[][] {
  if (like && (tri.values.length !== like.values.length || tri.ages.length !== like.ages.length)) {
    throw new ToolInputError(field, `The two triangles must be the same shape: ${like.values.length} origins by ${like.ages.length} ages, and ${tri.values.length} by ${tri.ages.length}.`)
  }
  return tri.values.map((row, i) => {
    const n = row.findIndex(v => v === null)
    const known = n < 0 ? row : row.slice(0, n)
    if (!known.length) throw new ToolInputError(field, `Origin ${tri.origins[i]} has no value at ${tri.ages[0]}.`)
    if (row.slice(known.length).some(v => v !== null)) throw new ToolInputError(field, `Origin ${tri.origins[i]} has a blank before its latest value.`)
    if (like && like.values[i].filter(v => v !== null).length !== known.length) {
      throw new ToolInputError(field, `Origin ${tri.origins[i]} reaches a different age in the two triangles.`)
    }
    return known as number[]
  })
}

export const caseOutstandingDevelopment: ToolSpec = {
  id: 'reserving.case_outstanding_development',
  version: '1.0.0',
  name: 'Case Outstanding Development',
  area: 'reserving',
  answers: "What's the ultimate from how case outstanding has been paid and run off?",
  aka: ['case reserve development', 'Wiser', 'case O/S', 'reserve development method'],
  fields: [
    {
      kind: 'number', key: 'latest', label: 'Latest years', symbol: 'n', unit: 'count', integer: true, judgment: true,
      min: 0, max: 100, sliderMax: 10, step: 1, default: 0, zeroLabel: 'All',
      description: 'Each ratio is the simple average over the latest n origins at its age. 0 averages every origin.',
    },
    {
      kind: 'number', key: 'to_ultimate', label: 'Paid ratio to ultimate', symbol: 'T', unit: 'factor', judgment: true,
      min: 0, max: 10, sliderMax: 2, step: 0.01, default: 1,
      description: 'What will be paid after the last age, as a ratio to the case outstanding at the last age. 1 pays that case outstanding exactly; Friedland\'s example selects 1.10. No case outstanding is left after it.',
    },
    {
      kind: 'choice', key: 'rounding', label: 'Ratios', options: ROUNDING, default: 'none',
      description: 'Whether each selected ratio is rounded to three decimals before it is used, as Friedland\'s exhibits do (Estimating Unpaid Claims Using Basic Techniques, Chapter 12). Unrounded carries full precision.',
    },
    {
      kind: 'triangle', key: 'case', label: 'Case outstanding',
      description: 'Case outstanding at each evaluation: origins down, ages in months across, null below the diagonal.',
      default: example([[600, 300, 120], [650, 340, null], [700, null, null]]),
    },
    {
      kind: 'triangle', key: 'paid', label: 'Cumulative paid',
      description: 'Cumulative paid claims, of the same shape as the case outstanding.',
      default: example([[400, 800, 1000], [420, 850, null], [450, null, null]]),
    },
  ],
  notation: () => 'Paidⱼ = pⱼ · Caseⱼ₋₁, Caseⱼ = cⱼ · Caseⱼ₋₁',
  view: 'table',
  compute: input => {
    const caseTri = input.case as Triangle
    const paidTri = input.paid as Triangle
    const latest = Number(input.latest)
    const toUltimate = Number(input.to_ultimate)
    const cases = filled(caseTri, 'case')
    const paids = filled(paidTri, 'paid', caseTri)
    const ages = caseTri.ages
    const warnings: string[] = []
    const round = (v: number) => (input.rounding === 'three' ? Math.round(v * 1000) / 1000 : v)

    // The two ratios at each age after the first, over the case outstanding a year earlier.
    const intervals = ages.slice(1).map((age, k) => ({ j: k + 1, label: intervalLabel(ages[k], age) }))
    const select = (ratio: (i: number, j: number) => number) => intervals.map(({ j, label }) => {
      const seen: number[] = []
      cases.forEach((row, i) => {
        if (row.length > j && row[j - 1] !== 0) seen.push(ratio(i, j))
      })
      const used = latest > 0 ? seen.slice(-latest) : seen
      if (!used.length) throw new ToolInputError('case', `No origin has case outstanding at both ${ages[j - 1]} and ${ages[j]}, so there is no ${label} ratio to average.`)
      if (used.length === 1 && cases.length > 2) warnings.push(`The ${label} ratios rest on one origin.`)
      return round(used.reduce((s, v) => s + v, 0) / used.length)
    })
    const paidRatios = select((i, j) => (paids[i][j] - paids[i][j - 1]) / cases[i][j - 1])
    const caseRatios = select((i, j) => cases[i][j] / cases[i][j - 1])

    const rows = caseTri.origins.map((origin, i) => {
      const paid = paids[i][paids[i].length - 1]
      const held = cases[i][cases[i].length - 1]
      let running = held
      let ultimate = paid
      for (let j = cases[i].length; j < ages.length; j++) {
        ultimate += paidRatios[j - 1] * running
        running *= caseRatios[j - 1]
      }
      const last = running
      ultimate += toUltimate * last
      return { origin, paid, case: held, ultimate, ibnr: ultimate - paid - held, unpaid: ultimate - paid, last }
    })
    const sum = (key: 'paid' | 'case' | 'ultimate' | 'ibnr' | 'unpaid') => rows.reduce((s, r) => s + r[key], 0)
    const total = { paid: sum('paid'), case: sum('case'), ultimate: sum('ultimate'), ibnr: sum('ibnr'), unpaid: sum('unpaid') }
    if (rows.some(r => r.ibnr < 0)) warnings.push('An origin\'s ultimate is below its paid claims and case outstanding, so its IBNR is negative.')
    const averaged = latest > 0 ? `the latest ${latest}` : 'all years'
    const tableRows: TableRow[] = rows.map(({ last: _last, ...r }) => r)
    return {
      tiles: [
        { symbol: 'U', label: 'Ultimate', value: total.ultimate, unit: 'money' },
        { symbol: 'IBNR', label: 'IBNR', value: total.ibnr, unit: 'money' },
        { symbol: 'Unpaid', label: 'Unpaid claims', value: total.unpaid, unit: 'money' },
      ],
      table: { columns: COLUMNS, rows: tableRows, footer: { origin: 'Total', ...total } },
      trace: [
        ...intervals.flatMap(({ label }, k) => [
          { label: `Paid in ${label}, over case at the start`, formula: `simple average, ${averaged}`, result: paidRatios[k], unit: 'factor' as const },
          { label: `Case left after ${label}, over case at the start`, formula: `simple average, ${averaged}`, result: caseRatios[k], unit: 'factor' as const },
        ]),
        ...rows.map(r => ({
          label: `Ultimate, ${r.origin}`,
          formula: `${formatValue(r.paid, 'money')} paid + payments to ${ages[ages.length - 1]} + ${formatValue(toUltimate, 'factor')} × ${formatValue(r.last, 'money')}`,
          result: r.ultimate,
          unit: 'money' as const,
        })),
      ],
      warnings,
      values: {
        intervals: intervals.map(i => i.label),
        paid_ratios: paidRatios,
        case_ratios: caseRatios,
        ultimate: rows.map(r => r.ultimate),
        ibnr: rows.map(r => r.ibnr),
        unpaid: rows.map(r => r.unpaid),
        total_ultimate: total.ultimate,
        total_ibnr: total.ibnr,
        total_unpaid: total.unpaid,
      },
      summary: `Ultimate claims of ${formatValue(total.ultimate, 'money')} by case outstanding development (ratios averaged over ${averaged}), leaving IBNR of ${formatValue(total.ibnr, 'money')} and ${formatValue(total.unpaid, 'money')} unpaid.`,
    }
  },
  method: {
    concepts: ['Case Outstanding Development Method', 'Case Reserves'],
    readings: [{ resource: 'Estimating Unpaid Claims Using Basic Techniques (Friedland - 2010)', locator: 'Ch. 12' }],
  },
}
