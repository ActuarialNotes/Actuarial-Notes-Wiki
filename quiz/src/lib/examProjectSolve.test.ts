import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import type { ProjectCase } from '@/data/pcpaProjects'
import { EXAM_FM_CASES } from '@/data/examFMProjects'
import { EXAM_P_CASES } from '@/data/examPProjects'
import { toCsv } from './csv'
import { gradeFigure } from './figureGrade'
import { generateCase } from './pcpaData'

/**
 * The Exam P and FM projects, solved the way a candidate does: from the CSV
 * files alone, by the brief's scope, with none of the generators' formulas.
 * Every figure must come out right on every draw, and so must the other ways
 * of working that the scope leaves open. A brief that fails here would mark a
 * careful candidate wrong.
 */

const SEEDS = Array.from({ length: 60 }, (_, k) => 7919 * (k + 1))

type Row = Record<string, string>
type Files = Record<string, Row[]>
interface Solved { figures: Record<string, number>; alternatives?: [id: string, method: string, value: number][] }

/** The files as the workspace holds them: text, with nothing carried over from the generator. */
function files(caseId: ProjectCase['id'], seed: number): Files {
  return Object.fromEntries(generateCase(caseId, seed).tables.map(t => {
    const [head, ...lines] = toCsv(t.columns, t.rows).trim().split(/\r?\n/)
    const columns = head.split(',')
    return [t.file, lines.map(line => {
      // A quoted cell may hold a comma ("6.50% nominal, compounded monthly").
      const cells = [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(m => m[1] ?? m[2])
      return Object.fromEntries(columns.map((c, i) => [c, cells[i] ?? '']))
    })]
  }))
}
const fields = (rows: Row[]) => Object.fromEntries(rows.map(r => [r.field, r.value]))
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0)
const mean = (xs: number[]) => sum(xs) / xs.length
const share = (rows: Row[], test: (r: Row) => boolean) => rows.filter(test).length / rows.length
const annuity = (i: number, n: number) => sum(Array.from({ length: n }, (_, k) => (1 + i) ** -(k + 1)))

/** The standard normal's distribution function, by Simpson's rule on the density. */
function phi(x: number): number {
  const n = 2000
  const h = x / n
  let s = 0
  for (let k = 0; k <= n; k++) s += (k === 0 || k === n ? 1 : k % 2 ? 4 : 2) * Math.exp(-((k * h) ** 2) / 2)
  return 0.5 + (s * h) / 3 / Math.sqrt(2 * Math.PI)
}
function bisect(f: (x: number) => number, lo: number, hi: number): number {
  const up = f(hi) > f(lo)
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2
    if (f(mid) > 0 === up) hi = mid
    else lo = mid
  }
  return (lo + hi) / 2
}

