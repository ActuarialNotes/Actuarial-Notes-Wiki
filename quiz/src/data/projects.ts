/**
 * The **Projects** tab's catalogue: every exam the app has projects for, and
 * the briefs it offers for each (`docs/pcpa-project.md`).
 *
 * A project is its own kind of study — a business problem, a data set and a
 * deadline, not a bank of questions — and an exam with a project appears here
 * as one group of brief cards, in ladder order. Two kinds so far
 * (`ProjectKind`): PCPA, which is sat as a project, has *model* briefs, with
 * the rules the CAS publishes transcribed with their source; Exams P and FM,
 * which are sat as papers, have *figures* briefs written for the app, with no
 * published rules to follow and so no `source`. Every case is invented and says so.
 */

import {
  APPENDIX_LIMIT,
  CONTENT_OUTLINE_URL,
  ESTIMATED_HOURS,
  PROJECT_CASES,
  WINDOW_DAYS,
  WORD_LIMIT,
  type ProjectCase,
} from './pcpaProjects'
import { EXAM_P_CASES } from './examPProjects'
import { EXAM_FM_CASES } from './examFMProjects'
import { MAS_I_CASES } from './masIProjects'
import { nextRealWindow } from '@/lib/pcpaAttempt'

export interface ProjectProgramme {
  id: string
  /** The `exam_progress` / track key — what the group's logo is drawn from. */
  examKey: string
  body: 'SOA' | 'CAS'
  /** The exam's short name, as the track headings print it. */
  label: string
  name: string
  /** The vault's exam page, which the group's heading opens. */
  examPage: string
  /** The published rules a candidate works to, one short phrase each. */
  facts: string[]
  /** The same rules as label and value, for the programme's popup. */
  rules: { label: string; value: string }[]
  /**
   * Where the facts come from. Absent for a programme the app wrote itself
   * (Exams P and FM are sat as papers, so their projects follow no published rules).
   */
  source?: { label: string; url: string }
  /** The next real window, when the examining body publishes a calendar. */
  nextWindow?: (now: Date) => { opens: Date; closes: Date; registrationDeadline: Date }
  briefs: ProjectCase[]
}

export const PROJECT_PROGRAMMES: ProjectProgramme[] = [
  {
    id: 'exam-p',
    examKey: 'P',
    body: 'SOA',
    label: 'Exam P',
    name: 'Probability',
    examPage: 'Exam P-1 (SOA)',
    facts: ['3 figures and a note', 'About 2 hours', 'R, Python or a spreadsheet'],
    rules: [
      { label: 'Deliver', value: '3 figures and a short note' },
      { label: 'Time', value: 'About 2 hours' },
      { label: 'Work in', value: 'R, Python or a spreadsheet' },
      { label: 'Graded', value: 'Each figure against the answer from the data' },
    ],
    briefs: EXAM_P_CASES,
  },
  {
    id: 'exam-fm',
    examKey: 'FM',
    body: 'SOA',
    label: 'Exam FM',
    name: 'Financial Mathematics',
    examPage: 'Exam FM-2 (SOA)',
    facts: ['3 figures and a note', 'About 2 hours', 'R, Python or a spreadsheet'],
    rules: [
      { label: 'Deliver', value: '3 figures and a short note' },
      { label: 'Time', value: 'About 2 hours' },
      { label: 'Work in', value: 'R, Python or a spreadsheet' },
      { label: 'Graded', value: 'Each figure against the answer from the files' },
    ],
    briefs: EXAM_FM_CASES,
  },
  {
    id: 'mas-i',
    examKey: 'MAS-I',
    body: 'CAS',
    label: 'MAS-I',
    name: 'Modern Actuarial Statistics I',
    examPage: 'Exam MAS-I (CAS)',
    facts: ['3 figures and a note', 'About 4 hours', 'R, Python or a spreadsheet'],
    rules: [
      { label: 'Deliver', value: '3 figures and a short note' },
      { label: 'Time', value: 'About 4 hours' },
      { label: 'Work in', value: 'R, Python or a spreadsheet' },
      { label: 'Graded', value: 'Each figure against the answer from the data' },
    ],
    briefs: MAS_I_CASES,
  },
  {
    id: 'pcpa',
    examKey: 'CAS-PCPA',
    body: 'CAS',
    label: 'PCPA',
    name: 'Property & Casualty Predictive Analytics',
    examPage: 'Exam PCPA (CAS)',
    facts: [
      `${WINDOW_DAYS}-day window`,
      `≤ ${WORD_LIMIT.toLocaleString('en-US')} words`,
      `≤ ${APPENDIX_LIMIT} appendices`,
      `About ${ESTIMATED_HOURS} hours`,
    ],
    rules: [
      { label: 'Window', value: `${WINDOW_DAYS} days` },
      { label: 'Time', value: `About ${ESTIMATED_HOURS} hours` },
      { label: 'Report', value: `${WORD_LIMIT.toLocaleString('en-US')} words at most` },
      { label: 'Appendices', value: `${APPENDIX_LIMIT} at most` },
    ],
    source: { label: 'CAS PCPA Content Outline (v.8)', url: CONTENT_OUTLINE_URL },
    nextWindow: nextRealWindow,
    briefs: PROJECT_CASES,
  },
]

/** The programme a brief belongs to. */
export function programmeOf(caseId: string): ProjectProgramme | undefined {
  return PROJECT_PROGRAMMES.find(p => p.briefs.some(b => b.id === caseId))
}
