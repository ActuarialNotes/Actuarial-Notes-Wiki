// Today's session, built into one quiz, and the record of how it was built
// that the session intro plays before the first question
// (`components/today/SessionIntro.tsx`).
//
// The draw is `lib/sessionDraw.ts` (the misses first, crediting the concepts
// they cover, then the fewest questions that cover the rest, fresh before
// answered right before; a top-up only for a session sized in minutes). This
// module names each question for the intro.
//
// Each question is also marked new (never answered) or seen before — missed
// last time, answered right, or answered today — which is what the intro is
// mostly there to show. A reader whose answers aren't kept (signed out) gets
// no marks: nothing can say a question is new to them.
//
// Nothing here is drawn or timed; the intro reads the plan and animates it, and
// Start hands its `ids` and `steps` to the quiz unchanged, so what the intro
// shows is what is asked.

import type { Question } from './parser'
import { sittingLabel } from './pastExams'
import { questionTitle } from './questionSource'
import {
  drawSessionQuiz,
  type DrawConcept,
  type DrawPick,
  type DrawPoolQuestion,
  type SessionDraw,
  type QuestionHistory,
  type SessionDrawInput,
} from './sessionDraw'

export type { SessionStanding, QuestionHistory } from './sessionDraw'
export interface SessionQuizInput extends SessionDrawInput {
  /** The reader's answers are kept, so a question with none is new to them. */
  tracked?: boolean
}

/**
 * What the reader has done with a question: `new` never answered, `missed`
 * missed last time, `right` answered right last time, `today` answered today;
 * null when the reader's answers aren't kept.
 */
export type QuestionSeen = 'new' | 'missed' | 'right' | 'today' | null

export function questionSeen(
  id: string,
  seenIds: ReadonlySet<string>,
  history: ReadonlyMap<string, QuestionHistory> | undefined,
  tracked: boolean,
): QuestionSeen {
  if (!tracked) return null
  if (seenIds.has(id)) return 'today'
  const h = history?.get(id)
  if (!h) return 'new'
  return h.lastCorrect ? 'right' : 'missed'
}
export type IntroConcept = DrawConcept

export interface IntroQuestion extends DrawPoolQuestion {
  /** "Fall 2015, Question 5". */
  label: string
}

export interface IntroPick extends DrawPick {
  label: string
  seen: QuestionSeen
}

export interface SessionQuizPlan extends Omit<SessionDraw, 'fix' | 'pool' | 'picks'> {
  fix: { id: string; label: string; concept: string | null; covered: number[]; seen: QuestionSeen }[]
  /** Every question on today's concepts, misses left out. */
  pool: IntroQuestion[]
  /** The draw, in the order it was made. */
  picks: IntroPick[]
}

/** "Fall 2015, Question 5", or the question's own name when it was sat on no paper. */
export function questionShortName(q: Pick<Question, 'id' | 'year' | 'session'>): string {
  const title = questionTitle(q)
  return q.year ? `${sittingLabel(q.year, q.session)}, ${title}` : title
}

/** Today's session as one quiz, with the record the intro plays. */
export function planSessionQuiz(input: SessionQuizInput): SessionQuizPlan {
  const draw = drawSessionQuiz(input)
  const byId = new Map(input.questions.map(q => [q.id, q]))
  const label = (id: string) => questionShortName(byId.get(id)!)
  const tracked = input.tracked ?? input.history !== undefined
  const seen = (id: string) => questionSeen(id, input.seenIds, input.history, tracked)
  return {
    ...draw,
    // A miss to fix was missed, whatever the history says about its last answer.
    fix: draw.fix.map(f => ({ ...f, label: label(f.id), seen: tracked ? 'missed' as const : null })),
    pool: draw.pool.map(p => ({ ...p, label: label(p.id) })),
    picks: draw.picks.map(p => ({ ...p, label: label(p.id), seen: seen(p.id) })),
  }
}

/** How many of the session's questions are new to the reader; null when that can't be known. */
export function newQuestionCount(plan: SessionQuizPlan): number | null {
  const all = [...plan.fix.map(f => f.seen), ...plan.picks.map(p => p.seen)]
  if (all.some(s => s === null)) return null
  return all.filter(s => s === 'new').length
}

/**
 * Whether the intro has anything to show: a draw over two or more concepts,
 * covered by the misses or by questions picked for them. A session of misses
 * on none of its concepts, or of one concept, starts at once.
 */
export function hasIntro(plan: SessionQuizPlan): boolean {
  return plan.concepts.length >= 2
    && (plan.picks.some(p => p.phase === 'cover') || plan.fix.some(f => f.covered.length > 0))
}
