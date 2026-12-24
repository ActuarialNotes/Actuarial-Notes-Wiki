/**
 * The data behind the Exam FM projects (`docs/pcpa-project.md`, "Exam FM
 * projects"), and the figures each brief asks for, worked out from that data.
 *
 * The same shape as the Exam P projects (`lib/examPData.ts`): each brief is a
 * question answered by a few figures, drawn fresh for each attempt from a
 * seed, and graded figure by figure against what the rows handed out give
 * (after rounding). Every problem planted in the files is counted
 * (`GeneratedCase.issues`), and each one that moves a figure gives a **trap**:
 * the figure a candidate gets if they miss it.
 *
 * - **The refinance**: loans (outstanding balance, a refinanced payment) and
 *   rates (an APR read as the nominal rate it is, converted to an effective one).
 * - **Fund the settlement**: annuities and ALM (a growing annuity's value and
 *   duration, a nominal rate converted, Redington immunization with two zeros).
 * - **The serial bond issue**: bonds and the yield curve (spot rates
 *   bootstrapped from par yields, a forward rate, a callable bond's price at a
 *   minimum yield).
 *
 * Pure and deterministic: the same case and seed give byte-identical tables.
 */

import { createRng, type Rng } from './distributionMath'
import type { CsvValue } from './csv'
import type { DataTable, GeneratedCase, PlantedIssue } from './pcpaData'
import type { FigureTruth } from './examPData'

export type ExamFMCaseId = 'fm-refinance' | 'fm-settlement' | 'fm-serial-bonds'

export const EXAM_FM_CASE_IDS: ExamFMCaseId[] = ['fm-refinance', 'fm-settlement', 'fm-serial-bonds']

export function isExamFMCase(id: string): id is ExamFMCaseId {
  return (EXAM_FM_CASE_IDS as string[]).includes(id)
}

// ── Interest theory ─────────────────────────────────────────────────────────

/** a-angle-n at rate i per period: the present value of 1 a period for n periods, in arrears. */
export function annuityImmediate(i: number, n: number): number {
  return i === 0 ? n : (1 - (1 + i) ** -n) / i
}

/** s-angle-n at rate i per period: the accumulated value of 1 a period for n periods. */
export function accumulatedAnnuity(i: number, n: number): number {
  return i === 0 ? n : ((1 + i) ** n - 1) / i
}

/** The level payment that repays `principal` over `n` periods at rate `i` a period. */
export function levelPayment(principal: number, i: number, n: number): number {
  return principal / annuityImmediate(i, n)
}

