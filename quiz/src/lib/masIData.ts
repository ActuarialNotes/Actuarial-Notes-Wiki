/**
 * The MAS-I projects' data (`data/masIProjects.ts`, `docs/pcpa-project.md`,
 * "MAS-I projects"): one data set per attempt, drawn from a model the app
 * knows, with problems planted in it, and the figures the brief asks for
 * worked out from the data drawn, the way a careful candidate would, together
 * with the figure each missed problem gives instead (a *trap*).
 *
 * - **Auto rating plan** (`masi-rating-glm`): a Poisson GLM of collision
 *   frequency, with exposure as an offset. Planted: short policies, mostly
 *   young drivers' (fitted with no offset, they read as safe), and glass claims
 *   in the claims file, most of them urban, that the brief leaves out.
 * - **Storm-season staffing** (`masi-storm-staffing`): a nonhomogeneous
 *   Poisson process of property claim reports, read as a rate for each month.
 *   Planted: auto claims in the same feed (Poisson thinning picks property
 *   out), a week of the portal's reports sent twice, and the season itself (one
 *   rate for the year averages it away).
 * - **Excess layer** (`masi-excess-layer`): a single-parameter Pareto fitted by
 *   maximum likelihood to losses seen only above each policy's deductible and
 *   stopped at its limit. Planted: the truncation and the censoring.
 *
 * The figures are what *this sample* gives, so a right method on the
 * candidate's own file lands on them. Pure and tested (`masIData.test.ts`).
 */

import { createRng, samplePoisson, type Rng } from './distributionMath'
import type { CsvValue } from './csv'
import type { GeneratedCase, PlantedIssue } from './pcpaData'
import type { FigureTruth } from './examPData'

export type MasICaseId = 'masi-rating-glm' | 'masi-storm-staffing' | 'masi-excess-layer'

export const MAS_I_CASE_IDS: MasICaseId[] = ['masi-rating-glm', 'masi-storm-staffing', 'masi-excess-layer']

export function isMasICase(id: string): id is MasICaseId {
  return (MAS_I_CASE_IDS as string[]).includes(id)
}

/**
 * A trap closer to the right figure than this many tolerances isn't one: the
 * mistake doesn't move that figure on this sample, so it can't be told apart.
 */
const TRAP_MARGIN = 3

/**
 * A figure: the sample's answer, the model's (for the examiner's notes) and
 * the traps that move it, keyed by the issue (or issues) missed.
 */
function truth(value: number, model: number, traps: Record<string, number>, tolerance: number): FigureTruth {
  const far = (v: number) => (value === 0 ? Math.abs(v) : Math.abs(v - value) / Math.abs(value)) > TRAP_MARGIN * Math.max(tolerance, 1e-9)
  return {
    value,
    model,
    traps: Object.entries(traps)
      .filter(([, v]) => Number.isFinite(v) && far(v))
      .map(([issue, v]) => ({ issue, value: v })),
  }
}

const round = (x: number, places: number) => Math.round(x * 10 ** places) / 10 ** places
const pad = (n: number, width: number) => String(n).padStart(width, '0')

// ─── Auto rating plan: a Poisson GLM ─────────────────────────────────────────

/** The model the policies are drawn from: collision frequency per policy year. */
export const GLM_TRUE = { base: 0.07, young: 1.75, urban: 1.25, sport: 1.35 }
/** Glass claims per policy year, which the brief leaves out: most are urban. */
export const GLASS = { base: 0.03, urban: 2.6 }

/** One rating cell: its predictors, its claims and its weight (exposure, or rows). */
export interface GlmCell { x: [number, number, number]; claims: number; weight: number }

/**
 * A Poisson GLM with a log link and an intercept on three 0/1 predictors,
 * fitted to grouped cells by Newton's method: `log μ = log w + Xβ`. With the
 * cell's exposure as `w` this is the model with exposure as an offset; with
 * its row count, it is the model with none (every row a year of cover).
 * Returns β.
 */
