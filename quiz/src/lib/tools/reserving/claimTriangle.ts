import { isoDate, parseDate, type DateParts } from '../dates'
import { formatValue } from '../format'
import { ToolInputError, type NumberUnit, type TableColumn, type TableRow, type ToolSpec, type Triangle } from '../types'

/**
 * Triangle from Claim Listing (docs/actuarial-tools.md §4.1): a claim system's
 * rows, one per claim and evaluation, summed into one development triangle the
 * way Friedland builds his in Chapter 5. Cells are only ever added up; the
 * checks on the listing are warnings, since what to do about one is the
 * reader's call.
 */

const MEASURES = [
  { value: 'paid', label: 'Paid claims', unit: 'money' as NumberUnit },
  { value: 'case', label: 'Case outstanding', unit: 'money' as NumberUnit },
  { value: 'reported', label: 'Reported claims', unit: 'money' as NumberUnit },
  { value: 'count', label: 'Reported claim counts', unit: 'count' as NumberUnit },
]

const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate()
/** A date as one number that sorts by day. */
const ordinal = (d: DateParts) => d.y * 10000 + d.m * 100 + d.d

interface Entry {
  /** The row's place in the listing, which settles two rows on one date. */
  index: number
  date: number
  paid: number
  case: number | null
}

interface Claim {
  id: string
  accident: DateParts
  /** When the claim is first in the triangle: its report date, or its first row's date. */
  reported: number
  entries: Entry[]
}

