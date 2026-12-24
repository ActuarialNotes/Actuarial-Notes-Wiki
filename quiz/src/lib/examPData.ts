/**
 * The data behind the Exam P projects (`docs/pcpa-project.md`, "Exam P
 * projects"), and the figures each brief asks for, worked out from that data.
 *
 * Each brief is a business question answered by a few figures, not a model, so
 * a project is graded figure by figure: the candidate's number against the one
 * the data gives when it is read the way the brief's scope says. The truth is
 * worked out here from the very rows the workspace is handed (after rounding),
 * never from the model the rows were drawn from — a careful candidate gets the
 * sample's answer, not the population's. The model's own value rides along as
 * `model`, for the examiner's notes.
 *
 * Every problem planted in the data is counted (`GeneratedCase.issues`), and
 * each one that moves a figure gives a **trap**: the figure a candidate gets if
 * they miss it. A wrong answer that matches a trap is told which problem it
 * missed, which is the feedback a grader would write in the margin.
 *
 * Pure and deterministic: the same case and seed give byte-identical tables.
 */

import { createRng, sampleStandardNormal, standardNormalCdf, type Rng } from './distributionMath'
import type { CsvValue } from './csv'
import type { DataTable, GeneratedCase, PlantedIssue } from './pcpaData'

export type ExamPCaseId = 'p-fraud-flag' | 'p-deductible-menu' | 'p-dental-fund'

export const EXAM_P_CASE_IDS: ExamPCaseId[] = ['p-fraud-flag', 'p-deductible-menu', 'p-dental-fund']

export function isExamPCase(id: string): id is ExamPCaseId {
  return (EXAM_P_CASE_IDS as string[]).includes(id)
}

/** A figure the brief asks for: the data's answer, the model's, and the answers a missed problem gives. */
export interface FigureTruth {
  /** What the data gives, read the way the scope says. */
  value: number
  /** What the model the data was drawn from gives: the population's answer, for the notes. */
  model: number
  /** Other answers the scope allows, reached by another sound method. */
  accepted?: number[]
  /** The figure with a planted problem missed, keyed by the issue's id. */
  traps: { issue: string; value: number }[]
}

export type FigureTruths = Record<string, FigureTruth>

// ── Drawing ──────────────────────────────────────────────────────────────────

const uniform = (rng: Rng, lo: number, hi: number) => lo + rng() * (hi - lo)
const pad = (n: number, width: number) => String(n).padStart(width, '0')
const round = (x: number, digits = 0) => {
  const f = 10 ** digits
  return Math.round(x * f) / f
}
const mean = (xs: readonly number[]) => xs.reduce((s, x) => s + x, 0) / xs.length
/** The sample standard deviation, n − 1 in the denominator. */
function sd(xs: readonly number[]): number {
  const m = mean(xs)
  return Math.sqrt(xs.reduce((s, x) => s + (x - m) ** 2, 0) / (xs.length - 1))
}
function pick<T>(rng: Rng, items: readonly T[], weights: readonly number[]): T {
  const total = weights.reduce((s, w) => s + w, 0)
  let r = rng() * total
  for (let i = 0; i < items.length; i++) {
    r -= weights[i]
    if (r < 0) return items[i]
  }
  return items[items.length - 1]
}
function exponential(rng: Rng, theta: number): number {
  return -theta * Math.log(1 - rng())
}
/** The upper 5% point of the standard normal: the one-sided 95% the funds are sized at. */
export const Z95 = 1.6449

// ── The fraud flag (general probability: Bayes, total probability) ──────────

export const FRAUD = {
  regions: ['North', 'Central', 'South', 'Lakeshore'] as const,
  /** Each region's share of closed claims, and its true fraud rate. */
  share: [0.3, 0.3, 0.25, 0.15],
  rate: [0.02, 0.03, 0.035, 0.045],
  /** From this month on, a claim the investigators close as fraud is written back to the claims file: it is in the file twice. */
  writeBackFrom: '2025-09',
  claims: 6000,
  /** The chance a claim's review is still open (outcome blank): a flagged claim gets the long review. */
  openFlagged: 0.3,
  openCleared: 0.01,
  auditFraud: 300,
  auditHonest: 300,
}

