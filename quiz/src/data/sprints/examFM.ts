// Exam FM's sprints, by the learning objectives of its syllabus page
// (docs/sprints.md).

import type { SprintSet, SprintSkill } from '@/data/sprintSkills'
import { clean, f, from, pick } from './draw'
import { BASIC_MATHS, FM_CALCULUS, POWERS_AND_LOGS } from './foundations'

const PERIOD: Record<number, string> = { 2: 'half-year', 4: 'quarter', 12: 'month' }
const NOMINAL: Record<number, string> = { 2: '*i*⁽²⁾', 4: '*i*⁽⁴⁾', 12: '*i*⁽¹²⁾' }

const RATES: readonly SprintSkill[] = [
  {
    id: 'fm-discount-factor',
    name: 'Discount factor',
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
    id: 'fm-nominal-rate',
    name: 'Rate per period',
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
    id: 'fm-real-rate',
    name: 'Real rate',
    concept: 'Real Rate of Interest',
    draw: rng => {
      const real = from(rng, 1, 10)
      const r = pick(rng, [2, 4, 5, 10])
      const i = clean((100 + real) * (100 + r) / 100 - 100)
      return {
        givens: [['*i*', `${f(i)}%`], ['Inflation', `${r}%`]],
        ask: 'Real rate',
        answer: real,
        unit: '%',
        working: `(${f(1 + i / 100)} ÷ ${f(1 + r / 100)} − 1) × 100`,
        formula: String.raw`1 + i' = \frac{1+i}{1+r}`,
        where: '*i*′ is the real rate, *r* inflation',
      }
    },
  },
  {
    id: 'fm-variable-force',
    name: 'Varying force of interest',
    concept: 'Force of Interest',
    draw: rng => {
      const k = from(rng, 0.01, 0.06, 0.01)
      const t = pick(rng, [2, 3, 4, 5, 6, 10])
      return {
        givens: [['*δ*ₜ', `${f(k)}*t*`], ['*t*', f(t)]],
        ask: 'ln *a*(*t*)',
        answer: clean(k * t * t / 2),
        working: `${f(k)} × ${t}² ÷ 2`,
        formula: String.raw`a(t) = \exp\left(\int_0^t \delta_r\,dr\right)`,
        where: 'ln *a*(*t*) is the integral',
      }
    },
  },
]

const VALUES: readonly SprintSkill[] = [
  {
    id: 'fm-simple-interest',
    name: 'Simple interest',
    concept: 'Simple Interest',
    draw: rng => {
      const p = from(rng, 1, 9) * 1000
      const i = pick(rng, [4, 5, 6, 8])
      const t = from(rng, 2, 5)
      return {
        givens: [['Invested', f(p)], ['Simple interest', `${i}%`], ['Years', f(t)]],
        ask: 'Accumulated value',
        answer: p + p * i * t / 100,
        working: `${f(p)} × (1 + ${f(i / 100)} × ${t})`,
        formula: String.raw`A(t) = P(1 + it)`,
      }
    },
  },
  {
    id: 'fm-compound-interest',
    name: 'Compound interest',
    concept: 'Compound Interest',
    draw: rng => {
      const p = from(rng, 1, 12) * 100
      const i = pick(rng, [10, 20, 30])
      return {
        givens: [['Invested', f(p)], ['*i*', `${i}%`], ['Years', '2']],
        ask: 'Accumulated value',
        answer: clean(p * (100 + i) ** 2 / 10000),
        working: `${f(p)} × ${f(1 + i / 100)}²`,
        formula: String.raw`A(n) = P(1+i)^n`,
      }
    },
  },
  {
    id: 'fm-present-value',
    name: 'Present value',
    concept: 'Present Value',
    draw: rng => {
      const c = from(rng, 1, 9) * 1000
      const v = from(rng, 0.5, 0.95, 0.05)
      return {
        givens: [['Payment', f(c)], ['*v*ᵗ', f(v)]],
        ask: 'Present value',
        answer: clean(c * v),
        working: `${f(c)} × ${f(v)}`,
        formula: String.raw`\text{PV} = C\,v^t`,
      }
    },
  },
  {
    id: 'fm-year-interest',
    name: 'Interest in the second year',
    concept: 'Compound Interest',
    draw: rng => {
      const p = from(rng, 1, 12) * 1000
      const i = pick(rng, [5, 10, 20])
      return {
        givens: [['Invested', f(p)], ['*i*', `${i}%`]],
        ask: 'Interest in year 2',
        answer: clean(p * i * (100 + i) / 10000),
        working: `${f(p)} × ${f(i / 100)} × ${f(1 + i / 100)}`,
        formula: String.raw`I_n = P\,i\,(1+i)^{n-1}`,
        where: '*n* is the year',
      }
    },
  },
]