export function fitPoissonGlm(cells: readonly GlmCell[]): number[] {
  const claims = cells.reduce((s, c) => s + c.claims, 0)
  const weight = cells.reduce((s, c) => s + c.weight, 0)
  let beta = [Math.log(claims / weight), 0, 0, 0]
  for (let iter = 0; iter < 50; iter++) {
    const info = [0, 1, 2, 3].map(() => [0, 0, 0, 0])
    const score = [0, 0, 0, 0]
    for (const c of cells) {
      if (c.weight <= 0) continue
      const row = [1, ...c.x]
      const mu = c.weight * Math.exp(row.reduce((s, v, i) => s + v * beta[i], 0))
      for (let i = 0; i < 4; i++) {
        score[i] += row[i] * (c.claims - mu)
        for (let j = 0; j < 4; j++) info[i][j] += mu * row[i] * row[j]
      }
    }
    const step = solve(info, score)
    beta = beta.map((b, i) => b + step[i])
    if (Math.max(...step.map(Math.abs)) < 1e-10) break
  }
  return beta
}

/** Gaussian elimination with partial pivoting, for a small square system. */
function solve(a: number[][], b: number[]): number[] {
  const n = b.length
  const m = a.map((row, i) => [...row, b[i]])
  for (let i = 0; i < n; i++) {
    let p = i
    for (let r = i + 1; r < n; r++) if (Math.abs(m[r][i]) > Math.abs(m[p][i])) p = r
    ;[m[i], m[p]] = [m[p], m[i]]
    for (let r = 0; r < n; r++) {
      if (r === i || m[i][i] === 0) continue
      const f = m[r][i] / m[i][i]
      for (let c = i; c <= n; c++) m[r][c] -= f * m[i][c]
    }
  }
  return m.map((row, i) => (row[i] === 0 ? 0 : row[n] / row[i]))
}

/** A driver is young under 25, as the brief defines it. */
export const YOUNG_UNDER = 25

