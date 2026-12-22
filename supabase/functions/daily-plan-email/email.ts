// The daily study plan email's words (docs/communications.md §5.4), drawn by
// the shared template. Pure: quiz/src/lib/emailTemplate.test.ts runs it.

import { renderEmail, type EmailBlock, type EmailLink, type RenderedEmail } from '../_shared/emailTemplate.ts'

export const MAX_EMAIL_CONCEPTS = 12

/** Where the plan stands, from the cached plan. */
export interface Pacing {
  status: string | undefined
  day: number | null
  total: number | null
  /** Days until the ready date; null when there is none ahead. */
  daysToReady: number | null
}

export interface ExamSection {
  examId: string
  label: string
  concepts: string[]
  reviewConcepts: string[]
  pacing: Pacing
  catchUp: boolean
  /** Today's episode, when any of today's concepts is recorded. */
  episode: { minutes: string; concepts: number } | null
  /** Today's quiz on this exam's concepts, when it has a question bank. */
  quizUrl: string | null
}

export interface DailyEmailLinks {
  /** Today, for a plan with no quiz behind it. */
  session: string
  /** Where the Daily email is changed or turned off. */
  settings: string
  episode: (examId: string) => string
}

/** "Today's Exam 5 Study Plan is ready", or both exams' when there are two. */
export function dailySubject(sections: ExamSection[]): string {
  const labels = sections.map(s => s.label)
  if (labels.length === 1) return `Today's ${labels[0]} Study Plan is ready`
  if (labels.length === 2) return `Today's ${labels[0]} and ${labels[1]} Study Plans are ready`
  return `Your ${labels.length} Study Plans for today are ready`
}

const PACE: Record<string, string> = {
  on_track: 'on track',
  ahead: 'ahead of schedule',
  behind: 'behind schedule',
}

/** Where the reader is in the plan, said to them: "You're on day 12 of 54 and on track. …" */
export function pacingSentence({ status, day, total, daysToReady }: Pacing): string {
  if (status === 'review_mode') return 'You have every concept at Level 3, so today is for review.'
  if (status === 'target_passed') return "You're past your ready date, so your plan is now paced to your exam date."
  const pace = PACE[status ?? '']
  const where = day && total ? `on day ${day} of ${total}` : ''
  const parts: string[] = []
  if (where || pace) parts.push(`You're ${[where, pace].filter(Boolean).join(' and ')}.`)
  if (daysToReady === 0) parts.push('Today is your ready date.')
  else if (daysToReady === 1) parts.push('Your ready date is tomorrow.')
  else if (daysToReady !== null && daysToReady > 1) parts.push(`You have ${daysToReady} days until your ready date.`)
  return parts.join(' ')
}

function conceptList(label: string, concepts: string[]): EmailBlock {
  const extra = concepts.length - MAX_EMAIL_CONCEPTS
  return {
    kind: 'list',
    label,
    items: concepts.slice(0, MAX_EMAIL_CONCEPTS),
    more: extra > 0 ? `and ${extra} more in the app` : undefined,
  }
}

function sectionBlocks(s: ExamSection, links: DailyEmailLinks): EmailBlock[] {
  const blocks: EmailBlock[] = []
  const pacing = pacingSentence(s.pacing)
  if (pacing) blocks.push({ kind: 'text', text: pacing })
  if (s.concepts.length > 0) {
    blocks.push(conceptList(s.pacing.status === 'review_mode' ? "You'll review" : "You'll learn", s.concepts))
    if (s.catchUp) blocks.push({ kind: 'text', text: "We added what you had planned since your last visit." })
  }
  if (s.reviewConcepts.length > 0) blocks.push(conceptList(s.pacing.status === 'review_mode' ? 'Also worth a look' : "You'll review", s.reviewConcepts))
  const buttons: EmailLink[] = []
  if (s.quizUrl) buttons.push({ label: "Start today's quiz", url: s.quizUrl })
  if (s.episode) buttons.push({ label: `Listen to today's plan · ${s.episode.minutes}`, url: links.episode(s.examId) })
  if (buttons.length > 0) blocks.push({ kind: 'buttons', buttons })
  return blocks
}

export function dailyPlanEmail(sections: ExamSection[], today: string, links: DailyEmailLinks): RenderedEmail {
  // One exam is named by the title; several each get a card under their own name.
  const blocks: EmailBlock[] = sections.length === 1
    ? sectionBlocks(sections[0], links)
    : sections.map(s => ({ kind: 'card' as const, title: s.label, blocks: sectionBlocks(s, links) }))
  if (!sections.some(s => s.quizUrl)) {
    blocks.push({ kind: 'buttons', buttons: [{ label: "Open today's session", url: links.session }] })
  }
  return renderEmail({
    title: dailySubject(sections),
    date: today,
    blocks,
    footer: ['You turned on the Daily email. You can change the time or turn it off in ', { label: 'Settings', url: links.settings }, '.'],
  })
}
