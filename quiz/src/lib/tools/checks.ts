/**
 * What each tool is tested against (docs/actuarial-tools.md R6, §9.1): published
 * worked examples, read off the publisher's PDF by `scripts/tool_fixtures.py`
 * (never retyped), each turned into the tool's inputs and the values the source
 * prints.
 *
 * One list does two jobs, so they can't drift: `checks.test.ts` runs every
 * check and fails on any value the tool doesn't reproduce at the source's
 * printed precision, and `checksFor` is what the card's "Tested against" line
 * and `describe_tool` say. A check that isn't here isn't claimed anywhere.
 */

import friedland from './fixtures/friedland-2010.json'
import werner from './fixtures/basic-ratemaking-2016.json'
import { runTool } from './run'
import { toolById } from './registry'
import type { ToolResult } from './types'
import { QUESTION_CHECKS, questionRef, type QuestionCheck } from './questionChecks'

export interface SourceRef {
  /** The vault's Resources/Books page, for a published document. */
  resource?: string
  /** The bank id, for a published exam question. */
  question?: string
  title: string
  /** The document's URL, or the app's link to the question. */
  url: string
  locator: string
  /** The page the source prints: a number, or an appendix exhibit's own ('A-7'). */
  page?: number | string
  /** The same page as the PDF numbers it (1-based), which the reader opens at. */
  pdfPage?: number
}

/** One printed value the tool must reproduce. */
interface Expectation {
  what: string
  printed: number
  /** Half the printed precision: 0.0005 for three decimals, 0.5 for whole dollars. */
  tolerance: number
  actual: (result: ToolResult) => number
}

interface Case {
  name: string
  input: Record<string, unknown>
  expect: Expectation[]
}

export interface ToolCheck {
  tool: string
  source: SourceRef
  cases: Case[]
}

export interface CheckMismatch {
  tool: string
  locator: string
  case: string
  what: string
  printed: number
  actual: number
}

const F = friedland.exhibits
const friedlandRef = (exhibit: { locator: string; printed_page: number; pdf_page: number }): SourceRef => ({
  resource: friedland.source.resource,
  title: friedland.source.title,
  url: friedland.source.url,
  locator: exhibit.locator,
  page: exhibit.printed_page,
  pdfPage: exhibit.pdf_page,
})

const W = werner.exhibits
const wernerRef = (exhibit: { locator: string; printed_page: string; pdf_page: number }): SourceRef => ({
  resource: werner.source.resource,
  title: werner.source.title,
  url: werner.source.url,
  locator: exhibit.locator,
  page: exhibit.printed_page,
  pdfPage: exhibit.pdf_page,
})
/** A Werner exhibit's numbered row, as printed. */
const row = (exhibit: { rows: Record<string, { value: number }> }, n: number) => exhibit.rows[String(n)].value

const FACTOR = 0.0005 + 1e-9
const PERCENT = 0.0005 + 1e-9
const DOLLAR = 0.5 + 1e-6

const ch7 = F.ch7_exhibit1_sheet1
const ch7Projections = F.ch7_exhibit1_sheet3
const ch8 = F.ch8_exhibit2_sheet1
const ch9 = F.ch9_exhibit1_sheet1

const values = (r: ToolResult, key: string) => r.values[key] as number[]

/** "volume_latest_5" → the tool's average and latest-years inputs. */
function averageInput(key: string): { average: string; latest: number } {
  const [average, , n] = key.split('_')
  return { average, latest: Number(n) }
}

export const CHECKS: ToolCheck[] = [
  {
    tool: 'reserving.age_to_age_factors',
    source: friedlandRef(ch7),
    cases: [
      {
        name: 'Part 2, the age-to-age factors',
        input: { triangle: ch7.triangle },
        expect: Object.entries(ch7.factors).flatMap(([origin, printed]) =>
          printed.map((value, j) => ({
            what: `${origin}, ${ch7.ages[j]}–${ch7.ages[j + 1]}`,
            printed: value,
            tolerance: FACTOR,
            actual: (r: ToolResult) => {
              const row = (r.values.factors as Record<string, number | string | null>[]).find(f => f.origin === origin)!
              return Number(row[`${ch7.ages[j]}–${ch7.ages[j + 1]}`])
            },
          })),
        ),
      },
      ...Object.entries(ch7.averages).map(([key, printed]) => ({
        name: `Part 3, ${key.replace(/_/g, ' ')}`,
        input: { triangle: ch7.triangle, ...averageInput(key) },
        expect: printed.map((value, j) => ({
          what: `${ch7.ages[j]}–${ch7.ages[j + 1]}`,
          printed: value,
          tolerance: FACTOR,
          actual: (r: ToolResult) => values(r, 'averages')[j],
        })),
      })),
    ],
  },
  {
    tool: 'reserving.development_to_ultimate',
    source: friedlandRef(ch7),
    cases: [
      {
        name: 'Part 4, CDF to ultimate and percent reported from the selected factors',
        input: {
          // The exhibit takes percent reported from the CDF it prints, rounded to three decimals.
          rounding: 'three',
          tail: ch7.selected[ch7.selected.length - 1],
          factors: ch7.ages.map((age, j) => ({ age, factor: j < ch7.ages.length - 1 ? ch7.selected[j] : null })),
        },
        expect: [
          ...ch7.cdf.map((value, j) => ({
            what: `CDF at ${ch7.ages[j]}`,
            printed: value,
            tolerance: FACTOR,
            actual: (r: ToolResult) => values(r, 'cdfs')[j],
          })),
          ...ch7.percent_reported.map((value, j) => ({
            what: `percent reported at ${ch7.ages[j]}`,
            printed: value,
            tolerance: PERCENT,
            actual: (r: ToolResult) => values(r, 'percent_developed')[j],
          })),
        ],
      },
    ],
  },
  {
    tool: 'reserving.chain_ladder',
    source: friedlandRef(ch7Projections),
    cases: (['reported', 'paid'] as const).map(basis => ({
      name: `Column (${basis === 'reported' ? 7 : 8}), ultimate claims from ${basis} claims`,
      input: {
        basis,
        rows: ch7Projections.rows.map(r => ({ origin: r.origin, latest: r[basis], cdf: basis === 'reported' ? r.cdf_reported : r.cdf_paid })),
      },
      expect: ch7Projections.rows.map((r, k) => ({
        what: `${r.origin} ultimate`,
        printed: basis === 'reported' ? r.ultimate_reported : r.ultimate_paid,
        tolerance: DOLLAR,
        actual: (res: ToolResult) => values(res, 'ultimate')[k],
      })),
    })),
  },
  {
    tool: 'reserving.expected_claims',
    source: friedlandRef(ch8),
    cases: [
      {
        name: 'Column (12), expected claims from earned premium and the selected claim ratio',
        input: { rows: ch8.rows.map(r => ({ origin: r.origin, premium: r.premium, elr: r.selected_ratio })) },
        expect: ch8.rows.map((r, k) => ({
          what: `${r.origin} expected claims`,
          printed: r.expected,
          tolerance: DOLLAR,
          actual: (res: ToolResult) => values(res, 'expected')[k],
        })),
      },
    ],
  },
  {
    tool: 'reserving.bornhuetter_ferguson',
    source: friedlandRef(ch9),
    cases: (['reported', 'paid'] as const).map(basis => {
      const reported = basis === 'reported'
      return {
        name: `Columns (${reported ? '5), (7) and (11' : '6), (8) and (12'}), the B-F method with ${basis} claims`,
        input: {
          basis,
          rows: ch9.rows.map(r => ({ origin: r.origin, latest: r[basis], cdf: reported ? r.cdf_reported : r.cdf_paid, expected: r.expected })),
        },
        expect: ch9.rows.flatMap((r, k) => [
          {
            what: `${r.origin} percent ${reported ? 'unreported' : 'unpaid'}`,
            printed: reported ? r.unreported : r.unpaid,
            tolerance: PERCENT,
            actual: (res: ToolResult) => values(res, 'percent_unreported')[k],
          },
          {
            what: `${r.origin} expected ${reported ? 'unreported' : 'unpaid'} claims`,
            printed: reported ? r.ibnr_reported : r.ibnr_paid,
            tolerance: DOLLAR,
            actual: (res: ToolResult) => values(res, 'reserve')[k],
          },
          {
            what: `${r.origin} ultimate`,
            printed: reported ? r.ultimate_reported : r.ultimate_paid,
            tolerance: DOLLAR,
            actual: (res: ToolResult) => values(res, 'ultimate')[k],
          },
        ]),
      }
    }),
  },
]

