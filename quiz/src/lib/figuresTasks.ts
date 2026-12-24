/**
 * A figures project's task list (`docs/pcpa-project.md`): what the Tasks view
 * lists and the brief's "up next" row names. It has the shape of a Community
 * Project's tasks, grouped by what they are for, but one person works it, so
 * nothing is ticked by hand: each task is read off the attempt (the brief
 * opened, the notes sorted, a figure filled in, the note written).
 *
 * Pure and tested.
 */

import type { ProjectCase } from '@/data/pcpaProjects'
import type { AttemptView } from './attemptViews'
import { briefRead } from './attemptOverview'
import { senderParts } from './briefWeights'
import { parseFigure } from './figureGrade'
import type { ProjectAttempt } from './pcpaAttempt'
import type { TaskStatus } from './teamProjects'

export interface FiguresTask {
  id: string
  title: string
  status: TaskStatus
  /** A line under the title: how far along it is, or what is wrong. */
  note?: string
  /** What the popup says to do. */
  body: string
  /** The view it is done in. */
  view: AttemptView
  /** The brief's part it is done in, for a task of the brief. */
  section?: 'background'
  /** The concepts it draws on, as page names. */
  concepts: string[]
}

export interface FiguresTaskGroup {
  id: 'read' | 'figures' | 'deliver'
  title: string
  tasks: FiguresTask[]
}

type TaskAttempt = Pick<ProjectAttempt, 'answers' | 'briefReadAt' | 'report' | 'cleanRun' | 'submittedAt'>
type TaskCase = Pick<ProjectCase, 'questions' | 'stakeholders' | 'memo'>

/** The figures that read as figures: the ones Deliver will take. */
export function figuresFilled(attempt: Pick<ProjectAttempt, 'answers'>, brief: Pick<ProjectCase, 'questions'>): { done: number; total: number } {
  const figures = brief.questions.filter(q => q.figure)
  return { done: figures.filter(q => parseFigure(attempt.answers[q.id] ?? '', q.figure!.unit) !== null).length, total: figures.length }
}

export function figuresTasks(attempt: TaskAttempt, brief: TaskCase, sorted: number): FiguresTaskGroup[] {
  const { first } = senderParts(brief.memo.from)
  const delivered = attempt.submittedAt !== null
  const notes = brief.stakeholders.length
  const words = (attempt.answers.note ?? '').trim()
  const state = (done: boolean, started = false): TaskStatus => (done ? 'done' : started ? 'in-progress' : 'not-started')
  const read: FiguresTask[] = [
    {
      id: 'brief', title: 'Read the brief', status: state(delivered || briefRead(attempt)),
      body: `See what ${first} is asking for, the rules for working out the figures, and what is in each file.`, view: 'brief', concepts: [],
    },
  ]
  if (notes > 0) {
    read.push({
      id: 'notes', title: 'Sort the colleagues’ notes', status: state(sorted >= notes, sorted > 0),
      note: sorted > 0 && sorted < notes ? `${sorted} of ${notes} sorted` : undefined,
      body: 'Mark each note Relevant or Doubtful. Not everything your colleagues say is true, and some notes tell you what is wrong with the data.',
      view: 'brief', section: 'background', concepts: [],
    })
  }
  const figures = brief.questions.filter(q => q.figure).map((q): FiguresTask => {
    const typed = (attempt.answers[q.id] ?? '').trim()
    const ok = parseFigure(typed, q.figure!.unit) !== null
    return {
      id: q.id, title: q.prompt, status: state(ok, typed !== ''),
      note: typed && !ok ? 'Check what you typed: it can’t be read as this figure' : undefined,
      body: 'Work it out in Code, then enter it in Deliver.', view: 'submit', concepts: q.concepts ?? [],
    }
  })
  return [
    { id: 'read', title: 'Understand the question', tasks: read },
    { id: 'figures', title: 'Work out the figures', tasks: figures },
    {
      id: 'deliver', title: 'Deliver', tasks: [
        { id: 'note', title: `Write your note to ${first}`, status: state(words !== ''), body: brief.questions.find(q => !q.figure)?.prompt ?? '', view: 'submit', concepts: [] },
        { id: 'deliver', title: `Deliver to ${first}`, status: state(delivered), body: 'You can’t change your figures or note after you deliver. Your results open straight away.', view: 'submit', concepts: [] },
      ],
    },
  ]
}

export function taskTally(tasks: readonly FiguresTask[]): { done: number; total: number } {
  return { done: tasks.filter(t => t.status === 'done').length, total: tasks.length }
}

/** The first task not done, in the order of the work. Null once everything is. */
export function nextFiguresTask(groups: readonly FiguresTaskGroup[]): FiguresTask | null {
  return groups.flatMap(g => g.tasks).find(t => t.status !== 'done') ?? null
}
