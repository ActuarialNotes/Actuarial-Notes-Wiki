// Corpus test: the exam label ↔ id map must cover the question bank.
//
// The mastery write path keys concept_mastery rows by EXAM_LABEL_TO_ID[q.exam]
// and skips the question outright when the label has no id. A bank label that
// is missing here therefore doesn't fail loudly — quizzes on that exam just
// never level a concept up (this is exactly what happened to Exam 5 and
// MAS-II), so the bank itself is the fixture.

import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { EXAM_ID_TO_LABEL, EXAM_LABEL_TO_ID, RESETTABLE_EXAMS, bankLabelFor, labelsForExamId, questionExamLabel } from './examIds'
import { syllabusForBank } from './practiceExam'
import { parseExamMetadata, wikiExamIdToProgressKey } from './wikiParser'
import { isSyllabusPage } from './wikiParser'

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const QUESTIONS_DIR = path.join(REPO_ROOT, 'questions')

/** Every distinct `exam:` value in questions/<exam-id>/*.md. */
function bankExamLabels(): string[] {
  const labels = new Set<string>()
  for (const dir of readdirSync(QUESTIONS_DIR, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue
    for (const file of readdirSync(path.join(QUESTIONS_DIR, dir.name))) {
      if (!file.endsWith('.md')) continue
      const body = readFileSync(path.join(QUESTIONS_DIR, dir.name, file), 'utf-8')
      const match = /^exam:\s*"?([^"\n]+?)"?\s*$/m.exec(body)
      if (match) labels.add(match[1])
    }
  }
  return [...labels].sort()
}

describe('EXAM_LABEL_TO_ID', () => {
  const labels = bankExamLabels()

  it('finds exam labels in the question bank', () => {
    expect(labels.length).toBeGreaterThan(0)
  })

  it.each(labels)('maps the bank label %s to an exam id', label => {
    expect(EXAM_LABEL_TO_ID[label]).toBeTruthy()
  })

  it('maps Exam 5 to the CAS-5 progress key', () => {
    // The exam_progress / concept_mastery key, not the wiki exam id ("5-1").
    expect(EXAM_LABEL_TO_ID['Exam 5']).toBe('CAS-5')
  })

  it('round-trips label → id → label, every label of a shared key included', () => {
    for (const [label, id] of Object.entries(EXAM_LABEL_TO_ID)) {
      expect(labelsForExamId(id)).toContain(label)
      expect(labelsForExamId(id)).toContain(EXAM_ID_TO_LABEL[id])
    }
    // The one key two banks share: Exam 6's U.S. and Canadian variants.
    expect(labelsForExamId('CAS-6')).toEqual(['Exam 6I', 'Exam 6U', 'Exam 6C'])
    expect(EXAM_ID_TO_LABEL['CAS-6']).toBe('Exam 6C')
  })

  it('offers every mapped exam as a resettable scope, once', () => {
    expect(RESETTABLE_EXAMS.map(e => e.id).sort()).toEqual(
      [...new Set(Object.values(EXAM_LABEL_TO_ID))].sort(),
    )
  })
})

