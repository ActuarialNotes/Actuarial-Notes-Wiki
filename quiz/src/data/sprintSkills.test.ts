import { existsSync, readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { describe, expect, it } from 'vitest'
import { createRng } from '@/lib/distributionMath'
import { formatAnswer, formatFigure, typedAnswer } from '@/lib/sprint'
import { SPRINT_EXAMS } from '@/lib/sprintStore'
import { parseExamSyllabus, wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { MIXED_SET, skillFormulas, SPRINT_SETS, sprintSet, type Calculation, type SprintSkill } from './sprintSkills'

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const DRAWS = 2000

/** The number in a given: "3,000", "5%", "0.5 points", "e^{0.3}", "4x³", "duration 7". */
const given = (c: Calculation, i: number) => number(c.givens[i]![1])
const label = (c: Calculation, i: number) => number(c.givens[i]![0])
const numbers = (text: string) => (text.replace(/,(?=\d{3})/g, '').match(/\d+(\.\d+)?/g) ?? []).map(Number)
const number = (text: string) => numbers(text)[0] ?? 1
const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1)
const choose = (n: number, k: number) => range(k).reduce((a, i) => a * (n - k + i) / i, 1)
/** The letter before `x` in "3x²", 1 when there is none; and its power. */
const power = (c: Calculation) => (c.givens[0]![1].includes('³') ? 3 : c.givens[0]![1].includes('²') ? 2 : 1)
const front = (text: string) => Number(/^\d+/.exec(text)?.[0] ?? 1)

// Each formula as its concept page states it, worked from the figures the
// reader is shown rather than from the ones the draw started with.
const FORMULA: Record<string, (c: Calculation) => number> = {
  'm-multiply': c => given(c, 0) * given(c, 1),
  'm-percent-of': c => given(c, 0) * given(c, 1) / 100,
  'm-percent-increase': c => given(c, 0) * (1 + given(c, 1) / 100),
  'm-divide-decimal': c => given(c, 0) / given(c, 1),
  'm-fraction-decimal': c => given(c, 0) / given(c, 1),
  'm-square': c => given(c, 0) ** 2,
  'm-power-product': c => Math.log(Math.exp(given(c, 0)) * Math.exp(given(c, 1))),
  'm-power-quotient': c => Math.log(Math.exp(given(c, 0)) / Math.exp(given(c, 1))),
  'm-power-power': c => Math.log(Math.exp(given(c, 0)) ** given(c, 1)),
  'm-log-product': c => Math.log(Math.exp(given(c, 0)) * Math.exp(given(c, 1))),
  'm-log-power': c => Math.log(Math.exp(given(c, 0)) ** given(c, 1)),
  'c-derivative-power': c => front(c.givens[0]![1]) * power(c) * given(c, 1) ** (power(c) - 1),
  'c-derivative-product': c => {
    const [[u, du], [v, dv]] = c.givens.map(([, value]) => value.split(', ').map(Number)) as [[number, number], [number, number]]
    return du * v + u * dv
  },
  'c-derivative-chain': c => numbers(c.givens[0]![1]).reduce((a, b) => a * b),
  'c-derivative-log': c => front(c.givens[0]![1]) / given(c, 1),
  'c-integral-power': c => front(c.givens[0]![1]) * given(c, 1) ** (power(c) + 1) / (power(c) + 1),
  'c-definite-integral': c => front(c.givens[0]![1]) * (given(c, 2) ** 2 - given(c, 1) ** 2),
  'c-exponential-integral': c => front(c.givens[0]![1]) / Number(/−([\d.]+)/.exec(c.givens[0]![1])![1]),
  'c-geometric-series': c => given(c, 0) / (1 - given(c, 1)),

  'fm-discount-factor': c => 1 - given(c, 0) / 100,
  'fm-nominal-rate': c => given(c, 0) / (/half/.test(c.ask) ? 2 : /quarter/.test(c.ask) ? 4 : 12),
  'fm-real-rate': c => ((1 + given(c, 0) / 100) / (1 + given(c, 1) / 100) - 1) * 100,
  'fm-variable-force': c => given(c, 0) * given(c, 1) ** 2 / 2,
  'fm-simple-interest': c => given(c, 0) * (1 + given(c, 1) / 100 * given(c, 2)),
  'fm-compound-interest': c => given(c, 0) * (1 + given(c, 1) / 100) ** given(c, 2),
  'fm-present-value': c => given(c, 0) * given(c, 1),
  'fm-year-interest': c => given(c, 0) * ((1 + given(c, 1) / 100) ** 2 - (1 + given(c, 1) / 100)),
  'fm-annuity-immediate': c => (1 - given(c, 0)) / (given(c, 1) / 100),
  'fm-annuity-due': c => (1 - given(c, 0)) / (given(c, 1) / 100),
  'fm-annuity-accumulated': c => (given(c, 0) - 1) / (given(c, 1) / 100),
  'fm-annuity-deferred': c => given(c, 0) * given(c, 1),
  'fm-perpetuity': c => given(c, 0) / (given(c, 1) / 100),
  'fm-perpetuity-due': c => given(c, 0) / (given(c, 1) / 100),
  'fm-perpetuity-payment': c => given(c, 0) * given(c, 1) / 100,
  'fm-arithmetic-payment': c => given(c, 0) + (number(c.ask) - 1) * given(c, 1),
  'fm-geometric-sum': c => given(c, 0) / (1 - given(c, 1)),
  'fm-interest-due': c => given(c, 0) * given(c, 1) / 100,
  'fm-principal-repaid': c => given(c, 0) - given(c, 1),
  'fm-balance-after': c => given(c, 0) - given(c, 1),
  'fm-principal-growth': c => given(c, 0) * (1 + given(c, 1) / 100),
  'fm-level-payment': c => given(c, 0) / given(c, 1),
  'fm-outstanding-balance': c => given(c, 0) * given(c, 1),
  'fm-drop-payment': c => given(c, 0) * (1 + given(c, 1) / 100),
  'fm-total-interest': c => given(c, 1) * given(c, 2) - given(c, 0),
  'fm-coupon': c => given(c, 0) * (given(c, 1) / 100 / 2),
  'fm-coupon-rate': c => given(c, 0) / given(c, 1) * 100,
  'fm-bond-price': c => given(c, 0) * given(c, 1) + given(c, 2) * given(c, 3),
  'fm-premium-amortized': c => given(c, 0) - given(c, 1) * given(c, 2) / 100,
  'fm-discount-accumulated': c => given(c, 1) * given(c, 2) / 100 - given(c, 0),
  'fm-book-value': c => given(c, 0) * (1 + given(c, 1) / 100) - given(c, 2),
  'fm-modified-duration': c => given(c, 0) / (1 + given(c, 1) / 100),
  'fm-macaulay-duration': c => given(c, 0) * (1 + given(c, 1) / 100),
  'fm-price-change': c => given(c, 0) * given(c, 1),
  'fm-portfolio-duration': c => (label(c, 0) * given(c, 0) + label(c, 1) * given(c, 1)) / 100,
  'fm-spot-value': c => given(c, 0) / (1 + given(c, 1) / 100) ** 2,
  'fm-spot-growth': c => (1 + given(c, 0) / 100) * (1 + given(c, 1) / 100),
  'fm-forward-rate': c => (given(c, 0) / (1 + given(c, 1) / 100) - 1) * 100,

  'p-complement': c => 1 - given(c, 0),
  'p-addition-rule': c => given(c, 0) + given(c, 1) - given(c, 2),
  'p-mutually-exclusive': c => given(c, 0) + given(c, 1),
  'p-independent': c => given(c, 0) * given(c, 1),
  'p-permutation': c => choose(given(c, 0), given(c, 1)) * range(given(c, 1)).reduce((a, b) => a * b),
  'p-combination': c => choose(given(c, 0), given(c, 1)),
  'p-combination-groups': c => c.givens.map(([, v]) => numbers(v)).reduce((a, [k, n]) => a * choose(n!, k!), 1),
  'p-conditional': c => given(c, 0) / given(c, 1),
  'p-multiplication-rule': c => given(c, 0) * given(c, 1),
  'p-total-probability': c => given(c, 1) * given(c, 0) + given(c, 2) * (1 - given(c, 0)),
  'p-bayes': c => given(c, 0) * given(c, 1) / given(c, 2),
  'p-expected-value': c => label(c, 0) * given(c, 0) + label(c, 1) * given(c, 1),
  'p-variance': c => given(c, 1) - given(c, 0) ** 2,
  'p-standard-deviation': c => Math.sqrt(given(c, 0)),
  'p-coefficient-of-variation': c => given(c, 1) / given(c, 0),
  'p-binomial-mean': c => given(c, 0) * given(c, 1),
  'p-binomial-variance': c => given(c, 0) * given(c, 1) * (1 - given(c, 1)),
  'p-geometric': c => {
    const [p, k] = [given(c, 0), number(c.ask)]
    return c.ask.includes('>') ? (1 - p) ** k : (1 - p) ** (k - 1) * p
  },
  'p-negative-binomial-mean': c => given(c, 0) / given(c, 1),
  'p-poisson-next': c => given(c, 0) / number(c.ask) * given(c, 1),
  'p-hypergeometric-mean': c => given(c, 2) * given(c, 1) / given(c, 0),
  'p-uniform-discrete-mean': c => (given(c, 0) + given(c, 1)) / 2,
  'p-exponential-moments': c => (c.ask.startsWith('Var') ? 1 : 2) * given(c, 0) ** 2,
  'p-uniform-variance': c => (given(c, 1) - given(c, 0)) ** 2 / 12,
  'p-gamma-moments': c => given(c, 0) * given(c, 1) ** (c.ask.startsWith('Var') ? 2 : 1),
  'p-beta-mean': c => given(c, 0) / (given(c, 0) + given(c, 1)),
  'p-z-score': c => (given(c, 2) - given(c, 0)) / given(c, 1),
  'p-normal-percentile': c => given(c, 0) + given(c, 2) * given(c, 1),
  'p-coinsurance': c => (given(c, 0) - given(c, 1)) * given(c, 2) / 100,
  'p-limit-reached': c => given(c, 0) + given(c, 2) / (given(c, 1) / 100),
  'p-deductible-expected': c => given(c, 0) - given(c, 1),
  'p-uniform-deductible': c => (given(c, 0) - given(c, 1)) ** 2 / (2 * given(c, 0)),
  'p-inflation': c => given(c, 0) * (1 + given(c, 1) / 100),
  'p-marginal': c => given(c, 0) + given(c, 1) + given(c, 2),
  'p-conditional-function': c => given(c, 0) / given(c, 1),
  'p-maximum': c => given(c, 0) * given(c, 1),
  'p-minimum': c => (1 - given(c, 0)) * (1 - given(c, 1)),
  'p-covariance': c => given(c, 0) - given(c, 1) * given(c, 2),
  'p-correlation': c => given(c, 0) / (given(c, 1) * given(c, 2)),
  'p-covariance-from-correlation': c => given(c, 0) * given(c, 1) * given(c, 2),
  'p-covariance-scaled': c => numbers(c.ask).reduce((a, b) => a * b, given(c, 0)),
  'p-variance-difference': c => given(c, 0) + given(c, 1) - 2 * given(c, 2),
  'p-mean-combination': c => numbers(c.ask)[0]! * given(c, 0) + numbers(c.ask)[1]! * given(c, 1),
  'p-variance-scaled': c => number(c.ask) ** 2 * given(c, 0),
  'p-variance-total': c => given(c, 0) * given(c, 1) ** 2,
  'p-clt-z': c => (given(c, 3) - given(c, 0)) / (given(c, 2) * Math.sqrt(given(c, 1))),
}

/** The working line, computed as it is printed. */
function work(line: string): number {
  const js = line.replace(/,/g, '').replace(/√([\d.]+)/g, (_, n) => String(Math.sqrt(Number(n)))).replace(/%/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/²/g, '**2')
  expect(js).toMatch(/^[\d.+\-*/() ]+$/)
  return Function(`return ${js}`)() as number
}

const sets = Object.entries(SPRINT_SETS).flatMap(([exam, list]) => list.map(set => ({ exam, ...set })))
/** Every skill once: exams share the ones on what to know first. */
const all = [...new Map(sets.flatMap(s => s.skills).map(s => [s.id, s])).values()]
const own = all.filter(s => s.concept !== null) as (SprintSkill & { concept: string })[]

const PAGES: Record<string, string> = { P: 'Exam P-1 (SOA).md', FM: 'Exam FM-2 (SOA).md' }
const syllabusOf = (exam: string) => {
  const file = PAGES[exam]!
  return parseExamSyllabus(readFileSync(path.join(VAULT, file), 'utf8'), file.split(' ')[1]!, '', '', file)
}

describe('the sprints', () => {
  it('cover the exams Practice offers them for, each id once', () => {
    expect(Object.keys(SPRINT_SETS).sort()).toEqual([...SPRINT_EXAMS].sort())
    for (const list of Object.values(SPRINT_SETS)) {
      expect(new Set(list.map(s => s.id)).size).toBe(list.length)
      const skills = list.filter(s => s.id !== MIXED_SET).flatMap(s => s.skills.map(k => k.id))
      expect(new Set(skills).size).toBe(skills.length)
    }
    // One id is one skill, whichever exam it is on.
    for (const s of sets.flatMap(set => set.skills)) expect(all).toContain(s)
    expect(Object.keys(FORMULA).sort()).toEqual(all.map(s => s.id).sort())
  })

  it.each(sets)('$exam $id: has skills enough to alternate, each with its own name', ({ skills }) => {
    expect(skills.length).toBeGreaterThanOrEqual(3)
    expect(new Set(skills.map(s => s.name)).size).toBe(skills.length)
  })

  it('are under every learning objective of the syllabus, in its order', () => {
    for (const exam of SPRINT_EXAMS) {
      const syllabus = syllabusOf(exam)
      expect(wikiExamIdToProgressKey(syllabus.examId)).toBe(exam)
      const objectives = [...new Set(SPRINT_SETS[exam]!.flatMap(s => s.objective ?? []))]
      expect(objectives).toEqual(syllabus.topics.map(t => t.name))
    }
  })

  it('the mixed one is every skill of the objectives and nothing that comes before them', () => {
    for (const list of Object.values(SPRINT_SETS)) {
      const mixed = list.find(s => s.id === MIXED_SET)!
      expect(mixed.skills).toEqual(list.filter(s => s.objective).flatMap(s => s.skills))
    }
  })

  it('an address names one, or gets the mixed one', () => {
    expect(sprintSet('P', 'p-counting')?.title).toBe('Counting')
    expect(sprintSet('P', 'fm-rates')?.id).toBe(MIXED_SET)
    expect(sprintSet('P', null)?.id).toBe(MIXED_SET)
    expect(sprintSet('CAS-5', null)).toBeUndefined()
  })
})

describe('the sprint skills', () => {
  it('are each drawn from a concept page of the objective they are under', () => {
    for (const exam of SPRINT_EXAMS) {
      const topics = new Map(syllabusOf(exam).topics.map(t => [t.name, new Set(t.concepts.map(c => c.target.split('/').pop()!.split('#')[0]))]))
      for (const { objective, id, skills } of SPRINT_SETS[exam]!) {
        for (const { concept, id: skill } of skills) {
          if (concept) expect(existsSync(path.join(VAULT, 'Concepts', `${concept}.md`)), concept).toBe(true)
          if (objective) expect(topics.get(objective)!.has(concept!), `${skill}: ${concept} under ${objective}`).toBe(true)
          else if (id === MIXED_SET) expect(concept, skill).not.toBeNull()
        }
      }
    }
  })

  it.each(own)('$id: shows the formula its concept page prints', skill => {
    const { concept, draw } = skill
    const bare = (tex: string) => tex.replace(/\\,|\s/g, '')
    const page = bare(readFileSync(path.join(VAULT, 'Concepts', `${concept}.md`), 'utf8'))
    const rng = createRng(5)
    const formulas = new Set(Array.from({ length: 50 }, () => draw(rng).formula))
    expect([...formulas].sort()).toEqual([...skillFormulas(skill)].sort())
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
