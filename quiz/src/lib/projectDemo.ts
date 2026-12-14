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
  /** Who asks, what, the facts the work starts from, and the file attached. */
  brief: { from: string; ask: string; context: string; file: string }
  /** The workspace pills; the first is the one the work is shown in. */
  workspaces: string[]
  work: { kind: 'table'; table: DemoTable } | { kind: 'notes'; heading: string; points: string[] }
  /** What the work step's picture shows, for a screen reader. */
  workScene: string
  /** The deliverable: its headline figure, that figure's value, and what it means. */
  submit: { title: string; figure: string; value: string; conclusion: string }
  /** Each check says why it got its mark; the last is the one that lost credit. */
  results: { checks: { label: string; mark: 'correct' | 'partial'; reason: string }[]; note: string }
}

// ── Formatting ───────────────────────────────────────────────────────────────

const round = (x: number, d: number) => Math.round(x * 10 ** d) / 10 ** d
const fixed = (x: number, d = 2) => x.toFixed(d)
const whole = (x: number) => Math.round(x).toLocaleString('en-US')
const money = (x: number) => x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const pct = (x: number) => `${(x * 100).toFixed(1)}%`
const percent = (x: number) => `${Math.round(x * 100)}%`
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

/** Three checks, the first two kept in full and the last given half. */
function checks(...rows: [label: string, reason: string][]): DemoCase['results']['checks'] {
  return rows.map(([label, reason], i) => ({ label, reason, mark: i < rows.length - 1 ? 'correct' : 'partial' }))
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
  const ultimate = demoUltimateFactor(selections)
  const first = DEMO_TRIANGLE[0].year
  const last = DEMO_TRIANGLE[DEMO_TRIANGLE.length - 1].year
  return {
    brief: {
      from: 'Head of Reserving',
      ask: 'Are our reserves for auto liability enough?',
      context: `Paid claims for accident years ${first} to ${last}, valued at the end of ${last + 1}.`,
      file: 'claims.csv',
    },
    workspaces: ['Spreadsheet', 'R', 'Python'],
    work: { kind: 'table', table },
    workScene: 'In a spreadsheet, the development factors fill a triangle and a factor is selected for each age.',
    submit: {
      title: 'Reserve review',
      figure: '12 to ultimate',
      value: fixed(ultimate),
      conclusion: `AY ${last} is ${percent(1 / ultimate)} paid, so ${percent(1 - 1 / ultimate)} is still to come.`,
    },
    results: {
      checks: checks(
        ['Development factors', 'Each age averaged'],
        ['12 to ultimate', 'Tail included'],
        ['Report', `Didn’t say why the tail is ${fixed(DEMO_TAIL)}`],
      ),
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
    brief: {
      from: 'Claims manager',
      ask: 'How often will a day bring more than three claims?',
      context: `${P_MEAN} claims a day on average, logged over ${whole(runs)} days.`,
      file: 'daily_claims.csv',
    },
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
    submit: {
      title: 'Claims forecast',
      figure: 'Chance of more than 3',
      value: fixed(exact[4], 3),
      conclusion: `About one day in ${Math.round(1 / exact[4])}.`,
    },
    results: {
      checks: checks(
        ['Simulated estimate', `${fixed(P_SIMULATED[4] / runs, 3)}, close to exact`],
        ['Exact probability', 'One minus the first four'],
        ['Working', 'Didn’t say why Poisson fits'],
      ),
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
  const { amount, rate, years } = FM_LOAN
  return {
    brief: {
      from: 'Treasurer',
      ask: 'What will the new loan cost us each year?',
      context: `$${whole(amount)} at ${percent(rate)} annual effective, repaid in ${years} level yearly payments.`,
      file: 'loan_terms.pdf',
    },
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
    submit: {
      title: 'Loan schedule',
      figure: 'Annual payment',
      value: money(payment),
      conclusion: `Interest over the ${years} years: ${money(round(payment, 2) * years - amount)}.`,
    },
    results: {
      checks: checks(
        ['Annual payment', 'Matches to the cent'],
        ['Schedule', `Balance reaches zero in year ${years}`],
        ['Report', 'Didn’t compare it with the old loan'],
      ),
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
    brief: {
      from: 'Pricing lead',
      ask: 'What should a 3-year term policy at age 60 cost?',
      context: `Pays ${whole(FAM_TERM.benefit)} at the end of the year of death, at ${percent(FAM_TERM.rate)} interest.`,
      file: 'mortality.csv',
    },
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
    submit: {
      title: 'Pricing memo',
      figure: 'Net single premium',
      value: fixed(apv),
      conclusion: `Per ${whole(FAM_TERM.benefit)} of cover, paid once at issue.`,
    },
    results: {
      checks: checks(
        ['Mortality rates', `Ages ${FAM_TERM.age} to ${FAM_TERM.age + years.length - 1}`],
        ['Net single premium', 'Discounted from each year’s end'],
        ['Report', 'No expense loading discussed'],
      ),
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
  const total = sum(years.map(y => y.value))
  return {
    brief: {
      from: 'Disability product lead',
      ask: 'What does sick pay cost per policy over four years?',
      context: 'Pays 1,000 a year while sick, at 5% interest. Every policy starts healthy.',
      file: 'transitions.csv',
    },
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
      }, range => `Expected cost: =SUM(${range}) → ${fixed(total)}`),
    },
    workScene: 'In a spreadsheet, a transition matrix moves a healthy life between healthy, sick and dead, and the sick pay is valued.',
    submit: {
      title: 'Benefit costing',
      figure: 'Expected cost',
      value: fixed(total),
      conclusion: `By year ${years.length}, ${percent(years[years.length - 1].sick)} of lives are sick.`,
    },
    results: {
      checks: checks(
        ['Transition matrix', 'Each row sums to 1'],
        ['Expected cost', 'Paid at each year’s end'],
        ['Report', 'Didn’t test a higher sickness rate'],
      ),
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
    brief: {
      from: 'Group benefits manager',
      ask: 'How much should each group’s own claims count at renewal?',
      context: `${names.length} groups, ${ASTAM_GROUPS[names[0]].length} years of losses each, in $000.`,
      file: 'group_claims.csv',
    },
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
    submit: {
      title: 'Renewal rates',
      figure: 'Credibility Z',
      value: fixed(z),
      conclusion: `Group ${names[1]} renews at ${fixed(premiums[1])}, group ${names[2]} at ${fixed(premiums[2])}.`,
    },
    results: {
      checks: checks(
        ['Credibility factor', 'EPV and VHM from the data'],
        ['Premiums', 'Own mean blended with the book’s'],
        ['Report', 'Didn’t say what so high a Z means'],
      ),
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
    brief: {
      from: 'Analytics lead',
      ask: 'How many predictors should the claim cost model keep?',
      context: `Models with 1 to ${errors.length} predictors, each tested on ${SRM_FOLDS.length} folds.`,
      file: 'claims_model.csv',
    },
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
    submit: {
      title: 'Model report',
      figure: 'Predictors kept',
      value: String(best + 1),
      conclusion: `Error ${fixed(errors[best])}, against ${fixed(errors[errors.length - 1])} with all ${errors.length}.`,
    },
    results: {
      checks: checks(
        ['Cross-validation', 'Same folds for every model'],
        ['Chosen model', 'Lowest error'],
        ['Write-up', `Didn’t explain why ${errors.length} overfits`],
      ),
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
    brief: {
      from: 'Fraud unit manager',
      ask: 'Which claims should we send for investigation?',
      context: `A false alarm costs $${whole(PA_COSTS.falseAlarm)} to investigate; a missed fraud costs $${whole(PA_COSTS.missed)}.`,
      file: 'claims_scored.csv',
    },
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
    submit: {
      title: 'Model report',
      figure: 'Cutoff',
      value: fixed(PA_CUTOFFS[best], 1),
      conclusion: `Investigate claims scored above it: $${whole(costs[best])}, the lowest cost.`,
    },
    results: {
      checks: checks(
        ['Model', 'Scored on held-out claims'],
        ['Cutoff', 'Lowest total cost'],
        ['Report', 'Costs not tested for change'],
      ),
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
  const worst = flagged.indexOf(Math.max(...flagged))
  return {
    brief: {
      from: 'Head of Analytics',
      ask: 'Can this customer data support a churn model?',
      context: `${whole(ATPA_ROWS)} customers, ${ATPA_FIELDS.length} fields: ${ATPA_FIELDS.join(', ').toLowerCase()}.`,
      file: 'customers.csv',
    },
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
    submit: {
      title: 'Data report',
      figure: 'Values to fix',
      value: whole(sum(flagged)),
      conclusion: `${percent(sum(flagged) / (ATPA_ROWS * ATPA_FIELDS.length))} of all values, most in ${ATPA_FIELDS[worst].toLowerCase()}. Usable once fixed.`,
    },
    results: {
      checks: checks(
        ['Problems found', 'Every field checked'],
        ['Fixes', 'Each one explained'],
        ['Report', 'Didn’t say how fixes change the model'],
      ),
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
  const both = round(relativities[1], 2) * round(relativities[2], 2)
  return {
    brief: {
      from: 'Pricing manager',
      ask: 'How much more often do young urban drivers claim?',
      context: 'Claim counts by driver age and territory, with each policy’s exposure in years.',
      file: 'auto_policies.csv',
    },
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
        formula: `Young and urban: ${fixed(relativities[1])} × ${fixed(relativities[2])} → ${fixed(both)}`,
      },
    },
    workScene: 'In R, a Poisson GLM is fitted to claim counts and its coefficients turned into relativities.',
    submit: {
      title: 'GLM report',
      figure: 'Young and urban',
      value: fixed(both),
      conclusion: `They claim ${percent(round(both, 2) - 1)} more often than the base driver.`,
    },
    results: {
      checks: checks(
        ['Model fit', 'Poisson with a log link'],
        ['Relativities', 'exp of each estimate'],
        ['Report', 'Didn’t test an age and territory interaction'],
      ),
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
  const prior = MAS2_PRIOR.alpha / MAS2_PRIOR.beta
  return {
    brief: {
      from: 'Fleet underwriter',
      ask: 'How many claims should we expect from this fleet next year?',
      context: `A gamma prior with a mean of ${fixed(prior)} claims a year, and ${MAS2_CLAIMS.length} years of the fleet’s own claims.`,
      file: 'fleet_claims.csv',
    },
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
        formula: `Posterior mean: (${MAS2_PRIOR.alpha} + ${sum(MAS2_CLAIMS)}) ÷ (${MAS2_PRIOR.beta} + ${MAS2_CLAIMS.length}) → ${fixed(last.mean)}`,
      },
    },
    workScene: 'In R, a gamma prior on the claim rate is updated year by year with the fleet’s claims.',
    submit: {
      title: 'Underwriting memo',
      figure: 'Expected claims',
      value: fixed(last.mean),
      conclusion: `Up from the prior’s ${fixed(prior)}, after ${sum(MAS2_CLAIMS)} claims in ${MAS2_CLAIMS.length} years.`,
    },
    results: {
      checks: checks(
        ['Prior', 'Gamma, conjugate to Poisson'],
        ['Posterior mean', 'α and β updated each year'],
        ['Memo', 'No range given around the mean'],
      ),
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
    brief: {
      from: 'Chief Actuary',
      ask: 'Do the reserves for the newest years lean too hard on thin data?',
      context: `Accident years ${CAS7_YEARS[0]} to ${CAS7_YEARS[CAS7_YEARS.length - 1]}: paid to date and an expected loss for each.`,
      file: 'paid_triangle.csv',
    },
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
    submit: {
      title: 'Reserve memo',
      figure: 'Unpaid estimate',
      value: whole(unpaid),
      conclusion: `AY ${CAS7_YEARS[CAS7_YEARS.length - 1]} is ${percent(1 / CAS7_CDF[CAS7_CDF.length - 1])} paid, so BF leans on its expected loss.`,
    },
    results: {
      checks: checks(
        ['Development factors', 'Cumulative to ultimate'],
        ['BF ultimates', 'Paid plus expected unpaid'],
        ['Memo', 'Didn’t compare with the chain ladder'],
      ),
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
    brief: {
      from: 'Commercial underwriter',
      ask: 'What experience mod should this contractor get at renewal?',
      context: `${CAS8_EXPECTED.length} years of losses in $000 against expected, at ${percent(CAS8_CREDIBILITY)} credibility.`,
      file: 'loss_runs.csv',
    },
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
        formula: `Mod = ${fixed(CAS8_CREDIBILITY)} × ${fixed(ratio)} + ${fixed(1 - CAS8_CREDIBILITY)} → ${fixed(mod)}`,
      },
    },
    workScene: 'In a spreadsheet, a contractor’s actual losses are set against expected and given partial credibility.',
    submit: {
      title: 'Rating memo',
      figure: 'Experience mod',
      value: fixed(mod),
      conclusion: `A ${percent(1 - round(mod, 2))} credit on the manual premium.`,
    },
    results: {
      checks: checks(
        ['Expected losses', 'All three years used'],
        ['Experience mod', 'Credibility-weighted'],
        ['Memo', 'Didn’t document the loss limit'],
      ),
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
  const clear = CAS9_LINES.flatMap((name, i) => (short.includes(i) ? [] : [`${name} ${pct(returns[i])}`]))
  return {
    brief: {
      from: 'CFO',
      ask: 'Which lines earn their cost of capital?',
      context: `Premium, allocated capital and profit by line, in $M. The hurdle is ${percent(CAS9_HURDLE)}.`,
      file: 'line_results.csv',
    },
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
        formula: `Below the ${percent(CAS9_HURDLE)} hurdle: ${CAS9_LINES[line]} → ${pct(returns[line])}`,
      },
    },
    workScene: 'In a spreadsheet, each line’s profit is set against the capital allocated to it.',
    submit: {
      title: 'Capital memo',
      figure: 'Below the hurdle',
      value: `${CAS9_LINES[line]} ${pct(returns[line])}`,
      conclusion: `${clear.join(' and ')} clear it.`,
    },
    results: {
      checks: checks(
        ['Capital allocation', 'Allocated by risk'],
        ['Returns', 'Profit over capital'],
        ['Memo', `No action proposed for ${CAS9_LINES[line]}`],
      ),
      note: 'Home’s capital left out catastrophe risk. You added it.',
    },
  }
}

// ── Memos: Exam 6, the DISCs and the Course on Professionalism ───────────────

function memoCase({ brief, heading, points, submit, marks, note }: {
  brief: DemoCase['brief']
  heading: string
  points: string[]
  submit: Omit<DemoCase['submit'], 'title'>
  marks: [label: string, reason: string][]
  note: string
}): DemoCase {
  return {
    brief,
    workspaces: ['Notebook', 'Inbox'],
    work: { kind: 'notes', heading, points },
    workScene: `In a notebook, the memo’s points are written one by one: ${points.join('; ')}.`,
    submit: { title: 'Memo', ...submit },
    results: { checks: checks(...marks), note },
  }
}

const regulationCase = () => memoCase({
  brief: {
    from: 'CFO',
    ask: 'The regulator asks why our capital ratio fell. What do we tell them?',
    context: 'The ratio fell from 245% to 210% this year. The target is 150%.',
    file: 'annual_statement.pdf',
  },
  heading: 'Memo to the regulator',
  points: ['Required capital rose with premium growth', 'Reserve strengthening cut available capital', 'The ratio is still above the target', 'Plan: more reinsurance to restore the margin'],
  submit: { figure: 'Recommendation', value: 'More reinsurance', conclusion: 'The ratio stays above 150% while the margin is rebuilt.' },
  marks: [['Cause of the fall', 'Growth and reserves both named'], ['Where the ratio stands', 'Set against the target'], ['Plan', 'The dividend left out']],
  note: 'The statement also showed a large dividend. The examiners expected you to name it.',
})

const analyticsCase = () => memoCase({
  brief: {
    from: 'Marketing director',
    ask: 'Which customers should we call before they renew?',
    context: '40,000 policies renew each year, and 12% of them leave.',
    file: 'renewals.csv',
  },
  heading: 'Project plan',
  points: ['Question: who is likely not to renew', 'Data: policy and contact history', 'Method: a classification model', 'Measure: renewals kept in a test group'],
  submit: { figure: 'Plan', value: 'Call the riskiest', conclusion: 'A model ranks who may leave; a group not called measures the effect.' },
  marks: [['Business question', 'Stated as a decision'], ['Data and method', 'Fit for a yes or no outcome'], ['Measure', 'No size set for the test group']],
  note: 'Contact history was only kept for two years. You said so.',
})

const riskCase = () => memoCase({
  brief: {
    from: 'Board chair',
    ask: 'Which risks go at the top of our register?',
    context: 'Twelve risks, each scored 1 to 5 for likelihood and for impact.',
    file: 'risk_register.xlsx',
  },
  heading: 'Risk register',
  points: ['Rank each risk by likelihood and impact', 'Cyber: high impact and rising', 'Treat it: transfer part by insurance', 'Watch it with a key risk indicator'],
  submit: { figure: 'Top risk', value: 'Cyber', conclusion: 'Part of it insured, the rest watched with an indicator.' },
  marks: [['Assessment', 'Likelihood times impact'], ['Treatment', 'Matched to each risk'], ['Monitoring', 'The indicator has no threshold']],
  note: 'Two risks in the register were the same risk under different names. You merged them.',
})

/** The water claim: the damage, and the deductible as the endorsement set it. */
export const IA_CLAIM = { damage: 18000, deductible: 1500 }

const coverageCase = () => memoCase({
  brief: {
    from: 'Claims director',
    ask: 'Does the homeowner’s policy cover this water damage?',
    context: `A pipe burst in the kitchen and was found the same day. The damage is $${whole(IA_CLAIM.damage)}.`,
    file: 'policy_wording.pdf',
  },
  heading: 'Coverage memo',
  points: ['Insuring agreement: sudden water damage', 'Exclusion: seepage over 14 days', 'The claim: a burst pipe, found the same day', 'Advice: covered, less the deductible'],
  submit: {
    figure: 'Payable',
    value: `$${whole(IA_CLAIM.damage - IA_CLAIM.deductible)}`,
    conclusion: `Covered, less the endorsement’s $${whole(IA_CLAIM.deductible)} deductible.`,
  },
  marks: [['Insuring agreement', 'Sudden and accidental'], ['Exclusions', 'Seepage ruled out'], ['Advice', 'Didn’t quote the clauses']],
  note: 'An endorsement changed the deductible. You applied it.',
})

const professionalismCase = () => memoCase({
  brief: {
    from: 'Your manager',
    ask: 'Sign off the reserve opinion by Friday?',
    context: 'The opinion relies on reserves you haven’t reviewed.',
    file: 'opinion_draft.docx',
  },
  heading: 'Notes to self',
  points: ['Act with integrity and competence', 'Document the work and the disagreement', 'Raise it with the manager first', 'Don’t sign what you can’t support'],
  submit: { figure: 'Response', value: 'Not yet', conclusion: 'Sign once the reserves are reviewed and the work documented.' },
  marks: [['The Code', 'Integrity and competence named'], ['Documentation', 'Kept with the work'], ['Next step', 'No date offered to sign']],
  note: 'The draft relied on another actuary’s work without saying so. You disclosed it.',
})

// ── Any other exam: an audit ─────────────────────────────────────────────────

export const AUDIT_YEARS = [2022, 2023, 2024]
export const AUDIT_PREMIUM = [800, 850, 900]
export const AUDIT_LOSSES = [520, 595, 612]
/** The loss ratios as the colleague typed them; one is wrong. */
export const AUDIT_TYPED = ['65.0%', '70.0%', '86.0%']

function auditCase(): DemoCase {
  const ratios = AUDIT_YEARS.map((_, i) => pct(AUDIT_LOSSES[i] / AUDIT_PREMIUM[i]))
  const wrong = ratios.findIndex((r, i) => r !== AUDIT_TYPED[i])
  const found = ratios.filter((r, i) => r !== AUDIT_TYPED[i]).length
  return {
    brief: {
      from: 'Senior actuary',
      ask: 'Can you check my loss ratio workbook before it goes out?',
      context: `Premium and losses in $000 for ${AUDIT_YEARS[0]} to ${AUDIT_YEARS[AUDIT_YEARS.length - 1]}, loss ratios typed by hand.`,
      file: 'loss_ratios.xlsx',
    },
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
    submit: {
      title: 'Review notes',
      figure: 'Errors found',
      value: String(found),
      conclusion: `${AUDIT_YEARS[wrong]}’s ratio is ${ratios[wrong]}, not ${AUDIT_TYPED[wrong]}.`,
    },
    results: {
      checks: checks(
        ['Errors found', `The ${AUDIT_YEARS[wrong]} ratio caught`],
        ['Corrections', 'Worked out again from the data'],
        ['Notes', 'A total short a row was missed'],
      ),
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
    `A memo. ${c.brief.from} asks: ${c.brief.ask} ${c.brief.context} Attached: ${c.brief.file}.`,
    c.workScene,
    `The ${c.submit.title.toLowerCase()} is submitted. ${c.submit.figure}: ${c.submit.value}. ${c.submit.conclusion}`,
    `Results: ${c.results.checks.map(k => `${k.label}, ${k.mark === 'correct' ? 'full credit' : 'half credit'}: ${k.reason}`).join('. ')}. The examiner’s notes say: ${c.results.note}`,
  ]
}
