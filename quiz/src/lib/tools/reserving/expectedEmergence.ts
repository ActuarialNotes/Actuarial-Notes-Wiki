import { formatValue } from '../format'
import { ToolInputError, type TableColumn, type TableRow, type ToolSpec } from '../types'
import { ORIGIN_COLUMN } from './chainLadder'

/**
 * Expected Emergence (docs/actuarial-tools.md §4.2): the claims the last
 * review's selections expected between two dates, beside what emerged.
 * Friedland's monitoring test (Chapter 15, Exhibit IV): the unreported claims
 * at the start, times the share of them the pattern reports in the period.
 */

const BASES = [
  { value: 'reported', label: 'Reported claims' },
  { value: 'paid', label: 'Paid claims' },
]

const COLUMNS: TableColumn[] = [
  ORIGIN_COLUMN,
  { key: 'ultimate', label: 'Selected ultimate', kind: 'number', unit: 'money', judgment: true },
  { key: 'start', label: 'Claims at start', kind: 'number', unit: 'money' },
  { key: 'p_start', label: '% at start', kind: 'number', unit: 'percent', judgment: true },
  { key: 'p_end', label: '% at end', kind: 'number', unit: 'percent', judgment: true },
  { key: 'end', label: 'Claims at end', kind: 'number', unit: 'money', optional: true },
]

