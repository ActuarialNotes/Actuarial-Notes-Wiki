import { formatValue } from '../format'
import { ToolInputError, type TableRow, type ToolSpec, type Triangle } from '../types'
import { ORIGIN_COLUMN } from './chainLadder'
import { asTriangle, cellRatios, diagonalOrigins, filled, triangleTable } from './triangles'

/**
 * Settlement Rate Adjustment (docs/actuarial-tools.md §4.2): the second
 * Berquist-Sherman adjustment, as Friedland's Chapter 13 works it. The
 * disposal rate on the latest diagonal (closed counts over ultimate counts)
 * says how many claims each origin would have closed at each age at today's
 * rate of settlement. Paid claims are then read at those counts off the
 * origin's own curve of paid against closed: an exponential through each two
 * successive points, the one the count falls in, or the nearest when it falls
 * in none.
 */

const example = (values: (number | null)[][]): Triangle => ({ origins: ['2021', '2022', '2023'], ages: [12, 24, 36], values })

interface Segment { from: number; to: number; a: number; b: number }

export const settlementRateAdjustment: ToolSpec = {
  id: 'reserving.settlement_rate_adjustment',
  version: '1.0.0',
  name: 'Settlement Rate Adjustment',
  area: 'reserving',
  answers: 'What would the paid triangle be at the latest rate of settlement?',
  aka: ['Berquist-Sherman', 'B-S', 'disposal rate', 'closure rate', 'claim settlement speed'],
  fields: [
    {
      kind: 'triangle', key: 'paid', label: 'Paid claims',
      description: 'Cumulative paid claims: origins down, ages in months across, null below the diagonal.',
      default: example([[1000, 2400, 3000], [1100, 2500, null], [1000, null, null]]),
    },
    {
      kind: 'triangle', key: 'closed', label: 'Closed claim counts',
      description: 'Cumulative closed claim counts, of the same shape.',
      default: example([[500, 800, 900], [520, 810, null], [450, null, null]]),
    },
    {
      kind: 'table', key: 'rows', label: 'Ultimate claim counts', minRows: 2, maxRows: 100,
      description: 'Each origin of the triangles, in the same order, with its selected ultimate number of claims.',
      columns: [ORIGIN_COLUMN, { key: 'counts', label: 'Ultimate counts', kind: 'number', unit: 'count', judgment: true }],
      default: [
        { origin: '2021', counts: 1000 },
        { origin: '2022', counts: 1000 },
        { origin: '2023', counts: 1000 },
      ],
    },
  ],
  notation: () => 'Adjusted closed = latest disposal rate · ultimate counts; paid = a · e^(b · closed)',
  view: 'table',
  resultLabel: 'Adjusted paid claims',
  compute: input => {
    const paidTri = input.paid as Triangle
    const paid = filled(paidTri, 'paid')
    const closed = filled(input.closed as Triangle, 'closed', paidTri)
    const rows = input.rows as TableRow[]
    const ages = paidTri.ages
    const origins = paidTri.origins
    if (rows.length !== origins.length) {
      throw new ToolInputError('rows', `Give one ultimate claim count for each origin of the triangles: ${origins.length} origins, and ${rows.length} ${rows.length === 1 ? 'count' : 'counts'}.`)
    }
    const ultimate = rows.map((r, i) => {
      const n = Number(r.counts)
      if (n <= 0) throw new ToolInputError('rows', `Origin ${origins[i]}'s ultimate claim count must be positive.`)
      return n
    })
    const warnings: string[] = []
    rows.forEach((r, i) => {
      if (String(r.origin ?? '') !== String(origins[i])) warnings.push(`Row ${i + 1} of the ultimate counts is named ${r.origin}, and the triangles' origin there is ${origins[i]}. The counts are taken in order.`)
    })

    // The latest diagonal's disposal rate at each age.
    const diagonal = diagonalOrigins(paid, ages)
    const rates = ages.map((_, j) => (diagonal[j] < 0 ? 0 : closed[diagonal[j]][j] / ultimate[diagonal[j]]))
    const adjustedClosed = paid.map((row, i) => row.map((_, j) => (j === row.length - 1 ? closed[i][j] : rates[j] * ultimate[i])))

    // Each origin's two-point exponential fits of paid on closed, one for each pair of successive ages.
    const fits: Segment[][] = paid.map((row, i) => {
      const out: Segment[] = []
      for (let j = 1; j < row.length; j++) {
        const [x0, x1, y0, y1] = [closed[i][j - 1], closed[i][j], row[j - 1], row[j]]
        if (y0 <= 0 || y1 <= 0) throw new ToolInputError('paid', `Origin ${origins[i]} has paid claims of ${formatValue(y0 <= 0 ? y0 : y1, 'money')} at ${ages[y0 <= 0 ? j - 1 : j]}. The curve through two points needs both to be positive.`)
        // Two ages with the same closed count give no curve between them.
        if (x1 === x0) continue
        const b = Math.log(y1 / y0) / (x1 - x0)
        out.push({ from: Math.min(x0, x1), to: Math.max(x0, x1), a: y1 / Math.exp(b * x1), b })
      }
      if (row.length > 1 && !out.length) throw new ToolInputError('closed', `Origin ${origins[i]}'s closed counts never change, so its paid claims can't be read at another count.`)
      return out
    })
    let extrapolated = 0
    const adjusted = paid.map((row, i) => row.map((v, j) => {
      // The latest diagonal is already at the latest rate.
      if (j === row.length - 1) return v
      const x = adjustedClosed[i][j]
      let fit = fits[i].find(s => x >= s.from && x <= s.to)
      if (!fit) {
        extrapolated += 1
        const gap = (s: Segment) => Math.min(Math.abs(x - s.from), Math.abs(x - s.to))
        fit = fits[i].reduce((best, s) => (gap(s) < gap(best) ? s : best))
      }
      return fit.a * Math.exp(fit.b * x)
    }))
    if (extrapolated) warnings.push(`${extrapolated} ${extrapolated === 1 ? 'cell is' : 'cells are'} read past the origin's own closed counts, on the nearest curve.`)
    rates.forEach((rate, j) => {
      if (rate > 1) warnings.push(`The disposal rate at ${ages[j]} is above 100%: more claims closed than the ultimate count.`)
    })

    const triangle = asTriangle(paidTri, adjusted)
    const sum = (xs: number[][]) => xs.reduce((s, row) => s + row.reduce((t, v) => t + v, 0), 0)
    const change = sum(adjusted) - sum(paid)
    return {
      tiles: [
        { symbol: 'Δ', label: 'Change to paid claims, every cell', value: change, unit: 'money' },
        { symbol: 'd', label: `Latest disposal rate at ${ages[0]}`, value: rates[0], unit: 'percent' },
      ],
      table: triangleTable(triangle, 'money'),
      trace: ages.map((age, j) => ({
        label: `Disposal rate at ${age}, origin ${origins[Math.max(0, diagonal[j])]}`,
        formula: diagonal[j] < 0 ? 'no origin has reached this age' : `${formatValue(closed[diagonal[j]][j], 'count')} ÷ ${formatValue(ultimate[diagonal[j]], 'count')}`,
        result: rates[j],
        unit: 'percent' as const,
      })),
      warnings,
      values: {
        triangle,
        disposal_rates: rates,
        adjusted_closed: asTriangle(paidTri, adjustedClosed).values,
        change: cellRatios(triangle, paidTri),
        total_change: change,
      },
      summary: `Paid claims restated at the latest diagonal's disposal rates: ${formatValue(change, 'money')} over every cell, and nothing on the latest diagonal.`,
    }
  },
  method: {
    concepts: ['Berquist-Sherman Method', 'Settlement Rate'],
    readings: [{ resource: 'Estimating Unpaid Claims Using Basic Techniques (Friedland - 2010)', locator: 'Ch. 13' }],
  },
  next: [
    {
      tool: 'reserving.age_to_age_factors',
      label: 'Age-to-Age Factors',
      build: (_input, output) => ({ triangle: output.values.triangle as Triangle }),
    },
  ],
}
