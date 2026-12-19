import { describe, expect, it } from 'vitest'
import { EXAM_FM_CASES } from '@/data/examFMProjects'
import {
  EXAM_FM_CASE_IDS,
  FM_TOLERANCE,
  accumulatedAnnuity,
  annuityImmediate,
  bondPrice,
  bootstrapDiscounts,
  cashFlowMeasures,
  levelPayment,
  rateFor,
} from './examFMData'
import { generateCase } from './pcpaData'
import { gradeFigure } from './figureGrade'

const SEEDS = [1, 7, 42, 2026, 99991]

describe('the interest theory the FM cases use', () => {
  it('values a level annuity and its accumulation', () => {
    expect(annuityImmediate(0.05, 10)).toBeCloseTo(7.721735, 6)
    expect(accumulatedAnnuity(0.05, 10)).toBeCloseTo(12.577893, 6)
    expect(annuityImmediate(0, 4)).toBe(4)
  })

  it('finds a level payment and recovers its rate', () => {
    const pay = levelPayment(10000, 0.05, 4)
    expect(pay).toBeCloseTo(2820.12, 2)
    expect(rateFor(pay, 4, 10000)).toBeCloseTo(0.05, 9)
  })

  it('gives a zero-coupon flow a duration of its term and a level flat curve flat spot rates', () => {
    const m = cashFlowMeasures([{ t: 7, amount: 1000 }], 0.06)
    expect(m.duration).toBeCloseTo(7, 12)
    expect(m.pv).toBeCloseTo(1000 / 1.06 ** 7, 9)
    expect(m.convexity).toBeCloseTo(56 / 1.06 ** 2, 9)
    const v = bootstrapDiscounts([0.04, 0.04, 0.04])
    v.forEach((d, k) => expect(d ** (-1 / (k + 1)) - 1).toBeCloseTo(0.04, 12))
  })

  it('prices a bond at par when its coupon is its yield', () => {
    expect(bondPrice(0.05, 10, 0.05)).toBeCloseTo(100, 9)
    expect(bondPrice(0.06, 5, 0.05)).toBeGreaterThan(100)
  })
})