function fraudCase(seed: number): GeneratedCase {
  const rng = createRng(seed)
  const sens = uniform(rng, 0.82, 0.88)
  const fpr = uniform(rng, 0.07, 0.09)
  const checkSens = uniform(rng, 0.66, 0.74)
  const checkFpr = uniform(rng, 0.08, 0.12)

  type Claim = { id: string; region: string; month: string; flag: number; status: 'Closed' | 'Open'; fraud: boolean }
  const claims: Claim[] = []
  for (let i = 0; i < FRAUD.claims; i++) {
    const r = pick(rng, [0, 1, 2, 3], FRAUD.share)
    const fraud = rng() < FRAUD.rate[r]
    const flag = rng() < (fraud ? sens : fpr) ? 1 : 0
    const month = `2025-${pad(1 + Math.floor(rng() * 12), 2)}`
    const status = rng() < (flag ? FRAUD.openFlagged : FRAUD.openCleared) ? 'Open' : 'Closed'
    claims.push({ id: `C25-${pad(i + 1, 5)}`, region: FRAUD.regions[r], month, flag, status, fraud })
  }
  const written = claims.filter(c => c.status === 'Closed' && c.fraud && c.month >= FRAUD.writeBackFrom)
  // The second copy sits beside the first, as a write-back lands.
  const twice = new Set(written)
  const rows = claims.flatMap(c => (twice.has(c) ? [c, c] : [c]))
  const columns = ['claim_id', 'region', 'close_month', 'model_flag', 'review_status', 'outcome']
  const table: DataTable = {
    file: 'claims_2025.csv',
    columns,
    rows: rows.map(c => [c.id, c.region, c.month, c.flag, c.status, c.status === 'Open' ? null : c.fraud ? 'fraud' : 'not fraud']),
  }

  // The checklist audit: a 2024 sample of 300 fraud and 300 honest claims, not the book's mix.
  const audit: CsvValue[][] = []
  let a = 0
  for (const [fraud, n] of [[true, FRAUD.auditFraud], [false, FRAUD.auditHonest]] as const) {
    for (let i = 0; i < n; i++) {
      const flagged = rng() < (fraud ? checkSens : checkFpr) ? 1 : 0
      audit.push([`A24-${pad(++a, 4)}`, flagged, fraud ? 'fraud' : 'not fraud'])
    }
  }
  // Shuffled, so the file doesn't read as two blocks.
  for (let i = audit.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[audit[i], audit[j]] = [audit[j], audit[i]]
  }
  const auditTable: DataTable = { file: 'checklist_audit_2024.csv', columns: ['audit_id', 'checklist_flag', 'outcome'], rows: audit }

  const auditFraud = audit.filter(r => r[2] === 'fraud')
  const auditHonest = audit.filter(r => r[2] === 'not fraud')
  const cs = auditFraud.filter(r => r[1] === 1).length / auditFraud.length
  const cf = auditHonest.filter(r => r[1] === 1).length / auditHonest.length

  /** The three figures from a set of rows, a blank outcome counted as `blank`. */
  function figures(set: Claim[], blank: 'drop' | 'honest') {
    const read = set.filter(c => c.status === 'Closed' || blank === 'honest')
    const isFraud = (c: Claim) => c.status === 'Closed' && c.fraud
    const flagged = read.filter(c => c.flag === 1)
    const cleared = read.filter(c => c.flag === 0)
    const ppv = flagged.filter(isFraud).length / flagged.length
    const miss = cleared.filter(isFraud).length / cleared.length
    const p = read.filter(isFraud).length / read.length
    const fraudRows = read.filter(isFraud)
    const honestRows = read.filter(c => !isFraud(c))
    const s = fraudRows.filter(c => c.flag === 1).length / fraudRows.length
    const f = honestRows.filter(c => c.flag === 1).length / honestRows.length
    const both = (p * s * cs) / (p * s * cs + (1 - p) * f * cf)
    return { ppv, miss, both }
  }
  const truth = figures(claims, 'drop')
  const dup = figures(rows, 'drop')
  const open = figures(claims, 'honest')
  const bothWrong = figures(rows, 'honest')

  // The model's answers: the book's mix of regions, the true rates.
  const prev = FRAUD.share.reduce((s, w, i) => s + w * FRAUD.rate[i], 0)
  const model = {
    ppv: (prev * sens) / (prev * sens + (1 - prev) * fpr),
    miss: (prev * (1 - sens)) / (prev * (1 - sens) + (1 - prev) * (1 - fpr)),
    both: (prev * sens * checkSens) / (prev * sens * checkSens + (1 - prev) * fpr * checkFpr),
  }
  const traps = (key: 'ppv' | 'miss' | 'both') => [
    { issue: 'duplicates', value: dup[key] },
    { issue: 'open-reviews', value: open[key] },
    { issue: 'duplicates+open-reviews', value: bothWrong[key] },
    ...(key === 'both' ? [{ issue: 'audit-mix', value: auditMixBoth() }] : []),
  ]
  // Prevalence read off the audit file instead of the claims: half fraud.
  function auditMixBoth() {
    const s = claims.filter(x => x.status === 'Closed' && x.fraud)
    const h = claims.filter(x => x.status === 'Closed' && !x.fraud)
    const ms = s.filter(x => x.flag === 1).length / s.length
    const mf = h.filter(x => x.flag === 1).length / h.length
    return (ms * cs) / (ms * cs + mf * cf)
  }

  const closed = claims.filter(c => c.status === 'Closed')
  const closedFraud = closed.filter(c => c.fraud).length / closed.length
  const issues: PlantedIssue[] = [
    {
      id: 'duplicates',
      file: table.file,
      title: `${written.length} fraud cases closed from September on are in the file twice`,
      handling: 'The investigators\' system wrote each one back to the claims file, so its claim_id repeats. Left in, they make fraud look more common than it is, among flagged and cleared claims alike. Each claim counts once.',
      count: written.length,
    },
    {
      id: 'open-reviews',
      file: table.file,
      title: `${claims.filter(c => c.status === 'Open').length} claims are still under review`,
      handling: 'Their outcome is blank: not known yet, not "not fraud". Most are flagged claims, which get the long review, so counting them as honest makes the model look much worse than it is. They are left out of every rate.',
      count: claims.filter(c => c.status === 'Open').length,
    },
    {
      id: 'audit-mix',
      file: auditTable.file,
      title: 'The audit sampled 300 fraud and 300 honest claims',
      handling: 'Half the audit is fraud by design, so it gives the checklist\'s catch and false-alarm rates but not how common fraud is. That comes from the claims file.',
      count: audit.length,
    },
  ]

  return {
    caseId: 'p-fraud-flag',
    seed,
    tables: [table, auditTable],
    issues,
    effects: [],
    facts: [
      { label: 'Fraud rate in the closed claims', value: `${(100 * closedFraud).toFixed(2)}%` },
      { label: 'Fraud rate in every claim (drawn with). The closed claims show less, since most claims still open were flagged', value: `${(100 * prev).toFixed(2)}%` },
      { label: 'The model catches (drawn with)', value: `${(100 * sens).toFixed(1)}% of fraud, ${(100 * fpr).toFixed(1)}% of honest claims flagged` },
      { label: 'The checklist catches (drawn with)', value: `${(100 * checkSens).toFixed(1)}% of fraud, ${(100 * checkFpr).toFixed(1)}% of honest claims flagged` },
    ],
    figures: {
      'ppv-model': { value: truth.ppv, model: model.ppv, traps: traps('ppv') },
      'fraud-cleared': { value: truth.miss, model: model.miss, traps: traps('miss') },
      'ppv-both': { value: truth.both, model: model.both, traps: traps('both') },
    },
  }
}