/** The rate a period at which `payment` for `n` periods is worth `value`, by bisection. */
export function rateFor(payment: number, n: number, value: number): number {
  let lo = 1e-9
  let hi = 1
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2
    if (payment * annuityImmediate(mid, n) > value) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/** Present value, Macaulay duration and convexity (in years², the second derivative over the value) of cash flows at an annual effective rate. */
export function cashFlowMeasures(flows: readonly { t: number; amount: number }[], i: number) {
  const v = 1 / (1 + i)
  let pv = 0
  let tpv = 0
  let ttpv = 0
  for (const f of flows) {
    const d = f.amount * v ** f.t
    pv += d
    tpv += f.t * d
    ttpv += f.t * (f.t + 1) * d
  }
  return { pv, duration: tpv / pv, convexity: (ttpv * v * v) / pv }
}

/** Discount factors bootstrapped from annual-coupon par yields: a par bond of each term prices at 1. */
export function bootstrapDiscounts(parYields: readonly number[]): number[] {
  const v: number[] = []
  for (const y of parYields) {
    const sum = v.reduce((s, x) => s + x, 0)
    v.push((1 - y * sum) / (1 + y))
  }
  return v
}

/** Price per 100 of face of a bond paying an annual coupon `c` (as a rate) for `n` years, at a level yield. */
export function bondPrice(c: number, n: number, y: number, redemption = 100): number {
  return 100 * c * annuityImmediate(y, n) + redemption * (1 + y) ** -n
}

// ── Drawing ──────────────────────────────────────────────────────────────────

const uniform = (rng: Rng, lo: number, hi: number) => lo + rng() * (hi - lo)
const step = (rng: Rng, lo: number, width: number, steps: number) => lo + width * Math.floor(rng() * steps)
const pad = (n: number, width: number) => String(n).padStart(width, '0')
const round = (x: number, digits = 0) => {
  const f = 10 ** digits
  return Math.round(x * f) / f
}
const money = (x: number) => `$${x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const percent = (x: number, digits = 3) => `${(100 * x).toFixed(digits)}%`
/** A month's date, `months` after the first of `start`. */
function monthDate(start: { year: number; month: number }, months: number): string {
  const m = start.month - 1 + months
  return `${start.year + Math.floor(m / 12)}-${pad((m % 12) + 1, 2)}-01`
}

/**
 * A figure with its traps, keeping only the traps a grader could tell from the
 * right answer: one that lands within twice the figure's tolerance would read
 * as right, so it says nothing about what was missed.
 */
function figure(value: number, model: number, tolerance: number, traps: { issue: string; value: number }[]): FigureTruth {
  return {
    value,
    model,
    traps: traps.filter(t => Number.isFinite(t.value) && Math.abs(t.value - value) > 2 * tolerance * Math.abs(value)),
  }
}

/** Each figure's tolerance, relative: the briefs' `figure.tolerance`, kept in one place (`examFMProjects.test.ts` holds the two together). */
export const FM_TOLERANCE = {
  dollars: 0.002,
  /** A bond's price per 100 of face, given to the cent. */
  price: 0.0005,
  /** A rate, given to three decimals of a percent: 5.812%. */
  rate: 0.001,
  years: 0.005,
} as const

// ── The refinance (loans and rates) ─────────────────────────────────────────

export const REFI = {
  termMonths: 360,
  start: { year: 2023, month: 2 },
  /** Payments made so far: 36 to 44, so the latest is dated 2026. */
  fewestMade: 36,
  mostMade: 44,
}

function refinanceCase(seed: number): GeneratedCase {
  const rng = createRng(seed)
  const principal = 1000 * Math.round(uniform(rng, 260, 380))
  const nominal = round(step(rng, 0.06, 0.0005, 25), 4)
  const made = REFI.fewestMade + Math.floor(rng() * (REFI.mostMade - REFI.fewestMade + 1))
  const extraAt = 12 + Math.floor(rng() * (made - 18))
  const extra = 1000 * (3 + Math.floor(rng() * 6))
  const newNominal = round(nominal - step(rng, 0.01, 0.0005, 11), 4)
  const points = [1, 1.5, 2][Math.floor(rng() * 3)]
  const fees = 100 * (25 + Math.floor(rng() * 21))

  const i = nominal / 12
  const payment = round(levelPayment(principal, i, REFI.termMonths), 2)
  const history: CsvValue[][] = []
  for (let k = 1; k <= made; k++) {
    const isExtra = k === extraAt
    history.push([k, monthDate(REFI.start, k), round(payment + (isExtra ? extra : 0), 2), isExtra ? 'extra to principal' : null])
  }
  /** The balance after the last payment made, retrospectively, with or without the extra payment. */
  const balanceAfter = (withExtra: boolean) =>
    principal * (1 + i) ** made - payment * accumulatedAnnuity(i, made) - (withExtra ? extra * (1 + i) ** (made - extraAt) : 0)
  const balance = balanceAfter(true)

  /** What is still to pay on the old loan, at the same payment until it is gone. */
  let leftToPay = 0
  for (let owed = balance; owed > 0.005;) {
    const due = Math.min(payment, owed * (1 + i))
    leftToPay += due
    owed = owed * (1 + i) - due
  }

  const j = newNominal / 12
  /** The new loan's figures from a balance: payment on balance plus fees, APR and effective cost with points paid in cash. */
  const offer = (bal: number, rate = j) => {
    const loan = bal + fees
    const pay = levelPayment(loan, rate, REFI.termMonths)
    const pointsCash = (points / 100) * loan
    const k = rateFor(pay, REFI.termMonths, bal - pointsCash)
    return { loan, pay, pointsCash, apr: 12 * k, effective: (1 + k) ** 12 - 1 }
  }
  const truth = offer(balance)
  const missed = offer(balanceAfter(false))
  // The APR is printed on the offer the way lenders print it, to three decimals.
  const printedApr = round(truth.apr, 5)
  const atApr = (bal: number) => levelPayment(bal + fees, printedApr / 12, REFI.termMonths)

  const terms: DataTable = {
    file: 'loan_terms.csv',
    columns: ['field', 'value'],
    rows: [
      ['original_amount', principal],
      ['term_months', REFI.termMonths],
      ['note_rate', `${(100 * nominal).toFixed(2)}% nominal, compounded monthly`],
      ['first_payment_date', monthDate(REFI.start, 1)],
      ['monthly_payment', payment],
    ],
  }
  const paid: DataTable = { file: 'payment_history.csv', columns: ['payment_no', 'paid_on', 'amount', 'note'], rows: history }
  const quote: DataTable = {
    file: 'refinance_offer.csv',
    columns: ['field', 'value'],
    rows: [
      ['term_months', REFI.termMonths],
      ['note_rate', `${(100 * newNominal).toFixed(2)}% nominal, compounded monthly`],
      ['apr', `${(100 * printedApr).toFixed(3)}%`],
      ['closing_costs', fees],
      ['closing_costs_paid', 'added to the new loan'],
      ['points', points],
      ['points_paid', 'in cash at closing, on the new loan amount'],
    ],
  }

  const issues: PlantedIssue[] = [
    {
      id: 'prepayment',
      file: paid.file,
      title: `Payment ${extraAt} included an extra ${money(extra)} to principal`,
      handling: 'The balance on the original schedule is too high by that amount, accumulated to today. Take it off, or work the balance from the payments actually made.',
      count: 1,
    },
    {
      id: 'apr',
      file: quote.file,
      title: `The offer prints an APR of ${percent(printedApr)} beside a note rate of ${percent(newNominal, 2)}`,
      handling: 'Work the payment out from the note rate. The APR already counts the points and fees, but it is a nominal rate compounded monthly, so it isn\'t the effective cost.',
      count: 1,
    },
    {
      id: 'points',
      file: quote.file,
      title: `${points} points paid in cash and ${money(fees)} of costs added to the loan`,
      handling: 'Both make the loan cost more than its note rate: the borrower gets the old balance paid off, less the points paid in cash, and repays the balance plus the costs.',
      count: 2,
    },
  ]

  return {
    caseId: 'fm-refinance',
    seed,
    tables: [terms, paid, quote],
    issues,
    effects: [],
    facts: [
      { label: 'Balance after payment ' + made, value: money(balance) },
      { label: 'New loan amount', value: money(truth.loan) },
      { label: 'Points paid in cash', value: money(truth.pointsCash) },
      { label: 'Monthly saving', value: money(payment - truth.pay) },
      { label: 'Left to pay in all on the old loan', value: money(leftToPay) },
      { label: 'To pay in all on the new loan, points included', value: money(REFI.termMonths * truth.pay + truth.pointsCash) },
      { label: 'Months for the saving to repay the points', value: String(Math.ceil(truth.pointsCash / (payment - truth.pay))) },
    ],
    figures: {
      balance: figure(balance, balance, FM_TOLERANCE.dollars, [{ issue: 'prepayment', value: balanceAfter(false) }]),
      'new-payment': figure(truth.pay, truth.pay, FM_TOLERANCE.dollars, [
        { issue: 'prepayment', value: missed.pay },
        { issue: 'apr', value: atApr(balance) },
        { issue: 'prepayment+apr', value: atApr(balanceAfter(false)) },
      ]),
      'effective-cost': figure(truth.effective, truth.effective, FM_TOLERANCE.rate, [
        { issue: 'apr', value: printedApr },
        { issue: 'points', value: (1 + j) ** 12 - 1 },
        { issue: 'prepayment', value: missed.effective },
      ]),
    },
  }
}

// ── Fund the settlement (annuities, duration, immunization) ────────────────

export const SETTLE = {
  payments: 10,
  /** The bond menu: two zeros, a coupon note, and a callable bond. */
  shortZero: [2, 3],
  longZero: [12, 13, 14],
}

function settlementCase(seed: number): GeneratedCase {
  const rng = createRng(seed)
  const first = 1000 * (30 + Math.floor(rng() * 21))
  const growth = round(step(rng, 0.02, 0.005, 5), 3)
  const half = round(step(rng, 0.0225, 0.0005, 11), 4)
  const a = SETTLE.shortZero[Math.floor(rng() * SETTLE.shortZero.length)]
  const b = SETTLE.longZero[Math.floor(rng() * SETTLE.longZero.length)]
  const signing = 2026

  // Year 0 was paid at signing; years 1 to 10 are owed.
  const amounts = Array.from({ length: SETTLE.payments + 1 }, (_, t) => round(first * (1 + growth) ** t, 2))
  const schedule: DataTable = {
    file: 'settlement_schedule.csv',
    columns: ['year', 'due_date', 'amount', 'status'],
    rows: amounts.map((amt, t) => [t, `${signing + t}-07-01`, amt, t === 0 ? 'paid' : 'due']),
  }
  const owed = amounts.map((amount, t) => ({ t, amount })).filter(f => f.t > 0)
  const withPaid = amounts.map((amount, t) => ({ t, amount }))

  const i = (1 + half) ** 2 - 1
  const truth = cashFlowMeasures(owed, i)
  const asYearly = cashFlowMeasures(owed, half)
  const paidIn = cashFlowMeasures(withPaid, i)
  /** The face of the short zero: value split so the two zeros' duration is the liability's. */
  const shortFace = (m: { pv: number; duration: number }, rate: number) => ((m.pv * (b - m.duration)) / (b - a)) * (1 + rate) ** a

  const price = (coupon: number, years: number) => round(bondPrice(coupon, years, i), 3)
  const menu: DataTable = {
    file: 'bond_menu.csv',
    columns: ['bond_id', 'maturity_years', 'coupon_rate', 'callable', 'price_per_100'],
    rows: [
      ['Z' + pad(a, 2), a, 0, 'no', price(0, a)],
      ['N05', 5, 0.06, 'no', price(0.06, 5)],
      ['Z' + pad(b, 2), b, 0, 'no', price(0, b)],
      // Its coupon is over the rate, so a buyer reckons on the first call.
      ['C15', 15, 0.07, 'at par from year 5', price(0.07, 5)],
    ],
  }
  const valuation: DataTable = {
    file: 'valuation_basis.csv',
    columns: ['field', 'value'],
    rows: [
      ['valuation_date', `${signing}-07-01`],
      ['rate', `${(100 * half).toFixed(2)}%`],
      ['rate_basis', 'per half-year'],
    ],
  }

  const issues: PlantedIssue[] = [
    {
      id: 'paid-already',
      file: schedule.file,
      title: `The schedule still lists the ${money(amounts[0])} paid at signing`,
      handling: 'Its status is paid. The insurer owes the ten payments still due, so the liability starts at year 1.',
      count: 1,
    },
    {
      id: 'rate-basis',
      file: valuation.file,
      title: `The ${(100 * half).toFixed(2)}% valuation rate is a rate per half-year`,
      handling: `The payments are yearly, so the rate is converted to a yearly one first: (1 + ${half.toFixed(4)})² − 1 = ${percent(i)}.`,
      count: 1,
    },
    {
      id: 'callable',
      file: menu.file,
      title: 'Bond C15 can be called from year 5',
      handling: 'The issuer can call it if rates fall, which is when the payments are worth most. Its cash flows aren\'t fixed, so you can\'t immunize with it.',
      count: 1,
    },
  ]

  return {
    caseId: 'fm-settlement',
    seed,
    tables: [schedule, valuation, menu],
    issues,
    effects: [],
    facts: [
      { label: 'Annual effective valuation rate', value: percent(i) },
      { label: 'Convexity of the liability', value: truth.convexity.toFixed(2) },
      { label: `Face of the ${b}-year zero to buy`, value: money(((truth.pv * (truth.duration - a)) / (b - a)) * (1 + i) ** b) },
      { label: 'Zeros used', value: `${a} and ${b} years` },
    ],
    figures: {
      'liability-pv': figure(truth.pv, truth.pv, FM_TOLERANCE.dollars, [
        { issue: 'paid-already', value: paidIn.pv },
        { issue: 'rate-basis', value: asYearly.pv },
      ]),
      'liability-duration': figure(truth.duration, truth.duration, FM_TOLERANCE.years, [
        { issue: 'paid-already', value: paidIn.duration },
        { issue: 'rate-basis', value: asYearly.duration },
      ]),
      'short-face': figure(shortFace(truth, i), shortFace(truth, i), FM_TOLERANCE.dollars, [
        { issue: 'paid-already', value: shortFace(paidIn, i) },
        { issue: 'rate-basis', value: shortFace(asYearly, half) },
      ]),
    },
  }
}

// ── The serial bond issue (bonds, spot and forward rates, a callable bond) ─

export const SERIAL = {
  maturities: 5,
  callYear: 4,
}

function serialCase(seed: number): GeneratedCase {
  const rng = createRng(seed)
  const steps = [0.004, 0.003, 0.002, 0.0015]
  const par: number[] = [round(step(rng, 0.03, 0.001, 8), 4)]
  for (const s of steps) par.push(round(par[par.length - 1] + s * uniform(rng, 0.8, 1.2), 4))
  const face = 1_000_000 * (1 + Math.floor(rng() * 4))
  // The buyer wants at least the market's five-year yield, and the coupon is above it, so the bond sells over par.
  const minYield = round(Math.ceil(par[4] * 400) / 400, 4)
  const coupon = round(minYield + step(rng, 0.005, 0.0025, 3), 4)

  const v = bootstrapDiscounts(par)
  const spot = v.map((d, k) => d ** (-1 / (k + 1)) - 1)
  const forward45 = v[3] / v[4] - 1
  const toMaturity = bondPrice(coupon, SERIAL.maturities, minYield)
  const toCall = bondPrice(coupon, SERIAL.callYear, minYield)
  const maxPrice = Math.min(toMaturity, toCall)

  const curve: DataTable = {
    file: 'par_yield_curve.csv',
    columns: ['term_years', 'par_yield'],
    rows: par.map((y, k) => [k + 1, round(100 * y, 2)]),
  }
  const sheet: DataTable = {
    file: 'term_sheet.csv',
    columns: ['maturity_year', 'face', 'coupon_rate', 'call_year', 'call_price_per_100'],
    rows: Array.from({ length: SERIAL.maturities }, (_, k) => [
      k + 1,
      face,
      coupon,
      k + 1 === SERIAL.maturities ? SERIAL.callYear : null,
      k + 1 === SERIAL.maturities ? 100 : null,
    ]),
  }
  const buyers: DataTable = {
    file: 'buyer_terms.csv',
    columns: ['field', 'value'],
    rows: [
      ['bonds', `maturing in year ${SERIAL.maturities}`],
      ['minimum_yield', `${(100 * minYield).toFixed(2)}% annual effective`],
    ],
  }
  const proceeds = [1, 2, 3, 4, 5].reduce((s, n) => {
    const p = 100 * coupon * v.slice(0, n).reduce((x, y) => x + y, 0) + 100 * v[n - 1]
    return s + (face / 100) * p
  }, 0)

  const issues: PlantedIssue[] = [
    {
      id: 'par-as-spot',
      file: curve.file,
      title: 'The curve file holds par yields, not spot rates',
      handling: 'A par yield is the coupon that prices a bond at par. The spot rates come out of the par bonds one term at a time, and only then give forward rates.',
      count: SERIAL.maturities,
    },
    {
      id: 'call',
      file: sheet.file,
      title: `The ${SERIAL.maturities}-year bonds can be called at par at the end of year ${SERIAL.callYear}`,
      handling: `At a ${percent(minYield, 2)} yield the ${percent(coupon, 2)} bond sells above par, so the city calls it if it can. A buyer who wants at least that yield pays the lower of the price to the call and the price to maturity.`,
      count: 1,
    },
  ]

  return {
    caseId: 'fm-serial-bonds',
    seed,
    tables: [curve, sheet, buyers],
    issues,
    effects: [],
    facts: [
      ...spot.map((s, k) => ({ label: `${k + 1}-year spot rate`, value: percent(s) })),
      { label: 'Price to maturity, per 100', value: toMaturity.toFixed(3) },
      { label: `Price to the call in year ${SERIAL.callYear}, per 100`, value: toCall.toFixed(3) },
      { label: 'Proceeds of the whole issue at the curve', value: money(proceeds) },
    ],
    figures: {
      'spot-5': figure(spot[4], spot[4], FM_TOLERANCE.rate, [{ issue: 'par-as-spot', value: par[4] }]),
      'forward-4-5': figure(forward45, forward45, FM_TOLERANCE.rate, [
        { issue: 'par-as-spot', value: (1 + par[4]) ** 5 / (1 + par[3]) ** 4 - 1 },
      ]),
      'callable-price': figure(maxPrice, maxPrice, FM_TOLERANCE.price, [{ issue: 'call', value: toMaturity }]),
    },
  }
}

/** The data sets handed out for an Exam FM attempt, with the figures the data gives. */
export function generateExamFMCase(caseId: ExamFMCaseId, seed: number): GeneratedCase {
  switch (caseId) {
    case 'fm-refinance': return refinanceCase(seed)
    case 'fm-settlement': return settlementCase(seed)
    case 'fm-serial-bonds': return serialCase(seed)
  }
}