function generateGlm(seed: number): GeneratedCase {
  const rng = createRng(seed)
  const n = 9000
  const policies: CsvValue[][] = []
  const claims: CsvValue[][] = []
  // Cells keyed by young/urban/sport: [collision claims, all claims, exposure, rows].
  const cells = new Map<string, { x: [number, number, number]; collision: number; all: number; exposure: number; rows: number }>()
  let shortYoung = 0
  let short = 0
  let glass = 0
  let claimNo = 0
  for (let i = 0; i < n; i++) {
    const young = rng() < 0.25
    const age = young ? 18 + Math.floor(rng() * (YOUNG_UNDER - 18)) : YOUNG_UNDER + Math.floor(rng() * 56)
    const urban = rng() < 0.5
    const sport = rng() < 0.2
    // Young drivers buy short policies far more often: what the offset is for.
    const q = rng()
    const exposure = young ? (q < 0.45 ? 0.25 : q < 0.75 ? 0.5 : 1) : (q < 0.08 ? 0.25 : q < 0.2 ? 0.5 : 1)
    if (exposure < 1) { short++; if (young) shortYoung++ }
    const policyId = `AU${pad(100001 + i, 6)}`
    policies.push([policyId, age, urban ? 'Urban' : 'Rural', sport ? 'Sport' : 'Standard', exposure])

    const rate = GLM_TRUE.base * (young ? GLM_TRUE.young : 1) * (urban ? GLM_TRUE.urban : 1) * (sport ? GLM_TRUE.sport : 1)
    const collision = samplePoisson(rate * exposure, rng)
    const glassCount = samplePoisson(GLASS.base * (urban ? GLASS.urban : 1) * exposure, rng)
    glass += glassCount
    const kinds = [...Array(collision).fill('Collision'), ...Array(glassCount).fill('Glass')] as string[]
    for (const kind of kinds) {
      claimNo++
      const day = Math.floor(rng() * 365 * exposure)
      claims.push([`CL${pad(claimNo, 6)}`, policyId, kind, isoDay(Date.UTC(2025, 0, 1) + day * DAY)])
    }
    const key = `${+young}${+urban}${+sport}`
    const cell = cells.get(key) ?? { x: [+young, +urban, +sport] as [number, number, number], collision: 0, all: 0, exposure: 0, rows: 0 }
    cell.collision += collision
    cell.all += collision + glassCount
    cell.exposure += exposure
    cell.rows++
    cells.set(key, cell)
  }
  // Claims are listed in the order they were reported, not by policy.
  claims.sort((a, b) => String(a[3]).localeCompare(String(b[3])) || String(a[0]).localeCompare(String(b[0])))

  const fit = (count: 'collision' | 'all', offset: boolean) =>
    fitPoissonGlm([...cells.values()].map(c => ({ x: c.x, claims: c[count], weight: offset ? c.exposure : c.rows })))
  const right = fit('collision', true)
  const noOffset = fit('collision', false)
  const withGlass = fit('all', true)
  const both = fit('all', false)
  const rel = (beta: number[], i: number) => Math.exp(beta[i])
  const tolerance = 0.01
  const model = [1, GLM_TRUE.young, GLM_TRUE.urban, GLM_TRUE.sport]
  const figure = (i: number) => truth(rel(right, i), model[i], { 'no-offset': rel(noOffset, i), glass: rel(withGlass, i), 'no-offset+glass': rel(both, i) }, tolerance)

  const issues: PlantedIssue[] = [
    { id: 'no-offset', file: 'policies_2025.csv', title: 'Policies shorter than a year', handling: 'A policy\'s claim count is for its exposure, not a full year. Use log(exposure) as an offset, so a six-month policy is expected to have half the claims of a year-long one.', count: short },
    { id: 'glass', file: 'claims_2025.csv', title: 'Glass claims in the claims file', handling: 'The brief asks for collision frequency. Count only Collision claims before joining them to the policies.', count: glass },
  ]
  return {
    caseId: 'masi-rating-glm',
    seed,
    tables: [
      { file: 'policies_2025.csv', columns: ['policy_id', 'driver_age', 'territory', 'vehicle_class', 'exposure'], rows: policies },
      { file: 'claims_2025.csv', columns: ['claim_id', 'policy_id', 'coverage', 'loss_date'], rows: claims },
    ],
    issues,
    effects: [
      { variable: 'driver_age', level: `Under ${YOUNG_UNDER}`, relativity: GLM_TRUE.young },
      { variable: 'territory', level: 'Urban', relativity: GLM_TRUE.urban },
      { variable: 'vehicle_class', level: 'Sport', relativity: GLM_TRUE.sport },
    ],
    facts: [
      { label: 'Policies', value: n.toLocaleString('en-US') },
      { label: 'Shorter than a year', value: `${short.toLocaleString('en-US')} (${Math.round((shortYoung / Math.max(short, 1)) * 100)}% of them young drivers)` },
      { label: 'Collision claims', value: [...cells.values()].reduce((s, c) => s + c.collision, 0).toLocaleString('en-US') },
      { label: 'Glass claims', value: glass.toLocaleString('en-US') },
    ],
    figures: { 'rel-young': figure(1), 'rel-urban': figure(2), 'rel-sport': figure(3) },
  }
}

// ─── Storm-season staffing: a nonhomogeneous Poisson process ─────────────────

const DAY = 86_400_000
const START = Date.UTC(2023, 0, 1)
/** 2023, 2024 and 2025. */
export const STORM_DAYS = 1096
export const STORM_YEARS = 3
/** Claims one adjuster closes in a week, as the brief states it. */
export const CLAIMS_PER_ADJUSTER = 25

/** Property claim reports a day, `t` days into the year: a storm season that peaks in late August. */
export function propertyRate(dayOfYear: number): number {
  const s = Math.max(0, Math.sin((2 * Math.PI * (dayOfYear - 150)) / 365))
  return 7 + 15 * s ** 3
}
/** Auto claim reports a day, flat through the year. */
export const AUTO_RATE = 9