// Friedland's Cape Cod (Chapter 10, Exhibit I): the expected claim ratio from
// used-up premium on Sheet 1, and the expected claims, IBNR and ultimates on Sheet 2.
const ch10 = F.ch10_exhibit1_sheet1
const ch10Projection = F.ch10_exhibit1_sheet2
const capeCodInput = { rows: ch10.rows.map(r => ({ origin: r.origin, premium: r.premium, latest: r.reported, cdf: r.cdf })) }
CHECKS.push(
  {
    tool: 'reserving.cape_cod',
    source: friedlandRef(ch10),
    cases: [{
      name: 'Columns (7) and (8), used-up premium and the total expected claim ratio',
      input: capeCodInput,
      expect: [
        ...ch10.rows.map((r, k) => ({ what: `${r.origin} used-up premium`, printed: r.used_up, tolerance: DOLLAR, actual: (res: ToolResult) => values(res, 'used_up')[k] })),
        { what: 'expected claim ratio', printed: ch10.total.claim_ratio, tolerance: PERCENT, actual: (res: ToolResult) => Number(res.values.elr) },
      ],
    }],
  },
  {
    tool: 'reserving.cape_cod',
    source: friedlandRef(ch10Projection),
    cases: [{
      name: 'Columns (4), (7) and (9), expected claims, IBNR and ultimate claims',
      input: capeCodInput,
      expect: ch10Projection.rows.flatMap((r, k) => [
        { what: `${r.origin} expected claims`, printed: r.expected, tolerance: DOLLAR, actual: (res: ToolResult) => values(res, 'expected')[k] },
        { what: `${r.origin} IBNR`, printed: r.ibnr, tolerance: DOLLAR, actual: (res: ToolResult) => values(res, 'reserve')[k] },
        { what: `${r.origin} ultimate`, printed: r.ultimate, tolerance: DOLLAR, actual: (res: ToolResult) => values(res, 'ultimate')[k] },
      ]),
    }],
  },
)

// Friedland's Benktander (Chapter 9, Exhibit V) under the changing conditions,
// from Exhibit III's expected claims. These scenarios are built from their
// percentages unreported (1.0%, 2.0% …), which the CDFs print rounded (1.010),
// and the exhibit's arithmetic uses the percentage: so the CDF given is
// 1 / (1 − the printed percentage), as a reader working the exhibit would.
// Not the reported claims of Sheet 2's case-strengthening scenarios: those
// develop on five-year averages, which the exhibit prints only rounded both as
// CDFs and as percentages, so no printed input reproduces them to the dollar.
//
// The inputs are themselves printed to the dollar, and U = L + q(L + qE) carries
// their rounding through: the tolerance is the output's half-dollar plus that,
// ½(1 + q + q²).
CHECKS.push(
  ...([['ch9_exhibit3_sheet1', 'ch9_exhibit5_sheet1'], ['ch9_exhibit3_sheet2', 'ch9_exhibit5_sheet2']] as const).flatMap(([bfKey, gbKey]) => {
    const bf = F[bfKey]
    const gb = F[gbKey]
    return [{
      tool: 'reserving.benktander',
      source: friedlandRef(gb),
      cases: Object.entries(gb.scenarios).flatMap(([scenario, rows]) => (['reported', 'paid'] as const).filter(basis => basis === 'paid' || gbKey === 'ch9_exhibit5_sheet1').map(basis => {
        const reported = basis === 'reported'
        // The two sheets name different scenarios; each Exhibit V scenario has its namesake on the matching Exhibit III sheet.
        const prior = (bf.scenarios as unknown as Record<string, { origin: string; expected: number; reported: number; paid: number; unreported: number; unpaid: number }[]>)[scenario]
        return {
          name: `${scenario}, column (${reported ? 11 : 12}), the Benktander ultimate with ${basis} claims`,
          input: {
            basis,
            iterations: 2,
            rows: prior.map(r => ({ origin: r.origin, latest: r[basis], cdf: 1 / (1 - (reported ? r.unreported : r.unpaid)), expected: r.expected })),
          },
          expect: rows.map((r, k) => {
            const q = reported ? r.unreported : r.unpaid
            return {
              what: `${r.origin} ultimate`,
              printed: reported ? r.ultimate_reported : r.ultimate_paid,
              tolerance: DOLLAR + 0.5 * (1 + q + q * q),
              actual: (res: ToolResult) => values(res, 'ultimate')[k],
            }
          }),
        }
      })),
    }]
  }),
)

