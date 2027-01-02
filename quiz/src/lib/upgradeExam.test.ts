import { describe, expect, it } from 'vitest'
import { benefitApplies, benefitOpen, defaultFocus, sectionName, upgradeExam, upgradeExamLabel, upgradeHeadline, type UpgradeHeadline } from './upgradeExam'
import type { WikiExamSyllabus } from './wikiParser'

const TODAY = new Date('2026-11-29T12:00:00')

function syllabus(examId: string, fileName: string, topics: WikiExamSyllabus['topics']): WikiExamSyllabus {
  return { examId, examLabel: `Exam ${examId}`, examTopic: '', topics, resources: [], fileName }
}

const EXAM_5 = syllabus('5', 'Exam 5 (CAS)', [
  { name: 'A. Ratemaking', weight: '45–55%', concepts: [{ name: 'Exposure Base', target: '' }, { name: 'Loss Ratio', target: '' }] },
  { name: 'B. Estimating Claim Liabilities (Reserving)', weight: '46–56%', concepts: [{ name: 'Loss Ratio', target: '' }, { name: 'Chain Ladder', target: '' }] },
])

describe('upgradeExam', () => {
  it('is null with no exam in focus', () => {
    expect(upgradeExam(null, null, TODAY)).toBeNull()
  })

  it('reads a CAS exam: concepts once in syllabus order, sections heaviest first, its spreadsheet and pass mark', () => {
    const exam = upgradeExam(EXAM_5, '2027-01-10', TODAY)!
    expect(exam.key).toBe('CAS-5')
    expect(exam.label).toBe('Exam 5')
    expect(exam.concepts).toEqual(['Exposure Base', 'Loss Ratio', 'Chain Ladder'])
    expect(exam.sections).toEqual(['Estimating Claim Liabilities (Reserving)', 'Ratemaking'])
    expect(exam.daysLeft).toBe(42)
    expect(exam.spreadsheet).toBe('Pearson VUE')
    expect(exam.gradeSitting).toMatch(/^(Spring|Fall) \d{4}$/)
    expect(exam.writtenFeedback).toBe(true)
    expect(exam.isPcpa).toBe(false)
  })

  it('has no days left for a date that has passed', () => {
    expect(upgradeExam(EXAM_5, '2026-11-01', TODAY)!.daysLeft).toBeNull()
  })

  it('keeps the CAS-only benefits off an SOA exam', () => {
    const fam = upgradeExam(syllabus('FAM', 'Exam FAM (SOA)', []), null, TODAY)
    expect(benefitApplies('grade', fam)).toBe(false)
    expect(benefitApplies('spreadsheet', fam)).toBe(false)
    expect(benefitApplies('project', fam)).toBe(true)
    expect(benefitApplies('grade', null)).toBe(true)
  })

  it('sells Projects only to a reader who can open it', () => {
    expect(benefitOpen('project', false)).toBe(false)
    expect(benefitOpen('project', true)).toBe(true)
    expect(benefitOpen('plan', false)).toBe(true)
    expect(benefitOpen(null, false)).toBe(true)
  })

  it('leads PCPA with its project', () => {
    expect(defaultFocus(upgradeExam(syllabus('PCPA', 'Exam PCPA (CAS)', []), null, TODAY))).toBe('project')
    expect(defaultFocus(upgradeExam(EXAM_5, null, TODAY))).toBeNull()
  })
})

describe('names', () => {
  it('drops a section letter', () => {
    expect(sectionName('A. Ratemaking')).toBe('Ratemaking')
    expect(sectionName('Mortality Models')).toBe('Mortality Models')
  })

  it('names an exam, and a requirement by its code', () => {
    expect(upgradeExamLabel({ examId: 'P-1', fileName: 'Exam P-1 (SOA)' })).toBe('Exam P')
    expect(upgradeExamLabel({ examId: 'CP-351', fileName: 'Exam CP-351 (SOA)' })).toBe('Exam CP-351')
    expect(upgradeExamLabel({ examId: 'DISC-DA', fileName: 'DISC-DA (CAS)' })).toBe('DISC-DA')
  })
})

describe('upgradeHeadline', () => {
  const said = (h: UpgradeHeadline) => `${h.before}${h.exam ?? ''}${h.after}`
  const exam5 = upgradeExam(EXAM_5, '2027-01-10', TODAY)
  const fam = upgradeExam(syllabus('FAM', 'Exam FAM (SOA)', []), null, TODAY)

  it('leads with the plan when the link names nothing, or names the plan', () => {
    expect(said(upgradeHeadline(null, exam5))).toBe('Pace your Exam 5 study plan to your exam date.')
    expect(upgradeHeadline('plan', exam5).lead).toMatch(/across the 42 days you have left/)
    expect(said(upgradeHeadline('gems', null))).toBe('Pace your study plan to your exam date.')
  })

  it('opens on where marks are lost from the Quiz Analysis tile', () => {
    const h = upgradeHeadline('analytics', exam5)
    expect(h.exam).toBe('Exam 5')
    expect(said(h)).toBe('See where you’re losing marks on Exam 5.')
    expect(said(upgradeHeadline('analytics', null))).toBe('See where you’re losing marks.')
  })

  it('opens on every quiz from Quiz history', () => {
    expect(said(upgradeHeadline('history', exam5))).toBe('Look back at every Exam 5 quiz you’ve taken.')
    expect(said(upgradeHeadline('history', null))).toBe('Look back at every quiz you’ve taken.')
  })

  it('names the exam only where the benefit does something for it', () => {
    expect(said(upgradeHeadline('spreadsheet', exam5))).toBe('Practice Exam 5 in the Pearson VUE spreadsheet.')
    expect(upgradeHeadline('spreadsheet', fam).exam).toBeNull()
    expect(upgradeHeadline('grade', fam).exam).toBeNull()
    expect(said(upgradeHeadline('project', exam5))).toBe('Use Exam 5 on a work project.')
    expect(said(upgradeHeadline('project', null))).toBe('Use your exam on a work project.')
    expect(upgradeHeadline('project', upgradeExam(syllabus('PCPA', 'Exam PCPA (CAS)', []), null, TODAY)).exam).toBe('Exam PCPA')
  })
})
