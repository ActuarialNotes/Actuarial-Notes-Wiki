/**
 * The Projects preview's **demo** (`components/practice/ProjectDemo.tsx`): one
 * invented case **for the exam in focus**, played through the four steps of
 * `PROJECT_LOOP`, a step every few seconds, each step a button that jumps to it.
 *
 * Every exam gets a case in its own subject (a loan for FM, a GLM for MAS-I,
 * a reserve triangle for Exam 5, a memo for the DISCs), and every case has
 * the same four parts: a brief (who asks, what, and the file), the work (a
 * table worked out in the exam's workspace, or a memo's points), what is
 * submitted, and the results with the examiner's note. An exam with no case
 * of its own gets the audit, which fits any exam.
 *
 * Everything the demo prints is here, and its figures are worked out rather
 * than typed: each table's result row is computed from the rows above it, so
 * what is on screen does the arithmetic it shows.
 */

import { PROJECT_LOOP, PILOT_EXAM } from './projectPreview'

/** How long each step plays before the next. */
export const PROJECT_DEMO_STEP_MS = 3000

/** The step after this one; the demo goes round. */
export function nextDemoStep(step: number, count: number = PROJECT_LOOP.length): number {
  return (step + 1) % count
}

/** How a step's piece of the progress bar is drawn. */
export type DemoSegment = 'done' | 'current' | 'todo'

export function demoSegment(index: number, step: number): DemoSegment {
  if (index < step) return 'done'
  return index === step ? 'current' : 'todo'
}

// ── The shape of a case ──────────────────────────────────────────────────────

/** A worked table: rows of inputs, then the row computed from them. */
export interface DemoTable {
  columns: string[]
  /** A blank cell is null (a triangle's missing corner). */
  rows: { label: string; cells: (string | null)[] }[]
  result: { label: string; cells: string[] }
  /** The line under the table: the step that gives the answer. */
  formula: string
}

export interface DemoCase {
  brief: { from: string; ask: string; file: string }
  /** The workspace pills; the first is the one the work is shown in. */
  workspaces: string[]
  work: { kind: 'table'; table: DemoTable } | { kind: 'notes'; heading: string; points: string[] }
  /** What the work step's picture shows, for a screen reader. */
  workScene: string
  submit: { title: string; figure: string }
  results: { checks: { label: string; mark: 'correct' | 'partial' }[]; note: string }
}

// ── Formatting ───────────────────────────────────────────────────────────────

const round = (x: number, d: number) => Math.round(x * 10 ** d) / 10 ** d
const fixed = (x: number, d = 2) => x.toFixed(d)
const whole = (x: number) => Math.round(x).toLocaleString('en-US')
const money = (x: number) => x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const pct = (x: number) => `${(x * 100).toFixed(1)}%`
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0)
const mean = (xs: number[]) => sum(xs) / xs.length

/** The spreadsheet cells of a table's result row: a header row, then the rows, with the labels in column A. */
export function resultRange(table: Pick<DemoTable, 'rows' | 'result'>): string {
  const row = table.rows.length + 2
  return `B${row}:${columnLetter(table.result.cells.length - 1)}${row}`
}

/** A table and the line under it, the line given the result row's cells. */
function withFormula(table: Omit<DemoTable, 'formula'>, formula: (range: string) => string): DemoTable {
  return { ...table, formula: formula(resultRange(table)) }
}

/** A column's letter in the spreadsheet: the labels are in A, the first column B. */
export const columnLetter = (i: number) => String.fromCharCode('B'.charCodeAt(0) + i)

// ── Exam 5: development factors (the pilot) ──────────────────────────────────

/** The triangle's development periods, in months, as the columns are headed. */
export const DEMO_AGES = ['12–24', '24–36', '36–48', '48–60'] as const

/**
 * Age-to-age factors by accident year, evaluated at the end of 2024: each
 * year is twelve months younger than the one before, so has one factor fewer.
 */
export const DEMO_TRIANGLE: { year: number; factors: number[] }[] = [
  { year: 2020, factors: [1.84, 1.22, 1.07, 1.03] },
  { year: 2021, factors: [1.79, 1.25, 1.05] },
  { year: 2022, factors: [1.91, 1.19] },
  { year: 2023, factors: [1.86] },
]

/** The tail factor selected beyond the last age. */
export const DEMO_TAIL = 1.02

/** Each age's selected factor (the straight average of its column), then the tail. */
export function demoSelections(
  triangle: { factors: number[] }[] = DEMO_TRIANGLE,
  tail: number = DEMO_TAIL,
): number[] {
  const ages = Math.max(...triangle.map(r => r.factors.length))
  const selected = Array.from({ length: ages }, (_, age) => {
    const column = triangle.flatMap(r => (age < r.factors.length ? [r.factors[age]] : []))
    return round(mean(column), 2)
  })
  return [...selected, tail]
}