const SOLVE: Partial<Record<ProjectCase['id'], (f: Files) => Solved>> = {
  'p-fraud-flag': f => {
    const closed = [...new Map(f['claims_2025.csv'].filter(r => r.review_status === 'Closed').map(r => [r.claim_id, r])).values()]
    const audit = f['checklist_audit_2024.csv']
    const isFraud = (r: Row) => r.outcome === 'fraud'
    const flagged = closed.filter(r => r.model_flag === '1')
    const p = share(flagged, isFraud)
    const caught = share(audit.filter(isFraud), r => r.checklist_flag === '1')
    const alarm = share(audit.filter(r => !isFraud(r)), r => r.checklist_flag === '1')
    return {
      figures: {
        'ppv-model': p,
        'fraud-cleared': share(closed.filter(r => r.model_flag === '0'), isFraud),
        // The model's answer is the prior for the checklist.
        'ppv-both': (p * caught) / (p * caught + (1 - p) * alarm),
      },
    }
  },
  'p-deductible-menu': f => {
    const paid = f['vet_bills_2026.csv'].filter(r => r.claim_status === 'Paid').map(r => Number(r.bill_amount))
    const theta = 1.06 * (mean(paid) - 250)
    // The plan's payment is 80% of the survival function's integral from the deductible to the limit.
    const layer = (d: number) => {
      const n = 4000
      const h = (5000 - d) / n
      return 0.8 * sum(Array.from({ length: n }, (_, k) => Math.exp(-(d + (k + 0.5) * h) / theta) * h))
    }
    return { figures: { 'pay-250': layer(250), 'pay-1000': layer(1000), 'per-payment-250': layer(250) / Math.exp(-250 / theta) } }
  },
  'p-dental-fund': f => {
    const cost = new Map(f['dental_2026.csv'].map(r => [r.member_id, Number(r.dental_cost)]))
    const spouse = new Map(f['enrolment.csv'].map(r => [r.member_id, r.spouse_id]))
    const x = [...cost.values()]
    const n = x.length
    const m = mean(x)
    const variance = sum(x.map(v => (v - m) ** 2)) / (n - 1)
    const s = Math.sqrt(variance)
    const couples = [...spouse].filter(([a, b]) => b && a < b).map(([a, b]) => [cost.get(a)!, cost.get(b)!])
    const corr = (pairs: number[][]) => {
      const mx = mean(pairs.map(p => p[0]))
      const my = mean(pairs.map(p => p[1]))
      return sum(pairs.map(([a, b]) => (a - mx) * (b - my))) / Math.sqrt(sum(pairs.map(p => (p[0] - mx) ** 2)) * sum(pairs.map(p => (p[1] - my) ** 2)))
    }
    const added = (r: number, z: number) => z * (Math.sqrt(n * variance + 2 * couples.length * r * variance) - Math.sqrt(n * variance))
    const s2 = Math.log(1 + (s / m) ** 2)
    const chance = 1 - phi((Math.log(3000) - (Math.log(m) - s2 / 2)) / Math.sqrt(s2))
    const both = corr([...couples, ...couples.map(([a, b]) => [b, a])])
    return {
      figures: { 'fund-independent': n * m + 1.645 * Math.sqrt(n * variance), 'couples-added': added(corr(couples), 1.645), 'max-over-stop-loss': 1 - (1 - chance) ** n },
      alternatives: [
        ['couples-added', 'each couple listed both ways round', added(both, 1.645)],
        ['fund-independent', 'z = 1.64485', n * m + 1.64485 * Math.sqrt(n * variance)],
      ],
    }
  },
  'fm-refinance': f => {
    const terms = fields(f['loan_terms.csv'])
    const offer = fields(f['refinance_offer.csv'])
    const i = parseFloat(terms.note_rate) / 1200
    const roll = (round: (x: number) => number) =>
      f['payment_history.csv'].reduce((owed, r) => owed + round(owed * i) - Number(r.amount), Number(terms.original_amount))
    const balance = roll(x => x)
    const loan = balance + Number(offer.closing_costs)
    const pay = loan / annuity(parseFloat(offer.note_rate) / 1200, 360)
    const received = balance - (Number(offer.points) / 100) * loan
    const effective = (p: number) => (1 + bisect(k => p * annuity(k, 360) - received, 1e-5, 0.05)) ** 12 - 1
    return {
      figures: { balance, 'new-payment': pay, 'effective-cost': effective(pay) },
      alternatives: [
        ['balance', 'interest rounded to the cent each month', roll(x => Math.round(100 * x) / 100)],
        ['effective-cost', 'from the payment rounded to the cent', effective(Math.round(100 * pay) / 100)],
      ],
    }
  },
  'fm-settlement': f => {
    const i = (1 + parseFloat(fields(f['valuation_basis.csv']).rate) / 100) ** 2 - 1
    const due = f['settlement_schedule.csv'].filter(r => r.status === 'due').map(r => ({ t: Number(r.year), v: Number(r.amount) * (1 + i) ** -Number(r.year) }))
    const pv = sum(due.map(d => d.v))
    const duration = sum(due.map(d => d.t * d.v)) / pv
    const [a, b] = f['bond_menu.csv'].filter(r => Number(r.coupon_rate) === 0).map(r => Number(r.maturity_years)).sort((x, y) => x - y)
    const face = (d: number) => ((pv * (b - d)) / (b - a)) * (1 + i) ** a
    return {
      figures: { 'liability-pv': pv, 'liability-duration': duration, 'short-face': face(duration) },
      alternatives: [['short-face', 'from the duration rounded to three decimals', face(Math.round(1000 * duration) / 1000)]],
    }
  },
  'fm-serial-bonds': f => {
    const v: number[] = []
    for (const r of f['par_yield_curve.csv']) {
      const y = Number(r.par_yield) / 100
      v.push((1 - y * sum(v)) / (1 + y))
    }
    const spot = v.map((d, k) => d ** (-1 / (k + 1)) - 1)
    const bond = f['term_sheet.csv'].find(r => r.call_year)!
    const y = parseFloat(fields(f['buyer_terms.csv']).minimum_yield) / 100
    const price = (n: number) => 100 * (Number(bond.coupon_rate) * annuity(y, n) + (1 + y) ** -n)
    const rounded = spot.map(s => Math.round(1e5 * s) / 1e5)
    return {
      figures: { 'spot-5': spot[4], 'forward-4-5': (1 + spot[4]) ** 5 / (1 + spot[3]) ** 4 - 1, 'callable-price': Math.min(price(Number(bond.call_year)), price(Number(bond.maturity_year))) },
      alternatives: [['forward-4-5', 'from spot rates rounded to three decimals of a percent', (1 + rounded[4]) ** 5 / (1 + rounded[3]) ** 4 - 1]],
    }
  },
}

