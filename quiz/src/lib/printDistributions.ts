// The distribution pages at the back of a printed workbook
// (docs/study-guide-book.md): each distribution the exam's book teaches, with
// the sentence and formulas its own concept page opens with and a plot drawn
// from the simulators' own densities (lib/distributions.ts). What is listed
// here is only what a page has no box for: where the distribution lives, and
// at most one more formula. printDistributions.test.ts holds each to its page.
//
// Pure and tested. Imports are relative: scripts/study-guide-book.mjs bundles it.

import { DISTRIBUTIONS, type DistributionKey, type DistParams } from './distributions'
import { niceTicks } from './distributionPlot'
import { conceptFormulas } from './formulaSheet'
import { CONCEPT_HREF, type Book } from './printBook'

interface Shape {
  concept: string
  kind: 'discrete' | 'continuous'
  /** Where it has probability, as its page writes it. */
  support: string
  /** One more formula worth having beside the mean and variance, as its page writes it. */
  extra?: string
  density: (x: number, p: DistParams) => number
  /** The plotted choices of parameters, and the plot's ends. */
  plots: DistParams[]
  range: [number, number]
}

const known = (key: DistributionKey) => ({ kind: DISTRIBUTIONS[key].kind, density: DISTRIBUTIONS[key].density })

export const BOOK_DISTRIBUTIONS: Shape[] = [
  { concept: 'Uniform Discrete', kind: 'discrete', support: 'k = 1, 2, \\ldots, n', density: (k, p) => (k >= 1 && k <= p.n! ? 1 / p.n! : 0), plots: [{ n: 6 }], range: [1, 6] },
  { concept: 'Binomial Distribution', ...known('binomial'), support: 'k = 0, 1, \\ldots, n', plots: [{ n: 10, p: 0.3 }], range: [0, 10] },
  { concept: 'Geometric Distribution', ...known('geometric'), support: 'k = 1, 2, 3, \\ldots', extra: 'P(X > n) = (1-p)^n', plots: [{ p: 0.3 }], range: [1, 12] },
  { concept: 'Negative Binomial Distribution', ...known('negativeBinomial'), support: 'k = r, r+1, r+2, \\ldots', plots: [{ r: 3, p: 0.5 }], range: [3, 14] },
  { concept: 'Hypergeometric Distribution', ...known('hypergeometric'), support: '\\max(0,\\, n + K - N) \\text{ to } \\min(n, K)', plots: [{ N: 20, K: 8, n: 6 }], range: [0, 6] },
  { concept: 'Poisson Distribution', ...known('poisson'), support: 'k = 0, 1, 2, \\ldots', plots: [{ lambda: 3 }], range: [0, 10] },
  { concept: 'Uniform Continuous Distribution', kind: 'continuous', support: 'a < x < b', extra: 'F(x) = (x - a)/(b - a)', density: (x, p) => (x > p.a! && x < p.b! ? 1 / (p.b! - p.a!) : 0), plots: [{ a: 0, b: 4 }, { a: 1, b: 3 }], range: [-1, 5] },
  { concept: 'Exponential Distribution', ...known('exponential'), support: 'x > 0', extra: 'F(x) = 1 - e^{-x/\\theta}', plots: [{ theta: 1 }, { theta: 2 }, { theta: 4 }], range: [0, 8] },
  { concept: 'Gamma', ...known('gamma'), support: 'x > 0', plots: [{ alpha: 1, theta: 1 }, { alpha: 2, theta: 1 }, { alpha: 4, theta: 1 }], range: [0, 10] },
  { concept: 'Beta', ...known('beta'), support: '0 < x < 1', plots: [{ alpha: 2, beta: 2 }, { alpha: 2, beta: 5 }, { alpha: 5, beta: 1 }], range: [0, 1] },
  { concept: 'Normal Distribution', ...known('normal'), support: '-\\infty < x < \\infty', plots: [{ mu: 0, sigma: 1 }, { mu: 0, sigma: 2 }, { mu: 2, sigma: 1 }], range: [-5, 5] },
]

const SYMBOL: Record<string, string> = { alpha: 'α', beta: 'β', theta: 'θ', lambda: 'λ', mu: 'μ', sigma: 'σ' }
const paramWords = (p: DistParams) => Object.entries(p).map(([k, v]) => `${SYMBOL[k] ?? k} = ${v}`).join(', ')
const DASH = ['', '6 3', '1.5 2.6']
const n1 = (x: number) => x.toFixed(2)