/** The factor from the first age to ultimate: the product of the selections. */
export function demoUltimateFactor(selections: number[] = demoSelections()): number {
  return round(selections.reduce((a, b) => a * b, 1), 2)
}

function reservingCase(): DemoCase {
  const selections = demoSelections()
  const table = withFormula({
    columns: [...DEMO_AGES, 'Tail'],
    rows: DEMO_TRIANGLE.map(r => ({
      label: `AY ${r.year}`,
      cells: [...DEMO_AGES, 'Tail'].map((_, age) => (age < r.factors.length ? fixed(r.factors[age]) : null)),
    })),
    result: { label: 'Selected', cells: selections.map(f => fixed(f)) },
  }, range => `12 to ultimate: =PRODUCT(${range}) → ${fixed(demoUltimateFactor(selections))}`)
  return {
    brief: { from: 'Head of Reserving', ask: 'Are our reserves for auto liability enough?', file: 'claims.csv' },
    workspaces: ['Spreadsheet', 'R', 'Python'],
    work: { kind: 'table', table },
    workScene: 'In a spreadsheet, the development factors fill a triangle and a factor is selected for each age.',
    submit: { title: 'Reserve review', figure: 'Indicated reserve' },
    results: {
      checks: [
        { label: 'Development factors', mark: 'correct' },
        { label: 'Indicated reserve', mark: 'correct' },
        { label: 'Report', mark: 'partial' },
      ],
      note: 'The data hid a change in case reserving in 2021. You found it.',
    },
  }
}

// ── Exam P: a probability, simulated then exact ──────────────────────────────

/** Claims a day are Poisson with this mean. */
export const P_MEAN = 2
/** How many simulated days fell on 0, 1, 2, 3 and 4 or more claims. */
export const P_SIMULATED = [131, 276, 268, 183, 142]

/** The exact chance of 0, 1, 2, 3, then 4 or more claims. */
export function poissonColumns(lambda = P_MEAN): number[] {
  let term = Math.exp(-lambda)
  const exact = [0, 1, 2, 3].map(k => {
    if (k > 0) term *= lambda / k
    return term
  })
  return [...exact, 1 - sum(exact)]
}

function probabilityCase(): DemoCase {
  const runs = sum(P_SIMULATED)
  const exact = poissonColumns()
  return {
    brief: { from: 'Claims manager', ask: 'How often will a day bring more than three claims?', file: 'daily_claims.csv' },
    workspaces: ['Simulator', 'Calculator'],
    work: {
      kind: 'table',
      table: {
        columns: ['0', '1', '2', '3', '4+'],
        rows: [{ label: 'Simulated', cells: P_SIMULATED.map(n => fixed(n / runs, 3)) }],
        result: { label: 'Exact', cells: exact.map(p => fixed(p, 3)) },
        formula: `P(N > 3) = 1 − P(N ≤ 3) → ${fixed(exact[4], 3)}`,
      },
    },
    workScene: `A simulator counts claims over ${whole(runs)} days, then the exact Poisson chances are worked out beside them.`,
    submit: { title: 'Claims forecast', figure: 'Chance of more than 3' },
    results: {
      checks: [
        { label: 'Simulated estimate', mark: 'correct' },
        { label: 'Exact probability', mark: 'correct' },
        { label: 'Working', mark: 'partial' },
      ],
      note: 'One day was logged twice in the data. You counted it once.',
    },
  }
}

// ── FM: a loan schedule ──────────────────────────────────────────────────────

export const FM_LOAN = { amount: 10000, rate: 0.05, years: 4 }

/** The level payment, and each year's interest, principal and balance after. */
export function loanSchedule({ amount, rate, years } = FM_LOAN) {
  const payment = (amount * rate) / (1 - (1 + rate) ** -years)
  let balance = amount
  const rows = Array.from({ length: years }, () => {
    const interest = balance * rate
    const principal = payment - interest
    balance -= principal
    return { interest, principal, balance: Math.abs(balance) < 1e-6 ? 0 : balance }
  })
  return { payment, rows }
}

function loanCase(): DemoCase {
  const { payment, rows } = loanSchedule()
  return {
    brief: { from: 'Treasurer', ask: 'What will the new loan cost us each year?', file: 'loan_terms.pdf' },
    workspaces: ['Spreadsheet', 'R', 'Python'],
    work: {
      kind: 'table',
      table: {
        columns: rows.map((_, i) => `Year ${i + 1}`),
        rows: [
          { label: 'Interest', cells: rows.map(r => whole(r.interest)) },
          { label: 'Principal', cells: rows.map(r => whole(r.principal)) },
        ],
        result: { label: 'Balance', cells: rows.map(r => whole(r.balance)) },
        formula: `Payment: =PMT(5%,4,-10000) → ${money(payment)}`,
      },
    },
    workScene: 'In a spreadsheet, a loan is amortized year by year down to a zero balance.',
    submit: { title: 'Loan schedule', figure: 'Annual payment' },
    results: {
      checks: [
        { label: 'Annual payment', mark: 'correct' },
        { label: 'Schedule', mark: 'correct' },
        { label: 'Report', mark: 'partial' },
      ],
      note: 'The term sheet’s 5% was an annual effective rate, not a nominal one. You checked.',
    },
  }
}