// Friedland's Chapter 6 diagnostics: Table 6 is Table 3 over Table 2, and
// Table 10 is Table 9 over Table 8. The claims are printed in $000, so each
// ratio carries their rounding: ½(1 + a/b)/b on top of the ratio's own.
const ch6 = (key: 'ch6_tables_2_3' | 'ch6_table_6' | 'ch6_table_8' | 'ch6_table_9' | 'ch6_table_10', table: string) => {
  const t = (F[key].tables as Record<string, { origins: string[]; ages: number[]; values: (number | null)[][] }>)[table]
  return { origins: t.origins, ages: t.ages, values: t.values }
}
CHECKS.push(
  ...[
    { key: 'ch6_table_6' as const, table: 'table_6', numerator: ch6('ch6_tables_2_3', 'table_3'), denominator: ch6('ch6_tables_2_3', 'table_2'), what: 'paid-to-reported' },
    { key: 'ch6_table_10' as const, table: 'table_10', numerator: ch6('ch6_table_9', 'table_9'), denominator: ch6('ch6_table_8', 'table_8'), what: 'closed-to-reported counts' },
  ].map(({ key, table, numerator, denominator, what }) => {
    const printed = ch6(key, table)
    return {
      tool: 'reserving.ratio_triangle',
      source: friedlandRef(F[key]),
      cases: [{
        name: `${table.replace('table_', 'Table ')}, the ratio of ${what}`,
        input: { numerator, denominator },
        expect: printed.values.flatMap((row, i) => row.flatMap((value, j) => (value === null ? [] : [{
          what: `${printed.origins[i]} at ${printed.ages[j]}`,
          printed: value,
          tolerance: FACTOR + (0.5 * (1 + numerator.values[i][j]! / denominator.values[i][j]!)) / denominator.values[i][j]!,
          actual: (res: ToolResult) => (res.values.ratios as (number | null)[][])[i][j] ?? NaN,
        }]))),
      }],
    }
  }),
)

// Friedland, Chapter 5: the 15-claim listing of Table 5, and each of the four
// triangles the chapter builds from it by hand.
const listing = F.ch5_table_5
CHECKS.push(
  ...[
    { key: 'ch5_table_8' as const, table: 'table_8', measure: 'paid', what: 'cumulative paid claims' },
    { key: 'ch5_table_10' as const, table: 'table_10', measure: 'case', what: 'case outstanding' },
    { key: 'ch5_table_11' as const, table: 'table_11', measure: 'reported', what: 'reported claims' },
    { key: 'ch5_table_12' as const, table: 'table_12', measure: 'count', what: 'reported claim counts' },
  ].map(({ key, table, measure, what }) => {
    const printed = (F[key].tables as Record<string, { origins: string[]; ages: number[]; values: (number | null)[][] }>)[table]
    return {
      tool: 'reserving.claim_triangle',
      source: friedlandRef(F[key]),
      cases: [{
        name: `${table.replace('table_', 'Table ')}, ${what} from the Table 5 listing`,
        input: { measure, valuation: `${listing.years[listing.years.length - 1]}-12-31`, rows: listing.rows },
        expect: printed.values.flatMap((row, i) => row.flatMap((value, j) => (value === null ? [] : [{
          what: `${printed.origins[i]} at ${printed.ages[j]}`,
          printed: value,
          tolerance: 1e-9,
          actual: (res: ToolResult) => (res.values.triangle as { values: (number | null)[][] }).values[i][j] ?? NaN,
        }]))),
      }],
    }
  }),
)

// Friedland, Chapter 15: the annual monitoring test. The exhibit prints its
// percentages to a tenth of a percent and its claims to the thousand, and the
// expected emergence it prints agrees with those to the thousand. Its total
// actual emergence (407) is left out: the origins' printed claims sum to 408,
// the exhibit having totalled them before rounding.
const monitoring = F.ch15_exhibit4_sheet3
CHECKS.push({
  tool: 'reserving.expected_emergence',
  source: friedlandRef(monitoring),
  cases: [{
    name: 'Columns (7) to (9), actual and expected emergence in 2008',
    input: { basis: 'reported', rows: monitoring.rows.map(({ origin, ultimate, start, p_start, p_end, end }) => ({ origin, ultimate, start, p_start, p_end, end })) },
    expect: [
      ...monitoring.rows.flatMap((r, k) => [
        { what: `${r.origin} expected`, printed: r.expected, tolerance: DOLLAR, actual: (res: ToolResult) => values(res, 'expected')[k] },
        { what: `${r.origin} actual`, printed: r.actual, tolerance: 1e-9, actual: (res: ToolResult) => values(res, 'actual')[k] },
        { what: `${r.origin} difference`, printed: r.difference, tolerance: DOLLAR, actual: (res: ToolResult) => values(res, 'difference')[k] },
      ]),
      { what: 'total expected', printed: monitoring.totals.expected, tolerance: DOLLAR, actual: res => Number(res.values.total_expected) },
    ],
  }],
})

// Friedland, Chapter 11: ultimate claims as counts times severities. Exhibit I
// prints its severities in dollars and its claims in $000, and multiplies a
// severity and a count it carries unrounded, so an ultimate is held to half a
// claim at the printed severity, half a dollar on every claim, and the printed
// thousand. Exhibits III and IV print dollars, and their counts are a
// frequency times an exposure, printed whole: half a claim at the severity.
const fs7 = F.ch11_exhibit1_sheet7
const fs8 = F.ch11_exhibit1_sheet8
const fsRounding = (r: { counts: number; severity: number }) => 0.5 + (0.5 * r.severity + 0.5 * r.counts) / 1000
CHECKS.push(
  {
    tool: 'reserving.frequency_severity',
    source: friedlandRef(fs7),
    cases: [{
      name: 'Column (7), ultimate claims of the auto collision insurer by accident half-year',
      input: { rows: fs7.rows.map(({ origin, counts, severity }) => ({ origin, counts, severity })) },
      expect: [
        ...fs7.rows.map((r, k) => ({ what: `${r.origin} ultimate ($000)`, printed: r.ultimate, tolerance: fsRounding(r), actual: (res: ToolResult) => values(res, 'ultimate')[k] / 1000 })),
        { what: 'total claim counts', printed: fs7.totals.counts, tolerance: 1e-9, actual: res => Number(res.values.total_counts) },
        { what: 'total ultimate ($000)', printed: fs7.totals.ultimate, tolerance: fs7.rows.reduce((s, r) => s + fsRounding(r), 0), actual: res => Number(res.values.total_ultimate) / 1000 },
      ],
    }],
  },
  {
    tool: 'reserving.frequency_severity',
    source: friedlandRef(fs8),
    cases: [{
      // Sheet 8's reported claims are printed to the thousand too: half a thousand more.
      name: 'Column (6), the IBNR those ultimates leave over reported claims',
      input: { rows: fs7.rows.map(({ origin, counts, severity }, k) => ({ origin, counts, severity, reported: fs8.rows[k].reported * 1000 })) },
      expect: fs8.rows.map((r, k) => ({ what: `${r.origin} IBNR ($000)`, printed: r.ibnr, tolerance: fsRounding(fs7.rows[k]) + 0.5, actual: (res: ToolResult) => values(res, 'ibnr')[k] / 1000 })),
    }],
  },
  ...[F.ch11_exhibit3_sheet10, F.ch11_exhibit4_sheet3].map(exhibit => {
    const line = (n: number) => (exhibit.rows as Record<string, { values: number[] }>)[String(n)].values
    return {
      tool: 'reserving.frequency_severity',
      source: friedlandRef(exhibit),
      cases: [{
        name: 'Lines (5) and (8), projected ultimate claims and estimated IBNR',
        input: { rows: exhibit.origins.map((origin, k) => ({ origin, counts: line(3)[k], severity: line(4)[k], reported: line(6)[k] })) },
        expect: exhibit.origins.flatMap((origin, k) => [
          { what: `${origin} ultimate`, printed: line(5)[k], tolerance: 0.5 * line(4)[k] + DOLLAR, actual: (res: ToolResult) => values(res, 'ultimate')[k] },
          { what: `${origin} IBNR`, printed: line(8)[k], tolerance: 0.5 * line(4)[k] + DOLLAR, actual: (res: ToolResult) => values(res, 'ibnr')[k] },
        ]),
      }],
    }
  }),
)