function isoDay(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10)
}
function isoMinute(ms: number): string {
  return new Date(ms).toISOString().slice(0, 16).replace('T', ' ')
}

/** The smallest `k` with P(N ≤ k) ≥ p, for N Poisson with mean `mean`. */
export function poissonQuantile(mean: number, p = 0.95): number {
  let k = 0
  let term = Math.exp(-mean)
  let cdf = term
  while (cdf < p) {
    k++
    term *= mean / k
    cdf += term
  }
  return k
}

/** Days in month `m` (0–11) of `year`. */
const daysIn = (year: number, m: number) => new Date(Date.UTC(year, m + 1, 0)).getUTCDate()

/**
 * From claim timestamps (ms) over the three years: the peak week's expected
 * claims, its 95th percentile and the adjusters it needs. `byMonth` reads the
 * rate month by month and takes the busiest; otherwise one rate for the year.
 */
export function stormFigures(times: readonly number[], byMonth: boolean): { mean: number; p95: number; adjusters: number; month: number } {
  let perDay: number
  let month = -1
  if (byMonth) {
    const counts = Array(12).fill(0)
    for (const t of times) counts[new Date(t).getUTCMonth()]++
    const days = Array.from({ length: 12 }, (_, m) => [2023, 2024, 2025].reduce((s, y) => s + daysIn(y, m), 0))
    const rates = counts.map((c, m) => c / days[m])
    month = rates.indexOf(Math.max(...rates))
    perDay = rates[month]
  } else {
    perDay = times.length / STORM_DAYS
  }
  const mean = 7 * perDay
  const p95 = poissonQuantile(mean)
  return { mean, p95, adjusters: Math.ceil(p95 / CLAIMS_PER_ADJUSTER), month }
}

/**
 * The figures the model itself gives: the busiest calendar month by its mean
 * rate (a year of 365 days, as `propertyRate` reads it), a week at that rate.
 */
export function modelStormFigures(): { mean: number; p95: number; adjusters: number } {
  let best = 0
  let start = 0
  for (let m = 0; m < 12; m++) {
    const days = daysIn(2023, m)
    let sum = 0
    for (let i = 0; i < days * 24; i++) sum += propertyRate(start + (i + 0.5) / 24) / 24
    best = Math.max(best, sum / days)
    start += days
  }
  const mean = 7 * best
  const p95 = poissonQuantile(mean)
  return { mean, p95, adjusters: Math.ceil(p95 / CLAIMS_PER_ADJUSTER) }
}

/** Arrival times by thinning: a homogeneous stream at `max`, each kept with chance rate/max. */
function arrivals(rng: Rng, rate: (dayOfYear: number) => number, max: number): number[] {
  const out: number[] = []
  let t = 0
  for (;;) {
    t += -Math.log(1 - rng()) / max
    if (t >= STORM_DAYS) break
    const ms = START + t * DAY
    const d = new Date(ms)
    const dayOfYear = (ms - Date.UTC(d.getUTCFullYear(), 0, 1)) / DAY
    if (rng() < rate(dayOfYear) / max) out.push(Math.floor(ms / 60_000) * 60_000)
  }
  return out
}

