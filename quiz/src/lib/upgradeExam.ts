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

/**
 * Whether a benefit can be sold to this reader at all. Projects is in Preview
 * (lib/projectsAccess.ts), so the page leaves it out, and ignores a link that
 * asks for it, for everyone who couldn't open it after paying.
 */
export function benefitOpen(id: string | null | undefined, projectsOpen: boolean): boolean {
  return id !== 'project' || projectsOpen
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

/**
 * The page's headline and lead, told for the way the reader came in. A link
 * from the Analytics tile opens on where marks are lost, one from "Pace my
 * plan" on pacing the plan, and so on (`?for=`, lib/upgradeBenefits.ts). The
 * exam's name sits between `before` and `after`, in its colour; with no exam
 * in focus, or one the benefit does nothing for, `exam` is null and the two
 * halves read as one sentence. A link that names nothing leads with the plan.
 */
export interface UpgradeHeadline {
  before: string
  exam: string | null
  after: string
  lead: string
}

export function upgradeHeadline(focus: string | null | undefined, exam: UpgradeExam | null): UpgradeHeadline {
  const named = (before: string, after: string, otherwise: string, applies = true): Pick<UpgradeHeadline, 'before' | 'exam' | 'after'> =>
    exam && applies ? { before, exam: exam.label, after } : { before: otherwise, exam: null, after: '' }

  switch (focus) {
    case 'strategy':
      return {
        ...named('Study the heaviest topics of ', ' first.', 'Study the heaviest topics first.'),
        lead: 'Pro can order your plan by how much of the exam each topic is worth, so the sections that carry the most marks come first.',
      }
    case 'listen':
      return {
        ...named('Listen to your ', ' study plan.', 'Listen to your study plan.'),
        lead: 'Pro reads each day’s concepts aloud as one short episode, with their definitions, key formulas and the trap to watch for.',
      }
    case 'analytics':
      return {
        ...named('See where you’re losing marks on ', '.', 'See where you’re losing marks.'),
        lead: 'Pro shows how often you’re right over 7, 30 or 90 days, your time per question against the exam’s pace, and the marks each syllabus section cost you.',
      }
    case 'history':
      return {
        ...named('Look back at every ', ' quiz you’ve taken.', 'Look back at every quiz you’ve taken.'),
        lead: 'Pro keeps every quiz you finish, with its score and time, and opens any of them on its results again, with what to fix and what levelled up.',
      }
    case 'spreadsheet':
      return {
        ...named('Practice ', ` in ${exam?.spreadsheet === 'Excel' ? 'Excel' : 'the Pearson VUE spreadsheet'}.`, 'Practice in the exam’s spreadsheet.', !!exam?.spreadsheet),
        lead: 'Pro opens a question beside the spreadsheet its exam is sat with, its tables already in.',
      }
    case 'grade':
      return {
        ...named('See your ', ' grade on the CAS’s 0 to 10 scale.', 'See your grade on the CAS’s 0 to 10 scale.', !!exam?.gradeSitting),
        lead: 'Finish a CAS Practice Exam and Pro places your score on the CAS’s 0 to 10 scale, against the pass marks the CAS published.',
      }
    case 'project':
      return {
        ...(exam?.isPcpa
          ? { before: 'Rehearse the ', exam: exam.label, after: ' project.' }
          : named('Use ', ' on a work project.', 'Use your exam on a work project.')),
        lead: exam?.isPcpa
          ? 'Pro gives you a case and a data set, R and Python in the browser, and a report written under a word limit.'
          : 'Pro gives you a brief and its data, R, Python and a spreadsheet in the browser, and a check of each figure you deliver.',
      }
    default:
      return {
        ...named('Pace your ', ' study plan to your exam date.', 'Pace your study plan to your exam date.'),
        lead: exam?.daysLeft
          ? `Pro spreads the syllabus across the ${exam.daysLeft} ${exam.daysLeft === 1 ? 'day' : 'days'} you have left and sets what each day’s session covers.`
          : 'Pro spreads the syllabus across the days you have left and sets what each day’s session covers.',
      }
  }
}