// Friedland, Chapter 12: the case outstanding development technique on U.S.
// industry auto. The exhibit prints its paid claims incremental, so the check
// adds them up into the cumulative triangle the tool takes. Friedland selects
// the latest three years' simple average and projects on the three decimals he
// prints, which is the tool's "3 decimals" choice.
const co = F.ch12_exhibit1_sheet1
const coUnpaid = F.ch12_exhibit1_sheet5
const coInput = {
  latest: 3,
  rounding: 'three',
  to_ultimate: F.ch12_exhibit1_sheet2.to_ultimate,
  case: { origins: co.case.origins, ages: co.case.ages, values: co.case.values },
  paid: {
    origins: co.incremental_paid.origins,
    ages: co.incremental_paid.ages,
    values: co.incremental_paid.values.map(row => {
      let running = 0
      return row.map(v => (v === null ? null : (running += v)))
    }),
  },
}
CHECKS.push(
  ...[
    { exhibit: F.ch12_exhibit1_sheet2, key: 'paid_ratios', what: 'incremental paid claims to previous case outstanding' },
    { exhibit: F.ch12_exhibit1_sheet3, key: 'case_ratios', what: 'case outstanding to previous case outstanding' },
  ].map(({ exhibit, key, what }) => ({
    tool: 'reserving.case_outstanding_development',
    source: friedlandRef(exhibit),
    cases: [{
      name: `The latest three years' average ratio of ${what}`,
      input: coInput,
      expect: exhibit.latest_3.map((printed, k) => ({ what: `${co.case.ages[k]}–${co.case.ages[k + 1]}`, printed, tolerance: FACTOR, actual: (res: ToolResult) => values(res, key)[k] })),
    }],
  })),
  {
    tool: 'reserving.case_outstanding_development',
    source: friedlandRef(coUnpaid),
    cases: [{
      name: 'Columns (4), (6) and (7), projected ultimate claims, IBNR and the unpaid claim estimate',
      input: coInput,
      expect: [
        ...coUnpaid.rows.flatMap((r, k) => [
          { what: `${r.origin} ultimate`, printed: r.ultimate, tolerance: DOLLAR, actual: (res: ToolResult) => values(res, 'ultimate')[k] },
          { what: `${r.origin} IBNR`, printed: r.ibnr, tolerance: DOLLAR, actual: (res: ToolResult) => values(res, 'ibnr')[k] },
          { what: `${r.origin} unpaid`, printed: r.unpaid, tolerance: DOLLAR, actual: (res: ToolResult) => values(res, 'unpaid')[k] },
        ]),
        // Each origin is printed to the unit, and the total adds them before rounding.
        { what: 'total ultimate', printed: coUnpaid.totals.ultimate, tolerance: 1 + 1e-6, actual: res => Number(res.values.total_ultimate) },
        { what: 'total IBNR', printed: coUnpaid.totals.ibnr, tolerance: 1 + 1e-6, actual: res => Number(res.values.total_ibnr) },
        { what: 'total unpaid', printed: coUnpaid.totals.unpaid, tolerance: 1 + 1e-6, actual: res => Number(res.values.total_unpaid) },
      ],
    }],
  },
)

// Friedland, Chapter 13: the two Berquist-Sherman adjustments.
type PrintedTriangle = { origins: string[]; ages: number[]; values: (number | null)[][] }
const cells = (printed: PrintedTriangle, tolerance: (i: number, j: number, value: number) => number, read: (res: ToolResult) => (number | null)[][]) =>
  printed.values.flatMap((row, i) => row.flatMap((value, j) => (value === null ? [] : [{
    what: `${printed.origins[i]} at ${printed.ages[j]}`,
    printed: value,
    tolerance: tolerance(i, j, value),
    actual: (res: ToolResult) => read(res)[i][j] ?? NaN,
  }])))
const triangleOf = (res: ToolResult) => (res.values.triangle as PrintedTriangle).values

// The medical malpractice insurer's reported claims at the latest case
// adequacy, from its reported, paid and open-count triangles and the 15% trend
// the exhibit prints. Every cell, to the dollar.
const bsCase = F.ch13_exhibit1_sheet6
CHECKS.push({
  tool: 'reserving.case_adequacy_adjustment',
  source: friedlandRef(bsCase),
  cases: [{
    name: 'The adjusted reported claim triangle',
    input: {
      trend: bsCase.severity_trend,
      reported: F.ch13_exhibit1_sheet1.reported,
      paid: F.ch13_exhibit1_sheet2.paid,
      open: F.ch13_exhibit1_sheet4.open_counts,
    },
    expect: [
      ...cells(bsCase.adjusted_reported, () => DOLLAR, triangleOf),
      ...cells(bsCase.adjusted_average_case, () => DOLLAR, res => res.values.average_case as (number | null)[][]),
    ],
  }],
})