export const claimTriangle: ToolSpec = {
  id: 'reserving.claim_triangle',
  version: '1.0.0',
  name: 'Triangle from Claim Listing',
  area: 'reserving',
  answers: 'What triangle does this claim listing make?',
  aka: ['claim listing', 'loss run', 'transactions', 'build a triangle', 'claims data'],
  fields: [
    {
      kind: 'choice', key: 'measure', label: 'Triangle',
      description: 'Which triangle to build: cumulative paid claims, case outstanding, reported claims (paid plus case outstanding), or reported claim counts.',
      options: MEASURES.map(({ value, label }) => ({ value, label })),
      default: 'paid',
    },
    {
      kind: 'date', key: 'valuation', label: 'Valuation date',
      description: 'The date of the latest diagonal. Each earlier diagonal is the same day one year before, and an age is the months from the start of the accident year to the diagonal.',
      default: '2023-12-31',
    },
    {
      kind: 'table', key: 'rows', label: 'Claim listing', minRows: 1, maxRows: 5000,
      description: 'One row for each claim at each date it was evaluated or paid: the claim, its accident date, its report date (optional), the row\'s date, the amount paid since the claim\'s previous row, and the case outstanding at the row\'s date (blank keeps the previous row\'s). Dates are "2023-12-31" or "12/31/2023".',
      columns: [
        { key: 'claim', label: 'Claim', kind: 'text' },
        { key: 'accident', label: 'Accident', kind: 'text' },
        { key: 'report', label: 'Reported', kind: 'text', optional: true },
        { key: 'date', label: 'Date', kind: 'text' },
        { key: 'paid', label: 'Paid', kind: 'number', unit: 'money', optional: true },
        { key: 'case', label: 'Case', kind: 'number', unit: 'money', optional: true },
      ],
      default: [
        { claim: '1', accident: '2021-02-10', report: '2021-03-01', date: '2021-12-31', paid: 300, case: 200 },
        { claim: '1', accident: '2021-02-10', report: '2021-03-01', date: '2022-12-31', paid: 250, case: 0 },
        { claim: '2', accident: '2021-09-05', report: '2022-01-20', date: '2022-12-31', paid: 0, case: 800 },
        { claim: '2', accident: '2021-09-05', report: '2022-01-20', date: '2023-12-31', paid: 500, case: 400 },
        { claim: '3', accident: '2022-04-18', report: '2022-05-02', date: '2022-12-31', paid: 400, case: 300 },
        { claim: '3', accident: '2022-04-18', report: '2022-05-02', date: '2023-12-31', paid: 350, case: 0 },
        { claim: '4', accident: '2022-11-30', report: '2022-12-10', date: '2022-12-31', paid: 0, case: 600 },
        { claim: '4', accident: '2022-11-30', report: '2022-12-10', date: '2023-12-31', paid: 200, case: 500 },
        { claim: '5', accident: '2023-03-14', report: '2023-04-01', date: '2023-12-31', paid: 450, case: 250 },
        { claim: '6', accident: '2023-08-22', report: '2023-09-15', date: '2023-12-31', paid: 100, case: 700 },
      ],
    },
  ],
  notation: input => {
    switch (input.measure) {
      case 'case': return 'Cᵢⱼ = Σ case outstanding at the diagonal'
      case 'reported': return 'Cᵢⱼ = Σ paid to the diagonal + Σ case outstanding at it'
      case 'count': return 'Cᵢⱼ = claims reported by the diagonal'
      default: return 'Cᵢⱼ = Σ paid to the diagonal'
    }
  },
  view: 'table',
  resultLabel: 'Triangle',
  compute: input => {
    const measure = MEASURES.find(m => m.value === input.measure) ?? MEASURES[0]
    const valuation = parseDate(input.valuation)!
    const cut = ordinal(valuation)
    const warnings: string[] = []
    const date = (row: TableRow, key: string, i: number): DateParts => {
      const parts = parseDate(row[key])
      if (!parts) throw new ToolInputError('rows', `Row ${i + 1} of "rows": "${key}" must be a date such as "2023-12-31" or "12/31/2023"; got ${JSON.stringify(row[key])}.`)
      return parts
    }

    const claims = new Map<string, Claim>()
    let late = 0
    let negative = 0
    let early = 0
    ;(input.rows as TableRow[]).forEach((row, i) => {
      const id = String(row.claim)
      if (!id) throw new ToolInputError('rows', `Row ${i + 1} of "rows" has no claim.`)
      const accident = date(row, 'accident', i)
      const at = date(row, 'date', i)
      const report = row.report ? date(row, 'report', i) : null
      let claim = claims.get(id)
      if (!claim) {
        claim = { id, accident, reported: report ? ordinal(report) : ordinal(at), entries: [] }
        claims.set(id, claim)
        if (report && ordinal(report) < ordinal(accident)) warnings.push(`Claim ${id} was reported on ${isoDate(report)}, before its accident date, ${isoDate(accident)}.`)
      } else if (ordinal(claim.accident) !== ordinal(accident)) {
        throw new ToolInputError('rows', `Row ${i + 1} of "rows" gives claim ${id} the accident date ${isoDate(accident)}; an earlier row gives ${isoDate(claim.accident)}. A claim has one accident date.`)
      } else if (!report) {
        claim.reported = Math.min(claim.reported, ordinal(at))
      }
      if (ordinal(at) < ordinal(accident)) early++
      if (ordinal(at) > cut) {
        late++
        return
      }
      const paid = row.paid == null ? 0 : Number(row.paid)
      const held = row.case == null ? null : Number(row.case)
      if (paid < 0 || (held ?? 0) < 0) negative++
      claim.entries.push({ index: i, date: ordinal(at), paid, case: held })
    })
    if (early) warnings.push(`${early} ${early === 1 ? 'row is' : 'rows are'} dated before the claim's accident date.`)
    if (negative) warnings.push(`${negative} ${negative === 1 ? 'row has' : 'rows have'} a negative payment or case outstanding. ${negative === 1 ? 'It is' : 'They are'} summed as given.`)
    if (late) warnings.push(`${late} ${late === 1 ? 'row is' : 'rows are'} dated after the valuation date, ${isoDate(valuation)}, and left out.`)
    if (valuation.d !== daysIn(valuation.y, valuation.m)) warnings.push(`${isoDate(valuation)} is not a month-end. Ages count its month as whole.`)

    const used = [...claims.values()].filter(c => ordinal(c.accident) <= cut)
    const after = claims.size - used.length
    if (after) warnings.push(`${after} ${after === 1 ? 'claim has' : 'claims have'} an accident date after the valuation date and ${after === 1 ? 'is' : 'are'} left out.`)
    if (!used.length) throw new ToolInputError('rows', `No claim in "rows" has an accident date on or before the valuation date, ${isoDate(valuation)}.`)
    for (const c of used) c.entries.sort((a, b) => a.date - b.date || a.index - b.index)

    const first = Math.min(...used.map(c => c.accident.y))
    const span = valuation.y - first + 1
    if (span > 60) throw new ToolInputError('rows', `The accident years run from ${first} to ${valuation.y}: ${span} origins. Check the accident dates' years.`)
    const origins = Array.from({ length: span }, (_, i) => first + i)
    const ages = origins.map((_, j) => valuation.m + 12 * j)
    // The diagonal an origin reaches at column j: the valuation's day, j years after the origin's own.
    const diagonal = (origin: number, j: number) => {
      const y = origin + j
      return ordinal({ y, m: valuation.m, d: Math.min(valuation.d, daysIn(y, valuation.m)) })
    }
    const cell = (origin: number, j: number): number => {
      const at = diagonal(origin, j)
      let total = 0
      for (const c of used) {
        if (c.accident.y !== origin || c.reported > at) continue
        if (measure.value === 'count') {
          total += 1
          continue
        }
        let paid = 0
        let held = 0
        for (const e of c.entries) {
          if (e.date > at) break
          paid += e.paid
          if (e.case !== null) held = e.case
        }
        total += measure.value === 'paid' ? paid : measure.value === 'case' ? held : paid + held
      }
      return total
    }
    const values = origins.map((origin, i) => ages.map((_, j) => (j < span - i ? cell(origin, j) : null)))
    const triangle: Triangle = { origins: origins.map(String), ages, values }
    const latest = values.map((row, i) => row[span - i - 1] ?? 0)
    const total = latest.reduce((s, v) => s + v, 0)

    const columns: (TableColumn & { computed?: boolean })[] = [
      { key: 'origin', label: 'Accident year', kind: 'text' },
      ...ages.map(age => ({ key: String(age), label: String(age), kind: 'number' as const, unit: measure.unit, computed: true })),
    ]
    return {
      tiles: [
        { symbol: 'C', label: `${measure.label} at ${isoDate(valuation)}`, value: total, unit: measure.unit },
        { symbol: 'N', label: 'Claims in the triangle', value: used.filter(c => c.reported <= cut).length, unit: 'count' },
      ],
      table: {
        columns,
        rows: origins.map((origin, i) => Object.assign({ origin: String(origin) }, Object.fromEntries(ages.map((age, j) => [String(age), values[i][j]])))),
      },
      trace: origins.map((origin, i) => {
        const n = used.filter(c => c.accident.y === origin && c.reported <= cut).length
        return {
          label: `${origin} at ${ages[span - i - 1]}`,
          formula: `${n} ${n === 1 ? 'claim' : 'claims'} reported by ${isoDate(valuation)}`,
          result: latest[i],
          unit: measure.unit,
        }
      }),
      warnings,
      values: { triangle, latest, total, measure: measure.value, valuation: isoDate(valuation), claims: used.length },
      summary: `${measure.label} for accident years ${first} to ${valuation.y}: ${formatValue(total, measure.unit)} at ${isoDate(valuation)}, from ${used.length} ${used.length === 1 ? 'claim' : 'claims'}.`,
    }
  },
  method: {
    concepts: ['Development Triangle', 'Reserving Data Organization', 'Claim Count Triangle'],
    readings: [{ resource: 'Estimating Unpaid Claims Using Basic Techniques (Friedland - 2010)', locator: 'Ch. 5' }],
  },
  next: [
    {
      tool: 'reserving.age_to_age_factors',
      label: 'Age-to-Age Factors',
      build: (_input, output) => ({ triangle: output.values.triangle as Triangle }),
    },
  ],
}