// ── FAM: a term insurance ────────────────────────────────────────────────────

export const FAM_TERM = { age: 60, q: [0.01, 0.011, 0.012], rate: 0.05, benefit: 1000 }

/** Each policy year's survival to its start, discount and expected cost. */
export function termInsurance({ q, rate, benefit } = FAM_TERM) {
  let alive = 1
  return q.map((qx, k) => {
    const survive = alive
    alive *= 1 - qx
    const discount = (1 + rate) ** -(k + 1)
    return { q: qx, survive, discount, cost: round(benefit * survive * qx * discount, 2) }
  })
}

function termCase(): DemoCase {
  const years = termInsurance()
  const apv = sum(years.map(y => y.cost))
  return {
    brief: { from: 'Pricing lead', ask: 'What should a 3-year term policy at age 60 cost?', file: 'mortality.csv' },
    workspaces: ['Spreadsheet', 'R', 'Python'],
    work: {
      kind: 'table',
      table: withFormula({
        columns: years.map((_, k) => `Age ${FAM_TERM.age + k}`),
        rows: [
          { label: 'q', cells: years.map(y => fixed(y.q, 3)) },
          { label: 'Survive', cells: years.map(y => fixed(y.survive, 3)) },
          { label: 'Discount', cells: years.map(y => fixed(y.discount, 3)) },
        ],
        result: { label: 'Cost', cells: years.map(y => fixed(y.cost)) },
        }, range => `Net single premium: =SUM(${range}) → ${fixed(apv)} per 1,000`),
    },
    workScene: 'In a spreadsheet, each policy year’s chance of a death claim is discounted and summed.',
    submit: { title: 'Pricing memo', figure: 'Net single premium' },
    results: {
      checks: [
        { label: 'Mortality rates', mark: 'correct' },
        { label: 'Net single premium', mark: 'correct' },
        { label: 'Report', mark: 'partial' },
      ],
      note: 'The table mixed smoker and non-smoker rates. You split them.',
    },
  }
}

// ── ALTAM: a multiple-state model ────────────────────────────────────────────

/** Yearly moves between Healthy, Sick and Dead. */
export const ALTAM_MATRIX = [
  [0.9, 0.07, 0.03],
  [0.4, 0.5, 0.1],
  [0, 0, 1],
]

/** Where a life healthy today is at the end of each year, and the sick pay's value. */
export function multipleState(years = 4, matrix = ALTAM_MATRIX, rate = 0.05, benefit = 1000) {
  let state = [1, 0, 0]
  return Array.from({ length: years }, (_, t) => {
    state = [0, 1, 2].map(j => sum(state.map((p, i) => p * matrix[i][j])))
    // To the cent, so the expected cost is the sum of what is on screen.
    return { healthy: state[0], sick: state[1], dead: state[2], value: round(benefit * state[1] * (1 + rate) ** -(t + 1), 2) }
  })
}

function multipleStateCase(): DemoCase {
  const years = multipleState()
  return {
    brief: { from: 'Disability product lead', ask: 'What does sick pay cost per policy over four years?', file: 'transitions.csv' },
    workspaces: ['Spreadsheet', 'R', 'Python'],
    work: {
      kind: 'table',
      table: withFormula({
        columns: years.map((_, t) => `Year ${t + 1}`),
        rows: [
          { label: 'Healthy', cells: years.map(y => fixed(y.healthy, 3)) },
          { label: 'Sick', cells: years.map(y => fixed(y.sick, 3)) },
          { label: 'Dead', cells: years.map(y => fixed(y.dead, 3)) },
        ],
        result: { label: 'Value', cells: years.map(y => fixed(y.value)) },
      }, range => `Expected cost: =SUM(${range}) → ${fixed(sum(years.map(y => y.value)))}`),
    },
    workScene: 'In a spreadsheet, a transition matrix moves a healthy life between healthy, sick and dead, and the sick pay is valued.',
    submit: { title: 'Benefit costing', figure: 'Expected cost' },
    results: {
      checks: [
        { label: 'Transition matrix', mark: 'correct' },
        { label: 'Expected cost', mark: 'correct' },
        { label: 'Report', mark: 'partial' },
      ],
      note: 'Recoveries were recorded late after 2022. You found the break.',
    },
  }
}