// The auto bodily injury insurer's paid claims at the latest settlement rate.
// The exhibit carries more decimals than it prints: its ultimate counts are
// printed whole and its paid claims to the thousand. The adjusted closed
// counts are held to half a claim on the ultimate count and half on the
// printed figure. An adjusted paid cell is read off a curve whose slope is at
// most the steepest b of its accident year times the cell, so it is held to
// half a claim along that slope, half a thousand on each of the curve's two
// points, and the printed thousand. The latest diagonal is not adjusted, and
// is held exactly.
const bsPaid = F.ch13_exhibit2_sheet1.paid
const bsClosed = F.ch13_exhibit2_sheet2.closed_counts
const bsCounts = F.ch13_exhibit2_sheet4.rows
const steepest = bsPaid.values.map((row, i) => {
  let b = 0
  for (let j = 1; j < row.length && row[j] !== null; j++) {
    b = Math.max(b, Math.abs(Math.log(row[j]! / row[j - 1]!) / (bsClosed.values[i][j]! - bsClosed.values[i][j - 1]!)))
  }
  return b
})
const onDiagonal = (i: number, j: number) => j === bsPaid.ages.length - 1 - i
const bsSettlementInput = { paid: bsPaid, closed: bsClosed, rows: bsCounts.map(r => ({ origin: r.origin, counts: r.ultimate_counts })) }
CHECKS.push(
  {
    tool: 'reserving.settlement_rate_adjustment',
    source: friedlandRef(F.ch13_exhibit2_sheet5),
    cases: [{
      name: 'The adjusted closed claim counts',
      input: bsSettlementInput,
      expect: cells(F.ch13_exhibit2_sheet5.adjusted_closed_counts, (i, j) => (onDiagonal(i, j) ? 1e-9 : 1 + 1e-6), res => res.values.adjusted_closed as (number | null)[][]),
    }],
  },
  {
    tool: 'reserving.settlement_rate_adjustment',
    source: friedlandRef(F.ch13_exhibit2_sheet8),
    cases: [{
      name: 'The adjusted paid claim triangle',
      input: bsSettlementInput,
      expect: cells(F.ch13_exhibit2_sheet8.adjusted_paid, (i, j, value) => (onDiagonal(i, j) ? 1e-9 : 0.5 + 1 + 0.5 * steepest[i] * value), triangleOf),
    }],
  },
)

// Friedland, Chapter 17: unpaid ULAE by the classical and Kittel techniques,
// for XYZ Insurer (Exhibits I and II, each with all of the IBNR and with the
// pure IBNR alone) and for PQR Insurer (Exhibit IV, Sheet 2, which prints both
// techniques side by side, the classical in the first column of each line).
type UlaeExhibit = {
  rows: { year: string; paid_ulae: number; paid: number; reported?: number; average?: number; paid_ratio?: number; ratio: number }[]
  totals: { paid_ratio?: number; ratio: number; average?: number }
  lines: Record<string, { values: number[] }>
}
const ulaeLine = (exhibit: UlaeExhibit, n: number, column = 0) => exhibit.lines[String(n)].values[column]
const ulaeRatios = (exhibit: UlaeExhibit, kittel: boolean) => [
  ...exhibit.rows.map((r, k) => ({ what: `${r.year} ratio`, printed: kittel ? r.ratio : r.paid_ratio ?? r.ratio, tolerance: FACTOR, actual: (res: ToolResult) => values(res, 'ratios')[k] })),
  { what: 'all-year ratio', printed: kittel ? exhibit.totals.ratio : exhibit.totals.paid_ratio ?? exhibit.totals.ratio, tolerance: FACTOR, actual: (res: ToolResult) => Number(res.values.all_year_ratio) },
  ...(kittel ? exhibit.rows.map((r, k) => ({ what: `${r.year} average of paid and reported`, printed: r.average!, tolerance: DOLLAR, actual: (res: ToolResult) => values(res, 'bases')[k] })) : []),
]
const ulaeRows = (exhibit: UlaeExhibit, kittel: boolean) => exhibit.rows.map(r => (kittel ? { year: r.year, paid_ulae: r.paid_ulae, paid: r.paid, reported: r.reported } : { year: r.year, paid_ulae: r.paid_ulae, paid: r.paid }))
const unpaidUlae = (what: string, printed: number) => [{ what, printed, tolerance: DOLLAR, actual: (res: ToolResult) => Number(res.values.unpaid_ulae) }]
CHECKS.push(
  ...[
    { tool: 'reserving.ulae_classical', exhibit: F.ch17_exhibit1, kittel: false, selected: 5, held: 6, ibnr: 7, pure: 8, total: 9, onPure: 10 },
    { tool: 'reserving.ulae_kittel', exhibit: F.ch17_exhibit2, kittel: true, selected: 8, held: 9, ibnr: 10, pure: 11, total: 12, onPure: 13 },
  ].map(({ tool, exhibit, kittel, selected, held, ibnr, pure, total, onPure }) => {
    const input = { rows: ulaeRows(exhibit, kittel), selected: ulaeLine(exhibit, selected), case: ulaeLine(exhibit, held), ibnr: ulaeLine(exhibit, ibnr) }
    return {
      tool,
      source: friedlandRef(exhibit),
      cases: [
        { name: `The yearly ratios, and line (${total}), unpaid ULAE with all of the IBNR`, input, expect: [...ulaeRatios(exhibit, kittel), ...unpaidUlae('unpaid ULAE', ulaeLine(exhibit, total))] },
        { name: `Line (${onPure}), unpaid ULAE with the pure IBNR alone`, input: { ...input, ibnr_basis: 'pure', pure: ulaeLine(exhibit, pure) }, expect: unpaidUlae('unpaid ULAE', ulaeLine(exhibit, onPure)) },
      ],
    }
  }),
  ...[false, true].map(kittel => {
    const exhibit: UlaeExhibit = F.ch17_exhibit4_sheet2
    const column = kittel ? 1 : 0
    return {
      tool: kittel ? 'reserving.ulae_kittel' : 'reserving.ulae_classical',
      source: friedlandRef(F.ch17_exhibit4_sheet2),
      cases: [{
        name: `The yearly ratios, and line (11), unpaid ULAE by the ${kittel ? 'Kittel' : 'classical'} technique`,
        input: { rows: ulaeRows(exhibit, kittel), selected: ulaeLine(exhibit, 8, column), case: ulaeLine(exhibit, 9, column), ibnr: ulaeLine(exhibit, 10, column) },
        expect: [...ulaeRatios(exhibit, kittel), ...unpaidUlae('unpaid ULAE ($000)', ulaeLine(exhibit, 11, column))],
      }],
    }
  }),
)