function generateStorm(seed: number): GeneratedCase {
  const rng = createRng(seed)
  const property = arrivals(rng, propertyRate, 22)
  const auto = arrivals(rng, () => AUTO_RATE, AUTO_RATE)
  // The portal sent one late-August week of 2024 twice, web reports only.
  const resendFrom = Date.UTC(2024, 7, 19)
  const resendTo = resendFrom + 7 * DAY
  const channel = () => (rng() < 0.6 ? 'Web' : 'Phone')
  type Row = { id: string; t: number; line: string; channel: string }
  const rows: Row[] = []
  let no = 0
  for (const t of property) rows.push({ id: `RP${pad(++no, 6)}`, t, line: 'Property', channel: channel() })
  for (const t of auto) rows.push({ id: `RP${pad(++no, 6)}`, t, line: 'Auto', channel: channel() })
  const resent = rows.filter(r => r.channel === 'Web' && r.t >= resendFrom && r.t < resendTo)
  rows.push(...resent.map(r => ({ ...r })))
  rows.sort((a, b) => a.t - b.t || a.id.localeCompare(b.id))

  const resentProperty = resent.filter(r => r.line === 'Property').map(r => r.t)
  const resentAll = resent.map(r => r.t)
  const all = [...property, ...auto]
  const right = stormFigures(property, true)
  const set = {
    'flat-rate': stormFigures(property, false),
    'all-lines': stormFigures(all, true),
    duplicates: stormFigures([...property, ...resentProperty], true),
    'flat-rate+all-lines': stormFigures(all, false),
    'all-lines+duplicates': stormFigures([...all, ...resentAll], true),
  }
  const pick = (k: 'mean' | 'p95' | 'adjusters') => Object.fromEntries(Object.entries(set).map(([id, f]) => [id, f[k]]))
  const modelPeak = modelStormFigures()
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

  return {
    caseId: 'masi-storm-staffing',
    seed,
    tables: [{
      file: 'claim_reports_2023_2025.csv',
      columns: ['report_id', 'reported_at', 'line', 'channel'],
      rows: rows.map(r => [r.id, isoMinute(r.t), r.line, r.channel]),
    }],
    issues: [
      { id: 'all-lines', file: 'claim_reports_2023_2025.csv', title: 'Auto claims in the same feed', handling: 'The brief is about property adjusters. Keep only Property reports: a Poisson stream thinned to one line is still a Poisson stream, at that line\'s rate.', count: auto.length },
      { id: 'duplicates', file: 'claim_reports_2023_2025.csv', title: 'A week of web reports sent twice', handling: 'The portal re-sent the web reports of August 19–25, 2024 with their original report_id. Count each report_id once.', count: resent.length },
      { id: 'flat-rate', file: 'claim_reports_2023_2025.csv', title: 'A rate that changes through the year', handling: 'Property reports more than double in late summer. Read the rate month by month (or fit λ(t)) and size the team for the busiest month, not the average.', count: property.length },
    ],
    effects: [],
    facts: [
      { label: 'Property reports', value: property.length.toLocaleString('en-US') },
      { label: 'Auto reports', value: auto.length.toLocaleString('en-US') },
      { label: 'Reports sent twice', value: resent.length.toLocaleString('en-US') },
      { label: 'Busiest month', value: months[right.month] ?? '' },
    ],
    figures: {
      'peak-mean': truth(right.mean, modelPeak.mean, pick('mean'), 0.01),
      'peak-p95': truth(right.p95, modelPeak.p95, pick('p95'), 0.02),
      adjusters: truth(right.adjusters, modelPeak.adjusters, pick('adjusters'), 0),
    },
  }
}

// ─── Excess layer: a Pareto fitted to truncated, censored losses ─────────────

/** The tail the losses are drawn from: a single-parameter Pareto. */
export const PARETO_TRUE = { alpha: 1.6, theta: 5000 }
export const DEDUCTIBLES = [10_000, 25_000, 50_000]
export const LIMITS = [75_000, 150_000, 500_000, 2_000_000]
/** The layer and the threshold the brief prices it at. */
export const LAYER = { attach: 1_000_000, exhaust: 2_000_000, over: 50_000 }

/**
 * The maximum likelihood α of a single-parameter Pareto from losses each seen
 * above its own threshold `d` and stopped at `u`: given X > d, X/d is Pareto
 * with that α, so α̂ = (losses below their limit) / Σ ln(x/d).
 */
export function paretoAlpha(losses: readonly { d: number; x: number; capped: boolean }[]): number {
  const uncapped = losses.filter(l => !l.capped).length
  const sum = losses.reduce((s, l) => s + Math.log(l.x / l.d), 0)
  return uncapped / sum
}