// ── ASTAM: Bühlmann credibility ──────────────────────────────────────────────

/** Three groups' losses ($000) over three years. */
export const ASTAM_GROUPS: Record<string, number[]> = { A: [3, 5, 4], B: [6, 8, 7], C: [2, 1, 3] }

/** Bühlmann's Z and each group's credibility premium, estimated from the data. */
export function buhlmann(groups = ASTAM_GROUPS) {
  const data = Object.values(groups)
  const n = data[0].length
  const means = data.map(mean)
  const overall = mean(means)
  const epv = mean(data.map((xs, i) => sum(xs.map(x => (x - means[i]) ** 2)) / (n - 1)))
  const vhm = sum(means.map(m => (m - overall) ** 2)) / (means.length - 1) - epv / n
  const z = n / (n + epv / vhm)
  return { z, premiums: means.map(m => z * m + (1 - z) * overall) }
}

function credibilityCase(): DemoCase {
  const names = Object.keys(ASTAM_GROUPS)
  const { z, premiums } = buhlmann()
  return {
    brief: { from: 'Group benefits manager', ask: 'How much should each group’s own claims count at renewal?', file: 'group_claims.csv' },
    workspaces: ['Spreadsheet', 'R', 'Python'],
    work: {
      kind: 'table',
      table: {
        columns: names.map(g => `Group ${g}`),
        rows: [0, 1, 2].map(t => ({ label: `Year ${t + 1}`, cells: names.map(g => String(ASTAM_GROUPS[g][t])) })),
        result: { label: 'Premium', cells: premiums.map(p => fixed(p)) },
        formula: `Z = 3 ÷ (3 + EPV/VHM) → ${fixed(z)}`,
      },
    },
    workScene: 'In a spreadsheet, each group’s claims are weighted against the whole book by Bühlmann credibility.',
    submit: { title: 'Renewal rates', figure: 'Credibility premiums' },
    results: {
      checks: [
        { label: 'Credibility factor', mark: 'correct' },
        { label: 'Premiums', mark: 'correct' },
        { label: 'Report', mark: 'partial' },
      ],
      note: 'One of group B’s claims was entered twice. You found it.',
    },
  }
}

// ── SRM: choosing a model by cross-validation ────────────────────────────────

/** Each fold's test error for a model of 1 to 4 predictors. */
export const SRM_FOLDS = [
  [6.2, 5.1, 4.4, 4.6],
  [6.0, 4.9, 4.2, 4.5],
  [6.5, 5.3, 4.5, 4.9],
]

export function crossValidation(folds = SRM_FOLDS) {
  const errors = folds[0].map((_, m) => mean(folds.map(f => f[m])))
  const best = errors.indexOf(Math.min(...errors))
  return { errors, best }
}

function cvCase(): DemoCase {
  const { errors, best } = crossValidation()
  return {
    brief: { from: 'Analytics lead', ask: 'How many predictors should the claim cost model keep?', file: 'claims_model.csv' },
    workspaces: ['R', 'Python', 'Notebook'],
    work: {
      kind: 'table',
      table: {
        columns: errors.map((_, m) => `${m + 1} var`),
        rows: SRM_FOLDS.map((f, i) => ({ label: `Fold ${i + 1}`, cells: f.map(x => fixed(x, 1)) })),
        result: { label: 'CV error', cells: errors.map(e => fixed(e)) },
        formula: `which.min(cv) → ${best + 1} predictors, ${fixed(errors[best])}`,
      },
    },
    workScene: 'In R, models with one to four predictors are compared by their cross-validated error.',
    submit: { title: 'Model report', figure: 'Chosen model' },
    results: {
      checks: [
        { label: 'Cross-validation', mark: 'correct' },
        { label: 'Chosen model', mark: 'correct' },
        { label: 'Write-up', mark: 'partial' },
      ],
      note: 'Two predictors were one field in different units. You dropped one.',
    },
  }
}

// ── PA: a classification cutoff ──────────────────────────────────────────────

export const PA_CUTOFFS = [0.3, 0.4, 0.5, 0.6]
export const PA_FALSE_ALARMS = [120, 80, 50, 30]
export const PA_MISSED = [10, 15, 24, 35]
/** What a false alarm and a missed fraud cost, in dollars. */
export const PA_COSTS = { falseAlarm: 100, missed: 500 }

export function cutoffCosts() {
  const costs = PA_CUTOFFS.map((_, i) => PA_FALSE_ALARMS[i] * PA_COSTS.falseAlarm + PA_MISSED[i] * PA_COSTS.missed)
  return { costs, best: costs.indexOf(Math.min(...costs)) }
}

