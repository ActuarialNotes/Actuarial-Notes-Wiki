// The sprints on what an exam expects a reader to know already: arithmetic,
// powers and logs, and calculus. Which of them an exam has is its own file's
// choice (examP.ts, examFM.ts). Arithmetic has no concept page, so a skill
// here may have none; its formula is then the way to do the step by head.

import type { SprintSkill } from '@/data/sprintSkills'
import { clean, f, from, pick } from './draw'

export const BASIC_MATHS: readonly SprintSkill[] = [
  {
    id: 'm-multiply',
    name: 'Two digits times one',
    concept: null,
    draw: rng => {
      const tens = from(rng, 1, 9) * 10
      const units = from(rng, 1, 9)
      const b = from(rng, 3, 9)
      return {
        givens: [['*a*', f(tens + units)], ['*b*', f(b)]],
        ask: '*a* × *b*',
        answer: (tens + units) * b,
        working: `${f(tens)} × ${f(b)} + ${f(units)} × ${f(b)}`,
        formula: String.raw`(t + u)\,b = tb + ub`,
        where: '*t* is the tens of *a*, *u* its units',
      }
    },
  },
  {
    id: 'm-percent-of',
    name: 'Percent of a number',
    concept: null,
    draw: rng => {
      const p = pick(rng, [2, 3, 4, 5, 6, 8, 12, 15, 20, 25, 30, 40])
      const x = from(rng, 1, 12) * 100
      return {
        givens: [['*p*', `${p}%`], ['*x*', f(x)]],
        ask: '*p* of *x*',
        answer: clean(p * x / 100),
        working: `${f(x)} × ${f(p / 100)}`,
        formula: String.raw`p\% \text{ of } x = \frac{p\,x}{100}`,
      }
    },
  },
  {
    id: 'm-percent-increase',
    name: 'Percent increase',
    concept: null,
    draw: rng => {
      const r = pick(rng, [2, 3, 4, 5, 10, 20, 25])
      const x = from(rng, 1, 12) * 100
      return {
        givens: [['*x*', f(x)], ['Rises by', `${r}%`]],
        ask: 'New value',
        answer: clean(x * (100 + r) / 100),
        working: `${f(x)} × ${f(1 + r / 100)}`,
        formula: String.raw`\text{New value} = x\,(1 + r)`,
        where: '*r* is the rise as a decimal',
      }
    },
  },
  {
    id: 'm-divide-decimal',
    name: 'Dividing by a decimal',
    concept: null,
    draw: rng => {
      const answer = from(rng, 2, 12) * pick(rng, [10, 100])
      const b = pick(rng, [0.02, 0.04, 0.05, 0.08, 0.2, 0.5])
      return {
        givens: [['*a*', f(answer * b)], ['*b*', f(b)]],
        ask: '*a* ÷ *b*',
        answer,
        working: `${f(answer * b)} ÷ ${f(b)}`,
        formula: String.raw`\frac{a}{b} = \frac{100\,a}{100\,b}`,
      }
    },
  },
  {
    id: 'm-fraction-decimal',
    name: 'Fraction to decimal',
    concept: null,
    draw: rng => {
      const b = pick(rng, [4, 5, 8, 20, 25, 40, 50])
      const a = from(rng, 1, b - 1)
      return {
        givens: [['Numerator', f(a)], ['Denominator', f(b)]],
        ask: 'As a decimal',
        answer: clean(a / b),
        working: `${f(a)} ÷ ${f(b)}`,
        formula: String.raw`\frac{a}{b} = a \times \frac{1}{b}`,
      }
    },
  },
  {
    id: 'm-square',
    name: 'Squares',
    concept: null,
    draw: rng => {
      const whole = rng() < 0.5
      const n = from(rng, 2, 20) / (whole ? 1 : 10)
      return {
        givens: [['*x*', f(n)]],
        ask: '*x*²',
        answer: clean(n * n),
        working: `${f(n)} × ${f(n)}`,
        formula: String.raw`x^2 = x \times x`,
      }
    },
  },
]