const LEVEL_ANNUITIES: readonly SprintSkill[] = [
  {
    id: 'fm-annuity-immediate',
    name: 'Annuity-immediate',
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
    id: 'fm-annuity-due',
    name: 'Annuity-due',
    concept: 'Annuity Due',
    draw: rng => {
      const d = pick(rng, [4, 5, 8, 10])
      const a = from(rng, 2, Math.min(12, Math.floor(80 / d)))
      const v = clean(1 - a * d / 100)
      return {
        givens: [['*v*ⁿ', f(v)], ['*d*', `${d}%`]],
        ask: '*ä* for *n* years',
        answer: a,
        working: `(1 − ${f(v)}) ÷ ${f(d / 100)}`,
        formula: String.raw`\ddot{a}_{\overline{n}|i} = \frac{1 - v^n}{d}`,
      }
    },
  },
  {
    id: 'fm-annuity-accumulated',
    name: 'Accumulated value of payments',
    concept: 'Annuity Immediate',
    draw: rng => {
      const i = pick(rng, [4, 5, 8, 10])
      const s = from(rng, 2, 15)
      const growth = clean(1 + s * i / 100)
      return {
        givens: [['(1 + *i*)ⁿ', f(growth)], ['*i*', `${i}%`]],
        ask: '*s* for *n* years',
        answer: s,
        working: `(${f(growth)} − 1) ÷ ${f(i / 100)}`,
        formula: String.raw`s_{\overline{n}|i} = \frac{(1+i)^n - 1}{i}`,
      }
    },
  },
  {
    id: 'fm-annuity-deferred',
    name: 'Deferred annuity',
    concept: 'Annuity Immediate',
    draw: rng => {
      const v = from(rng, 0.5, 0.9, 0.1)
      const a = from(rng, 3, 12)
      return {
        givens: [['*a* for *n* years', f(a)], ['*v*ᵏ', f(v)]],
        ask: 'Value *k* years earlier',
        answer: clean(a * v),
        working: `${f(v)} × ${a}`,
        formula: String.raw`{}_{k|}a_{\overline{n}|} = v^k\,a_{\overline{n}|}`,
      }
    },
  },
]