function cutoffCase(): DemoCase {
  const { costs, best } = cutoffCosts()
  return {
    brief: { from: 'Fraud unit manager', ask: 'Which claims should we send for investigation?', file: 'claims_scored.csv' },
    workspaces: ['R', 'Python', 'Notebook'],
    work: {
      kind: 'table',
      table: {
        columns: PA_CUTOFFS.map(c => fixed(c, 1)),
        rows: [
          { label: 'False alarm', cells: PA_FALSE_ALARMS.map(String) },
          { label: 'Missed', cells: PA_MISSED.map(String) },
        ],
        result: { label: 'Cost $', cells: costs.map(whole) },
        formula: `Cheapest cutoff: ${fixed(PA_CUTOFFS[best], 1)} → $${whole(costs[best])}`,
      },
    },
    workScene: 'In R, a fraud model’s cutoffs are compared by what their false alarms and missed frauds cost.',
    submit: { title: 'Model report', figure: 'Cutoff' },
    results: {
      checks: [
        { label: 'Model', mark: 'correct' },
        { label: 'Cutoff', mark: 'correct' },
        { label: 'Report', mark: 'partial' },
      ],
      note: 'The fraud flag was set after the investigation, so it gave the answer away. You left it out.',
    },
  }
}

// ── ATPA: a data set's problems ──────────────────────────────────────────────

export const ATPA_FIELDS = ['Age', 'Income', 'Region', 'Tenure']
export const ATPA_MISSING = [42, 118, 0, 3]
export const ATPA_OUT_OF_RANGE = [7, 12, 0, 9]
export const ATPA_ROWS = 5000

function dataCase(): DemoCase {
  const flagged = ATPA_FIELDS.map((_, i) => ATPA_MISSING[i] + ATPA_OUT_OF_RANGE[i])
  return {
    brief: { from: 'Head of Analytics', ask: 'Can this customer data support a churn model?', file: 'customers.csv' },
    workspaces: ['R', 'Python', 'Notebook'],
    work: {
      kind: 'table',
      table: withFormula({
        columns: ATPA_FIELDS,
        rows: [
          { label: 'Missing', cells: ATPA_MISSING.map(String) },
          { label: 'Out of range', cells: ATPA_OUT_OF_RANGE.map(String) },
        ],
        result: { label: 'To fix', cells: flagged.map(String) },
      }, range => `Values to fix: =SUM(${range}) → ${whole(sum(flagged))} in ${whole(ATPA_ROWS)} rows`),
    },
    workScene: 'In R, each field of a customer file is checked for missing and impossible values.',
    submit: { title: 'Data report', figure: 'Values to fix' },
    results: {
      checks: [
        { label: 'Problems found', mark: 'correct' },
        { label: 'Fixes', mark: 'correct' },
        { label: 'Report', mark: 'partial' },
      ],
      note: 'Income was in dollars for one region and thousands for the rest. You found it.',
    },
  }
}

// ── MAS-I: a Poisson GLM ─────────────────────────────────────────────────────

export const MAS1_TERMS = ['Intercept', 'Young', 'Urban']
export const MAS1_ESTIMATES = [-2.3, 0.42, 0.18]
export const MAS1_ERRORS = [0.05, 0.09, 0.06]

function glmCase(): DemoCase {
  const relativities = MAS1_ESTIMATES.map(b => Math.exp(b))
  return {
    brief: { from: 'Pricing manager', ask: 'How much more often do young urban drivers claim?', file: 'auto_policies.csv' },
    workspaces: ['R', 'Python', 'Notebook'],
    work: {
      kind: 'table',
      table: {
        columns: MAS1_TERMS,
        rows: [
          { label: 'Estimate', cells: MAS1_ESTIMATES.map(b => fixed(b)) },
          { label: 'Std error', cells: MAS1_ERRORS.map(s => fixed(s)) },
        ],
        result: { label: 'exp(β)', cells: relativities.map(r => fixed(r)) },
        formula: `Young and urban: ${fixed(relativities[1])} × ${fixed(relativities[2])} → ${fixed(relativities[1] * relativities[2])}`,
      },
    },
    workScene: 'In R, a Poisson GLM is fitted to claim counts and its coefficients turned into relativities.',
    submit: { title: 'GLM report', figure: 'Relativities' },
    results: {
      checks: [
        { label: 'Model fit', mark: 'correct' },
        { label: 'Relativities', mark: 'correct' },
        { label: 'Report', mark: 'partial' },
      ],
      note: 'Some policies ran a month, not a year. You used exposure as the offset.',
    },
  }
}

// ── MAS-II: a Bayesian update ────────────────────────────────────────────────

/** A gamma prior on a fleet's yearly claim rate, and its claims year by year. */
export const MAS2_PRIOR = { alpha: 2, beta: 4 }
export const MAS2_CLAIMS = [1, 0, 2]

