// The calculations a sprint draws (docs/sprints.md). A skill is one formula of
// one concept page, used once, with figures that come out clean enough to do
// in the reader's head: the answer is picked first and the givens are worked
// back from it. Each skill is named as its concept page is, which must be on
// the exam's own syllabus (`sprintSkills.test.ts` holds every skill to that,
// to its formula, and to at least 30 different sets of figures).
//
// In a label, `*x*` is a letter set in italics.

import type { Rng } from '@/lib/distributionMath'
import { formatFigure } from '@/lib/sprint'

export interface Calculation {
  /** What is given, as label and value. */
  givens: [label: string, value: string][]
  ask: string
  answer: number
  /** The unit printed after the answer, so the reader never types it. */
  unit?: string
  /** The one line that gives the answer, without it. */
  working: string
  /** The formula in LaTeX, as the concept page prints it. */
  formula: string
  /** What its letters are, where what is given doesn't already say. */
  where?: string
}

export interface SprintSkill {
  /** Kept in the reader's record: never change or reuse one. */
  id: string
  /** The concept page it is drawn from. */
  concept: string
  draw: (rng: Rng) => Calculation
}

const f = formatFigure

/** A figure from `a` to `b` in steps. */
function from(rng: Rng, a: number, b: number, step = 1): number {
  const steps = Math.round((b - a) / step)
  return Number((a + step * Math.min(steps, Math.floor(rng() * (steps + 1)))).toFixed(6))
}

function pick<T>(rng: Rng, list: readonly T[]): T {
  return list[Math.min(list.length - 1, Math.floor(rng() * list.length))]!
}

const PERIOD: Record<number, string> = { 2: 'half-year', 4: 'quarter', 12: 'month' }
const NOMINAL: Record<number, string> = { 2: '*i*⁽²⁾', 4: '*i*⁽⁴⁾', 12: '*i*⁽¹²⁾' }