const PERPETUITIES: readonly SprintSkill[] = [
  {
    id: 'fm-perpetuity',
    name: 'Perpetuity-immediate',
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
    id: 'fm-perpetuity-due',
    name: 'Perpetuity-due',
    concept: 'Level Perpetuity',
    draw: rng => {
      const d = pick(rng, [4, 5, 8, 10])
      const value = from(rng, 1, 9) * 500
      return {
        givens: [['Pays each year', f(value * d / 100)], ['*d*', `${d}%`], ['First payment', 'now']],
        ask: 'Present value',
        answer: value,
        working: `${f(value * d / 100)} ÷ ${f(d / 100)}`,
        formula: String.raw`\text{PV} = \frac{K}{d}`,
        where: '*K* is the payment',
      }
    },
  },
  {
    id: 'fm-perpetuity-payment',
    name: 'Payment a fund supports',
    concept: 'Level Perpetuity',
    draw: rng => {
      const i = from(rng, 3, 9)
      const value = from(rng, 1, 12) * 1000
      return {
        givens: [['Fund', f(value)], ['*i*', `${i}%`], ['First payment', 'in 1 year']],
        ask: 'Payment each year, forever',
        answer: value * i / 100,
        working: `${f(i / 100)} × ${f(value)}`,
        formula: String.raw`K = i \times \text{PV}`,
      }
    },
  },
  {
    id: 'fm-arithmetic-payment',
    name: 'Payment that rises evenly',
    concept: 'Arithmetic Progression',
    draw: rng => {
      const p = from(rng, 1, 9) * 100
      const q = pick(rng, [5, 10, 20, 25])
      const k = from(rng, 5, 12)
      return {
        givens: [['First payment', f(p)], ['Rises by', f(q)]],
        ask: `Payment ${k}`,
        answer: p + (k - 1) * q,
        working: `${f(p)} + (${k} − 1) × ${q}`,
        formula: String.raw`\text{Payment } k = P + (k-1)Q`,
        where: '*P* is the first payment, *Q* the rise',
      }
    },
  },
  {
    id: 'fm-geometric-sum',
    name: 'Endless geometric sum',
    concept: 'Geometric Progression',
    draw: rng => {
      const x = pick(rng, [0.5, 0.75, 0.8, 0.9, 0.95])
      const answer = from(rng, 1, 10) * 100
      return {
        givens: [['First term', f(answer * (1 - x))], ['Ratio', f(x)]],
        ask: 'Sum of all the terms',
        answer: answer,
        working: `${f(answer * (1 - x))} ÷ (1 − ${f(x)})`,
        formula: String.raw`\text{Sum} = \frac{P}{1 - x}`,
        where: '*P* is the first term, *x* the ratio',
      }
    },
  },
]

const PAYMENT_SPLIT: readonly SprintSkill[] = [
  {
    id: 'fm-interest-due',
    name: 'Interest due',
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
    id: 'fm-principal-repaid',
    name: 'Principal repaid',
    concept: 'Amortization Schedule',
    draw: rng => {
      const interest = from(rng, 5, 40) * 10
      const answer = from(rng, 5, 60) * 10
      return {
        givens: [['Payment', f(interest + answer)], ['Interest due', f(interest)]],
        ask: 'Principal repaid',
        answer: answer,
        working: `${f(interest + answer)} − ${f(interest)}`,
        formula: String.raw`\text{PR}_t = K_t - I_t`,
      }
    },
  },
  {
    id: 'fm-balance-after',
    name: 'Balance after a payment',
    concept: 'Amortization Schedule',
    draw: rng => {
      const balance = from(rng, 2, 20) * 1000
      const principal = from(rng, 2, 18) * 50
      return {
        givens: [['Balance', f(balance)], ['Principal repaid', f(principal)]],
        ask: 'New balance',
        answer: balance - principal,
        working: `${f(balance)} − ${f(principal)}`,
        formula: String.raw`\text{OB}_t = \text{OB}_{t-1} - \text{PR}_t`,
      }
    },
  },
  {
    id: 'fm-principal-growth',
    name: 'Next payment’s principal',
    concept: 'Amortization Schedule',
    draw: rng => {
      const principal = from(rng, 1, 12) * 100
      const i = pick(rng, [4, 5, 8, 10])
      return {
        givens: [['Principal repaid', f(principal)], ['*i*', `${i}%`], ['Payments', 'level']],
        ask: 'Principal in the next',
        answer: clean(principal * (100 + i) / 100),
        working: `${f(principal)} × ${f(1 + i / 100)}`,
        formula: String.raw`\text{PR}_{t+m} = \text{PR}_t\,(1+i)^m`,
        where: '*m* is 1 for the next payment',
      }
    },
  },
]

