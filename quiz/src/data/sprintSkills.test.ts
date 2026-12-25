import { existsSync, readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { describe, expect, it } from 'vitest'
import { createRng } from '@/lib/distributionMath'
import { formatAnswer, formatFigure, typedAnswer } from '@/lib/sprint'
import { SPRINT_EXAMS } from '@/lib/sprintStore'
import { parseExamSyllabus, wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { SPRINT_SKILLS, type Calculation } from './sprintSkills'

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const DRAWS = 2000

const given = (c: Calculation, i: number) => Number(c.givens[i]![1].replace(/[,%]| points?$/g, ''))

// Each formula as its concept page states it, worked from the figures the
// reader is shown rather than from the ones the draw started with.
const FORMULA: Record<string, (c: Calculation) => number> = {
  'fm-discount-factor': c => 1 - given(c, 0) / 100,
  'fm-perpetuity': c => given(c, 0) / (given(c, 1) / 100),
  'fm-nominal-rate': c => given(c, 0) / (/half/.test(c.ask) ? 2 : /quarter/.test(c.ask) ? 4 : 12),
  'fm-coupon': c => given(c, 0) * (given(c, 1) / 100 / 2),
  'fm-annuity-immediate': c => (1 - given(c, 0)) / (given(c, 1) / 100),
  'fm-interest-due': c => given(c, 0) * given(c, 1) / 100,
  'fm-modified-duration': c => given(c, 0) / (1 + given(c, 1) / 100),
  'fm-price-change': c => given(c, 0) * given(c, 1),
  'p-addition-rule': c => given(c, 0) + given(c, 1) - given(c, 2),
  'p-conditional': c => given(c, 0) / given(c, 1),
  'p-independent': c => given(c, 0) * given(c, 1),
  'p-variance': c => given(c, 1) - given(c, 0) ** 2,
  'p-binomial-variance': c => given(c, 0) * given(c, 1) * (1 - given(c, 1)),
  'p-exponential-moments': c => (c.ask.startsWith('Var') ? 1 : 2) * given(c, 0) ** 2,
  'p-uniform-variance': c => (given(c, 1) - given(c, 0)) ** 2 / 12,
  'p-z-score': c => (given(c, 2) - given(c, 0)) / given(c, 1),
}

/** The working line, computed as it is printed. */
function work(line: string): number {
  const js = line.replace(/,/g, '').replace(/%/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/²/g, '**2')
  expect(js).toMatch(/^[\d.+\-*/() ]+$/)
  return Function(`return ${js}`)() as number
}

const all = Object.entries(SPRINT_SKILLS).flatMap(([exam, skills]) => skills.map(s => ({ exam, ...s })))

describe('the sprint skills', () => {
  it('cover the exams Practice offers a sprint for, each id once', () => {
    expect(Object.keys(SPRINT_SKILLS).sort()).toEqual([...SPRINT_EXAMS].sort())
    expect(new Set(all.map(s => s.id)).size).toBe(all.length)
    expect(Object.keys(FORMULA).sort()).toEqual(all.map(s => s.id).sort())
  })

  it('are each named for a concept page on that exam’s syllabus', () => {
    const pages: Record<string, string> = { P: 'Exam P-1 (SOA).md', FM: 'Exam FM-2 (SOA).md' }
    for (const exam of SPRINT_EXAMS) {
      const file = pages[exam]!
      const syllabus = parseExamSyllabus(readFileSync(path.join(VAULT, file), 'utf8'), file.split(' ')[1]!, '', '', file)
      expect(wikiExamIdToProgressKey(syllabus.examId)).toBe(exam)
      const onSyllabus = new Set(syllabus.topics.flatMap(t => t.concepts.map(c => c.target.split('/').pop()!.split('#')[0])))
      for (const { concept } of SPRINT_SKILLS[exam]!) {
        expect(existsSync(path.join(VAULT, 'Concepts', `${concept}.md`)), concept).toBe(true)
        expect(onSyllabus.has(concept), `${concept} on Exam ${exam}`).toBe(true)
      }
    }
  })

  it.each(all)('$id: shows the formula its concept page prints', ({ concept, draw }) => {
    const bare = (tex: string) => tex.replace(/\\,|\s/g, '')
    const page = bare(readFileSync(path.join(VAULT, 'Concepts', `${concept}.md`), 'utf8'))
    const rng = createRng(5)
    const formulas = new Set(Array.from({ length: 50 }, () => draw(rng).formula))
    for (const formula of formulas) {
      // The left side may be named for the question (z, Coupon); the rest is the page's.
      const rest = bare(formula).split(/=|\\approx/).slice(1).join('=')
      expect(rest.length, formula).toBeGreaterThan(0)
      expect(page, formula).toContain(rest)
    }
  })

  it.each(all)('$id: right, clean and varied', ({ id, draw }) => {
    const rng = createRng(11)
    const sets = new Set<string>()
    for (let i = 0; i < DRAWS; i++) {
      const c = draw(rng)
      const shown = JSON.stringify([c.givens, c.ask])
      sets.add(shown)
      expect(Math.abs(FORMULA[id]!(c) - c.answer), shown).toBeLessThan(1e-9)
      expect(Math.abs(work(c.working) - c.answer), c.working).toBeLessThan(1e-9)
      expect(c.answer).toBeGreaterThan(0)
      // What is printed as the answer is what a reader can type.
      const typed = formatFigure(c.answer).replace(/,/g, '')
      expect(typed.length, typed).toBeLessThanOrEqual(6)
      expect(Math.abs(typedAnswer(typed)! - c.answer)).toBeLessThan(1e-9)
      expect(formatAnswer(c)).not.toMatch(/NaN|Infinity/)
      if (/^\*P\*/.test(c.ask)) expect(c.answer).toBeLessThanOrEqual(1)
    }
    expect(sets.size).toBeGreaterThanOrEqual(30)
  })
})