describe.each([...EXAM_P_CASES, ...EXAM_FM_CASES])('$title', brief => {
  const questions = brief.questions.filter(q => q.figure)

  it('is solved from its files alone, on every draw', () => {
    for (const seed of SEEDS) {
      const { figures = {} } = generateCase(brief.id, seed)
      const solved = SOLVE[brief.id]!(files(brief.id, seed))
      expect(Object.keys(solved.figures).sort()).toEqual(questions.map(q => q.id).sort())
      for (const q of questions) {
        expect(solved.figures[q.id] / figures[q.id].value, `${q.id} seed ${seed}`).toBeCloseTo(1, 3)
        expect(gradeFigure(String(solved.figures[q.id]), figures[q.id], q.figure!).mark, `${q.id} seed ${seed}`).toBe('correct')
      }
      for (const [id, method, value] of solved.alternatives ?? []) {
        expect(gradeFigure(String(value), figures[id], questions.find(q => q.id === id)!.figure!).mark, `${id}, ${method}, seed ${seed}`).toBe('correct')
      }
    }
  })
})

describe('what the briefs say of their data', () => {
  const each = (id: ProjectCase['id'], check: (f: Files, seed: number) => void) => SEEDS.forEach(seed => check(files(id, seed), seed))

  it('the fraud flag: about one claim in ten flagged, about one flagged claim in four fraud', () => {
    each('p-fraud-flag', (f, seed) => {
      const rows = [...new Map(f['claims_2025.csv'].map(r => [r.claim_id, r])).values()]
      const closed = rows.filter(r => r.review_status === 'Closed')
      const flagged = share(rows, r => r.model_flag === '1')
      expect(flagged, `${seed}`).toBeGreaterThan(0.08)
      expect(flagged, `${seed}`).toBeLessThan(0.125)
      const fraud = share(closed, r => r.outcome === 'fraud')
      expect((1 - fraud) / fraud, `${seed}`).toBeGreaterThan(30)
      const right = share(closed.filter(r => r.model_flag === '1'), r => r.outcome === 'fraud')
      expect(right, `${seed}`).toBeGreaterThan(0.15)
      expect(right, `${seed}`).toBeLessThan(0.35)
    })
  })

  it('the deductible menu: about one bill in five under the deductible', () => {
    each('p-deductible-menu', (f, seed) => {
      const paid = f['vet_bills_2026.csv'].filter(r => r.claim_status === 'Paid').map(r => Number(r.bill_amount))
      const under = 1 - Math.exp(-250 / (1.06 * (mean(paid) - 250)))
      expect(under, `${seed}`).toBeGreaterThan(0.15)
      expect(under, `${seed}`).toBeLessThan(0.25)
    })
  })

  it('the dental fund: 400 people on 412 rows, and a stop-loss chance far above one person\'s', () => {
    each('p-dental-fund', (f, seed) => {
      expect(f['enrolment.csv']).toHaveLength(412)
      expect(f['dental_2026.csv']).toHaveLength(400)
      const largest = generateCase('p-dental-fund', seed).figures!['max-over-stop-loss'].value
      expect(largest / (1 - (1 - largest) ** (1 / 400)), `${seed}`).toBeGreaterThan(100)
    })
  })

  it('the refinance: 36 to 44 payments, all made by the end of 2026, and a lower payment', () => {
    each('fm-refinance', (f, seed) => {
      const history = f['payment_history.csv']
      expect(history.length).toBeGreaterThanOrEqual(36)
      expect(history.length).toBeLessThanOrEqual(44)
      expect(history.at(-1)!.paid_on < '2027', `${seed}`).toBe(true)
      expect(history.filter(r => r.note)).toHaveLength(1)
      expect(generateCase('fm-refinance', seed).figures!['new-payment'].value).toBeLessThan(Number(fields(f['loan_terms.csv']).monthly_payment))
    })
  })

  it('the settlement: C15 pays the best coupon on the menu', () => {
    each('fm-settlement', f => {
      const menu = f['bond_menu.csv']
      expect(menu.reduce((a, b) => (Number(b.coupon_rate) > Number(a.coupon_rate) ? b : a)).bond_id).toBe('C15')
      // Every listed price is the valuation rate's, the callable one's to its first call.
      const i = (1 + parseFloat(fields(f['valuation_basis.csv']).rate) / 100) ** 2 - 1
      for (const b of menu) {
        const n = b.callable === 'no' ? Number(b.maturity_years) : 5
        expect(Number(b.price_per_100)).toBeCloseTo(100 * (Number(b.coupon_rate) * annuity(i, n) + (1 + i) ** -n), 2)
      }
    })
  })

  it('the serial bonds: a curve that slopes up, a buyer who wants the market yield, a bond above par', () => {
    each('fm-serial-bonds', (f, seed) => {
      const y = f['par_yield_curve.csv'].map(r => Number(r.par_yield))
      expect(parseFloat(fields(f['buyer_terms.csv']).minimum_yield), `${seed}`).toBeGreaterThanOrEqual(y[4])
      y.slice(1).forEach((v, k) => expect(v).toBeGreaterThan(y[k]))
      const { figures = {} } = generateCase('fm-serial-bonds', seed)
      expect(figures['forward-4-5'].value).toBeGreaterThan(figures['spot-5'].value)
      expect(figures['callable-price'].value).toBeGreaterThan(100)
    })
  })

  it('each file has the rows its dictionary says', () => {
    for (const brief of [...EXAM_P_CASES, ...EXAM_FM_CASES]) {
      for (const seed of SEEDS.slice(0, 10)) {
        const f = files(brief.id, seed)
        for (const d of brief.dictionary) {
          const [lo, hi] = (d.rows.replace(/,/g, '').match(/\d+/g) ?? []).map(Number)
          const n = f[d.file].length
          if (d.rows.startsWith('about')) expect(Math.abs(n / lo - 1), `${d.file} ${n}`).toBeLessThan(0.11)
          else expect(n >= lo && n <= (hi ?? lo), `${d.file} ${n}`).toBe(true)
        }
      }
    }
  })
})

describe('the syllabus', () => {
  // The exam pages carry the SOA's own learning outcomes, held to its PDFs by
  // their fact checks, so a concept a brief lists has to be linked from one.
  it.each([
    ['Exam P-1 (SOA).md', EXAM_P_CASES],
    ['Exam FM-2 (SOA).md', EXAM_FM_CASES],
  ] as [string, ProjectCase[]][])('every concept a brief lists is on %s', (page, briefs) => {
    const text = readFileSync(resolve(__dirname, '../../..', page), 'utf8')
    const missing = briefs.flatMap(b => b.concepts.filter(c => !text.includes(`[[${c}]]`) && !text.includes(`[[${c}|`)).map(c => `${b.id}: ${c}`))
    expect(missing).toEqual([])
  })
})
