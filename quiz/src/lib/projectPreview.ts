/**
 * The **Projects** card's preview for an exam with no project yet
 * (`components/practice/ProjectPreview.tsx`). Projects for every exam are
 * planned, not built (roadmap X13, `docs/exam-projects.md`): until an exam
 * has briefs, Practice's home draws a Projects card marked Coming soon, and
 * this is what its popup says about the project planned for that exam.
 *
 * Each exam is matched to the kind of project the plan fits it to (its §3
 * table), and to the workspaces that kind is worked in (§5). Nothing here
 * is a promise of a date: the popup says what is being built and in what
 * order, and no more.
 */

export type PreviewKind = 'model' | 'engagement' | 'simulation' | 'memo' | 'audit'

export interface ProjectPreview {
  kind: PreviewKind
  /** One line: what the candidate does in this kind of project. */
  task: string
  /** What the result is graded on. */
  graded: string
  /** The workspaces it is planned to be worked in, first the main one. */
  workspaces: string[]
  /** Whether this exam is the one the new projects start with (decision P3). */
  pilot: boolean
}

/** The exam the new projects start with. */
export const PILOT_EXAM = 'CAS-5'

const KIND_BY_EXAM: Record<string, PreviewKind> = {
  P: 'simulation',
  FM: 'engagement',
  FAM: 'engagement',
  ALTAM: 'engagement',
  ASTAM: 'engagement',
  SRM: 'model',
  PA: 'model',
  ATPA: 'model',
  'MAS-I': 'model',
  'MAS-II': 'model',
  'CAS-5': 'engagement',
  'CAS-6': 'memo',
  'CAS-7': 'engagement',
  'CAS-8': 'engagement',
  'CAS-9': 'engagement',
  'CAS-DA': 'memo',
  'CAS-RM': 'memo',
  'CAS-IA': 'memo',
  'CAS-APC': 'memo',
}

const KINDS: Record<PreviewKind, Omit<ProjectPreview, 'kind' | 'pilot'>> = {
  engagement: {
    task: 'Work a case from the data to the figures someone asked for, and show the exhibits behind them.',
    graded: 'Each figure is checked against the true value the data was drawn from, and against your own selections run through the same calculators the app uses.',
    workspaces: ['Spreadsheet', 'R', 'Python'],
  },
  model: {
    task: 'Clean a data set, fit a model and write up what it shows.',
    graded: 'Your model is scored on data it hasn’t seen, and the report on whether it found the problems planted in the data.',
    workspaces: ['R', 'Python', 'Notebook', 'SQL'],
  },
  simulation: {
    task: 'Estimate an answer by simulation, then work it out exactly.',
    graded: 'Your answer is checked against the exact value, and the calculator logs every key so the result can show where a calculation went wrong.',
    workspaces: ['Simulator', 'Calculator'],
  },
  memo: {
    task: 'Advise someone who needs a decision, in a short memo.',
    graded: 'You tick the points your memo makes against the examiners’ list, the way a written answer is checked.',
    workspaces: ['Notebook', 'Inbox'],
  },
  audit: {
    task: 'Find and fix the errors planted in a colleague’s work.',
    graded: 'You are scored on how many of the planted errors you find and fix.',
    workspaces: ['Spreadsheet'],
  },
}

/** Exam 5 and 7 are reserving exams: their cases add the triangle workbench. */
const TRIANGLE_EXAMS = new Set(['CAS-5', 'CAS-7'])

/** What the preview says about the project planned for an exam. */
export function projectPreview(examKey: string): ProjectPreview {
  const kind = KIND_BY_EXAM[examKey] ?? 'audit'
  const base = KINDS[kind]
  const workspaces = TRIANGLE_EXAMS.has(examKey) ? ['Triangle workbench', ...base.workspaces] : base.workspaces
  return { kind, ...base, workspaces, pilot: examKey === PILOT_EXAM }
}

/** The steps every project is played in, as the preview lists them. */
export const PROJECT_LOOP: { title: string; body: string }[] = [
  { title: 'Brief', body: 'A memo from someone who needs an answer, and the data.' },
  { title: 'Work', body: 'In the workspace the case is built for.' },
  { title: 'Submit', body: 'Your figures, selections and a short report.' },
  { title: 'Results', body: 'A check for each deliverable, and the examiner’s notes on what was planted.' },
]