// ── The deductible menu (univariate: exponential, deductible, limit, inflation) ──

export const PET = {
  bills: 2000,
  deductible: 250,
  /** The plan pays this share of the bill above the deductible. */
  coinsurance: 0.8,
  /** The plan covers a vet bill up to this amount. */
  limit: 5000,
  inflation: 0.06,
  declinedShare: 0.07,
}

/** What the plan pays per vet bill (every bill, paid or not) when bills are exponential with mean `theta`. */
export function petPaymentPerBill(theta: number, deductible: number, plan = PET): number {
  return plan.coinsurance * theta * (Math.exp(-deductible / theta) - Math.exp(-plan.limit / theta))
}

/** What the plan pays per bill it pays on: the payment per bill over the chance a bill passes the deductible. */
export function petPaymentPerPayment(theta: number, deductible: number, plan = PET): number {
  return petPaymentPerBill(theta, deductible, plan) / Math.exp(-deductible / theta)
}

function petCase(seed: number): GeneratedCase {
  const rng = createRng(seed)
  const theta = Math.round(uniform(rng, 1050, 1300))
  const rows: CsvValue[][] = []
  const paid: number[] = []
  const all: number[] = []
  let n = 0
  let declined = 0
  // Only bills over the deductible are sent in: the rest never reach the insurer.
  while (rows.length < PET.bills) {
    const bill = exponential(rng, theta)
    if (bill <= PET.deductible) continue
    const amount = round(bill, 2)
    const isDeclined = rng() < PET.declinedShare
    const pet = rng() < 0.72 ? 'Dog' : 'Cat'
    const day = 1 + Math.floor(rng() * 365)
    const date = new Date(Date.UTC(2026, 0, day)).toISOString().slice(0, 10)
    n++
    if (isDeclined) {
      declined++
      rows.push([`V26-${pad(n, 5)}`, pet, date, 0, 'Declined'])
      all.push(0)
    } else {
      rows.push([`V26-${pad(n, 5)}`, pet, date, amount, 'Paid'])
      paid.push(amount)
      all.push(amount)
    }
  }
  const table: DataTable = { file: 'vet_bills_2026.csv', columns: ['bill_id', 'pet_type', 'visit_date', 'bill_amount', 'claim_status'], rows }

  // The mean bill, fitted the way the scope says: the excess over $250 of each paid bill is exponential with the same mean.
  const fitted = mean(paid) - PET.deductible
  const next = (t: number) => t * (1 + PET.inflation)
  const figuresFor = (t: number) => ({
    'pay-250': petPaymentPerBill(t, 250),
    'pay-1000': petPaymentPerBill(t, 1000),
    'per-payment-250': petPaymentPerPayment(t, 250),
  })
  const truth = figuresFor(next(fitted))
  const model = figuresFor(next(theta))
  const trapThetas: { issue: string; theta: number }[] = [
    { issue: 'truncation', theta: next(mean(paid)) },
    { issue: 'declined', theta: next(mean(all.map(x => x - PET.deductible))) },
    { issue: 'declined+truncation', theta: next(mean(all)) },
    { issue: 'inflation', theta: fitted },
  ]
  const traps = (key: keyof typeof truth) => trapThetas.map(t => ({ issue: t.issue, value: figuresFor(t.theta)[key] }))

  return {
    caseId: 'p-deductible-menu',
    seed,
    tables: [table],
    issues: [
      {
        id: 'declined',
        file: table.file,
        title: `${declined} declined claims are entered as $0 bills`,
        handling: 'A $0 is the claim system\'s way of saying "declined", not a bill of nothing. They come out before fitting.',
        count: declined,
      },
      {
        id: 'truncation',
        file: table.file,
        title: 'Only bills over the $250 deductible are in the file',
        handling: 'Owners send in a bill only when it passes the deductible. By the memoryless property the excess over $250 is exponential with the same mean, so the mean bill is the average paid bill less $250.',
        count: paid.length,
      },
      {
        id: 'inflation',
        file: table.file,
        title: 'The bills are 2026\'s; the prices are for 2027',
        handling: 'Every bill rises 6%, so the exponential\'s mean does too. The deductible and limit stay where they are.',
        count: 0,
      },
    ],
    effects: [],
    facts: [
      { label: 'Mean bill the data was drawn with (2026)', value: `$${theta.toLocaleString('en-US')}` },
      { label: 'Mean bill fitted from this data (2026)', value: `$${fitted.toFixed(2)}` },
      { label: 'Paid bills in the file', value: paid.length.toLocaleString('en-US') },
    ],
    figures: {
      'pay-250': { value: truth['pay-250'], model: model['pay-250'], traps: traps('pay-250') },
      'pay-1000': { value: truth['pay-1000'], model: model['pay-1000'], traps: traps('pay-1000') },
      'per-payment-250': { value: truth['per-payment-250'], model: model['per-payment-250'], traps: traps('per-payment-250') },
    },
  }
}