const LOAN_BALANCES: readonly SprintSkill[] = [
  {
    id: 'fm-level-payment',
    name: 'Level payment',
    concept: 'Amortization',
    draw: rng => {
      const a = pick(rng, [4, 5, 8, 10, 12])
      const k = from(rng, 1, 12) * 100
      return {
        givens: [['Loan', f(a * k)], ['*a* for *n* years', f(a)]],
        ask: 'Payment',
        answer: k,
        working: `${f(a * k)} ÷ ${a}`,
        formula: String.raw`K = \frac{L}{a_{\overline{n}|i}}`,
      }
    },
  },
  {
    id: 'fm-outstanding-balance',
    name: 'Balance from the payments left',
    concept: 'Outstanding Balance',
    draw: rng => {
      const k = from(rng, 1, 9) * 100
      const a = from(rng, 3, 9) + pick(rng, [0, 0.5])
      return {
        givens: [['Payment', f(k)], ['*a* for the years left', f(a)]],
        ask: 'Balance',
        answer: k * a,
        working: `${f(k)} × ${f(a)}`,
        formula: String.raw`\text{OB}_t = K\,a_{\overline{n-t}|i}`,
      }
    },
  },
  {
    id: 'fm-drop-payment',
    name: 'Drop payment',
    concept: 'Drop Payment',
    draw: rng => {
      const balance = from(rng, 1, 9) * 100
      const i = pick(rng, [4, 5, 6, 8])
      return {
        givens: [['Balance left', f(balance)], ['*i*', `${i}%`], ['Paid off', 'in 1 year']],
        ask: 'Last payment',
        answer: balance * (100 + i) / 100,
        working: `${f(balance)} × ${f(1 + i / 100)}`,
        formula: String.raw`X = \text{OB}_m\,(1+i)`,
      }
    },
  },
  {
    id: 'fm-total-interest',
    name: 'Total interest',
    concept: 'Loan Repayment Comparison',
    draw: rng => {
      const k = from(rng, 2, 9) * 100
      const n = pick(rng, [5, 10, 12])
      const interest = from(rng, 1, 3) * 100
      return {
        givens: [['Loan', f(k * n - interest)], ['Payment', f(k)], ['Payments', f(n)]],
        ask: 'Total interest',
        answer: interest,
        working: `${n} × ${f(k)} − ${f(k * n - interest)}`,
        formula: String.raw`\text{Total interest} = \text{Total of the payments} - L`,
      }
    },
  },
]

const BOND_PRICE: readonly SprintSkill[] = [
  {
    id: 'fm-coupon',
    name: 'Coupon',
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
    id: 'fm-coupon-rate',
    name: 'Coupon rate',
    concept: 'Coupon Rate',
    draw: rng => {
      const face = from(rng, 1, 5) * 1000
      const r = from(rng, 2, 9)
      return {
        givens: [['Coupon', f(face * r / 100)], ['Face value', f(face)]],
        ask: 'Coupon rate',
        answer: r,
        unit: '%',
        working: `${f(face * r / 100)} ÷ ${f(face)} × 100`,
        formula: String.raw`r = \frac{Fr}{F}`,
        where: '*Fr* is the coupon, *F* the face value',
      }
    },
  },
  {
    id: 'fm-bond-price',
    name: 'Bond price',
    concept: 'Bond Price',
    draw: rng => {
      const i = pick(rng, [4, 5, 10])
      const a = from(rng, 2, Math.min(12, Math.floor(80 / i)))
      const v = clean(1 - a * i / 100)
      const coupon = from(rng, 2, 8) * 10
      return {
        givens: [['Coupon', f(coupon)], ['*a* for *n* coupons', f(a)], ['Redeemed for', '1,000'], ['*v*ⁿ', f(v)]],
        ask: 'Price',
        answer: clean(coupon * a + 1000 * v),
        working: `${coupon} × ${a} + 1,000 × ${f(v)}`,
        formula: String.raw`P = Fr\,a_{\overline{n}|i} + C\,v^n`,
        where: '*Fr* is the coupon, *C* the redemption value',
      }
    },
  },
]