export function gammaPoisson(prior = MAS2_PRIOR, claims = MAS2_CLAIMS) {
  let { alpha, beta } = prior
  return claims.map(n => {
    alpha += n
    beta += 1
    return { alpha, beta, mean: alpha / beta }
  })
}

function bayesCase(): DemoCase {
  const years = gammaPoisson()
  const last = years[years.length - 1]
  return {
    brief: { from: 'Fleet underwriter', ask: 'How many claims should we expect from this fleet next year?', file: 'fleet_claims.csv' },
    workspaces: ['R', 'Python', 'Notebook'],
    work: {
      kind: 'table',
      table: {
        columns: years.map((_, t) => `Year ${t + 1}`),
        rows: [
          { label: 'Claims', cells: MAS2_CLAIMS.map(String) },
          { label: 'α', cells: years.map(y => String(y.alpha)) },
          { label: 'β', cells: years.map(y => String(y.beta)) },
        ],
        result: { label: 'Mean', cells: years.map(y => fixed(y.mean)) },
        formula: `Posterior mean: (2 + 3) ÷ (4 + 3) → ${fixed(last.mean)}`,
      },
    },
    workScene: 'In R, a gamma prior on the claim rate is updated year by year with the fleet’s claims.',
    submit: { title: 'Underwriting memo', figure: 'Expected claims' },
    results: {
      checks: [
        { label: 'Prior', mark: 'correct' },
        { label: 'Posterior mean', mark: 'correct' },
        { label: 'Memo', mark: 'partial' },
      ],
      note: 'A reopened claim was listed in two years. You counted it once.',
    },
  }
}

// ── Exam 7: Bornhuetter-Ferguson ─────────────────────────────────────────────

export const CAS7_YEARS = [2021, 2022, 2023, 2024]
export const CAS7_PAID = [9200, 7800, 5600, 2400]
export const CAS7_CDF = [1.05, 1.15, 1.4, 2.2]
export const CAS7_EXPECTED = [10000, 10000, 9500, 9500]

export function bornhuetterFerguson() {
  // Each ultimate to the dollar, so the unpaid is the sum of what is on screen.
  const ultimates = CAS7_YEARS.map((_, i) => Math.round(CAS7_PAID[i] + CAS7_EXPECTED[i] * (1 - 1 / CAS7_CDF[i])))
  return { ultimates, unpaid: sum(ultimates) - sum(CAS7_PAID) }
}

function bfCase(): DemoCase {
  const { ultimates, unpaid } = bornhuetterFerguson()
  return {
    brief: { from: 'Chief Actuary', ask: 'Do the reserves for the newest years lean too hard on thin data?', file: 'paid_triangle.csv' },
    workspaces: ['Triangle workbench', 'Spreadsheet', 'R'],
    work: {
      kind: 'table',
      table: {
        columns: CAS7_YEARS.map(y => `AY ${y}`),
        rows: [
          { label: 'Paid', cells: CAS7_PAID.map(whole) },
          { label: 'CDF', cells: CAS7_CDF.map(f => fixed(f)) },
          { label: 'Expected', cells: CAS7_EXPECTED.map(whole) },
        ],
        result: { label: 'BF ultimate', cells: ultimates.map(whole) },
        formula: `Unpaid: ultimate − paid → ${whole(unpaid)}`,
      },
    },
    workScene: 'In the triangle workbench, each accident year’s ultimate is a blend of its paid losses and the expected losses.',
    submit: { title: 'Reserve memo', figure: 'Unpaid estimate' },
    results: {
      checks: [
        { label: 'Development factors', mark: 'correct' },
        { label: 'BF ultimates', mark: 'correct' },
        { label: 'Memo', mark: 'partial' },
      ],
      note: 'Claims settled faster from 2023. You adjusted the factors.',
    },
  }
}

// ── Exam 8: an experience mod ────────────────────────────────────────────────

export const CAS8_EXPECTED = [120, 130, 140]
export const CAS8_ACTUAL = [95, 150, 110]
export const CAS8_CREDIBILITY = 0.4

export function experienceMod() {
  const ratio = sum(CAS8_ACTUAL) / sum(CAS8_EXPECTED)
  return { ratio, mod: CAS8_CREDIBILITY * ratio + (1 - CAS8_CREDIBILITY) }
}

