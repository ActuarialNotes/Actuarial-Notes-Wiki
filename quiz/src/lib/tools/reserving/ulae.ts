import { formatValue } from '../format'
import type { TableColumn, TableRow, ToolField, ToolSpec } from '../types'

/**
 * The two paid-ratio ULAE tools (docs/actuarial-tools.md §4.2), as Friedland's
 * Chapter 17 works them. Both take a ratio of paid ULAE to claims from
 * calendar-year history and apply it to the claims still to be handled: all of
 * it to claims not yet opened, and the share still to be spent to claims
 * already open. They differ in the claims the ratio is taken on. The classical
 * technique divides by paid claims; Kittel's divides by the average of paid
 * and reported claims, so a growing book's ULAE is not set against payments
 * that lag it.
 */

const BASES = [
  { value: 'total', label: 'All of the IBNR' },
  { value: 'pure', label: 'Pure IBNR only' },
]

const YEAR: TableColumn = { key: 'year', label: 'Year', kind: 'text' }
const PAID_ULAE: TableColumn = { key: 'paid_ulae', label: 'Paid ULAE', kind: 'number', unit: 'money' }
const PAID: TableColumn = { key: 'paid', label: 'Paid claims', kind: 'number', unit: 'money' }
const REPORTED: TableColumn = { key: 'reported', label: 'Reported claims', kind: 'number', unit: 'money' }

const SCALARS: ToolField[] = [
  {
    kind: 'number', key: 'selected', label: 'Selected ULAE ratio', symbol: 'W', unit: 'percent', judgment: true,
    min: 0, max: 2, sliderMax: 0.3, step: 0.001, default: 0, zeroLabel: 'All years',
    description: 'The ratio of ULAE to claims that the unpaid ULAE is taken at, as a decimal (0.045). 0 uses the ratio of the table\'s totals.',
  },
  {
    kind: 'number', key: 'opening', label: 'Share spent opening a claim', symbol: 's', unit: 'percent', judgment: true,
    min: 0, max: 1, step: 0.05, default: 0.5,
    description: 'The share of a claim\'s ULAE spent when it is opened; the rest is spent closing it. Claims already open take only the rest. The classical assumption is 50%.',
  },
  {
    kind: 'choice', key: 'ibnr_basis', label: 'Not yet opened', options: BASES, default: 'total',
    description: 'Which IBNR stands for claims not yet opened, and so takes the whole ratio: all of it, or only the pure IBNR, with the rest of the IBNR treated as development on open claims.',
  },
  { kind: 'number', key: 'case', label: 'Case outstanding', unit: 'money', min: 0, max: 1e15, sliderMax: 5000, step: 1, default: 2000, description: 'Case outstanding at the valuation date.' },
  { kind: 'number', key: 'ibnr', label: 'IBNR', unit: 'money', min: -1e15, max: 1e15, sliderMin: 0, sliderMax: 5000, step: 1, default: 1000, description: 'The whole IBNR at the valuation date, with development on known claims in it.' },
  {
    kind: 'number', key: 'pure', label: 'Pure IBNR', unit: 'money', min: 0, max: 1e15, sliderMax: 5000, step: 1, default: 200,
    showWhen: { field: 'ibnr_basis', in: ['pure'] },
    description: 'The part of the IBNR that is for claims not yet reported.',
  },
]