// Werner & Modlin: the loss ratio method's two worked indications, and the
// classical credibility standard and square-root rule — the chapter's own
// example and the three appendix exhibits that apply it.
CHECKS.push(
  ...[
    { exhibit: W.a7_lr_indication, loss: 11, fixed: 12 as number | null, variable: 13, profit: 14, plr: 15, change: 16 },
    // Appendix C treats every expense, with ULAE, as variable: no fixed provision.
    { exhibit: W.c7_lr_indication, loss: 8, fixed: null, variable: 9, profit: 10, plr: 11, change: 12 },
  ].map(({ exhibit, loss, fixed, variable, profit, plr, change }) => ({
    tool: 'ratemaking.loss_ratio_method',
    source: wernerRef(exhibit),
    cases: [{
      name: `Rows (${plr}) and (${change}), the permissible loss ratio and indicated rate change`,
      input: { loss_ratio: row(exhibit, loss), fixed: fixed === null ? 0 : row(exhibit, fixed), variable: row(exhibit, variable), profit: row(exhibit, profit) },
      expect: [
        { what: 'variable permissible loss ratio', printed: row(exhibit, plr), tolerance: PERCENT, actual: (r: ToolResult) => Number(r.values.variable_permissible_loss_ratio) },
        { what: 'indicated rate change', printed: row(exhibit, change), tolerance: PERCENT, actual: (r: ToolResult) => Number(r.values.indicated_change) },
      ],
    }],
  })),
  {
    tool: 'credibility.full_credibility_standard',
    source: wernerRef(W.ch12_full_standard),
    cases: [{
      name: 'the claims needed for full credibility at the chapter\'s p and k',
      input: { basis: 'frequency', p: W.ch12_full_standard.p, k: W.ch12_full_standard.k },
      expect: [
        { what: 'standard normal quantile', printed: W.ch12_full_standard.z, tolerance: FACTOR, actual: (r: ToolResult) => Number(r.values.z) },
        { what: 'full credibility standard', printed: W.ch12_full_standard.standard, tolerance: DOLLAR, actual: (r: ToolResult) => Number(r.values.standard) },
      ],
    }],
  },
  {
    tool: 'credibility.partial_credibility',
    source: wernerRef(W.ch12_square_root_rule),
    cases: [{
      name: 'the square root rule at the chapter\'s claim count',
      input: { claims: W.ch12_square_root_rule.claims, standard: W.ch12_square_root_rule.standard },
      // The chapter prints Z to two decimals.
      expect: [{ what: 'Z', printed: W.ch12_square_root_rule.z, tolerance: 0.005 + 1e-9, actual: (r: ToolResult) => Number(r.values.z) }],
    }],
  },
  ...[
    { exhibit: W.a8_credibility, claims: 1, standard: 2, z: 3 },
    { exhibit: W.b5_pp_indication, claims: 9, standard: 10, z: 11 },
    { exhibit: W.c7_lr_indication, claims: 13, standard: 14, z: 15 },
  ].map(({ exhibit, claims, standard, z }) => ({
    tool: 'credibility.partial_credibility',
    source: wernerRef(exhibit),
    cases: [{
      name: `Row (${z}), the credibility of ${row(exhibit, claims)} claims`,
      input: { claims: row(exhibit, claims), standard: row(exhibit, standard) },
      expect: [{ what: 'Z', printed: row(exhibit, z), tolerance: PERCENT, actual: (r: ToolResult) => Number(r.values.z) }],
    }],
  })),
)

// Werner & Modlin's three indications, each blended with its complement at the
// credibility the exhibit prints: Appendix A's indicated change with the
// trended present rates indication, Appendix B's pure premium with the
// regional one, and Appendix C's change with the countrywide indication.
CHECKS.push(
  ...[
    { exhibit: W.a7_lr_indication, amounts: false, indication: 16, z: 17, complement: 18, weighted: 19 },
    { exhibit: W.b5_pp_indication, amounts: true, indication: 8, z: 11, complement: 12, weighted: 13 },
    { exhibit: W.c7_lr_indication, amounts: false, indication: 12, z: 15, complement: 16, weighted: 17 },
  ].map(({ exhibit, amounts, indication, z, complement, weighted }) => ({
    tool: 'ratemaking.credibility_weighting',
    source: wernerRef(exhibit),
    cases: [{
      name: `Row (${weighted}), the credibility-weighted ${amounts ? 'pure premium' : 'indicated rate change'}`,
      input: amounts
        ? { kind: 'amount', z: row(exhibit, z), indication_amount: row(exhibit, indication), complement_amount: row(exhibit, complement) }
        : { kind: 'change', z: row(exhibit, z), indication: row(exhibit, indication), complement: row(exhibit, complement) },
      // A pure premium is printed to the cent, a rate change to a tenth of a percent.
      expect: [{ what: 'credibility-weighted estimate', printed: row(exhibit, weighted), tolerance: amounts ? 0.005 + 1e-9 : PERCENT, actual: (r: ToolResult) => Number(r.values.weighted) }],
    }],
  })),
)

// Werner & Modlin's ratemaking exhibits: Appendix A's (semi-annual auto) rate
// level, trend and expense exhibits, Appendix B's (annual homeowners) pure
// premium indication and loss trend, and Chapter 4's example policies. Each
// appendix's assumptions — the policy term, the effective date, how long the
// rates will be in effect — are read off its first page with the rest.
const FOUR = 0.00005 + 1e-9
const A1 = W.a1_assumptions
const B1 = W.b1_assumptions

