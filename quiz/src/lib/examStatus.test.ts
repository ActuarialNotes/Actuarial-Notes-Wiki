import { describe, it, expect } from 'vitest'
import { examRowAction, examStatus, isExamBeta, isExamInDevelopment, EXAM_STATUS_LABEL } from './examStatus'
import { wikiExamIdToProgressKey } from './wikiParser'

describe('examStatus', () => {
  it('marks ready only the exams that pass every gate, G8 included', () => {
    expect(EXAM_STATUS_LABEL.ready).toBeNull()
    // Exam P passed all eight again on 2026-12-19, Exam FM on 2026-12-26, MAS-I on 2027-01-02.
    for (const key of ['P', 'FM', 'MAS-I']) {
      expect(examStatus(key)).toBe('ready')
      expect(isExamBeta(key)).toBe(false)
      expect(isExamInDevelopment(key)).toBe(false)
    }
    // The other nine that passed all eight in 2026-10 went back to beta on 2026-12-07 (G4 and G8).
    for (const key of ['FAM', 'SRM', 'CAS-DA', 'CAS-RM', 'CAS-IA', 'CAS-7', 'MAS-II', 'CAS-9', 'CAS-5']) {
      expect(examStatus(key)).toBe('beta')
      expect(isExamBeta(key)).toBe(true)
      expect(isExamInDevelopment(key)).toBe(false)
    }
  })

  it('treats the exams that are usable but unfinished as beta', () => {
    for (const key of [
      'CAS-PCPA', 'CAS-6', 'CAS-8']) {
      expect(examStatus(key)).toBe('beta')
      expect(isExamBeta(key)).toBe(true)
      expect(isExamInDevelopment(key)).toBe(false)
      expect(EXAM_STATUS_LABEL[examStatus(key)]).toBe('Beta')
    }
  })

  it('tells apart the Exam 6 variants that share CAS-6', () => {
    // 6C, 6I and 6U can be studied; 6T is still an outline.
    expect(examStatus('CAS-6', '6C')).toBe('beta')
    expect(examStatus('CAS-6', '6I')).toBe('beta')
    expect(examStatus('CAS-6', '6U')).toBe('beta')
    expect(examStatus('CAS-6', '6T')).toBe('development')
    expect(isExamInDevelopment('CAS-6', '6T')).toBe(true)
    expect(isExamBeta('CAS-6', '6T')).toBe(false)
    // With no page named, the key reads as the variant that can be studied.
    expect(examStatus('CAS-6')).toBe('beta')
    // A variant id only matters on the key it is a variant of.
    expect(examStatus('CAS-8', '6U')).toBe('beta')
  })

  it('matches the progress keys the exam pages resolve to', () => {
    // The vault's file names, cleaned the way WikiHome/WikiExam clean them.
    for (const id of ['F3BNK', 'PC-M1', 'ACIA-M2']) {
      expect(isExamInDevelopment(wikiExamIdToProgressKey(id), id)).toBe(true)
    }
    for (const id of ['P-1', 'MAS-II', 'DISC-DA', 'DISC-RM', 'DISC-IA', '5', 'PCPA', '6C', '6I', '6U', '7', '8', '9', 'F1PC', 'F2PC', 'F3PC', 'F3ILA', 'F2ILA', 'F1ILA', 'F1GB', 'F2GB', 'F3GB', 'F3RET', 'F1RET', 'F2RET', 'F1FIE', 'F2FIE', 'ACIA-CAPSTONE']) {
      expect(isExamInDevelopment(wikiExamIdToProgressKey(id), id)).toBe(false)
    }
  })

  it('falls back to beta for an unknown or missing key', () => {
    expect(examStatus(undefined)).toBe('beta')
    expect(examStatus(null)).toBe('beta')
    expect(examStatus('NOPE')).toBe('beta')
  })
})

describe('examRowAction', () => {
  it('offers Add only from Not Started', () => {
    expect(examRowAction('not_started', true)).toBe('add')
  })

  it('never offers Add for a passed exam', () => {
    // The row is struck through with a green tick: "Add" there read as an
    // invitation to start studying for the exam just ticked off.
    expect(examRowAction('completed', true)).toBe('none')
  })

  it('brings Add back when a passed exam is un-ticked', () => {
    // What the status dot does to a passed exam.
    expect(examRowAction('completed', true)).toBe('none')
    expect(examRowAction('not_started', true)).toBe('add')
  })

  it('offers the exam date while an exam is being studied', () => {
    expect(examRowAction('in_progress', true)).toBe('plan')
  })

  it('offers nothing for an exam there is no material for', () => {
    // In development or not covered yet: the row says so where the button
    // would be, and a study plan over an empty question bank is not a plan.
    for (const status of ['not_started', 'in_progress', 'completed'] as const) {
      expect(examRowAction(status, false)).toBe('none')
    }
  })
})