export const POWERS_AND_LOGS: readonly SprintSkill[] = [
  {
    id: 'm-power-product',
    name: 'Product of powers',
    concept: null,
    draw: rng => {
      const a = from(rng, 0.1, 2, 0.1)
      const b = from(rng, 0.1, 2, 0.1)
      return {
        givens: [['First', `*e*^{${f(a)}}`], ['Second', `*e*^{${f(b)}}`]],
        ask: 'Exponent of the product',
        answer: clean(a + b),
        working: `${f(a)} + ${f(b)}`,
        formula: String.raw`e^a\,e^b = e^{a+b}`,
      }
    },
  },
  {
    id: 'm-power-quotient',
    name: 'Quotient of powers',
    concept: null,
    draw: rng => {
      const b = from(rng, 0.1, 2, 0.1)
      const answer = from(rng, 0.1, 2, 0.1)
      return {
        givens: [['Top', `*e*^{${f(clean(answer + b))}}`], ['Bottom', `*e*^{${f(b)}}`]],
        ask: 'Exponent of the quotient',
        answer,
        working: `${f(answer + b)} − ${f(b)}`,
        formula: String.raw`\frac{e^a}{e^b} = e^{a-b}`,
      }
    },
  },
  {
    id: 'm-power-power',
    name: 'Power of a power',
    concept: null,
    draw: rng => {
      const a = from(rng, 0.02, 0.12, 0.01)
      const n = from(rng, 2, 12)
      return {
        givens: [['Base', `*e*^{${f(a)}}`], ['Raised to', f(n)]],
        ask: 'Exponent',
        answer: clean(a * n),
        working: `${f(a)} × ${f(n)}`,
        formula: String.raw`\left(e^a\right)^n = e^{an}`,
      }
    },
  },
  {
    id: 'm-log-product',
    name: 'Log of a product',
    concept: null,
    draw: rng => {
      const a = from(rng, 0.2, 3, 0.1)
      const b = from(rng, 0.2, 3, 0.1)
      return {
        givens: [['ln *x*', f(a)], ['ln *y*', f(b)]],
        ask: 'ln(*xy*)',
        answer: clean(a + b),
        working: `${f(a)} + ${f(b)}`,
        formula: String.raw`\ln(xy) = \ln x + \ln y`,
      }
    },
  },
  {
    id: 'm-log-power',
    name: 'Log of a power',
    concept: null,
    draw: rng => {
      const a = from(rng, 0.1, 1.2, 0.1)
      const n = from(rng, 2, 10)
      return {
        givens: [['ln *x*', f(a)], ['*n*', f(n)]],
        ask: 'ln(*x*ⁿ)',
        answer: clean(a * n),
        working: `${f(n)} × ${f(a)}`,
        formula: String.raw`\ln(x^n) = n \ln x`,
      }
    },
  },
]

const derivativePower: SprintSkill = {
  id: 'c-derivative-power',
  name: 'Power rule, derivative',
  concept: 'Calculus',
  draw: rng => {
    const n = pick(rng, [2, 3])
    const a = from(rng, 2, 6)
    const x = from(rng, 1, n === 2 ? 9 : 4)
    return {
      givens: [['*f*(*x*)', `${a}*x*${n === 2 ? '²' : '³'}`], ['*x*', f(x)]],
      ask: '*f*′(*x*)',
      answer: a * n * x ** (n - 1),
      working: `${a} × ${n} × ${x}${n === 3 ? '²' : ''}`,
      formula: String.raw`(x^n)' = nx^{n-1}`,
    }
  },
}

const derivativeProduct: SprintSkill = {
  id: 'c-derivative-product',
  name: 'Product rule',
  concept: 'Calculus',
  draw: rng => {
    const [u, du, v, dv] = [from(rng, 1, 9), from(rng, 1, 5), from(rng, 1, 9), from(rng, 1, 5)]
    return {
      givens: [['*f*, *f*′', `${u}, ${du}`], ['*g*, *g*′', `${v}, ${dv}`]],
      ask: '(*fg*)′',
      answer: du * v + u * dv,
      working: `${du} × ${v} + ${u} × ${dv}`,
      formula: String.raw`(fg)' = f'g + fg'`,
    }
  },
}

const derivativeChain: SprintSkill = {
  id: 'c-derivative-chain',
  name: 'Chain rule',
  concept: 'Calculus',
  draw: rng => {
    const c = from(rng, 2, 12)
    const a = from(rng, 2, 9)
    return {
      givens: [['*h*(*x*)', `${c}*e*^{${a}*x*}`], ['*x*', '0']],
      ask: '*h*′(*x*)',
      answer: a * c,
      working: `${c} × ${a}`,
      formula: String.raw`[f(g(x))]' = f'(g(x))\cdot g'(x)`,
    }
  },
}

