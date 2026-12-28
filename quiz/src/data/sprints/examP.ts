// Exam P's sprints, by the learning objectives of its syllabus page
// (docs/sprints.md).

import type { SprintSet, SprintSkill } from '@/data/sprintSkills'
import { clean, f, from, pick } from './draw'
import { BASIC_MATHS, DERIVATIVES, INTEGRALS, POWERS_AND_LOGS } from './foundations'

/** The figures for Bayes' theorem that come out clean, in tenths going in and at most two decimals. */
const BAYES = [1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(e => [1, 2, 3, 4, 5, 6].flatMap(p => [1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(a => {
  const total = e * p / a / 10
  // P(E) has to leave room for the part of E outside F.
  const possible = total < 1 && total - e * p / 100 <= 1 - p / 10
  return possible && Number.isInteger(clean(total * 100))
    ? [{ given: e / 10, prior: p / 10, total: clean(total), answer: a / 10 }]
    : []
})))

const PROBABILITY_RULES: readonly SprintSkill[] = [
  {
    id: 'p-complement',
    name: 'Complement',
    concept: 'Axioms of Probability',
    draw: rng => {
      const p = from(rng, 2, 98) / 100
      return {
        givens: [['*P*(*E*)', f(p)]],
        ask: '*P*(*E*ᶜ)',
        answer: clean(1 - p),
        working: `1 − ${f(p)}`,
        formula: String.raw`P(E^c) = 1 - P(E)`,
      }
    },
  },
  {
    id: 'p-addition-rule',
    name: 'Addition rule',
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
    id: 'p-mutually-exclusive',
    name: 'Mutually exclusive events',
    concept: 'Mutually Exclusive Events',
    draw: rng => {
      const a = from(rng, 5, 50, 5)
      const b = from(rng, 5, 45, 5)
      return {
        givens: [['*P*(*E*)', f(a / 100)], ['*P*(*F*)', f(b / 100)], ['*E* and *F*', 'mutually exclusive']],
        ask: '*P*(*E* ∪ *F*)',
        answer: (a + b) / 100,
        working: `${f(a / 100)} + ${f(b / 100)}`,
        formula: String.raw`P(E \cup F) = P(E) + P(F)`,
      }
    },
  },
  {
    id: 'p-independent',
    name: 'Independent events',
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
]

const COUNTING: readonly SprintSkill[] = [
  {
    id: 'p-permutation',
    name: 'Permutation',
    concept: 'Permutation',
    draw: rng => {
      const k = pick(rng, [2, 3])
      const n = k === 2 ? from(rng, 4, 25) : from(rng, 4, 12)
      const terms = Array.from({ length: k }, (_, i) => n - i)
      return {
        givens: [['Objects', f(n)], ['Arrange', f(k)]],
        ask: 'Orders',
        answer: terms.reduce((a, b) => a * b, 1),
        working: `${terms.join(' × ')}`,
        formula: String.raw`{}_{n}P_{k} = n \times (n-1) \times \cdots \times (n-k+1)`,
      }
    },
  },
  {
    id: 'p-combination',
    name: 'Combination',
    concept: 'Combination',
    draw: rng => {
      const n = from(rng, 5, 12)
      const k = pick(rng, [2, 3, n - 3, n - 2, n - 1])
      // Choosing k is leaving n − k, whichever is fewer to multiply.
      const few = Math.min(k, n - k)
      const top = Array.from({ length: few }, (_, i) => n - i)
      const under = few === 1 ? 1 : few === 2 ? 2 : 6
      return {
        givens: [['Objects', f(n)], ['Choose', f(k)]],
        ask: 'Ways',
        answer: top.reduce((a, b) => a * b, 1) / under,
        working: `${top.join(' × ')}${under === 1 ? '' : ` ÷ ${under}`}`,
        formula: String.raw`\binom{n}{k} = \frac{n!}{k!\,(n-k)!}`,
      }
    },
  },
  {
    id: 'p-combination-groups',
    name: 'Choosing from two groups',
    concept: 'Combination',
    draw: rng => {
      const a = from(rng, 3, 7)
      const b = from(rng, 2, 9)
      return {
        givens: [['Group 1', `choose 2 from ${a}`], ['Group 2', `choose 1 from ${b}`]],
        ask: 'Ways',
        answer: a * (a - 1) / 2 * b,
        working: `${a} × ${a - 1} ÷ 2 × ${b}`,
        formula: String.raw`\text{Ways} = \binom{n_1}{k_1}\binom{n_2}{k_2}\cdots\binom{n_r}{k_r}`,
      }
    },
  },
]

const CONDITIONAL: readonly SprintSkill[] = [
  {
    id: 'p-conditional',
    name: 'Conditional probability',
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
    id: 'p-multiplication-rule',
    name: 'Multiplication rule',
    concept: 'Probability Multiplication Rule',
    draw: rng => {
      const a = from(rng, 1, 9)
      const b = from(rng, 1, 9)
      return {
        givens: [['*P*(*E*)', f(a / 10)], ['*P*(*F* | *E*)', f(b / 10)]],
        ask: '*P*(*E* ∩ *F*)',
        answer: a * b / 100,
        working: `${f(a / 10)} × ${f(b / 10)}`,
        formula: String.raw`P(E \cap F) = P(E)\,P(F \mid E)`,
      }
    },
  },
  {
    id: 'p-total-probability',
    name: 'Law of total probability',
    concept: 'The Law of Total Probability',
    draw: rng => {
      const p = pick(rng, [0.1, 0.2, 0.4, 0.5])
      const a = from(rng, 0.2, 0.9, 0.1)
      const b = from(rng, 0.1, 0.6, 0.1)
      return {
        givens: [['*P*(*F*)', f(p)], ['*P*(*E* | *F*)', f(a)], ['*P*(*E* | *F*ᶜ)', f(b)]],
        ask: '*P*(*E*)',
        answer: clean(p * a + (1 - p) * b),
        working: `${f(p)} × ${f(a)} + ${f(1 - p)} × ${f(b)}`,
        formula: String.raw`P(E) = \sum_{i=1}^{n} P(E \mid F_i)\,P(F_i)`,
        where: 'here the *F*ᵢ are *F* and *F*ᶜ',
      }
    },
  },
  {
    id: 'p-bayes',
    name: 'Bayes’ theorem',
    concept: 'Bayes Theorem',
    draw: rng => {
      const { given, prior, total, answer } = pick(rng, BAYES)
      return {
        givens: [['*P*(*E* | *F*)', f(given)], ['*P*(*F*)', f(prior)], ['*P*(*E*)', f(total)]],
        ask: '*P*(*F* | *E*)',
        answer: answer,
        working: `${f(given)} × ${f(prior)} ÷ ${f(total)}`,
        formula: String.raw`P(F \mid E) = \frac{P(E \mid F)\,P(F)}{P(E)}`,
      }
    },
  },
]

const EXPECTED_VALUE: readonly SprintSkill[] = [
  {
    id: 'p-expected-value',
    name: 'Expected value',
    concept: 'Expected Value',
    draw: rng => {
      const p = pick(rng, [0.1, 0.2, 0.3, 0.4, 0.5])
      const a = from(rng, 2, 9) * 10
      const b = from(rng, 0, 4) * 10
      return {
        givens: [[`*P*(*X* = ${a})`, f(p)], [`*P*(*X* = ${b})`, f(1 - p)]],
        ask: '*E*[*X*]',
        answer: clean(a * p + b * (1 - p)),
        working: `${a} × ${f(p)} + ${b} × ${f(1 - p)}`,
        formula: String.raw`E[X] = \sum_x x\,f(x)`,
      }
    },
  },
  {
    id: 'p-variance',
    name: 'Variance',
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
    id: 'p-standard-deviation',
    name: 'Standard deviation',
    concept: 'Standard Deviation',
    draw: rng => {
      const sd = from(rng, 2, 20) * pick(rng, [1, 0.1, 10])
      return {
        givens: [['Var(*X*)', f(sd * sd)]],
        ask: '*σ*',
        answer: clean(sd),
        working: `√${f(sd * sd)}`,
        formula: String.raw`\sigma = \sqrt{\text{Var}(X)}`,
      }
    },
  },
  {
    id: 'p-coefficient-of-variation',
    name: 'Coefficient of variation',
    concept: 'Coefficient of Variation',
    draw: rng => {
      const mean = pick(rng, [20, 40, 50, 80, 100, 200])
      const cv = pick(rng, [0.1, 0.2, 0.25, 0.4, 0.5, 0.75, 1.5, 2])
      return {
        givens: [['Mean', f(mean)], ['Standard deviation', f(mean * cv)]],
        ask: 'CV',
        answer: cv,
        working: `${f(mean * cv)} ÷ ${f(mean)}`,
        formula: String.raw`CV = \frac{\sigma}{\mu}`,
        where: '*σ* is the standard deviation, *μ* the mean',
      }
    },
  },
]

const DISCRETE: readonly SprintSkill[] = [
  {
    id: 'p-binomial-mean',
    name: 'Binomial mean',
    concept: 'Binomial Distribution',
    draw: rng => {
      const n = from(rng, 1, 20) * 10
      const p = pick(rng, [0.1, 0.2, 0.3, 0.4, 0.6])
      return {
        givens: [['Binomial, *n*', f(n)], ['*p*', f(p)]],
        ask: '*E*[*X*]',
        answer: clean(n * p),
        working: `${f(n)} × ${f(p)}`,
        formula: String.raw`E[X] = np`,
      }
    },
  },
  {
    id: 'p-binomial-variance',
    name: 'Binomial variance',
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
    id: 'p-geometric',
    name: 'Geometric probability',
    concept: 'Geometric Distribution',
    draw: rng => {
      const p = from(rng, 0.1, 0.9, 0.1)
      const n = pick(rng, [2, 3])
      const q = clean(1 - p)
      const tail = rng() < 0.5
      const failures = Array.from({ length: tail ? n : n - 1 }, () => f(q)).join(' × ')
      return {
        givens: [['Geometric trials, *p*', f(p)]],
        ask: tail ? `*P*(*X* > ${n})` : `*P*(*X* = ${n})`,
        answer: clean(tail ? q ** n : q ** (n - 1) * p),
        working: `${failures}${tail ? '' : ` × ${f(p)}`}`,
        formula: tail ? String.raw`P(X > n) = (1-p)^n` : String.raw`P(X = k) = (1-p)^{k-1}p`,
        where: '*X* counts trials up to the first success',
      }
    },
  },
  {
    id: 'p-negative-binomial-mean',
    name: 'Negative binomial mean',
    concept: 'Negative Binomial Distribution',
    draw: rng => {
      const p = pick(rng, [0.1, 0.2, 0.25, 0.4, 0.5])
      const r = from(rng, 2, 9)
      return {
        givens: [['Successes, *r*', f(r)], ['*p*', f(p)]],
        ask: 'Expected trials',
        answer: clean(r / p),
        working: `${r} ÷ ${f(p)}`,
        formula: String.raw`E[X] = \frac{r}{p}`,
      }
    },
  },
  {
    id: 'p-poisson-next',
    name: 'Next Poisson probability',
    concept: 'Poisson Distribution',
    draw: rng => {
      const ratio = pick(rng, [0.5, 1.5, 2])
      const k = from(rng, 2, 4)
      const before = from(rng, 0.02, 0.2, 0.02)
      return {
        givens: [['Poisson, *λ*', f(ratio * k)], [`*P*(*X* = ${k - 1})`, f(before)]],
        ask: `*P*(*X* = ${k})`,
        answer: clean(ratio * before),
        working: `${f(ratio * k)} ÷ ${k} × ${f(before)}`,
        formula: String.raw`P(X = k) = \frac{\lambda}{k}\,P(X = k - 1)`,
      }
    },
  },
  {
    id: 'p-hypergeometric-mean',
    name: 'Hypergeometric mean',
    concept: 'Hypergeometric Distribution',
    draw: rng => {
      const total = pick(rng, [20, 40, 50])
      const share = pick(rng, [0.1, 0.2, 0.3, 0.4, 0.5])
      const n = from(rng, 2, 10)
      return {
        givens: [['Population, *N*', f(total)], ['Successes, *K*', f(total * share)], ['Drawn, *n*', f(n)]],
        ask: '*E*[*X*]',
        answer: clean(n * share),
        working: `${n} × ${f(total * share)} ÷ ${total}`,
        formula: String.raw`E[X] = \frac{nK}{N}`,
      }
    },
  },
  {
    id: 'p-uniform-discrete-mean',
    name: 'Discrete uniform mean',
    concept: 'Uniform Discrete',
    draw: rng => {
      const a = from(rng, 1, 10)
      const b = a + from(rng, 3, 20)
      return {
        givens: [['Whole numbers from', f(a)], ['to', f(b)], ['Each', 'equally likely']],
        ask: '*E*[*X*]',
        answer: (a + b) / 2,
        working: `(${a} + ${b}) ÷ 2`,
        formula: String.raw`E[X] = \frac{a + b}{2}`,
      }
    },
  },
]

const CONTINUOUS: readonly SprintSkill[] = [
  {
    id: 'p-exponential-moments',
    name: 'Exponential moments',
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
    name: 'Uniform variance',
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
    id: 'p-gamma-moments',
    name: 'Gamma mean and variance',
    concept: 'Gamma',
    draw: rng => {
      const alpha = from(rng, 2, 6)
      const theta = pick(rng, [2, 3, 4, 5, 10, 20])
      const mean = rng() < 0.5
      return {
        givens: [['Gamma, *α*', f(alpha)], ['*θ*', f(theta)]],
        ask: mean ? '*E*[*X*]' : 'Var(*X*)',
        answer: mean ? alpha * theta : alpha * theta * theta,
        working: `${alpha} × ${theta}${mean ? '' : '²'}`,
        formula: mean ? String.raw`E[X] = \alpha\theta` : String.raw`\text{Var}(X) = \alpha\theta^2`,
      }
    },
  },
  {
    id: 'p-beta-mean',
    name: 'Beta mean',
    concept: 'Beta',
    draw: rng => {
      const total = pick(rng, [4, 5, 8, 10, 20])
      const alpha = from(rng, 1, total - 1)
      return {
        givens: [['Beta, *α*', f(alpha)], ['*β*', f(total - alpha)]],
        ask: '*E*[*X*]',
        answer: clean(alpha / total),
        working: `${alpha} ÷ (${alpha} + ${total - alpha})`,
        formula: String.raw`E[X] = \frac{\alpha}{\alpha + \beta}`,
      }
    },
  },
  {
    id: 'p-z-score',
    name: 'z-score',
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
  {
    id: 'p-normal-percentile',
    name: 'Normal percentile',
    concept: 'Normal Distribution',
    draw: rng => {
      const sd = pick(rng, [10, 20, 100, 200])
      const z = pick(rng, [1.28, 1.645, 1.96])
      const mean = from(rng, 5, 9) * 100
      return {
        givens: [['Mean', f(mean)], ['Standard deviation', f(sd)], ['*z*', f(z)]],
        ask: '*x*',
        answer: clean(mean + z * sd),
        working: `${f(mean)} + ${f(z)} × ${f(sd)}`,
        formula: String.raw`x = \mu + z_p\,\sigma`,
        where: '*μ* is the mean, *σ* the standard deviation',
      }
    },
  },
]

const PAYMENTS: readonly SprintSkill[] = [
  {
    id: 'p-coinsurance',
    name: 'Deductible and coinsurance',
    concept: 'Coinsurance Percentage',
    draw: rng => {
      const d = from(rng, 1, 5) * 100
      const excess = from(rng, 1, 9) * 100
      const share = pick(rng, [0.5, 0.8, 0.9])
      return {
        givens: [['Loss', f(d + excess)], ['Deductible', f(d)], ['Insurer pays', `${f(share * 100)}% of the rest`]],
        ask: 'Payment',
        answer: clean(share * excess),
        working: `${f(share)} × (${f(d + excess)} − ${f(d)})`,
        formula: String.raw`Y = \alpha\,(X - d)_+`,
        where: '*α* is the insurer’s share, *d* the deductible',
      }
    },
  },
  {
    id: 'p-limit-reached',
    name: 'Loss that reaches the limit',
    concept: 'Coinsurance Percentage',
    draw: rng => {
      const d = from(rng, 1, 5) * 100
      const excess = from(rng, 1, 9) * 1000
      const share = pick(rng, [0.5, 0.8, 0.9])
      return {
        givens: [['Deductible', f(d)], ['Insurer pays', `${f(share * 100)}% of the rest`], ['Most it pays', f(share * excess)]],
        ask: 'Smallest loss that pays it',
        answer: d + excess,
        working: `${f(d)} + ${f(share * excess)} ÷ ${f(share)}`,
        formula: String.raw`X = d + \frac{u}{\alpha}`,
        where: '*u* is the most the insurer pays, *α* its share',
      }
    },
  },
  {
    id: 'p-deductible-expected',
    name: 'Expected payment over a deductible',
    concept: 'Deductible',
    draw: rng => {
      const kept = from(rng, 5, 30) * 10
      const answer = from(rng, 5, 50) * 10
      return {
        givens: [['*E*[*X*]', f(kept + answer)], ['*E*[*X* ∧ *d*]', f(kept)]],
        ask: '*E*[(*X* − *d*)₊]',
        answer: answer,
        working: `${f(kept + answer)} − ${f(kept)}`,
        formula: String.raw`E[(X - d)_+] = E[X] - E[X \wedge d]`,
        where: '*X* ∧ *d* is the smaller of the loss and the deductible',
      }
    },
  },
  {
    id: 'p-uniform-deductible',
    name: 'Uniform loss, deductible',
    concept: 'Uniform Continuous Distribution',
    draw: rng => {
      const b = pick(rng, [200, 500, 1000, 2000])
      const share = from(rng, 0.1, 0.9, 0.1)
      const d = clean(b * share)
      return {
        givens: [['Loss, uniform from 0 to', f(b)], ['Deductible', f(d)]],
        ask: 'Expected payment',
        answer: clean((b - d) ** 2 / (2 * b)),
        working: `(${f(b)} − ${f(d)})² ÷ (2 × ${f(b)})`,
        formula: String.raw`E[(X - d)_+] = \frac{(b - d)^2}{2(b - a)}`,
        where: 'the loss is uniform from *a* to *b*',
      }
    },
  },
  {
    id: 'p-inflation',
    name: 'Loss after inflation',
    concept: 'Inflation',
    draw: rng => {
      const r = pick(rng, [4, 5, 10, 20])
      const x = from(rng, 2, 20) * 100
      return {
        givens: [['Loss last year', f(x)], ['Inflation', `${r}%`]],
        ask: 'Loss this year',
        answer: clean(x * (100 + r) / 100),
        working: `${f(1 + r / 100)} × ${f(x)}`,
        formula: String.raw`X' = (1 + r)X`,
      }
    },
  },
]

const JOINT: readonly SprintSkill[] = [
  {
    id: 'p-marginal',
    name: 'Marginal probability',
    concept: 'Marginal Probability Function',
    draw: rng => {
      const [a, b, c] = [from(rng, 0.05, 0.3, 0.05), from(rng, 0.05, 0.3, 0.05), from(rng, 0.05, 0.3, 0.05)]
      return {
        givens: [['*f*(1, 0)', f(a)], ['*f*(1, 1)', f(b)], ['*f*(1, 2)', f(c)]],
        ask: '*P*(*X* = 1)',
        answer: clean(a + b + c),
        working: `${f(a)} + ${f(b)} + ${f(c)}`,
        formula: String.raw`f_X(x) = \sum_y f(x, y)`,
        where: '*Y* takes the values 0, 1 and 2',
      }
    },
  },
  {
    id: 'p-conditional-function',
    name: 'Conditional probability function',
    concept: 'Conditional Probability Function',
    draw: rng => {
      const b = from(rng, 2, 8)
      const given = from(rng, 1, 9)
      return {
        givens: [['*f*(1, 2)', f(given * b / 100)], ['*P*(*Y* = 2)', f(b / 10)]],
        ask: '*P*(*X* = 1 | *Y* = 2)',
        answer: given / 10,
        working: `${f(given * b / 100)} ÷ ${f(b / 10)}`,
        formula: String.raw`f_{X \mid Y}(x \mid y) = \frac{f(x, y)}{f_Y(y)}`,
      }
    },
  },
  {
    id: 'p-maximum',
    name: 'Largest of two',
    concept: 'Order Statistics',
    draw: rng => {
      const a = from(rng, 0.1, 0.9, 0.1)
      const b = from(rng, 0.1, 0.9, 0.1)
      return {
        givens: [['*P*(*X*₁ ≤ *x*)', f(a)], ['*P*(*X*₂ ≤ *x*)', f(b)], ['*X*₁ and *X*₂', 'independent']],
        ask: '*P*(largest ≤ *x*)',
        answer: clean(a * b),
        working: `${f(a)} × ${f(b)}`,
        formula: String.raw`P(X_{(n)} \le x) = F_1(x)\,F_2(x) \cdots F_n(x)`,
      }
    },
  },
  {
    id: 'p-minimum',
    name: 'Smallest of two',
    concept: 'Order Statistics',
    draw: rng => {
      const a = from(rng, 0.1, 0.9, 0.1)
      const b = from(rng, 0.1, 0.9, 0.1)
      return {
        givens: [['*P*(*X*₁ ≤ *x*)', f(a)], ['*P*(*X*₂ ≤ *x*)', f(b)], ['*X*₁ and *X*₂', 'independent']],
        ask: '*P*(smallest > *x*)',
        answer: clean((1 - a) * (1 - b)),
        working: `(1 − ${f(a)}) × (1 − ${f(b)})`,
        formula: String.raw`P(X_{(1)} > x) = [1 - F_1(x)] \cdots [1 - F_n(x)]`,
      }
    },
  },
]

const COVARIANCE: readonly SprintSkill[] = [
  {
    id: 'p-covariance',
    name: 'Covariance',
    concept: 'Covariance',
    draw: rng => {
      const a = from(rng, 2, 9)
      const b = from(rng, 2, 9)
      const answer = from(rng, 1, 9)
      return {
        givens: [['*E*[*XY*]', f(a * b + answer)], ['*E*[*X*]', f(a)], ['*E*[*Y*]', f(b)]],
        ask: 'Cov(*X*, *Y*)',
        answer: answer,
        working: `${a * b + answer} − ${a} × ${b}`,
        formula: String.raw`\text{Cov}(X, Y) = E[XY] - E[X]\,E[Y]`,
      }
    },
  },
  {
    id: 'p-correlation',
    name: 'Correlation',
    concept: 'Correlation Coefficient',
    draw: rng => {
      const a = from(rng, 2, 10)
      const b = pick(rng, [2, 4, 5, 10])
      const rho = from(rng, 0.1, 0.9, 0.1)
      return {
        givens: [['Cov(*X*, *Y*)', f(rho * a * b)], ['*σ* of *X*', f(a)], ['*σ* of *Y*', f(b)]],
        ask: 'Correlation',
        answer: rho,
        working: `${f(rho * a * b)} ÷ (${a} × ${b})`,
        formula: String.raw`\rho(X, Y) = \frac{\text{Cov}(X, Y)}{\sigma_X\,\sigma_Y}`,
      }
    },
  },
  {
    id: 'p-covariance-from-correlation',
    name: 'Covariance from correlation',
    concept: 'Correlation Coefficient',
    draw: rng => {
      const a = from(rng, 2, 10)
      const b = pick(rng, [2, 4, 5, 10])
      const rho = from(rng, 0.1, 0.9, 0.1)
      return {
        givens: [['Correlation', f(rho)], ['*σ* of *X*', f(a)], ['*σ* of *Y*', f(b)]],
        ask: 'Cov(*X*, *Y*)',
        answer: clean(rho * a * b),
        working: `${f(rho)} × ${a} × ${b}`,
        formula: String.raw`\text{Cov}(X, Y) = \rho(X, Y)\,\sigma_X\,\sigma_Y`,
      }
    },
  },
  {
    id: 'p-covariance-scaled',
    name: 'Scaling a covariance',
    concept: 'Covariance',
    draw: rng => {
      const a = from(rng, 2, 6)
      const c = from(rng, 2, 6)
      const cov = from(rng, 2, 12)
      return {
        givens: [['Cov(*X*, *Y*)', f(cov)]],
        ask: `Cov(${a}*X*, ${c}*Y*)`,
        answer: a * c * cov,
        working: `${a} × ${c} × ${cov}`,
        formula: String.raw`\text{Cov}(aX + b,\ cY + d) = ac\,\text{Cov}(X, Y)`,
      }
    },
  },
  {
    id: 'p-variance-difference',
    name: 'Variance of a difference',
    concept: 'Linear Combinations of Random Variables',
    draw: rng => {
      const vx = from(rng, 5, 20)
      const vy = from(rng, 5, 20)
      const cov = from(rng, 1, 4)
      return {
        givens: [['Var(*X*)', f(vx)], ['Var(*Y*)', f(vy)], ['Cov(*X*, *Y*)', f(cov)]],
        ask: 'Var(*X* − *Y*)',
        answer: vx + vy - 2 * cov,
        working: `${vx} + ${vy} − 2 × ${cov}`,
        formula: String.raw`\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y) - 2\,\text{Cov}(X, Y)`,
      }
    },
  },
]

const SUMS: readonly SprintSkill[] = [
  {
    id: 'p-mean-combination',
    name: 'Mean of a combination',
    concept: 'Linear Combinations of Random Variables',
    draw: rng => {
      const [a, b] = [from(rng, 2, 5), from(rng, 2, 5)]
      const [x, y] = [from(rng, 2, 12), from(rng, 2, 12)]
      return {
        givens: [['*E*[*X*]', f(x)], ['*E*[*Y*]', f(y)]],
        ask: `*E*[${a}*X* + ${b}*Y*]`,
        answer: a * x + b * y,
        working: `${a} × ${x} + ${b} × ${y}`,
        formula: String.raw`E[aX + bY + c] = a\,E[X] + b\,E[Y] + c`,
      }
    },
  },
  {
    id: 'p-variance-scaled',
    name: 'Variance of a multiple',
    concept: 'Linear Combinations of Random Variables',
    draw: rng => {
      const a = pick(rng, [2, 3, 4, 5, 10])
      const v = from(rng, 2, 15)
      return {
        givens: [['Var(*X*)', f(v)]],
        ask: `Var(${a}*X*)`,
        answer: a * a * v,
        working: `${a}² × ${v}`,
        formula: String.raw`\text{Var}(aX) = a^2\,\text{Var}(X)`,
      }
    },
  },
  {
    id: 'p-variance-total',
    name: 'Variance of a total',
    concept: 'Moments for Linear Combinations',
    draw: rng => {
      const n = pick(rng, [10, 20, 25, 50, 100])
      const sd = from(rng, 2, 9)
      return {
        givens: [['Independent claims, *n*', f(n)], ['*σ* of each', f(sd)]],
        ask: 'Variance of the total',
        answer: n * sd * sd,
        working: `${n} × ${sd}²`,
        formula: String.raw`\text{Var}(T) = n\sigma^2`,
        where: '*T* is the total',
      }
    },
  },
  {
    id: 'p-clt-z',
    name: 'z-score of a total',
    concept: 'Central Limit Theorem',
    draw: rng => {
      const root = pick(rng, [5, 10, 20])
      const sd = pick(rng, [2, 4, 5, 10])
      const mean = pick(rng, [10, 20, 50])
      const z = pick(rng, [0.5, 1, 1.5, 2])
      const total = root * root * mean
      return {
        givens: [['Mean of the total', f(total)], ['*n*', f(root * root)], ['*σ* of each', f(sd)], ['Total', f(total + z * sd * root)]],
        ask: '*z*',
        answer: z,
        working: `(${f(total + z * sd * root)} − ${f(total)}) ÷ (${sd} × √${root * root})`,
        formula: String.raw`z = \frac{S_n - n\mu}{\sigma\sqrt{n}}`,
        where: '*n**μ* is the mean of the total',
      }
    },
  },
]

export const EXAM_P_SETS: readonly SprintSet[] = [
  { id: 'basic-maths', title: 'Basic maths', objective: null, skills: BASIC_MATHS },
  { id: 'powers-logs', title: 'Powers and logs', objective: null, skills: POWERS_AND_LOGS },
  { id: 'derivatives', title: 'Derivatives', objective: null, skills: DERIVATIVES },
  { id: 'integrals', title: 'Integrals and series', objective: null, skills: INTEGRALS },
  { id: 'p-rules', title: 'Probability rules', objective: 'General Probability', skills: PROBABILITY_RULES },
  { id: 'p-counting', title: 'Counting', objective: 'General Probability', skills: COUNTING },
  { id: 'p-conditional', title: 'Conditional probability', objective: 'General Probability', skills: CONDITIONAL },
  { id: 'p-expected-value', title: 'Expected value and variance', objective: 'Univariate Random Variables', skills: EXPECTED_VALUE },
  { id: 'p-discrete', title: 'Discrete distributions', objective: 'Univariate Random Variables', skills: DISCRETE },
  { id: 'p-continuous', title: 'Continuous distributions', objective: 'Univariate Random Variables', skills: CONTINUOUS },
  { id: 'p-payments', title: 'Insurance payments', objective: 'Univariate Random Variables', skills: PAYMENTS },
  { id: 'p-joint', title: 'Joint distributions', objective: 'Multivariate Random Variables', skills: JOINT },
  { id: 'p-covariance', title: 'Covariance and correlation', objective: 'Multivariate Random Variables', skills: COVARIANCE },
  { id: 'p-sums', title: 'Sums of random variables', objective: 'Multivariate Random Variables', skills: SUMS },
]