const EXAM_FM: readonly SprintSkill[] = [
  {
    id: 'fm-discount-factor',
    concept: 'Discount Factor',
    draw: rng => {
      const d = from(rng, 1.5, 20, 0.5)
      return {
        givens: [['*d*', `${f(d)}%`]],
        ask: '*v*',
        answer: (100 - d) / 100,
        working: `1 − ${f(d / 100)}`,
        formula: String.raw`v = 1 - d`,
      }
    },
  },
  {
    id: 'fm-perpetuity',
    concept: 'Perpetuity',
    draw: rng => {
      const i = pick(rng, [4, 5, 8, 10])
      const value = from(rng, 1, 9) * 500
      const pays = value * i / 100
      return {
        givens: [['Pays each year', f(pays)], ['*i*', `${i}%`], ['First payment', 'in 1 year']],
        ask: 'Present value',
        answer: value,
        working: `${f(pays)} ÷ ${f(i / 100)}`,
        formula: String.raw`a_{\overline{\infty}|} = \frac{1}{i}`,
        where: 'for payments of 1 a year',
      }
    },
  },
  {
    id: 'fm-nominal-rate',
    concept: 'Nominal Interest Rate',
    draw: rng => {
      const m = pick(rng, [2, 4, 12])
      const rate = pick(rng, [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3])
      return {
        givens: [[NOMINAL[m]!, `${f(rate * m)}%`]],
        ask: `Rate per ${PERIOD[m]}`,
        answer: rate,
        unit: '%',
        working: `${f(rate * m)}% ÷ ${m}`,
        formula: String.raw`j = \frac{i^{(m)}}{m}`,
        where: '*j* is the rate per period, *m* the periods in a year',
      }
    },
  },
  {
    id: 'fm-coupon',
    concept: 'Coupon',
    draw: rng => {
      const face = from(rng, 1, 5) * 1000
      const r = from(rng, 4, 10)
      return {
        givens: [['Face value', f(face)], ['Coupon rate', `${r}%`], ['Paid', 'twice a year']],
        ask: 'Each coupon',
        answer: face * r / 200,
        working: `${f(face)} × ${f(r / 200)}`,
        formula: String.raw`\text{Coupon} = Fr`,
        where: '*F* is the face value, *r* the coupon rate per half-year',
      }
    },
  },
  {
    id: 'fm-annuity-immediate',
    concept: 'Annuity Immediate',
    draw: rng => {
      const i = pick(rng, [4, 5, 8, 10])
      const a = from(rng, 2, Math.min(12, Math.floor(80 / i)))
      const v = 1 - a * i / 100
      return {
        givens: [['*v*ⁿ', f(v)], ['*i*', `${i}%`]],
        ask: '*a* for *n* years',
        answer: a,
        working: `(1 − ${f(v)}) ÷ ${f(i / 100)}`,
        formula: String.raw`a_{\overline{n}|i} = \frac{1 - v^n}{i}`,
      }
    },
  },
  {
    id: 'fm-interest-due',
    concept: 'Amortization Schedule',
    draw: rng => {
      const balance = from(rng, 2, 20) * 1000
      const i = from(rng, 3, 9)
      return {
        givens: [['Balance', f(balance)], ['*i*', `${i}%`]],
        ask: 'Interest due',
        answer: balance * i / 100,
        working: `${f(balance)} × ${f(i / 100)}`,
        formula: String.raw`I_t = i\,\text{OB}_{t-1}`,
        where: 'OB is the balance before the payment',
      }
    },
  },
  {
    id: 'fm-modified-duration',
    concept: 'Modified Duration',
    draw: rng => {
      const i = pick(rng, [4, 5, 10])
      const modified = from(rng, 3, 12)
      const macaulay = modified * (100 + i) / 100
      return {
        givens: [['Macaulay duration', f(macaulay)], ['*i*', `${i}%`]],
        ask: 'Modified duration',
        answer: modified,
        working: `${f(macaulay)} ÷ ${f(1 + i / 100)}`,
        formula: String.raw`D_{\text{mod}} = \frac{D_{\text{mac}}}{1+i}`,
      }
    },
  },
  {
    id: 'fm-price-change',
    concept: '1st-Order Linear Approximation',
    draw: rng => {
      const duration = from(rng, 3, 15)
      const rise = pick(rng, [0.25, 0.5, 1])
      return {
        givens: [['Modified duration', f(duration)], ['Rate rises by', `${f(rise)} point${rise === 1 ? '' : 's'}`]],
        ask: 'Price falls by about',
        answer: duration * rise,
        unit: '%',
        working: `${f(duration)} × ${f(rise)}%`,
        formula: String.raw`\frac{P(i) - P(i_0)}{P(i_0)} \approx -(i - i_0)\,D_{\text{mod}}(i_0)`,
        where: '*i* − *i*₀ is the rise in the rate',
      }
    },
  },
]