const derivativeLog: SprintSkill = {
  id: 'c-derivative-log',
  name: 'Derivative of a log',
  concept: 'Calculus',
  draw: rng => {
    const x = pick(rng, [2, 4, 5, 10, 20])
    const c = from(rng, 1, 12)
    return {
      givens: [['*f*(*x*)', `${c === 1 ? '' : c} ln *x*`.trim()], ['*x*', f(x)]],
      ask: '*f*′(*x*)',
      answer: clean(c / x),
      working: `${c} ÷ ${x}`,
      formula: String.raw`(\ln x)' = \dfrac{1}{x}`,
    }
  },
}

const integralPower: SprintSkill = {
  id: 'c-integral-power',
  name: 'Power rule, integral',
  concept: 'Calculus',
  draw: rng => {
    const n = pick(rng, [1, 2])
    const k = from(rng, 1, 5)
    const b = from(rng, 1, n === 1 ? 10 : 5)
    return {
      givens: [['*f*(*x*)', `${k * (n + 1)}*x*${n === 2 ? '²' : ''}`], ['From 0 to', f(b)]],
      ask: '∫ *f*(*x*) *dx*',
      answer: k * b ** (n + 1),
      working: n === 1 ? `${2 * k} × ${b}² ÷ 2` : `${3 * k} × ${b} × ${b} × ${b} ÷ 3`,
      formula: String.raw`\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C`,
    }
  },
}

const definiteIntegral: SprintSkill = {
  id: 'c-definite-integral',
  name: 'Definite integral',
  concept: 'Calculus',
  draw: rng => {
    const a = from(rng, 1, 6)
    const b = a + from(rng, 1, 5)
    const k = pick(rng, [1, 2, 5])
    return {
      givens: [['*F*(*x*)', `${k === 1 ? '' : k}*x*²`], ['From', f(a)], ['to', f(b)]],
      ask: '∫ *f*(*x*) *dx*',
      answer: k * (b * b - a * a),
      working: `${k} × ${b}² − ${k} × ${a}²`,
      formula: String.raw`\int_a^b f(x)\,dx = F(b) - F(a)`,
      where: '*F* is an antiderivative of *f*',
    }
  },
}

const exponentialIntegral: SprintSkill = {
  id: 'c-exponential-integral',
  name: 'Exponential integral',
  concept: 'Calculus',
  draw: rng => {
    const rate = pick(rng, [0.01, 0.02, 0.04, 0.05, 0.1, 0.2, 0.5])
    const c = from(rng, 1, 9)
    return {
      givens: [['*f*(*x*)', `${c === 1 ? '' : c}*e*^{−${f(rate)}*x*}`], ['From', '0 to ∞']],
      ask: '∫ *f*(*x*) *dx*',
      answer: clean(c / rate),
      working: `${c} ÷ ${f(rate)}`,
      formula: String.raw`\int_0^\infty e^{-\lambda x}\,dx = 1/\lambda`,
      where: 'a number in front multiplies the answer',
    }
  },
}

const geometricSeries: SprintSkill = {
  id: 'c-geometric-series',
  name: 'Geometric series',
  concept: 'Calculus',
  draw: rng => {
    const r = pick(rng, [0.2, 0.5, 0.6, 0.75, 0.8, 0.9])
    const answer = from(rng, 1, 10) * 10
    return {
      givens: [['First term', f(answer * (1 - r))], ['Ratio', f(r)]],
      ask: 'Sum of the series',
      answer,
      working: `${f(answer * (1 - r))} ÷ (1 − ${f(r)})`,
      formula: String.raw`\sum_{k=0}^{\infty} r^k = \frac{1}{1-r}`,
      where: 'the first term multiplies the answer',
    }
  },
}

export const DERIVATIVES: readonly SprintSkill[] = [derivativePower, derivativeProduct, derivativeChain, derivativeLog]
export const INTEGRALS: readonly SprintSkill[] = [integralPower, definiteIntegral, exponentialIntegral, geometricSeries]
/** The calculus Exam FM uses: a force of interest that varies, continuous payments and perpetuities. */
export const FM_CALCULUS: readonly SprintSkill[] = [derivativePower, integralPower, exponentialIntegral, geometricSeries]