function ulaeTool(kittel: boolean): ToolSpec {
  const columns = kittel ? [YEAR, PAID_ULAE, PAID, REPORTED] : [YEAR, PAID_ULAE, PAID]
  const baseLabel = kittel ? 'Average of paid and reported' : 'Paid claims'
  return {
    id: kittel ? 'reserving.ulae_kittel' : 'reserving.ulae_classical',
    version: '1.0.0',
    name: kittel ? 'Kittel ULAE' : 'Classical ULAE',
    area: 'reserving',
    answers: kittel
      ? "What's the unpaid ULAE, from paid ULAE over the average of paid and reported claims?"
      : "What's the unpaid ULAE, from the ratio of paid ULAE to paid claims?",
    aka: kittel
      ? ['unallocated loss adjustment expense', 'Kittel refinement', 'unpaid ULAE', 'adjusting and other']
      : ['unallocated loss adjustment expense', 'paid-to-paid', 'traditional ULAE', 'unpaid ULAE', 'adjusting and other'],
    fields: [
      ...SCALARS,
      {
        kind: 'table', key: 'rows', label: 'Calendar years', minRows: 1, maxRows: 50,
        description: kittel
          ? 'Each calendar year\'s paid ULAE, paid claims and reported claims (the claims the year added to ultimate: its payments plus the change in case outstanding and IBNR).'
          : 'Each calendar year\'s paid ULAE and paid claims.',
        columns,
        default: kittel
          ? [
            { year: '2021', paid_ulae: 40, paid: 800, reported: 1200 },
            { year: '2022', paid_ulae: 46, paid: 900, reported: 1300 },
            { year: '2023', paid_ulae: 52, paid: 1000, reported: 1500 },
          ]
          : [
            { year: '2021', paid_ulae: 40, paid: 800 },
            { year: '2022', paid_ulae: 46, paid: 900 },
            { year: '2023', paid_ulae: 52, paid: 1000 },
          ],
      },
    ],
    notation: () => (kittel ? 'W = ULAE / ½(paid + reported); unpaid = W · [(1 − s) · open + not opened]' : 'W = ULAE / paid; unpaid = W · [(1 − s) · open + not opened]'),
    view: 'table',
    grid: 'rows',
    compute: input => {
      const warnings: string[] = []
      const rows = (input.rows as TableRow[]).map(r => {
        const base = kittel ? (Number(r.paid) + Number(r.reported)) / 2 : Number(r.paid)
        if (base <= 0) warnings.push(`${r.year} has no claims to divide its ULAE by, so its ratio is left blank.`)
        return Object.assign({}, r, kittel ? { base } : {}, { ratio: base > 0 ? Number(r.paid_ulae) / base : null })
      })
      const sum = (key: string) => (input.rows as TableRow[]).reduce((s, r) => s + Number(r[key]), 0)
      const totalBase = kittel ? (sum('paid') + sum('reported')) / 2 : sum('paid')
      const allYears = totalBase > 0 ? sum('paid_ulae') / totalBase : NaN
      const selected = Number(input.selected)
      const ratio = selected > 0 ? selected : allYears
      const opening = Number(input.opening)
      const held = Number(input.case)
      const ibnr = Number(input.ibnr)
      const pureOnly = input.ibnr_basis === 'pure'
      const notOpened = pureOnly ? Number(input.pure) : ibnr
      const open = pureOnly ? held + ibnr - notOpened : held
      if (pureOnly && notOpened > ibnr) warnings.push('The pure IBNR is more than the whole IBNR.')
      const claims = (1 - opening) * open + notOpened
      const unpaid = ratio * claims
      return {
        tiles: [
          { symbol: 'U', label: 'Unpaid ULAE', value: unpaid, unit: 'money' },
          { symbol: 'W', label: selected > 0 ? 'Selected ULAE ratio' : 'ULAE ratio, all years', value: ratio, unit: 'percent' },
        ],
        table: {
          columns: [
            ...columns,
            ...(kittel ? [{ key: 'base', label: baseLabel, kind: 'number' as const, unit: 'money' as const, computed: true, formula: '({paid} + {reported}) ÷ 2' }] : []),
            { key: 'ratio', label: 'ULAE ratio', kind: 'number', unit: 'percent', computed: true, formula: kittel ? '{paid_ulae} ÷ {base}' : '{paid_ulae} ÷ {paid}' },
          ],
          rows,
          footer: {
            year: 'Total',
            paid_ulae: sum('paid_ulae'),
            paid: sum('paid'),
            ...(kittel ? { reported: sum('reported'), base: totalBase } : {}),
            ratio: Number.isNaN(allYears) ? null : allYears,
          },
        },
        trace: [
          { label: 'ULAE ratio, all years', formula: `${formatValue(sum('paid_ulae'), 'money')} ÷ ${formatValue(totalBase, 'money')}`, result: allYears, unit: 'percent' },
          {
            label: 'Claims the ratio applies to',
            formula: `${formatValue(1 - opening, 'percent')} × ${formatValue(open, 'money')} + ${formatValue(notOpened, 'money')}`,
            result: claims,
            unit: 'money',
          },
          { label: 'Unpaid ULAE', formula: `${formatValue(ratio, 'percent')} × ${formatValue(claims, 'money')}`, result: unpaid, unit: 'money' },
        ],
        warnings,
        values: {
          unpaid_ulae: unpaid,
          ratio,
          all_year_ratio: allYears,
          ratios: rows.map(r => r.ratio),
          ...(kittel ? { bases: rows.map(r => (r as { base?: number }).base ?? null), total_base: totalBase } : {}),
          claims,
        },
        summary: `Unpaid ULAE of ${formatValue(unpaid, 'money')}: a ${formatValue(ratio, 'percent')} ratio of ULAE to ${kittel ? 'the average of paid and reported claims' : 'paid claims'}, on ${formatValue(1 - opening, 'percent')} of ${formatValue(open, 'money')} open and all of ${formatValue(notOpened, 'money')} not yet opened.`,
      }
    },
    method: {
      concepts: ['Unallocated Loss Adjustment Expenses ULAE'],
      readings: [{ resource: 'Estimating Unpaid Claims Using Basic Techniques (Friedland - 2010)', locator: 'Ch. 17' }],
    },
  }
}

export const ulaeClassical = ulaeTool(false)
export const ulaeKittel = ulaeTool(true)