const EXAM_P: readonly SprintSkill[] = [
  {
    id: 'p-addition-rule',
    concept: 'Probability Addition Rule',
    draw: rng => {
      const a = from(rng, 30, 60, 5)
      const b = from(rng, 20, 40, 5)
      const both = from(rng, 5, 20, 5)
      return {
        givens: [['*P*(*E*)', f(a / 100)], ['*P*(*F*)', f(b / 100)], ['*P*(*E* ∩ *F*)', f(both / 100)]],
        ask: '*P*(*E* ∪ *F*)',
        answer: (a + b - both) / 100,
        working: `${f(a / 100)} + ${f(b / 100)} − ${f(both / 100)}`,
        formula: String.raw`P(E \cup F) = P(E) + P(F) - P(E \cap F)`,
      }
    },
  },
  {
    id: 'p-conditional',
    concept: 'Conditional Probability',
    draw: rng => {
      const b = from(rng, 2, 8)
      const given = from(rng, 1, 9)
      return {
        givens: [['*P*(*E* ∩ *F*)', f(given * b / 100)], ['*P*(*F*)', f(b / 10)]],
        ask: '*P*(*E* | *F*)',
        answer: given / 10,
        working: `${f(given * b / 100)} ÷ ${f(b / 10)}`,
        formula: String.raw`P(E \mid F) = \frac{P(E \cap F)}{P(F)}`,
      }
    },
  },
  {
    id: 'p-independent',
    concept: 'Independent Events',
    draw: rng => {
      const a = from(rng, 1, 9)
      const b = from(rng, 1, 9)
      return {
        givens: [['*P*(*E*)', f(a / 10)], ['*P*(*F*)', f(b / 10)], ['*E* and *F*', 'independent']],
        ask: '*P*(*E* ∩ *F*)',
        answer: a * b / 100,
        working: `${f(a / 10)} × ${f(b / 10)}`,
        formula: String.raw`P(E \cap F) = P(E)\,P(F)`,
      }
    },
  },
  {
    id: 'p-variance',
    concept: 'Variance',
    draw: rng => {
      const mean = from(rng, 2, 9)
      const variance = from(rng, 1, 12)
      const second = mean * mean + variance
      return {
        givens: [['*E*[*X*]', f(mean)], ['*E*[*X*²]', f(second)]],
        ask: 'Var(*X*)',
        answer: variance,
        working: `${f(second)} − ${f(mean)}²`,
        formula: String.raw`\text{Var}(X) = E[X^2] - (E[X])^2`,
      }
    },
  },
  {
    id: 'p-binomial-variance',
    concept: 'Binomial Distribution',
    draw: rng => {
      const p = pick(rng, [0.1, 0.2, 0.5])
      const n = p === 0.1 ? from(rng, 1, 9) * 100 : p === 0.2 ? from(rng, 1, 12) * 25 : from(rng, 2, 20) * 4
      return {
        givens: [['Binomial, *n*', f(n)], ['*p*', f(p)]],
        ask: 'Var(*X*)',
        answer: Number((n * p * (1 - p)).toFixed(6)),
        working: `${f(n)} × ${f(p)} × ${f(1 - p)}`,
        formula: String.raw`\text{Var}(X) = np(1-p)`,
      }
    },
  },
  {
    id: 'p-exponential-moments',
    concept: 'Exponential Distribution',
    draw: rng => {
      const mean = pick(rng, [from(rng, 2, 12), from(rng, 2, 9) * 10])
      const second = rng() < 0.5
      return {
        givens: [['Exponential, mean', f(mean)]],
        ask: second ? '*E*[*X*²]' : 'Var(*X*)',
        answer: (second ? 2 : 1) * mean * mean,
        working: `${second ? '2 × ' : ''}${f(mean)}²`,
        formula: second ? String.raw`E[X^2] = 2\theta^2` : String.raw`\text{Var}(X) = \theta^2`,
        where: '*θ* is the mean',
      }
    },
  },
  {
    id: 'p-uniform-variance',
    concept: 'Uniform Continuous Distribution',
    draw: rng => {
      const width = pick(rng, [6, 12, 18])
      const a = from(rng, 0, 10)
      return {
        givens: [['Uniform from', f(a)], ['to', f(a + width)]],
        ask: 'Var(*X*)',
        answer: width * width / 12,
        working: `(${f(a + width)} − ${f(a)})² ÷ 12`,
        formula: String.raw`\text{Var}(X) = \frac{(b - a)^2}{12}`,
        where: '*X* is uniform from *a* to *b*',
      }
    },
  },
  {
    id: 'p-z-score',
    concept: 'Normal Distribution',
    draw: rng => {
      const sd = pick(rng, [2, 4, 5, 10, 20])
      const z = pick(rng, [0.5, 1, 1.5, 2, 2.5])
      const mean = from(rng, 5, 20) * 10
      return {
        givens: [['Mean', f(mean)], ['Standard deviation', f(sd)], ['*x*', f(mean + z * sd)]],
        ask: '*z*',
        answer: z,
        working: `(${f(mean + z * sd)} − ${f(mean)}) ÷ ${f(sd)}`,
        formula: String.raw`z = \frac{x - \mu}{\sigma}`,
        where: '*μ* is the mean, *σ* the standard deviation',
      }
    },
  },
]

/** By progress key. `SPRINT_EXAMS` (lib/sprintStore.ts) names the same exams. */
export const SPRINT_SKILLS: Record<string, readonly SprintSkill[]> = { P: EXAM_P, FM: EXAM_FM }