CHECKS.push(
  {
    tool: 'ratemaking.pure_premium_method',
    source: wernerRef(W.b5_pp_indication),
    cases: [{
      // Row (16)'s total pure premium carries row (17)'s reinsurance cost per exposure, as row (22) adds it.
      name: 'Rows (21) and (22), the variable permissible loss ratio and indicated rate',
      input: {
        pure_premium: row(W.b5_pp_indication, 16) + row(W.b5_pp_indication, 17),
        fixed: row(W.b5_pp_indication, 18),
        variable: row(W.b5_pp_indication, 19),
        profit: row(W.b5_pp_indication, 20),
      },
      expect: [
        { what: 'variable permissible loss ratio', printed: row(W.b5_pp_indication, 21), tolerance: PERCENT, actual: (r: ToolResult) => Number(r.values.variable_permissible_loss_ratio) },
        // Three inputs printed to the cent, divided by the permissible loss ratio, beside the rate's own half cent.
        { what: 'indicated rate', printed: row(W.b5_pp_indication, 22), tolerance: 0.005 + 0.015 / row(W.b5_pp_indication, 21), actual: (r: ToolResult) => Number(r.values.indicated_rate) },
      ],
    }],
  },
  ...[
    { exhibit: W.a7_lr_indication, fixed: 12 as number | null, variable: 13, profit: 14, plr: 15, key: 'variable_permissible_loss_ratio' },
    { exhibit: W.b5_pp_indication, fixed: null, variable: 19, profit: 20, plr: 21, key: 'variable_permissible_loss_ratio' },
    // Appendix C treats every expense, ULAE included, as variable.
    { exhibit: W.c7_lr_indication, fixed: null, variable: 9, profit: 10, plr: 11, key: 'permissible_loss_ratio' },
  ].map(({ exhibit, fixed, variable, profit, plr, key }) => ({
    tool: 'ratemaking.permissible_loss_ratio',
    source: wernerRef(exhibit),
    cases: [{
      name: `Row (${plr}), the ${key === 'permissible_loss_ratio' ? '' : 'variable '}permissible loss ratio`,
      input: { fixed: fixed === null ? 0 : row(exhibit, fixed), variable: row(exhibit, variable), profit: row(exhibit, profit) },
      expect: [{ what: 'permissible loss ratio', printed: row(exhibit, plr), tolerance: PERCENT, actual: (r: ToolResult) => Number(r.values[key]) }],
    }],
  })),
  {
    tool: 'ratemaking.expense_ratios',
    source: wernerRef(W.a21_expenses),
    cases: [{
      // Each type's three years, summed: the exhibit's three-year weighted average.
      name: 'Rows (1)–(5) c, e and f, and the provisions (6) and (7)',
      input: {
        rows: W.a21_expenses.types.map(t => ({
          type: t.type,
          expenses: t.expenses.reduce((a, b) => a + b, 0),
          premium: t.premium.reduce((a, b) => a + b, 0),
          fixed_share: t.fixed_share,
        })),
      },
      expect: [
        ...W.a21_expenses.types.flatMap((t, k) => [
          { what: `${t.type}, three-year ratio`, printed: t.weighted, tolerance: PERCENT, actual: (r: ToolResult) => values(r, 'ratio')[k] },
          { what: `${t.type}, fixed`, printed: t.fixed, tolerance: PERCENT, actual: (r: ToolResult) => values(r, 'fixed')[k] },
          { what: `${t.type}, variable`, printed: t.variable, tolerance: PERCENT, actual: (r: ToolResult) => values(r, 'variable')[k] },
        ]),
        { what: 'fixed expense provision', printed: W.a21_expenses.fixed_provision, tolerance: PERCENT, actual: (r: ToolResult) => Number(r.values.fixed_provision) },
        { what: 'variable expense provision', printed: W.a21_expenses.variable_provision, tolerance: PERCENT, actual: (r: ToolResult) => Number(r.values.variable_provision) },
      ],
    }],
  },
  {
    tool: 'general.column_arithmetic',
    source: wernerRef(W.a21_expenses),
    cases: [{
      // Column c of each expense type: its three years of expenses over its three years of premium.
      name: 'Rows (1)–(5) c, the three-year ratios',
      input: {
        operation: 'divide',
        rows: W.a21_expenses.types.map(t => ({
          label: t.type,
          a: t.expenses.reduce((x, y) => x + y, 0),
          b: t.premium.reduce((x, y) => x + y, 0),
        })),
      },
      expect: W.a21_expenses.types.map((t, k) => (
        { what: `${t.type}, three-year ratio`, printed: t.weighted, tolerance: PERCENT, actual: (r: ToolResult) => values(r, 'result')[k] }
      )),
    }],
  },
  {
    tool: 'ratemaking.trend_fit',
    source: wernerRef(W.a11_premium_trend),
    // The fits are of the printed averages, column (3), as the exhibit's own are.
    cases: Object.entries(W.a11_premium_trend.fits).map(([n, printed]) => ({
      name: `the ${n}-point exponential fit to average written premium at current rate level`,
      input: { per_year: 4, latest: Number(n), points: W.a11_premium_trend.points.map(p => ({ period: p.quarter, value: p.average })) },
      expect: [{ what: `${n}-point annual trend`, printed, tolerance: PERCENT, actual: (r: ToolResult) => Number(r.values.trend) }],
    })),
  },
  {
    tool: 'ratemaking.trend_fit',
    source: wernerRef(W.a15_loss_trend),
    cases: (['frequency', 'severity', 'pure_premium'] as const).flatMap(measure => Object.entries(W.a15_loss_trend.fits).map(([n, fits]) => ({
      name: `the ${n}-point exponential fit to ${measure.replace('_', ' ')}`,
      input: { per_year: 4, latest: Number(n), points: W.a15_loss_trend.points.map(p => ({ period: p.quarter, value: p[measure] })) },
      expect: [{ what: `${n}-point ${measure.replace('_', ' ')} trend`, printed: fits[measure], tolerance: PERCENT, actual: (r: ToolResult) => Number(r.values.trend) }],
    }))),
  },
  ...[
    { exhibit: W.a19_loss_trend_periods, assumptions: A1, periodTolerance: 0.005 + 1e-9 },
    // Appendix B prints the period to one decimal.
    { exhibit: W.b12_loss_trend_periods, assumptions: B1, periodTolerance: 0.05 + 1e-9 },
  ].map(({ exhibit, assumptions, periodTolerance }) => {
    const latest = exhibit.rows[exhibit.rows.length - 1]
    return {
      tool: 'ratemaking.trend_factor',
      source: wernerRef(exhibit),
      cases: [{
        name: `Columns (5) and (6), the projected trend period and factor for accident year ${latest.year}`,
        input: { trend: latest.projected_trend, basis: 'accident', year: Number(latest.year), effective: assumptions.effective, in_effect: assumptions.in_effect_months, term: assumptions.term_months },
        expect: [
          { what: 'projected trend period', printed: latest.projected_period, tolerance: periodTolerance, actual: (r: ToolResult) => Number(r.values.period) },
          { what: 'projected trend factor', printed: latest.projected_factor, tolerance: FOUR, actual: (r: ToolResult) => Number(r.values.factor) },
        ],
      }],
    }
  }),
  // The same exhibits whole: every year's current trend to the latest point's
  // average date, then the projected trend on to the future one.
  ...[
    { exhibit: W.a19_loss_trend_periods, periodTolerance: 0.005 + 1e-9 },
    { exhibit: W.b12_loss_trend_periods, periodTolerance: 0.05 + 1e-9 },
  ].map(({ exhibit, periodTolerance }) => ({
    tool: 'ratemaking.two_step_trend',
    source: wernerRef(exhibit),
    cases: exhibit.rows.map(y => ({
      name: `Columns (2)–(7) for accident year ${y.year}, from ${exhibit.projected_from} to ${exhibit.projected_to}`,
      input: { past_trend: y.current_trend, future_trend: y.projected_trend, year: Number(y.year), trend_to: exhibit.projected_from, future: exhibit.projected_to },
      expect: [
        { what: 'current trend period', printed: y.current_period, tolerance: periodTolerance, actual: (r: ToolResult) => Number(r.values.past_period) },
        { what: 'current trend factor', printed: y.current_factor, tolerance: FOUR, actual: (r: ToolResult) => Number(r.values.past_factor) },
        { what: 'projected trend period', printed: y.projected_period, tolerance: periodTolerance, actual: (r: ToolResult) => Number(r.values.future_period) },
        { what: 'projected trend factor', printed: y.projected_factor, tolerance: FOUR, actual: (r: ToolResult) => Number(r.values.future_factor) },
        { what: 'total trend factor', printed: y.total, tolerance: FOUR, actual: (r: ToolResult) => Number(r.values.factor) },
      ],
    })),
  })),
  {
    tool: 'ratemaking.on_level_factors',
    source: wernerRef(W.a10_rate_level_factors),
    cases: [{
      // The exhibit weights the cumulative rate levels as Current Rate Level - 1 prints them, to four decimals.
      name: 'Columns (1a), (2) and (4), by the parallelogram method on Current Rate Level - 1\'s history',
      input: {
        changes: W.a9_rate_changes.groups.filter(g => g.date !== null).map(g => ({ date: g.date, change: g.change })),
        term: A1.term_months,
        basis: 'calendar',
        first: Number(W.a10_rate_level_factors.rows[0].year),
        last: Number(W.a10_rate_level_factors.rows[W.a10_rate_level_factors.rows.length - 1].year),
        rounding: 'four',
      },
      expect: W.a10_rate_level_factors.rows.flatMap((y, k) => [
        ...y.portions.map((p, g) => ({ what: `${y.year}, group ${W.a9_rate_changes.groups[g].group}`, printed: p, tolerance: FOUR, actual: (r: ToolResult) => (r.values.portions as number[][])[k][g] })),
        { what: `${y.year} average rate level`, printed: y.average, tolerance: FOUR, actual: (r: ToolResult) => values(r, 'averages')[k] },
        { what: `${y.year} on-level factor`, printed: y.factor, tolerance: FOUR, actual: (r: ToolResult) => values(r, 'factors')[k] },
      ]),
    }],
  },
  ...[
    { exhibit: W.ch4_annual_written, written: '4.7', earned: null as string | null, earnedExhibit: null as typeof W.ch4_annual_earned | null, term: 12, basis: 'calendar' },
    { exhibit: W.ch4_annual_earned, written: null, earned: '4.11', earnedExhibit: null, term: 12, basis: 'calendar' },
    { exhibit: W.ch4_annual_earned, written: '4.13', earned: '4.13', earnedExhibit: null, term: 12, basis: 'policy' },
    { exhibit: W.ch4_semiannual, written: '4.18', earned: '4.19', earnedExhibit: null, term: 6, basis: 'calendar' },
    { exhibit: W.ch4_semiannual, written: '4.20', earned: '4.21', earnedExhibit: null, term: 6, basis: 'policy' },
  ].map(({ exhibit, written, earned, term, basis }) => {
    const tables = exhibit.tables as Record<string, { years: string[]; policies: { policy: string; effective: string; exposure: number }[]; by_year: number[] }>
    const table = tables[(written ?? earned)!]
    const asOf = Number(table.years[table.years.length - 1].slice(3))
    return {
      tool: 'ratemaking.earned_premium',
      source: (() => {
        const named = [written, earned].filter((t, i, all) => t && all.indexOf(t) === i)
        return wernerRef({ ...exhibit, locator: `Chapter 4, Table${named.length > 1 ? 's' : ''} ${named.join(' and ')}` })
      })(),
      cases: [{
        name: `${basis === 'policy' ? 'policy' : 'calendar'} year exposures of ${term}-month policies, as of 12/31/${asOf}`,
        input: { term, basis, as_of: asOf, policies: table.policies.map(p => ({ policy: p.policy, effective: p.effective, amount: p.exposure })) },
        expect: [
          ...(written ? tables[written].by_year.map((v, k) => ({ what: `${tables[written].years[k]} written`, printed: v, tolerance: 0.005 + 1e-9, actual: (r: ToolResult) => values(r, 'written')[k] })) : []),
          ...(earned ? tables[earned].by_year.map((v, k) => ({ what: `${tables[earned].years[k]} earned`, printed: v, tolerance: 0.005 + 1e-9, actual: (r: ToolResult) => values(r, 'earned')[k] })) : []),
        ],
      }],
    }
  }),
)