// ── Will the pool hold? (multivariate: sums, covariance, CLT, the maximum) ──

export const POOL = {
  people: 400,
  rejoined: 12,
  /** The model's mean and standard deviation of one person's dental cost for a year. */
  mean: 600,
  sd: 450,
  stopLoss: 3000,
}

/** The fund that covers the total `Z95` standard deviations above its mean. */
export function poolFund(n: number, m: number, s: number, couples: number, r: number, z = Z95): number {
  return n * m + z * Math.sqrt(n * s * s + 2 * couples * r * s * s)
}

/** The chance the largest of `n` lognormal bills with mean `m` and sd `s` passes `cap`. */
export function poolMaxChance(n: number, m: number, s: number, cap = POOL.stopLoss): number {
  const s2 = Math.log(1 + (s / m) ** 2)
  const mu = Math.log(m) - s2 / 2
  const one = 1 - standardNormalCdf((Math.log(cap) - mu) / Math.sqrt(s2))
  return 1 - (1 - one) ** n
}

function correlation(xs: readonly number[], ys: readonly number[]): number {
  const mx = mean(xs)
  const my = mean(ys)
  let sxy = 0
  let sxx = 0
  let syy = 0
  for (let i = 0; i < xs.length; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my)
    sxx += (xs[i] - mx) ** 2
    syy += (ys[i] - my) ** 2
  }
  return sxy / Math.sqrt(sxx * syy)
}