export const expectedEmergence: ToolSpec = {
  id: 'reserving.expected_emergence',
  version: '1.0.0',
  name: 'Expected Emergence',
  area: 'reserving',
  answers: 'How much should have emerged since the last review?',
  aka: ['actual vs expected', 'A vs E', 'AvE', 'monitoring', 'roll forward', 'emergence'],
  fields: [
    {
      kind: 'choice', key: 'basis', label: 'Claims',
      description: 'Whether the claims and the percentages are reported or paid. The arithmetic is the same; the answer is named by it.',
      options: BASES,
      default: 'reported',
    },
    {
      kind: 'table', key: 'rows', label: 'Origins', minRows: 1, maxRows: 100,
      description: 'Each origin with the ultimate selected at the last review, its claims at the start of the period, the percentage reported (or paid) the pattern gives at its age at the start and at the end (1 / CDF, as a decimal; Development to Ultimate gives both for a period one age long), and optionally its actual claims at the end.',
      columns: COLUMNS,
      default: [
        { origin: '2021', ultimate: 5000, start: 4800, p_start: 0.96, p_end: 0.99, end: 4930 },
        { origin: '2022', ultimate: 5200, start: 4300, p_start: 0.85, p_end: 0.96, end: 4950 },
        { origin: '2023', ultimate: 5500, start: 3000, p_start: 0.55, p_end: 0.85, end: 4500 },
      ],
    },
  ],
  notation: () => 'E = (U − C₀) / (1 − p₀) × (p₁ − p₀)',
  view: 'table',
  grid: 'rows',
  compute: input => {
    const basis = BASES.find(b => b.value === input.basis) ?? BASES[0]
    const noun = basis.value === 'paid' ? 'paid' : 'reported'
    const warnings: string[] = []
    const rows = (input.rows as TableRow[]).map((r, i) => {
      const ultimate = Number(r.ultimate)
      const start = Number(r.start)
      const p0 = Number(r.p_start)
      const p1 = Number(r.p_end)
      for (const [key, p] of [['p_start', p0], ['p_end', p1]] as const) {
        if (p < 0 || p > 2) throw new ToolInputError('rows', `Row ${i + 1} of "rows": "${key}" must be a decimal between 0 and 2 (0.88 or "88%"); got ${p}.`)
      }
      if (p1 < p0) warnings.push(`Origin ${r.origin}: the percentage ${noun} falls over the period, from ${formatValue(p0, 'percent')} to ${formatValue(p1, 'percent')}, so its expected emergence is negative.`)
      const unemerged = ultimate - start
      let expected: number
      if (p0 >= 1) {
        // Nothing is left to emerge at the start: the pattern expects no more.
        expected = 0
        if (unemerged !== 0) warnings.push(`Origin ${r.origin} is ${formatValue(p0, 'percent')} ${noun} at the start, so nothing more is expected, but its ultimate and its claims differ by ${formatValue(unemerged, 'money')}.`)
      } else {
        expected = (unemerged / (1 - p0)) * (p1 - p0)
      }
      const actual = r.end == null ? null : Number(r.end) - start
      return Object.assign({}, r, { expected, actual, difference: actual === null ? null : actual - expected, unemerged })
    })
    const sum = (xs: number[]) => xs.reduce((s, v) => s + v, 0)
    const expected = rows.map(r => r.expected)
    const complete = rows.every(r => r.actual !== null)
    const actual = rows.map(r => r.actual)
    const totalExpected = sum(expected)
    const totalActual = complete ? sum(actual as number[]) : null
    const blank = rows.filter(r => r.actual === null).length
    if (blank && blank < rows.length) warnings.push(`${blank} ${blank === 1 ? 'origin has' : 'origins have'} no claims at the end, so the actual emergence and the difference are not totalled.`)
    return {
      tiles: [
        { symbol: 'E', label: `Expected ${noun} emergence`, value: totalExpected, unit: 'money' },
        ...(totalActual === null ? [] : [
          { symbol: 'A', label: `Actual ${noun} emergence`, value: totalActual, unit: 'money' as const },
          { symbol: 'Δ', label: 'Actual less expected', value: totalActual - totalExpected, unit: 'money' as const },
        ]),
      ],
      table: {
        columns: [
          ...COLUMNS.map(c => ({ ...c, optional: undefined })),
          { key: 'expected', label: 'Expected', kind: 'number', unit: 'money', computed: true, formula: '({ultimate} − {start}) ÷ (1 − {p_start}) × ({p_end} − {p_start})' },
          { key: 'actual', label: 'Actual', kind: 'number', unit: 'money', computed: true, formula: '{end} − {start}' },
          { key: 'difference', label: 'Difference', kind: 'number', unit: 'money', computed: true, formula: '{actual} − {expected}' },
        ],
        rows,
        footer: {
          origin: 'Total',
          ultimate: sum(rows.map(r => Number(r.ultimate))),
          start: sum(rows.map(r => Number(r.start))),
          p_start: null,
          p_end: null,
          end: complete ? sum(rows.map(r => Number(r.end))) : null,
          expected: totalExpected,
          actual: totalActual,
          difference: totalActual === null ? null : totalActual - totalExpected,
        },
      },
      trace: rows.map(r => ({
        label: `Expected, ${r.origin}`,
        formula: Number(r.p_start) >= 1
          ? `${formatValue(Number(r.p_start), 'percent')} at the start, so none`
          : `(${formatValue(Number(r.ultimate), 'money')} − ${formatValue(Number(r.start), 'money')}) ÷ (1 − ${formatValue(Number(r.p_start), 'percent')}) × (${formatValue(Number(r.p_end), 'percent')} − ${formatValue(Number(r.p_start), 'percent')})`,
        result: r.expected,
        unit: 'money' as const,
      })),
      warnings,
      values: {
        expected,
        actual,
        difference: rows.map(r => r.difference),
        total_expected: totalExpected,
        total_actual: totalActual,
        total_difference: totalActual === null ? null : totalActual - totalExpected,
        basis: basis.value,
      },
      summary: totalActual === null
        ? `Expected ${noun} emergence of ${formatValue(totalExpected, 'money')} over ${rows.length} ${rows.length === 1 ? 'origin' : 'origins'}.`
        : `Expected ${noun} emergence of ${formatValue(totalExpected, 'money')} against ${formatValue(totalActual, 'money')} actual: ${formatValue(totalActual - totalExpected, 'money')} more than expected.`,
    }
  },
  method: {
    concepts: ['Actual vs Expected Analysis', 'Roll Forward Analysis'],
    readings: [{ resource: 'Estimating Unpaid Claims Using Basic Techniques (Friedland - 2010)', locator: 'Ch. 15' }],
  },
}