/** Run one check: every printed value the tool doesn't reproduce at the source's precision. */
export function verifyCheck(check: ToolCheck): CheckMismatch[] {
  const spec = toolById(check.tool)
  if (!spec) throw new Error(`No tool ${check.tool}`)
  const out: CheckMismatch[] = []
  for (const c of check.cases) {
    const result = runTool(spec, c.input)
    for (const e of c.expect) {
      const actual = e.actual(result)
      if (!(Math.abs(actual - e.printed) <= e.tolerance)) {
        out.push({ tool: check.tool, locator: check.source.locator, case: c.name, what: e.what, printed: e.printed, actual })
      }
    }
  }
  return out
}

/** What a tool says it was tested against: the sources of its checks — one per exhibit, then the questions. */
/**
 * What MCT Ratio is tested against beyond the published examples: OSFI's own
 * filings, every insurer's filed ratio recomputed from its filed lines
 * (`filings.test.ts` runs every one, and holds the count and quarters said
 * here to the filings file), and the one MCT calculation the question bank
 * prints — a written question, so `filings.test.ts` marks it rather than the
 * multiple-choice checks in `questionChecks.ts`.
 */
export const FILED_CHECKS: { tool: string; source: SourceRef; filings?: { count: number; from: string; to: string } }[] = [
  {
    tool: 'capital.mct_ratio',
    filings: { count: 1909, from: '2023Q1', to: '2026Q2' },
    source: {
      title: 'Every MCT and BAAT ratio filed with OSFI, Q1 2023 to Q2 2026 (1,909 filings)',
      url: 'https://open.canada.ca/data/en/dataset/4c6c515f-7c44-4bb6-ab56-c5f79f75f705',
      locator: 'PC4 page 10.00, lines 10–140',
    },
  },
  {
    tool: 'capital.mct_ratio',
    source: { question: 'cas6c-2017s-q24', title: 'CAS Exam 6C, Spring 2017, question 24', url: '/quiz?ids=cas6c-2017s-q24', locator: 'part a' },
  },
]

export function checksFor(toolId: string): SourceRef[] {
  return [
    ...FILED_CHECKS.filter(c => c.tool === toolId).map(c => c.source),
    ...CHECKS.filter(c => c.tool === toolId).map(c => c.source),
    ...QUESTION_CHECKS.filter(q => q.steps.some(s => s.tool === toolId)).map(questionRef),
  ]
}

/** How many printed values a tool's checks hold it to. */
export function checkedValueCount(toolId: string): number {
  return CHECKS.filter(c => c.tool === toolId).reduce((n, c) => n + c.cases.reduce((m, k) => m + k.expect.length, 0), 0)
}

/** Work one published question through its chain of tools; the number it comes to. */
export function runQuestionCheck(q: QuestionCheck): number {
  const results: ToolResult[] = []
  for (const step of q.steps) {
    const spec = toolById(step.tool)
    if (!spec) throw new Error(`No tool ${step.tool}`)
    results.push(runTool(spec, step.input(results)))
  }
  return q.value(results)
}
