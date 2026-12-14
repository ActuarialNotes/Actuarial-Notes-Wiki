import { describe, expect, it } from 'vitest'
import {
  DEMO_AGES,
  DEMO_EXAMS,
  DEMO_TRIANGLE,
  bornhuetterFerguson,
  buhlmann,
  crossValidation,
  cutoffCosts,
  demoCase,
  demoScenes,
  demoSegment,
  demoSelections,
  demoUltimateFactor,
  experienceMod,
  gammaPoisson,
  loanSchedule,
  multipleState,
  nextDemoStep,
  poissonColumns,
  resultRange,
  returnsOnCapital,
  termInsurance,
} from './projectDemo'
import { PROJECT_LOOP, projectPreview } from './projectPreview'

describe('projectDemo', () => {
  it('goes round the four steps', () => {
    expect(nextDemoStep(0)).toBe(1)
    expect(nextDemoStep(3)).toBe(0)
  })

  it('fills the progress bar up to the step playing', () => {
    expect([0, 1, 2, 3].map(i => demoSegment(i, 2))).toEqual(['done', 'done', 'current', 'todo'])
  })

  it('draws a triangle: each accident year one age shorter than the one before', () => {
    expect(DEMO_TRIANGLE[0].factors).toHaveLength(DEMO_AGES.length)
    DEMO_TRIANGLE.slice(1).forEach((row, i) => {
      expect(row.factors.length).toBe(DEMO_TRIANGLE[i].factors.length - 1)
    })
  })

  it('selects each age’s average, then the tail, and multiplies them to ultimate', () => {
    expect(demoSelections()).toEqual([1.85, 1.22, 1.06, 1.03, 1.02])
    expect(demoUltimateFactor()).toBe(2.51)
  })

  it('keeps Exam 5’s case, and plays it with no exam', () => {
    const c = demoCase('CAS-5')
    expect(c.work.kind === 'table' && c.work.table.formula).toBe('12 to ultimate: =PRODUCT(B6:F6) → 2.51')
    expect(demoCase(null)).toEqual(c)
  })

  it('gives an exam with no case of its own the audit', () => {
    const c = demoCase('FSA-GH101')
    expect(c.brief.file).toBe('loss_ratios.xlsx')
    expect(c.work.kind === 'table' && c.work.table.formula).toBe('=D3/D2 in 2024 → 68.0%, not 86.0%')
  })

  it('has a case of its own for every exam the preview fits a project to', () => {
    for (const exam of ['P', 'FM', 'FAM', 'ALTAM', 'ASTAM', 'SRM', 'PA', 'ATPA', 'MAS-I', 'MAS-II', 'CAS-5', 'CAS-6', 'CAS-7', 'CAS-8', 'CAS-9', 'CAS-DA', 'CAS-RM', 'CAS-IA', 'CAS-APC']) {
      expect(DEMO_EXAMS).toContain(exam)
    }
    const files = DEMO_EXAMS.map(e => demoCase(e).brief.file)
    expect(new Set(files).size).toBe(files.length)
  })

  describe.each([...DEMO_EXAMS, 'FSA-GH101'])('%s', exam => {
    const c = demoCase(exam)

    it('has a picture for every step', () => {
      expect(demoScenes(c)).toHaveLength(PROJECT_LOOP.length)
    })

    it('is worked in the workspaces the preview names for the exam', () => {
      for (const w of c.workspaces) expect(projectPreview(exam).workspaces).toContain(w)
      expect(c.workspaces.length).toBeLessThanOrEqual(3)
    })

    it('fits the picture: at most four rows, a cell for every column, a formula ending in its answer', () => {
      if (c.work.kind === 'notes') {
        expect(c.work.points.length).toBeLessThanOrEqual(4)
        return
      }
      const t = c.work.table
      expect(t.rows.length).toBeLessThanOrEqual(4)
      expect(t.columns.length).toBeLessThanOrEqual(5)
      for (const r of [...t.rows, t.result]) expect(r.cells).toHaveLength(t.columns.length)
      expect(t.formula).toMatch(/→ \S/)
      // A formula over a range sums or multiplies the result row, as drawn.
      const range = t.formula.match(/\(([A-Z]\d+:[A-Z]\d+)\)/)?.[1]
      if (range) expect(range).toBe(resultRange(t))
    })

    it('briefs the facts the work starts from', () => {
      expect(c.brief.context).toMatch(/\.$/)
      expect(c.brief.context.length).toBeLessThanOrEqual(100)
    })

    it('submits a figure with its value and what it means', () => {
      expect(c.submit.value).toMatch(/\S/)
      expect(c.submit.value.length).toBeLessThanOrEqual(18)
      expect(c.submit.conclusion).toMatch(/\.$/)
      expect(c.submit.conclusion.length).toBeLessThanOrEqual(80)
    })

    it('ends with checks, each with its reason, and the examiner’s note', () => {
      expect(c.results.checks.map(k => k.mark)).toEqual(['correct', 'correct', 'partial'])
      for (const k of c.results.checks) {
        expect(k.reason).toMatch(/\S/)
        expect(k.reason).not.toMatch(/\.$/)
        expect(k.reason.length).toBeLessThanOrEqual(44)
      }
      expect(c.results.note).toMatch(/\.$/)
    })
  })

  it('works each exam’s figures out', () => {
    expect(poissonColumns().map(p => +p.toFixed(3))).toEqual([0.135, 0.271, 0.271, 0.18, 0.143])
    const loan = loanSchedule()
    expect(loan.payment).toBeCloseTo(2820.12, 2)
    expect(loan.rows[3].balance).toBeCloseTo(0, 6)
    expect(termInsurance().reduce((a, y) => a + y.cost, 0)).toBeCloseTo(29.55, 6)
    expect(multipleState().reduce((a, y) => a + y.value, 0)).toBeCloseTo(338.54, 6)
    expect(multipleState()[0]).toMatchObject({ healthy: 0.9, sick: 0.07 })
    const b = buhlmann()
    expect(b.z).toBeCloseTo(18 / 19, 6)
    expect(crossValidation().best).toBe(2)
    expect(cutoffCosts()).toEqual({ costs: [17000, 15500, 17000, 20500], best: 1 })
    expect(gammaPoisson().map(y => y.mean.toFixed(2))).toEqual(['0.60', '0.50', '0.71'])
    expect(Math.round(bornhuetterFerguson().unpaid)).toBe(9676 + 9104 + 8314 + 7582 - 25000)
    expect(experienceMod().mod).toBeCloseTo(0.4 * (355 / 390) + 0.6, 6)
    expect(returnsOnCapital().short).toEqual([1])
  })

  it('submits the figure the work arrives at', () => {
    const fm = demoCase('FM')
    expect(fm.brief.context).toBe('$10,000 at 5% annual effective, repaid in 4 level yearly payments.')
    expect(fm.submit).toMatchObject({ value: '2,820.12', conclusion: 'Interest over the 4 years: 1,280.48.' })
    expect(demoCase('CAS-5').submit).toMatchObject({ value: '2.51', conclusion: 'AY 2023 is 40% paid, so 60% is still to come.' })
    expect(demoCase('MAS-I').submit.conclusion).toBe('They claim 82% more often than the base driver.')
    expect(demoCase('CAS-8').submit).toMatchObject({ value: '0.96', conclusion: 'A 4% credit on the manual premium.' })
    expect(demoCase('CAS-9').submit).toMatchObject({ value: 'Home 10.0%', conclusion: 'Auto 13.0% and Comml 14.0% clear it.' })
    expect(demoCase('CAS-IA').submit.value).toBe('$16,500')
    expect(demoCase('FSA-GH101').submit).toMatchObject({ value: '1', conclusion: '2024’s ratio is 68.0%, not 86.0%.' })
  })

  it('names the cells a result row is in', () => {
    expect(resultRange({ rows: [{ label: 'a', cells: [] }], result: { label: 'r', cells: ['1', '2', '3'] } })).toBe('B3:D3')
  })
})
