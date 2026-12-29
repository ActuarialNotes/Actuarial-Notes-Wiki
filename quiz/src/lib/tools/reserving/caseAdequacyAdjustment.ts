import { formatValue } from '../format'
import { ToolInputError, type ToolSpec, type Triangle } from '../types'
import { asTriangle, cellRatios, diagonalOrigins, filled, triangleTable } from './triangles'

/**
 * Case Adequacy Adjustment (docs/actuarial-tools.md §4.2): the first
 * Berquist-Sherman adjustment, as Friedland's Chapter 13 works it. The average
 * case outstanding on the latest diagonal is taken back down each column at
 * the severity trend, so every earlier cell is at today's case adequacy, and
 * the reported claims are rebuilt as that average times the open claims, plus
 * the paid claims.
 */

const example = (values: (number | null)[][]): Triangle => ({ origins: ['2021', '2022', '2023'], ages: [12, 24, 36], values })

export const caseAdequacyAdjustment: ToolSpec = {
  id: 'reserving.case_adequacy_adjustment',
  version: '1.0.0',
  name: 'Case Adequacy Adjustment',
  area: 'reserving',
  answers: 'What would the reported triangle be at the latest case adequacy?',
  aka: ['Berquist-Sherman', 'B-S', 'case reserve adequacy', 'case strengthening', 'average case outstanding'],
  fields: [
    {
      kind: 'number', key: 'trend', label: 'Severity trend', symbol: 't', unit: 'percent', judgment: true,
      min: -0.5, max: 1, sliderMin: 0, sliderMax: 0.3, step: 0.005, default: 0.05,
      description: 'The trend in the average case outstanding from one origin to the next (annual, for accident years). The latest diagonal\'s averages are divided by 1 + trend once for each origin back.',
    },
    {
      kind: 'triangle', key: 'reported', label: 'Reported claims',
      description: 'Cumulative reported claims (paid plus case outstanding): origins down, ages in months across, null below the diagonal.',
      default: example([[1000, 1500, 1700], [1100, 1750, null], [1400, null, null]]),
    },
    {
      kind: 'triangle', key: 'paid', label: 'Paid claims',
      description: 'Cumulative paid claims, of the same shape.',
      default: example([[400, 900, 1300], [450, 1000, null], [500, null, null]]),
    },
    {
      kind: 'triangle', key: 'open', label: 'Open claim counts',
      description: 'The number of claims open at each evaluation, of the same shape.',
      default: example([[100, 80, 40], [105, 82, null], [110, null, null]]),
    },
  ],
  notation: () => 'Adjusted reported = (latest average case ÷ (1 + t)ᵏ) · open + paid',
  view: 'table',
  resultLabel: 'Adjusted reported claims',
  compute: input => {
    const reportedTri = input.reported as Triangle
    const trend = Number(input.trend)
    const reported = filled(reportedTri, 'reported')
    const paid = filled(input.paid as Triangle, 'paid', reportedTri)
    const open = filled(input.open as Triangle, 'open', reportedTri)
    const ages = reportedTri.ages
    const warnings: string[] = []

    // The average case outstanding on the latest diagonal, age by age.
    const diagonal = diagonalOrigins(reported, ages)
    const latestAverage = ages.map((age, j) => {
      const k = diagonal[j]
      if (k < 0) return 0
      const held = reported[k][j] - paid[k][j]
      if (open[k][j] === 0) {
        if (held !== 0) throw new ToolInputError('open', `Origin ${reportedTri.origins[k]} has case outstanding at ${age} and no open claims, so it has no average to carry back.`)
        return 0
      }
      return held / open[k][j]
    })
    const averages = reported.map((row, i) => row.map((_, j) => latestAverage[j] / Math.pow(1 + trend, diagonal[j] - i)))
    const adjusted = reported.map((row, i) => row.map((_, j) => averages[i][j] * open[i][j] + paid[i][j]))
    reported.forEach((row, i) => row.forEach((v, j) => {
      if (v < paid[i][j]) warnings.push(`Origin ${reportedTri.origins[i]} at ${ages[j]}: paid claims are above reported claims.`)
    }))

    const triangle = asTriangle(reportedTri, adjusted)
    const sum = (rows: number[][]) => rows.reduce((s, row) => s + row.reduce((t, v) => t + v, 0), 0)
    const change = sum(adjusted) - sum(reported)
    const youngest = ages[0]
    return {
      tiles: [
        { symbol: 'Δ', label: 'Change to reported claims, every cell', value: change, unit: 'money' },
        { symbol: 'Ā', label: `Latest average case outstanding at ${youngest}`, value: latestAverage[0], unit: 'money' },
      ],
      table: triangleTable(triangle, 'money'),
      trace: ages.map((age, j) => ({
        label: `Average case outstanding at ${age}, origin ${reportedTri.origins[Math.max(0, diagonal[j])]}`,
        formula: diagonal[j] < 0 ? 'no origin has reached this age' : `(${formatValue(reported[diagonal[j]][j], 'money')} − ${formatValue(paid[diagonal[j]][j], 'money')}) ÷ ${formatValue(open[diagonal[j]][j], 'count')}`,
        result: latestAverage[j],
        unit: 'money' as const,
      })),
      warnings,
      values: {
        triangle,
        average_case: asTriangle(reportedTri, averages).values,
        latest_average_case: latestAverage,
        change: cellRatios(triangle, reportedTri),
        total_change: change,
        trend,
      },
      summary: `Reported claims restated at the latest diagonal's case adequacy with a ${formatValue(trend, 'percent')} severity trend: ${formatValue(change, 'money')} over every cell, and nothing on the latest diagonal.`,
    }
  },
  method: {
    concepts: ['Berquist-Sherman Method', 'Case Reserves'],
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