// Corpus test: the syllabus → bank-label lookup must land on a label the
// question bank actually uses.
//
// `quiz_sessions.exam` and `Question.exam` store the bank's label; the surfaces
// that filter them (the Study Schedule day panel, the exam history, the fading-
// concept review, the today's-plan quiz badge) start from a wiki syllabus. The
// syllabus page's `examTopic` is only its subject line, so comparing against it
// matched nothing on the CAS exams — a day full of Exam 5 quizzes reported
// "No quizzes finished yet today". `questionExamLabel` is the one bridge.
describe('questionExamLabel', () => {
  const examPages = readdirSync(REPO_ROOT)
    .filter(f => isSyllabusPage(f))
    .map(f => ({ file: f, meta: parseExamMetadata(readFileSync(path.join(REPO_ROOT, f), 'utf-8')) }))
    .filter((e): e is { file: string; meta: NonNullable<ReturnType<typeof parseExamMetadata>> } => e.meta !== null)

  const bankLabels = new Set(bankExamLabels())

  it('finds the exam pages in the vault', () => {
    expect(examPages.length).toBeGreaterThan(0)
  })

  // Exam 6T has a syllabus page and no questions, so
  // only the mapped ones can be checked against the bank.
  const bankedPages = examPages.filter(e => bankLabelFor(e.meta))

  it('checks the Exam 6C, 6U and 6I pages, each against its own bank, and not 6T', () => {
    const ids = bankedPages.map(e => e.meta.examId)
    expect(ids).toContain('6C')
    expect(ids).toContain('6U')
    expect(ids).toContain('6I')
    expect(ids).not.toContain('6T')
    expect(wikiExamIdToProgressKey('6U')).toBe(wikiExamIdToProgressKey('6C'))
  })

  it.each(bankedPages.map(e => [e.file, e.meta] as const))(
    '%s resolves to a label the question bank uses',
    (_file, meta) => {
      expect(bankLabels.has(questionExamLabel(meta))).toBe(true)
    },
  )

  it('uses the bank label, not the syllabus subject line, for the CAS exams', () => {
    expect(questionExamLabel({ examId: '5', examTopic: 'Basic Techniques for Ratemaking and Estimating Claim Liabilities' }))
      .toBe('Exam 5')
    expect(questionExamLabel({ examId: 'MAS-I', examTopic: 'Modern Actuarial Statistics I' }))
      .toBe('Exam MAS-I')
  })

  it('keeps the SOA exams on their subject-line labels', () => {
    expect(questionExamLabel({ examId: 'P-1', examTopic: 'Probability' })).toBe('Probability')
    expect(questionExamLabel({ examId: 'FM-2', examTopic: 'Financial Mathematics' })).toBe('Financial Mathematics')
  })

  it('binds Exams 6C, 6U and 6I, which share CAS-6, each to its own bank, and leaves 6T unbound', () => {
    expect(questionExamLabel({ examId: '6C', examTopic: 'Regulation and Financial Reporting (Canada)' }))
      .toBe('Exam 6C')
    expect(questionExamLabel({ examId: '6U', examTopic: 'Regulation and Financial Reporting (United States)' }))
      .toBe('Exam 6U')
    expect(EXAM_ID_TO_LABEL['CAS-6']).toBe('Exam 6C')
    expect(EXAM_LABEL_TO_ID['Exam 6U']).toBe('CAS-6')
    expect(bankLabelFor({ examId: '6I' })).toBe('Exam 6I')
    expect(bankLabelFor({ examId: '6T' })).toBeUndefined()
  })

  it('falls back to the syllabus topic for an exam with no question bank', () => {
    expect(questionExamLabel({ examId: '6T', examTopic: 'Regulation and Financial Reporting (International)' }))
      .toBe('Regulation and Financial Reporting (International)')
  })
})

describe('an exam’s name and its bank', () => {
  // The syllabus carries the name a reader sees, which for these isn't the bank's label.
  const syllabi = ['ACIA-CAPSTONE|ACIA Capstone Exam', 'DISC-DA|Data and Analytics', 'P-1|Probability']
    .map(current => ({ ...parseExamMetadata(`<div data-current="${current}">`)!, topics: [], resources: [] }))

  it('names the Capstone and a DISC as their pages do', () => {
    expect(syllabi.map(s => s.examLabel)).toEqual(['ACIA Capstone Exam', 'DISC-DA', 'Exam P'])
  })

  it('still finds each syllabus by its bank label', () => {
    expect(syllabusForBank(syllabi, 'Exam ACIA-CAPSTONE')?.examId).toBe('ACIA-CAPSTONE')
    expect(syllabusForBank(syllabi, 'Exam DISC-DA')?.examId).toBe('DISC-DA')
    expect(syllabusForBank(syllabi, 'Probability')?.examId).toBe('P-1')
  })
})