const BOOK_VALUE: readonly SprintSkill[] = [
  {
    id: 'fm-premium-amortized',
    name: 'Premium written down',
    concept: 'Amortization of Premium',
    draw: rng => {
      const i = pick(rng, [2, 3, 4, 5])
      const book = from(rng, 9, 15) * 100
      const interest = book * i / 100
      const answer = from(rng, 1, 10)
      return {
        givens: [['Coupon', f(interest + answer)], ['Book value', f(book)], ['Yield per coupon', `${i}%`]],
        ask: 'Premium written down',
        answer: answer,
        working: `${f(interest + answer)} − ${f(i / 100)} × ${f(book)}`,
        formula: String.raw`\text{Written down} = Fr - i\,\text{BV}_{t-1}`,
        where: '*Fr* is the coupon, BV the book value before it',
      }
    },
  },
  {
    id: 'fm-discount-accumulated',
    name: 'Discount written up',
    concept: 'Accumulation of Discount',
    draw: rng => {
      const i = pick(rng, [2, 3, 4, 5])
      const book = from(rng, 9, 15) * 100
      const interest = book * i / 100
      const answer = from(rng, 1, 10)
      return {
        givens: [['Coupon', f(interest - answer)], ['Book value', f(book)], ['Yield per coupon', `${i}%`]],
        ask: 'Discount written up',
        answer: answer,
        working: `${f(i / 100)} × ${f(book)} − ${f(interest - answer)}`,
        formula: String.raw`\text{Written up} = i\,\text{BV}_{t-1} - Fr`,
        where: '*Fr* is the coupon, BV the book value before it',
      }
    },
  },
  {
    id: 'fm-book-value',
    name: 'Next book value',
    concept: 'Book Value',
    draw: rng => {
      const i = pick(rng, [2, 3, 4, 5])
      const book = from(rng, 9, 15) * 100
      const interest = book * i / 100
      const coupon = from(rng, 2, 6) * 10
      return {
        givens: [['Book value', f(book)], ['Yield per coupon', `${i}%`], ['Coupon', f(coupon)]],
        ask: 'Next book value',
        answer: book + interest - coupon,
        working: `${f(book)} × ${f(1 + i / 100)} − ${coupon}`,
        formula: String.raw`\text{BV}_t = \text{BV}_{t-1}\,(1+i) - Fr`,
        where: '*Fr* is the coupon',
      }
    },
  },
]

