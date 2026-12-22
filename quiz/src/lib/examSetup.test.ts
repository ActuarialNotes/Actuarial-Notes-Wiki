// The app's own half of the beta bar (docs/content-plan.md §1.1a, part 7).
//
// scripts/publication_readiness.py holds an exam leaving In Development to its
// pages and questions; what it can't read is whether the app is set up to serve
// that exam. An exam missing from any of these tables fails quietly: no row in
// the quiz builder, no timer, a Practice Exam of the wrong shape. The DEFAULT
// track is held in data/tracks.test.ts.

import { describe, expect, it } from 'vitest'
import { readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { QUIZ_EXAMS } from '@/lib/quizBuilder'
import { paceForExam } from '@/lib/quizTiming'
import { PRACTICE_EXAM_TYPES } from '@/lib/practiceExam'
import { bankLabelFor, EXAM_ID_TO_LABEL } from '@/lib/examIds'

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const readJson = <T,>(rel: string): T => JSON.parse(readFileSync(path.join(REPO_ROOT, rel), 'utf-8')) as T

interface Row { page: string; exam_id: string; wiki_id: string; progress_key: string; status: string; bank: string | null }
const { exams } = readJson<{ exams: Row[] }>('scripts/exam_catalog.json')

/** Sat as a project, so there is no paper for a Practice Exam to copy. */
const NO_PAPER = new Set(['PA', 'ATPA'])
/** No time per question or point on file: a quiz on these has no timer rather than an invented one. */
const NO_PACE = new Set(['Exam 6C', 'Exam 7', 'Exam 8', 'Exam 9'])

/** Every exam past development with a bank. One with none has nothing to serve yet, and the beta bar fails it
 * (B3, B5): PCPA, in beta since before the bar, until its bank is written. */
const served = exams
  .filter(e => e.status !== 'development' && e.bank !== null)
  .map(e => ({ ...e, label: bankLabelFor({ examId: e.exam_id }) ?? EXAM_ID_TO_LABEL[e.progress_key] ?? '' }))

describe('an exam past development is set up in the app', () => {
  it.each(served)('$page — has a bank label', e => expect(e.label).not.toBe(''))

  it.each(served)('$page — is in the quiz builder', e => {
    expect(QUIZ_EXAMS.map(q => q.value)).toContain(e.label)
  })

  it.each(served.filter(e => !NO_PAPER.has(e.progress_key)))('$page — has its paper’s formats, and a pace or a note that none is on file', e => {
    expect(paceForExam(e.label) === null).toBe(NO_PACE.has(e.label))
    expect(PRACTICE_EXAM_TYPES[e.label]).toBeDefined()
  })
})
