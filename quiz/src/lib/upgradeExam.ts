/**
 * The Upgrade page, told for the exam in focus.
 *
 * A reader looking at Pro is studying one exam, so the page speaks about that
 * exam: its colour, its own concepts and sections in the pictures, the days
 * left to its date in the lead, and only the benefits that apply to it among
 * the cards (the rest are named once, under "On other exams"). Everything here
 * is read off the exam's syllabus page and the app's own tables; nothing is
 * invented for an exam that doesn't have it. With no exam in focus the page
 * keeps its general wording (`null`).
 */

import { spreadsheetProfileFor } from '../data/examSpreadsheets'
import { bankLabelFor } from './examIds'
import { daysUntil } from './examFocus'
import { hasEstimate, passMarkSittings } from './practiceExamEstimate'
import { parseSectionWeight } from './readiness'
import { hasWrittenFeedback } from './writtenGrades'
import type { UpgradeBenefit } from './upgradeBenefits'
import { wikiExamIdToProgressKey, type WikiExamSyllabus } from './wikiParser'

export interface UpgradeExam {
  /** The exam_progress key, for its colour. */
  key: string
  /** "Exam FAM", "Exam MAS-I", "PCPA". */
  label: string
  /** Its first dozen concepts, in syllabus order. */
  concepts: string[]
  /** Its sections, heaviest first, without their letters. */
  sections: string[]
  /** Its sections in syllabus order, each with its weight (the middle of its range; 1 when unweighted). */
  syllabusSections: { name: string; weight: number }[]
  /** Days to the reader's exam date, or null with no date (or one passed). */
  daysLeft: number | null
  /** The spreadsheet it is sat with, by name, or null. */
  spreadsheet: string | null
  /** The newest sitting whose pass mark the CAS printed, or null when there is no estimate. */
  gradeSitting: string | null
  /** Whether Analytics counts its written answers (the CAS's written papers). */
  writtenFeedback: boolean
  /** Whether it is PCPA, whose project the Projects tab rehearses. */
  isPcpa: boolean
}

/** "A. Ratemaking" → "Ratemaking". */
export function sectionName(name: string): string {
  return name.replace(/^[A-Z0-9]{1,3}[.)]\s+/, '').trim()
}

/**
 * How an exam is named on the page: "Exam FAM", "Exam CP-351"; a requirement
 * that isn't an exam (its page isn't `Exam …`) by its code alone, "DISC-DA".
 */
export function upgradeExamLabel(syllabus: Pick<WikiExamSyllabus, 'examId' | 'fileName'>): string {
  const code = syllabus.examId.replace(/^(P|FM)-\d+$/, '$1')
  if (syllabus.fileName && !/^Exam /.test(syllabus.fileName)) return code
  return `Exam ${code}`
}

export function upgradeExam(
  syllabus: WikiExamSyllabus | null | undefined,
  targetDate: string | null | undefined,
  today: Date,
): UpgradeExam | null {
  if (!syllabus) return null
  const key = wikiExamIdToProgressKey(syllabus.examId)

  const concepts: string[] = []
  for (const topic of syllabus.topics) {
    for (const c of topic.concepts) {
      if (!concepts.includes(c.name)) concepts.push(c.name)
      if (concepts.length >= 12) break
    }
    if (concepts.length >= 12) break
  }

  const syllabusSections = syllabus.topics
    .map((t, i) => ({ name: sectionName(t.name), weight: parseSectionWeight(t.weight), i }))
    .filter(t => t.name)
  const sections = [...syllabusSections]
    .sort((a, b) => b.weight - a.weight || a.i - b.i)
    .map(t => t.name)

  const days = targetDate ? daysUntil(targetDate, today) : null
  const bank = bankLabelFor(syllabus)
  const newest = bank && hasEstimate(bank) ? passMarkSittings(bank)[0] : undefined

  return {
    key,
    label: upgradeExamLabel(syllabus),
    concepts,
    sections,
    syllabusSections: syllabusSections.map(({ name, weight }) => ({ name, weight })),
    daysLeft: days !== null && days > 0 ? days : null,
    spreadsheet: spreadsheetProfileFor(key)?.name ?? null,
    gradeSitting: newest ? `${newest.session} ${newest.year}` : null,
    writtenFeedback: hasWrittenFeedback(bank),
    isPcpa: syllabus.examId === 'PCPA',
  }
}

/** Whether a benefit does anything for a reader of this exam. */
export function benefitApplies(id: UpgradeBenefit, exam: UpgradeExam | null): boolean {
  if (!exam) return true
  if (id === 'spreadsheet') return exam.spreadsheet !== null
  if (id === 'grade') return exam.gradeSitting !== null
  return true
}

/** The benefit the page leads with when the link named none: PCPA's own project. */
export function defaultFocus(exam: UpgradeExam | null): UpgradeBenefit | null {
  return exam?.isPcpa ? 'project' : null
}