const DURATION: readonly SprintSkill[] = [
  {
    id: 'fm-modified-duration',
    name: 'Modified duration',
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
    id: 'fm-macaulay-duration',
    name: 'Macaulay duration',
    concept: 'Macaulay Duration',
    draw: rng => {
      const i = pick(rng, [4, 5, 10])
      const modified = from(rng, 2, 12)
      return {
        givens: [['Modified duration', f(modified)], ['*i*', `${i}%`]],
        ask: 'Macaulay duration',
        answer: clean(modified * (100 + i) / 100),
        working: `${f(1 + i / 100)} × ${modified}`,
        formula: String.raw`D_{\text{mac}} = (1+i)\,D_{\text{mod}}`,
      }
    },
  },
  {
    id: 'fm-price-change',
    name: 'Change in price',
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
  {
    id: 'fm-portfolio-duration',
    name: 'Portfolio duration',
    concept: 'Portfolio',
    draw: rng => {
      const share = pick(rng, [0.2, 0.25, 0.4, 0.5, 0.6])
      const [a, b] = [from(rng, 2, 6), from(rng, 7, 15)]
      return {
        givens: [[`${f(share * 100)}% of the value`, `duration ${a}`], [`${f((1 - share) * 100)}% of the value`, `duration ${b}`]],
        ask: 'Portfolio duration',
        answer: clean(share * a + (1 - share) * b),
        working: `${f(share)} × ${a} + ${f(1 - share)} × ${b}`,
        formula: String.raw`D = \frac{\sum_k P_k(i)\,D_k}{\sum_k P_k(i)}`,
        where: '*P* is the value of each part, *D* its duration',
      }
    },
  },
]

const YIELD_CURVE: readonly SprintSkill[] = [
  {
    id: 'fm-spot-value',
    name: 'Value at a spot rate',
    concept: 'Spot Rate',
    draw: rng => {
      const s = pick(rng, [5, 10, 20, 25])
      const answer = from(rng, 1, 9) * 100
      return {
        givens: [['Paid in 2 years', f(answer * (100 + s) ** 2 / 10000)], ['2-year spot rate', `${s}%`]],
        ask: 'Present value',
        answer: answer,
        working: `${f(answer * (100 + s) ** 2 / 10000)} ÷ ${f(1 + s / 100)}²`,
        formula: String.raw`\text{PV} = \frac{C}{(1+s_t)^t}`,
      }
    },
  },
  {
    id: 'fm-spot-growth',
    name: 'Growth from forward rates',
    concept: 'Spot Rate',
    draw: rng => {
      const [a, b] = [from(rng, 1, 10), pick(rng, [2, 5, 10])]
      return {
        givens: [['*f*₀', `${a}%`], ['*f*₁', `${b}%`]],
        ask: '(1 + *s*₂)²',
        answer: clean((100 + a) * (100 + b) / 10000),
        working: `${f(1 + a / 100)} × ${f(1 + b / 100)}`,
        formula: String.raw`(1+s_n)^n = (1+f_0)(1+f_1)\cdots(1+f_{n-1})`,
      }
    },
  },
  {
    id: 'fm-forward-rate',
    name: 'Forward rate',
    concept: 'Forward Rate',
    draw: rng => {
      const s = pick(rng, [2, 4, 5, 10])
      const forward = from(rng, 2, 10)
      const growth = clean((100 + s) * (100 + forward) / 10000)
      return {
        givens: [['(1 + *s*₂)²', f(growth)], ['*s*₁', `${s}%`]],
        ask: '*f*₁',
        answer: forward,
        unit: '%',
        working: `(${f(growth)} ÷ ${f(1 + s / 100)} − 1) × 100`,
        formula: String.raw`f_t = \frac{(1+s_{t+1})^{t+1}}{(1+s_t)^t} - 1`,
        where: '*s* are the spot rates, *f*₁ the rate for year 2',
      }
    },
  },
]

export const EXAM_FM_SETS: readonly SprintSet[] = [
  { id: 'basic-maths', title: 'Basic maths', objective: null, skills: BASIC_MATHS },
  { id: 'powers-logs', title: 'Powers and logs', objective: null, skills: POWERS_AND_LOGS },
  { id: 'calculus', title: 'Calculus', objective: null, skills: FM_CALCULUS },
  { id: 'fm-rates', title: 'Interest rates', objective: 'Time Value of Money', skills: RATES },
  { id: 'fm-values', title: 'Accumulated and present value', objective: 'Time Value of Money', skills: VALUES },
  { id: 'fm-annuities', title: 'Level annuities', objective: 'Annuities/Cash Flows with Non-Contingent Payments', skills: LEVEL_ANNUITIES },
  { id: 'fm-perpetuities', title: 'Perpetuities and progressions', objective: 'Annuities/Cash Flows with Non-Contingent Payments', skills: PERPETUITIES },
  { id: 'fm-payment-split', title: 'Interest and principal', objective: 'Loans', skills: PAYMENT_SPLIT },
  { id: 'fm-loan-balances', title: 'Payments and balances', objective: 'Loans', skills: LOAN_BALANCES },
  { id: 'fm-bond-price', title: 'Coupons and price', objective: 'Bonds', skills: BOND_PRICE },
  { id: 'fm-book-value', title: 'Premium and discount', objective: 'Bonds', skills: BOOK_VALUE },
  { id: 'fm-duration', title: 'Duration', objective: 'General Cash Flows, Portfolios, and Asset Liability Management', skills: DURATION },
  { id: 'fm-yield-curve', title: 'Spot and forward rates', objective: 'General Cash Flows, Portfolios, and Asset Liability Management', skills: YIELD_CURVE },
]