describe('the Exam FM cases', () => {
  it('give the same tables for the same seed, and different ones for another', () => {
    for (const id of EXAM_FM_CASE_IDS) {
      expect(generateCase(id, 42)).toEqual(generateCase(id, 42))
      expect(generateCase(id, 42).tables).not.toEqual(generateCase(id, 43).tables)
    }
  })

  it('compute every figure their brief asks for, at the tolerance kept for its unit', () => {
    const byUnit: Record<string, number[]> = { dollars: [FM_TOLERANCE.dollars, FM_TOLERANCE.price], rate: [FM_TOLERANCE.rate], years: [FM_TOLERANCE.years] }
    for (const brief of EXAM_FM_CASES) {
      const figures = generateCase(brief.id, 1).figures ?? {}
      for (const q of brief.questions.filter(q => q.figure)) {
        expect(figures[q.id], `${brief.id} ${q.id}`).toBeDefined()
        expect(Number.isFinite(figures[q.id].value)).toBe(true)
        expect(byUnit[q.figure!.unit], `${brief.id} ${q.id}`).toContain(q.figure!.tolerance)
      }
    }
  })

  it('give every figure at least one trap, each told apart from the right answer', () => {
    for (const brief of EXAM_FM_CASES) {
      for (const seed of SEEDS) {
        const generated = generateCase(brief.id, seed)
        for (const q of brief.questions.filter(q => q.figure)) {
          const truth = generated.figures![q.id]
          expect(truth.traps.length, `${brief.id} ${q.id} seed ${seed}`).toBeGreaterThan(0)
          for (const trap of truth.traps) {
            const grade = gradeFigure(String(trap.value), truth, q.figure!)
            expect(grade.mark, `${brief.id} ${q.id} ${trap.issue} seed ${seed}`).toBe('incorrect')
            expect(grade.trap, `${brief.id} ${q.id} ${trap.issue}`).toBeDefined()
          }
          expect(gradeFigure(String(truth.value), truth, q.figure!).mark).toBe('correct')
        }
      }
    }
  })

  it('accept a figure rounded the way the scope asks', () => {
    for (const brief of EXAM_FM_CASES) {
      const generated = generateCase(brief.id, 7)
      for (const q of brief.questions.filter(q => q.figure)) {
        const value = generated.figures![q.id].value
        const typed = q.figure!.unit === 'rate' ? `${(100 * value).toFixed(3)}%` : q.figure!.unit === 'years' ? value.toFixed(3) : value.toFixed(2)
        expect(gradeFigure(typed, generated.figures![q.id], q.figure!).mark, `${brief.id} ${q.id} ${typed}`).toBe('correct')
      }
    }
  })

  it('name only issues the case planted', () => {
    for (const id of EXAM_FM_CASE_IDS) {
      const generated = generateCase(id, 7)
      const ids = new Set(generated.issues.map(i => i.id))
      for (const truth of Object.values(generated.figures!)) {
        for (const trap of truth.traps) for (const issue of trap.issue.split('+')) expect(ids.has(issue), `${id} ${issue}`).toBe(true)
      }
    }
  })

  it('hand out exactly the files and columns each brief\'s dictionary describes', () => {
    for (const brief of EXAM_FM_CASES) {
      const tables = generateCase(brief.id, 3).tables
      expect(tables.map(t => t.file)).toEqual(brief.dictionary.map(d => d.file))
      for (const d of brief.dictionary) {
        expect(tables.find(t => t.file === d.file)!.columns).toEqual(d.entries.map(e => e.column))
      }
    }
  })

  it('pay off the refinanced balance to zero', () => {
    const g = generateCase('fm-refinance', 11)
    const balance = g.figures!.balance.value
    const pay = g.figures!['new-payment'].value
    const rate = Number(String(g.tables[2].rows.find(r => r[0] === 'note_rate')![1]).split('%')[0]) / 1200
    const loan = balance + Number(g.tables[2].rows.find(r => r[0] === 'closing_costs')![1])
    let left = loan
    for (let k = 0; k < 360; k++) left = left * (1 + rate) - pay
    expect(Math.abs(left)).toBeLessThan(0.01)
  })

  it('immunize the settlement: the two zeros match its value and duration and beat its convexity', () => {
    for (const seed of SEEDS) {
      const g = generateCase('fm-settlement', seed)
      const menu = g.tables.find(t => t.file === 'bond_menu.csv')!.rows.filter(r => r[2] === 0)
      const [a, b] = menu.map(r => Number(r[1]))
      const half = Number(String(g.tables[1].rows.find(r => r[0] === 'rate')![1]).replace('%', '')) / 100
      const i = (1 + half) ** 2 - 1
      const pv = g.figures!['liability-pv'].value
      const d = g.figures!['liability-duration'].value
      const shortFace = g.figures!['short-face'].value
      const shortPv = shortFace / (1 + i) ** a
      const longPv = pv - shortPv
      const assets = cashFlowMeasures([{ t: a, amount: shortFace }, { t: b, amount: longPv * (1 + i) ** b }], i)
      expect(assets.pv).toBeCloseTo(pv, 4)
      expect(assets.duration).toBeCloseTo(d, 9)
      const owed = g.tables[0].rows.filter(r => r[3] === 'due').map(r => ({ t: Number(r[0]), amount: Number(r[2]) }))
      expect(assets.convexity).toBeGreaterThan(cashFlowMeasures(owed, i).convexity)
    }
  })

  it('price the callable bond to the call, since it sells above par', () => {
    for (const seed of SEEDS) {
      const g = generateCase('fm-serial-bonds', seed)
      const price = g.figures!['callable-price']
      expect(price.value).toBeGreaterThan(100)
      expect(price.traps.find(t => t.issue === 'call')!.value).toBeGreaterThan(price.value)
    }
  })
})
