import { describe, expect, it } from 'vitest'
import { EXAM_P_CASES } from '@/data/examPProjects'
import { EXAM_P_CASE_IDS, PET, petPaymentPerBill, petPaymentPerPayment, poolFund, poolMaxChance } from './examPData'
import { generateCase } from './pcpaData'
import { gradeFigure } from './figureGrade'

const SEEDS = [1, 7, 42, 2026, 99991]

describe('the Exam P cases', () => {
  it('give the same tables for the same seed', () => {
    for (const id of EXAM_P_CASE_IDS) {
      expect(generateCase(id, 42)).toEqual(generateCase(id, 42))
      expect(generateCase(id, 42).tables).not.toEqual(generateCase(id, 43).tables)
    }
  })

  it('compute every figure their brief asks for', () => {
    for (const brief of EXAM_P_CASES) {
      const figures = generateCase(brief.id, 1).figures ?? {}
      for (const q of brief.questions.filter(q => q.figure)) {
        expect(figures[q.id], `${brief.id} ${q.id}`).toBeDefined()
        expect(Number.isFinite(figures[q.id].value)).toBe(true)
      }
    }
  })

  it('make every planted problem move some figure well past its tolerance, on every seed', () => {
    for (const brief of EXAM_P_CASES) {
      for (const seed of SEEDS) {
        const generated = generateCase(brief.id, seed)
        for (const issue of generated.issues) {
          const named = brief.questions.filter(q => q.figure).some(q => {
            const truth = generated.figures![q.id]
            const trap = truth.traps.find(t => t.issue === issue.id)
            return trap !== undefined && gradeFigure(String(trap.value), truth, q.figure!).trap === issue.id
              && Math.abs(trap.value / truth.value - 1) > 2 * q.figure!.tolerance
          })
          expect(named, `${brief.id} ${issue.id} seed ${seed}`).toBe(true)
        }
        for (const q of brief.questions.filter(q => q.figure)) {
          expect(gradeFigure(String(generated.figures![q.id].value), generated.figures![q.id], q.figure!).mark).toBe('correct')
        }
      }
    }
  })

  it('name only issues the case planted', () => {
    for (const id of EXAM_P_CASE_IDS) {
      const generated = generateCase(id, 7)
      const ids = new Set(generated.issues.map(i => i.id))
      for (const truth of Object.values(generated.figures!)) {
        for (const trap of truth.traps) for (const issue of trap.issue.split('+')) expect(ids.has(issue), `${id} ${issue}`).toBe(true)
      }
    }
  })

  it('give probabilities between 0 and 1', () => {
    for (const brief of EXAM_P_CASES) {
      const figures = generateCase(brief.id, 3).figures!
      for (const q of brief.questions.filter(q => q.figure?.unit === 'probability')) {
        expect(figures[q.id].value).toBeGreaterThan(0)
        expect(figures[q.id].value).toBeLessThan(1)
      }
    }
  })
})

describe('the formulas behind the truths', () => {
  it('pay less per bill with a higher deductible, and more per payment than per bill', () => {
    const theta = 800
    expect(petPaymentPerBill(theta, 1000)).toBeLessThan(petPaymentPerBill(theta, 250))
    expect(petPaymentPerPayment(theta, 250)).toBeGreaterThan(petPaymentPerBill(theta, 250))
    // No deductible and no limit to speak of: the coinsured mean.
    expect(petPaymentPerBill(theta, 0, { ...PET, limit: 1e9 })).toBeCloseTo(PET.coinsurance * theta, 6)
  })

  it('needs a bigger fund when couples move together', () => {
    expect(poolFund(400, 600, 450, 150, 0.4)).toBeGreaterThan(poolFund(400, 600, 450, 0, 0))
    expect(poolFund(400, 600, 450, 0, 0)).toBeCloseTo(400 * 600 + 1.6449 * Math.sqrt(400) * 450, 6)
  })

  it('gives a chance the largest cost passes the stop-loss that grows with the group', () => {
    const small = poolMaxChance(100, 600, 450)
    const large = poolMaxChance(400, 600, 450)
    expect(small).toBeGreaterThan(0)
    expect(large).toBeGreaterThan(small)
    expect(large).toBeLessThan(1)
  })
})