function modCase(): DemoCase {
  const { ratio, mod } = experienceMod()
  return {
    brief: { from: 'Commercial underwriter', ask: 'What experience mod should this contractor get at renewal?', file: 'loss_runs.csv' },
    workspaces: ['Spreadsheet', 'R', 'Python'],
    work: {
      kind: 'table',
      table: {
        columns: ['Year 1', 'Year 2', 'Year 3', 'Total'],
        rows: [
          { label: 'Expected', cells: [...CAS8_EXPECTED, sum(CAS8_EXPECTED)].map(String) },
          { label: 'Actual', cells: [...CAS8_ACTUAL, sum(CAS8_ACTUAL)].map(String) },
        ],
        result: { label: 'A ÷ E', cells: [...CAS8_ACTUAL.map((a, i) => a / CAS8_EXPECTED[i]), ratio].map(r => fixed(r)) },
        formula: `Mod = 0.40 × ${fixed(ratio)} + 0.60 → ${fixed(mod)}`,
      },
    },
    workScene: 'In a spreadsheet, a contractor’s actual losses are set against expected and given partial credibility.',
    submit: { title: 'Rating memo', figure: 'Experience mod' },
    results: {
      checks: [
        { label: 'Expected losses', mark: 'correct' },
        { label: 'Experience mod', mark: 'correct' },
        { label: 'Memo', mark: 'partial' },
      ],
      note: 'One large loss should have been capped. You limited it.',
    },
  }
}

// ── Exam 9: return on capital ────────────────────────────────────────────────

export const CAS9_LINES = ['Auto', 'Home', 'Comml']
export const CAS9_PREMIUM = [500, 300, 400]
export const CAS9_CAPITAL = [200, 150, 250]
export const CAS9_PROFIT = [26, 15, 35]
export const CAS9_HURDLE = 0.12

export function returnsOnCapital() {
  const returns = CAS9_CAPITAL.map((c, i) => CAS9_PROFIT[i] / c)
  return { returns, short: returns.flatMap((r, i) => (r < CAS9_HURDLE ? [i] : [])) }
}

function capitalCase(): DemoCase {
  const { returns, short } = returnsOnCapital()
  const line = short[0]
  return {
    brief: { from: 'CFO', ask: 'Which lines earn their cost of capital?', file: 'line_results.csv' },
    workspaces: ['Spreadsheet', 'R', 'Python'],
    work: {
      kind: 'table',
      table: {
        columns: CAS9_LINES,
        rows: [
          { label: 'Premium', cells: CAS9_PREMIUM.map(String) },
          { label: 'Capital', cells: CAS9_CAPITAL.map(String) },
          { label: 'Profit', cells: CAS9_PROFIT.map(String) },
        ],
        result: { label: 'Return', cells: returns.map(pct) },
        formula: `Below the ${Math.round(CAS9_HURDLE * 100)}% hurdle: ${CAS9_LINES[line]} → ${pct(returns[line])}`,
      },
    },
    workScene: 'In a spreadsheet, each line’s profit is set against the capital allocated to it.',
    submit: { title: 'Capital memo', figure: 'Returns by line' },
    results: {
      checks: [
        { label: 'Capital allocation', mark: 'correct' },
        { label: 'Returns', mark: 'correct' },
        { label: 'Memo', mark: 'partial' },
      ],
      note: 'Home’s capital left out catastrophe risk. You added it.',
    },
  }
}

// ── Memos: Exam 6, the DISCs and the Course on Professionalism ───────────────

function memoCase(
  brief: DemoCase['brief'],
  heading: string,
  points: string[],
  figure: string,
  checks: [string, string, string],
  note: string,
): DemoCase {
  return {
    brief,
    workspaces: ['Notebook', 'Inbox'],
    work: { kind: 'notes', heading, points },
    workScene: `In a notebook, the memo’s points are written one by one: ${points.join('; ')}.`,
    submit: { title: 'Memo', figure },
    results: {
      checks: [
        { label: checks[0], mark: 'correct' },
        { label: checks[1], mark: 'correct' },
        { label: checks[2], mark: 'partial' },
      ],
      note,
    },
  }
}

const regulationCase = () => memoCase(
  { from: 'CFO', ask: 'The regulator asks why our capital ratio fell. What do we tell them?', file: 'annual_statement.pdf' },
  'Memo to the regulator',
  ['Required capital rose with premium growth', 'Reserve strengthening cut available capital', 'The ratio is still above the target', 'Plan: more reinsurance to restore the margin'],
  'Recommendation',
  ['Cause of the fall', 'Where the ratio stands', 'Plan'],
  'The statement also showed a large dividend. The examiners expected you to name it.',
)

const analyticsCase = () => memoCase(
  { from: 'Marketing director', ask: 'Which customers should we call before they renew?', file: 'renewals.csv' },
  'Project plan',
  ['Question: who is likely not to renew', 'Data: policy and contact history', 'Method: a classification model', 'Measure: renewals kept in a test group'],
  'Plan',
  ['Business question', 'Data and method', 'Measure'],
  'Contact history was only kept for two years. You said so.',
)

const riskCase = () => memoCase(
  { from: 'Board chair', ask: 'Which risks go at the top of our register?', file: 'risk_register.xlsx' },
  'Risk register',
  ['Rank each risk by likelihood and impact', 'Cyber: high impact and rising', 'Treat it: transfer part by insurance', 'Watch it with a key risk indicator'],
  'Top risks',
  ['Assessment', 'Treatment', 'Monitoring'],
  'Two risks in the register were the same risk under different names. You merged them.',
)