function poolCase(seed: number): GeneratedCase {
  const rng = createRng(seed)
  const couples = 130 + Math.floor(rng() * 31)
  const rho = round(uniform(rng, 0.3, 0.5), 2)
  const s2 = Math.log(1 + (POOL.sd / POOL.mean) ** 2)
  const sigma = Math.sqrt(s2)
  const mu = Math.log(POOL.mean) - s2 / 2
  // The normal correlation that gives the lognormals correlation rho.
  const rn = Math.log(1 + rho * (Math.exp(s2) - 1)) / s2

  // Members in a random order; the first 2 × couples, paired, are the couples.
  const order = Array.from({ length: POOL.people }, (_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  const id = (i: number) => `M${pad(1001 + i, 4)}`
  const spouse = new Map<number, number>()
  const cost = new Array<number>(POOL.people)
  for (let c = 0; c < couples; c++) {
    const a = order[2 * c]
    const b = order[2 * c + 1]
    spouse.set(a, b)
    spouse.set(b, a)
    const z1 = sampleStandardNormal(rng)
    const z2 = rn * z1 + Math.sqrt(1 - rn * rn) * sampleStandardNormal(rng)
    cost[a] = round(Math.exp(mu + sigma * z1), 2)
    cost[b] = round(Math.exp(mu + sigma * z2), 2)
  }
  for (let k = 2 * couples; k < POOL.people; k++) cost[order[k]] = round(Math.exp(mu + sigma * sampleStandardNormal(rng)), 2)

  const joinedOn = () => {
    const year = 1998 + Math.floor(rng() * 27)
    return `${year}-${pad(1 + Math.floor(rng() * 12), 2)}-${pad(1 + Math.floor(rng() * 28), 2)}`
  }
  const enrol: CsvValue[][] = []
  for (let i = 0; i < POOL.people; i++) enrol.push([id(i), joinedOn(), spouse.has(i) ? id(spouse.get(i)!) : null])
  // Members who left and rejoined: listed again under the same id with the date they came back.
  const rejoined = new Set<number>()
  while (rejoined.size < POOL.rejoined) rejoined.add(Math.floor(rng() * POOL.people))
  for (const i of rejoined) enrol.push([id(i), `2025-${pad(1 + Math.floor(rng() * 12), 2)}-${pad(1 + Math.floor(rng() * 28), 2)}`, spouse.has(i) ? id(spouse.get(i)!) : null])
  enrol.sort((x, y) => String(x[0]).localeCompare(String(y[0])) || String(x[1]).localeCompare(String(y[1])))

  const dental: CsvValue[][] = Array.from({ length: POOL.people }, (_, i) => [id(i), cost[i]])

  const xs = cost
  const m = mean(xs)
  const s = sd(xs)
  const pairs = [...spouse.entries()].filter(([a, b]) => a < b)
  const r = correlation(pairs.map(([a]) => cost[a]), pairs.map(([, b]) => cost[b]))
  // Each couple entered both ways round, which needs no rule for who comes first.
  const rBoth = correlation(pairs.flatMap(([a, b]) => [cost[a], cost[b]]), pairs.flatMap(([a, b]) => [cost[b], cost[a]]))
  const n = POOL.people
  const listed = n + POOL.rejoined

  return {
    caseId: 'p-dental-fund',
    seed,
    tables: [
      { file: 'enrolment.csv', columns: ['member_id', 'joined_on', 'spouse_id'], rows: enrol },
      { file: 'dental_2026.csv', columns: ['member_id', 'dental_cost'], rows: dental },
    ],
    issues: [
      {
        id: 'rejoined',
        file: 'enrolment.csv',
        title: `${POOL.rejoined} people who rejoined the plan are listed twice`,
        handling: 'Their member_id appears with two dates. Each person is on the plan once, so the plan covers 400 people, not 412.',
        count: POOL.rejoined,
      },
      {
        id: 'couples-twice',
        file: 'enrolment.csv',
        title: `${couples} couples, each listed from both sides`,
        handling: 'A spouse_id appears on both partners\' rows, so counting rows with a spouse counts each couple twice. A couple adds one covariance pair to the variance, counted twice in 2 × Cov.',
        count: couples,
      },
      {
        id: 'one-sided',
        file: 'dental_2026.csv',
        title: 'The fund is sized for one tail',
        handling: 'Enough in 19 years out of 20 is the 95th percentile, 1.645 standard deviations above the mean, not the two-sided 1.96.',
        count: 0,
      },
    ],
    effects: [],
    facts: [
      { label: 'Couples on the plan', value: String(couples) },
      { label: 'Correlation within a couple (drawn with)', value: rho.toFixed(2) },
      { label: 'Correlation within a couple (this data)', value: r.toFixed(3) },
      { label: 'Mean and SD of one person\'s cost (this data)', value: `$${m.toFixed(2)}, $${s.toFixed(2)}` },
    ],
    figures: {
      'fund-independent': {
        value: poolFund(n, m, s, 0, 0),
        model: poolFund(n, POOL.mean, POOL.sd, 0, 0),
        traps: [
          { issue: 'rejoined', value: poolFund(listed, m, s, 0, 0) },
          { issue: 'one-sided', value: poolFund(n, m, s, 0, 0, 1.96) },
        ],
      },
      'couples-added': {
        value: poolFund(n, m, s, couples, r) - poolFund(n, m, s, 0, 0),
        accepted: [poolFund(n, m, s, couples, rBoth) - poolFund(n, m, s, 0, 0)],
        model: poolFund(n, POOL.mean, POOL.sd, couples, rho) - poolFund(n, POOL.mean, POOL.sd, 0, 0),
        traps: [
          { issue: 'couples-twice', value: poolFund(n, m, s, 2 * couples, r) - poolFund(n, m, s, 0, 0) },
          { issue: 'one-sided', value: poolFund(n, m, s, couples, r, 1.96) - poolFund(n, m, s, 0, 0, 1.96) },
          { issue: 'couples-twice+one-sided', value: poolFund(n, m, s, 2 * couples, r, 1.96) - poolFund(n, m, s, 0, 0, 1.96) },
        ],
      },
      'max-over-stop-loss': {
        value: poolMaxChance(n, m, s),
        model: poolMaxChance(n, POOL.mean, POOL.sd),
        traps: [{ issue: 'rejoined', value: poolMaxChance(listed, m, s) }],
      },
    },
  }
}

/** The data sets handed out for an Exam P attempt, with the figures the data gives. */
export function generateExamPCase(caseId: ExamPCaseId, seed: number): GeneratedCase {
  switch (caseId) {
    case 'p-fraud-flag': return fraudCase(seed)
    case 'p-deductible-menu': return petCase(seed)
    case 'p-dental-fund': return poolCase(seed)
  }
}