/** One small plot: bars for a discrete distribution, a line a choice of parameters for a continuous one. */
export function distributionSvg(d: Shape, ink: string): string {
  const W = 190, H = 118, L = 26, R = 6, T = 6, foot = 14, key = 12
  const B = H - foot - key
  const [lo, hi] = d.range
  const bars = d.kind === 'discrete'
  const pad = bars ? 0.6 : 0
  const x = (v: number) => L + ((v - lo + pad) / (hi - lo + 2 * pad)) * (W - L - R)
  const at = Array.from({ length: bars ? hi - lo + 1 : 401 }, (_, i) => (bars ? lo + i : lo + ((hi - lo) * i) / 400))
  const lines = d.plots.map(p => at.map(v => d.density(v, p)))
  const max = Math.max(...lines.flat().filter(Number.isFinite)) * 1.06
  const y = (v: number) => B - (Math.min(v, max) / max) * (B - T)
  const word = (tx: number, ty: number, s: string, anchor = 'middle') => `<text x="${n1(tx)}" y="${n1(ty)}" text-anchor="${anchor}">${s}</text>`
  const yTicks = niceTicks(0, max, 3)
  const xTicks = bars ? at.filter((_, i) => at.length < 9 || (at[i]! - lo) % 2 === 0) : niceTicks(lo, hi, 5)
  const marks = lines.map((line, i) => bars
    ? line.map((v, j) => `<rect x="${n1(x(at[j]!) - 3.5)}" y="${n1(y(v))}" width="7" height="${n1(B - y(v))}" fill="${ink}"/>`).join('')
    : `<path d="M${line.map((v, j) => `${n1(x(at[j]!))} ${n1(y(v))}`).join('L')}" fill="none" stroke="${ink}" stroke-width="1.5" stroke-dasharray="${DASH[i]}"/>`)
  const slot = (W - L - R) / d.plots.length
  const legend = d.plots.map((p, i) => bars ? word(L + slot / 2, H - 2, paramWords(p))
    : `<path d="M${n1(L + slot * i)} ${H - 5}h13" stroke="${ink}" stroke-width="1.5" stroke-dasharray="${DASH[i]}"/>${word(L + slot * i + 16, H - 2, paramWords(p).replace(/ = /g, '='), 'start')}`)
  return `<svg class="dist" viewBox="0 0 ${W} ${H}" role="img">${yTicks.map(t => `<path d="M${L} ${n1(y(t))}H${W - R}" stroke="#ddd" stroke-width=".5"/>${word(L - 3, y(t) + 2.5, String(+t.toFixed(3)), 'end')}`).join('')}${marks.join('')}<path d="M${L} ${B}H${W - R}" stroke="#000" stroke-width=".8"/>${xTicks.map(t => word(x(t), B + 9, String(+t.toFixed(2)))).join('')}${legend.join('')}</svg>`
}

export interface PrintedDistribution {
  concept: string
  kind: Shape['kind']
  /** The page's own first sentence, as markdown. */
  opening: string
  support: string
  formulas: string[]
  svg: string
}

/** The distributions a book teaches, in the order they are printed. None for an exam with none on its syllabus. */
export function bookDistributions(book: Pick<Book, 'parts'>, ink = '#000'): PrintedDistribution[] {
  const pages = new Map(book.parts.flatMap(p => p.concepts).map(c => [c.name, c.markdown]))
  return BOOK_DISTRIBUTIONS.flatMap(d => {
    const page = pages.get(d.concept)
    if (!page) return []
    const lead = page.split('\n').find(l => /^An? \*\*/.test(l)) ?? ''
    return [{
      concept: d.concept,
      kind: d.kind,
      opening: (/^.*?\.(?=\s|$)/.exec(lead)?.[0] ?? lead).replace(new RegExp(`\\[([^\\]]+)\\]\\(<${CONCEPT_HREF}[^>]*>\\)`, 'g'), '$1'),
      support: d.support,
      formulas: [...conceptFormulas(page).filter(f => f.main).map(f => f.tex), ...(d.extra ? [d.extra] : [])],
      svg: distributionSvg(d, ink),
    }]
  })
}