const coverageCase = () => memoCase(
  { from: 'Claims director', ask: 'Does the homeowner’s policy cover this water damage?', file: 'policy_wording.pdf' },
  'Coverage memo',
  ['Insuring agreement: sudden water damage', 'Exclusion: seepage over 14 days', 'The claim: a burst pipe, found the same day', 'Advice: covered, less the deductible'],
  'Coverage decision',
  ['Insuring agreement', 'Exclusions', 'Advice'],
  'An endorsement changed the deductible. You applied it.',
)

const professionalismCase = () => memoCase(
  { from: 'Your manager', ask: 'Sign off the reserve opinion by Friday?', file: 'opinion_draft.docx' },
  'Notes to self',
  ['Act with integrity and competence', 'Document the work and the disagreement', 'Raise it with the manager first', 'Don’t sign what you can’t support'],
  'Response',
  ['The Code', 'Documentation', 'Next step'],
  'The draft relied on another actuary’s work without saying so. You disclosed it.',
)

// ── Any other exam: an audit ─────────────────────────────────────────────────

export const AUDIT_YEARS = [2022, 2023, 2024]
export const AUDIT_PREMIUM = [800, 850, 900]
export const AUDIT_LOSSES = [520, 595, 612]
/** The loss ratios as the colleague typed them; one is wrong. */
export const AUDIT_TYPED = ['65.0%', '70.0%', '86.0%']

function auditCase(): DemoCase {
  const ratios = AUDIT_YEARS.map((_, i) => pct(AUDIT_LOSSES[i] / AUDIT_PREMIUM[i]))
  const wrong = ratios.findIndex((r, i) => r !== AUDIT_TYPED[i])
  return {
    brief: { from: 'Senior actuary', ask: 'Can you check my loss ratio workbook before it goes out?', file: 'loss_ratios.xlsx' },
    workspaces: ['Spreadsheet'],
    work: {
      kind: 'table',
      table: {
        columns: AUDIT_YEARS.map(String),
        rows: [
          { label: 'Premium', cells: AUDIT_PREMIUM.map(String) },
          { label: 'Losses', cells: AUDIT_LOSSES.map(String) },
          { label: 'Typed', cells: AUDIT_TYPED },
        ],
        result: { label: 'Checked', cells: ratios },
        formula: `=${columnLetter(wrong)}3/${columnLetter(wrong)}2 in ${AUDIT_YEARS[wrong]} → ${ratios[wrong]}, not ${AUDIT_TYPED[wrong]}`,
      },
    },
    workScene: 'In a spreadsheet, a colleague’s loss ratios are worked out again and one is found typed wrong.',
    submit: { title: 'Review notes', figure: 'Errors found' },
    results: {
      checks: [
        { label: 'Errors found', mark: 'correct' },
        { label: 'Corrections', mark: 'correct' },
        { label: 'Notes', mark: 'partial' },
      ],
      note: 'Two errors were planted. The second was a total missing a row.',
    },
  }
}

// ── By exam ──────────────────────────────────────────────────────────────────

const CASE_BY_EXAM: Record<string, () => DemoCase> = {
  P: probabilityCase,
  FM: loanCase,
  FAM: termCase,
  ALTAM: multipleStateCase,
  ASTAM: credibilityCase,
  SRM: cvCase,
  PA: cutoffCase,
  ATPA: dataCase,
  'MAS-I': glmCase,
  'MAS-II': bayesCase,
  'CAS-5': reservingCase,
  'CAS-6': regulationCase,
  'CAS-7': bfCase,
  'CAS-8': modCase,
  'CAS-9': capitalCase,
  'CAS-DA': analyticsCase,
  'CAS-RM': riskCase,
  'CAS-IA': coverageCase,
  'CAS-APC': professionalismCase,
}

/** The exams with a demo case of their own. */
export const DEMO_EXAMS = Object.keys(CASE_BY_EXAM)

/** The demo case for an exam: its own, the audit for any other, Exam 5's with no exam. */
export function demoCase(examKey: string | null): DemoCase {
  return (CASE_BY_EXAM[examKey ?? PILOT_EXAM] ?? auditCase)()
}

/** What each step's picture shows, for a screen reader. */
export function demoScenes(c: DemoCase): string[] {
  return [
    `A memo. ${c.brief.from} asks: ${c.brief.ask} Attached: ${c.brief.file}.`,
    c.workScene,
    `The ${c.submit.title.toLowerCase()} with the ${c.submit.figure.toLowerCase()} is submitted.`,
    `Each deliverable gets a check, and the examiner’s notes say: ${c.results.note}`,
  ]
}