/** The expected cost in the layer per loss over `LAYER.over`, for a Pareto with this α. */
export function layerCost(alpha: number): number {
  const { attach, exhaust, over } = LAYER
  if (Math.abs(alpha - 1) < 1e-9) return over * Math.log(exhaust / attach)
  return (over ** alpha * (exhaust ** (1 - alpha) - attach ** (1 - alpha))) / (1 - alpha)
}

/** The chance a loss over `LAYER.over` reaches the layer. */
export function reachChance(alpha: number): number {
  return (LAYER.over / LAYER.attach) ** alpha
}

function generateLayer(seed: number): GeneratedCase {
  const rng = createRng(seed)
  const n = 1200
  const losses: { d: number; u: number; x: number; capped: boolean; year: number }[] = []
  while (losses.length < n) {
    const ground = PARETO_TRUE.theta * (1 - rng()) ** (-1 / PARETO_TRUE.alpha)
    const d = DEDUCTIBLES[Math.floor(rng() * DEDUCTIBLES.length)]
    const u = LIMITS[Math.floor(rng() * LIMITS.length)]
    const year = 2016 + Math.floor(rng() * 10)
    if (ground <= d) continue
    losses.push({ d, u, x: Math.round(Math.min(ground, u)), capped: ground >= u, year })
  }
  const lowest = Math.min(...DEDUCTIBLES)
  const right = paretoAlpha(losses)
  const traps = {
    truncation: paretoAlpha(losses.map(l => ({ ...l, d: lowest }))),
    censoring: paretoAlpha(losses.map(l => ({ ...l, capped: false }))),
    'truncation+censoring': paretoAlpha(losses.map(l => ({ ...l, d: lowest, capped: false }))),
  }
  const map = (f: (a: number) => number) => Object.fromEntries(Object.entries(traps).map(([k, a]) => [k, f(a)]))
  const capped = losses.filter(l => l.capped).length

  return {
    caseId: 'masi-excess-layer',
    seed,
    tables: [{
      file: 'large_losses_2016_2025.csv',
      columns: ['loss_id', 'accident_year', 'deductible', 'policy_limit', 'recorded_loss', 'at_limit'],
      rows: losses.map((l, i) => [`LL${pad(i + 1, 5)}`, l.year, l.d, l.u, l.x, l.capped ? 'Y' : 'N']),
    }],
    issues: [
      { id: 'truncation', file: 'large_losses_2016_2025.csv', title: 'Losses seen only above their deductible', handling: 'A loss reaches the file only if it is over its policy\'s deductible. Given that, a single-parameter Pareto loss over d is a Pareto starting at d: use each loss\'s own deductible, not one threshold for all.', count: losses.filter(l => l.d > lowest).length },
      { id: 'censoring', file: 'large_losses_2016_2025.csv', title: 'Losses stopped at their limit', handling: 'A loss marked at_limit is at least its limit, not equal to it. It adds to Σ ln(x/d) but not to the count of losses whose size is known.', count: capped },
    ],
    effects: [],
    facts: [
      { label: 'Losses', value: n.toLocaleString('en-US') },
      { label: 'At their limit', value: capped.toLocaleString('en-US') },
      { label: 'Fitted α', value: round(right, 3).toString() },
    ],
    figures: {
      alpha: truth(right, PARETO_TRUE.alpha, traps, 0.01),
      'reach-chance': truth(reachChance(right), reachChance(PARETO_TRUE.alpha), map(reachChance), 0.01),
      'layer-cost': truth(layerCost(right), layerCost(PARETO_TRUE.alpha), map(layerCost), 0.01),
    },
  }
}

export function generateMasICase(caseId: MasICaseId, seed: number): GeneratedCase {
  switch (caseId) {
    case 'masi-rating-glm': return generateGlm(seed)
    case 'masi-storm-staffing': return generateStorm(seed)
    case 'masi-excess-layer': return generateLayer(seed)
  }
}
