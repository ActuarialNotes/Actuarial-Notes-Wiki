import { describe, it, expect } from 'vitest'
import { DEFAULT_SHEET_RULES, isBlockedFunctionKey, parseSheetRules, sheetRulesFromStored, storedWithSheetRules } from './sheetRules'
import { SPREADSHEET_PROFILES, spreadsheetProfileFor } from '../data/examSpreadsheets'
import { EXAM_LABEL_TO_ID } from './examIds'

describe('sheet rules', () => {
  it('defaults to Warn for a quiz and Enforce for a practice exam', () => {
    expect(DEFAULT_SHEET_RULES).toEqual({ 'quiz': 'warn', 'mock-exam': 'enforce' })
    expect(sheetRulesFromStored(null, 'quiz')).toBe('warn')
    expect(sheetRulesFromStored('not json', 'mock-exam')).toBe('enforce')
  })

  it('remembers each mode on its own', () => {
    const raw = storedWithSheetRules(null, 'quiz', 'off')
    expect(sheetRulesFromStored(raw, 'quiz')).toBe('off')
    expect(sheetRulesFromStored(raw, 'mock-exam')).toBe('enforce')
    expect(sheetRulesFromStored(JSON.stringify({ quiz: 'loud' }), 'quiz')).toBe('warn')
  })

  it('narrows an untrusted value', () => {
    expect(parseSheetRules('enforce')).toBe('enforce')
    expect(parseSheetRules('Enforce')).toBeNull()
  })

  it('swallows the keys each exam-day spreadsheet disables', () => {
    const pearson = spreadsheetProfileFor('CAS-5')!.blockedKeys
    expect(isBlockedFunctionKey('F2', pearson)).toBe(true)
    expect(isBlockedFunctionKey('F4', pearson)).toBe(true)
    expect(isBlockedFunctionKey('F10', pearson)).toBe(true)
    expect(isBlockedFunctionKey('F11', pearson)).toBe(false)
    expect(isBlockedFunctionKey('F', pearson)).toBe(false)
    // Excel at Prometric: F2 (edit) and F4 (anchor) work; F1, F3 and F11 don't.
    const excel = spreadsheetProfileFor('ALTAM')!.blockedKeys
    expect(isBlockedFunctionKey('F2', excel)).toBe(false)
    expect(isBlockedFunctionKey('F4', excel)).toBe(false)
    expect(isBlockedFunctionKey('F3', excel)).toBe(true)
    expect(isBlockedFunctionKey('F11', excel)).toBe(true)
  })
})

describe('spreadsheet profiles', () => {
  it('names only real exams, each in one profile', () => {
    const keys = new Set(Object.values(EXAM_LABEL_TO_ID))
    const seen = new Set<string>()
    for (const profile of SPREADSHEET_PROFILES) {
      for (const exam of profile.exams) {
        expect(keys.has(exam), exam).toBe(true)
        expect(seen.has(exam), exam).toBe(false)
        seen.add(exam)
      }
    }
  })

  it('gives the CAS exams at Pearson VUE and ALTAM and ASTAM at Prometric their spreadsheets, and no one else', () => {
    expect(spreadsheetProfileFor('CAS-5')?.id).toBe('pearson-vue')
    expect(spreadsheetProfileFor('MAS-I')?.id).toBe('pearson-vue')
    expect(spreadsheetProfileFor('ALTAM')?.id).toBe('prometric-excel')
    expect(spreadsheetProfileFor('ASTAM')?.id).toBe('prometric-excel')
    expect(spreadsheetProfileFor('P')).toBeNull()
    expect(spreadsheetProfileFor('FM')).toBeNull()
    expect(spreadsheetProfileFor('CAS-DA')).toBeNull()
    expect(spreadsheetProfileFor(undefined)).toBeNull()
  })

  it('cites a source and a date for every rule', () => {
    for (const profile of SPREADSHEET_PROFILES) {
      expect(profile.facts.length).toBeGreaterThan(0)
      for (const fact of profile.facts) {
        expect(fact.source).toMatch(/^https:\/\//)
        expect(fact.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      }
    }
  })
})
