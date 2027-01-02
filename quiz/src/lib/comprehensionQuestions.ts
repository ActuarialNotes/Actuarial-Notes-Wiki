// The Comprehension Check: three short questions that check the reader
// understood a concept's page (`comprehension-questions/<exam-id>/<id>.md`,
// written by the concept-comprehension-questions skill). They are in the
// question bank's file format and outside the bank: no quiz draws one, and an
// answer moves no level. Getting all three right marks the page read
// (`hooks/useReadConcepts.ts`).
//
// This module is the check as data: loading a concept's questions, and where
// the reader stands in a check. A missed question comes round again after the
// others until it is answered right, so a check always ends with the page read.

import type { Question } from './parser'
import { hasCriticalFinding } from './verification'

/** A question of a check, and the vault file it is written in, for its fact-check record. */
export type CheckQuestion = Question & { path: string }

/**
 * A concept's questions, in id order (what it is, how it works, what it is not).
 * One with an open critical finding is left out, as it is from a quiz.
 */
export async function loadComprehensionQuestions(concept: string): Promise<CheckQuestion[]> {
  const key = concept.toLowerCase()
  const { index, loaders } = await import('virtual:comprehension-questions')
  const folder = index[key]
  const load = folder ? loaders[folder] : undefined
  if (!load) return []
  const [{ default: files }, { parseQuestion }] = await Promise.all([load(), import('./questionParser')])
  return (files[key] ?? [])
    .map(raw => parseQuestion(raw))
    .filter((q): q is Question => q !== null && q.type === 'multiple-choice' && q.options.length > 1 && !hasCriticalFinding(q.verification))
    .map(q => ({ ...q, path: `comprehension-questions/${folder}/${q.id}.md` }))
    .sort((a, b) => a.id.localeCompare(b.id))
}

/** Whether a concept has a check, without downloading its questions. */
export async function hasComprehensionQuestions(concept: string): Promise<boolean> {
  const { index } = await import('virtual:comprehension-questions')
  return concept.toLowerCase() in index
}

/** A check in progress. */
export interface CheckState {
  /** The ids still to be answered right, the one on screen first. */
  queue: string[]
  /** The answer just given to the question on screen, until the reader moves on. */
  picked: string | null
  /** Ids answered right. */
  right: string[]
  /** Ids answered wrong at least once. */
  missed: string[]
}

export function startCheck(questions: readonly Pick<Question, 'id'>[]): CheckState {
  return { queue: questions.map(q => q.id), picked: null, right: [], missed: [] }
}

/** The reader answers the question on screen. */
export function answerCheck(state: CheckState, question: Pick<Question, 'id' | 'answer'>, letter: string): CheckState {
  if (state.picked !== null || state.queue[0] !== question.id) return state
  const correct = letter === question.answer
  return {
    ...state,
    picked: letter,
    right: correct ? [...state.right, question.id] : state.right,
    missed: correct || state.missed.includes(question.id) ? state.missed : [...state.missed, question.id],
  }
}

/** On from the answered question: a right one leaves the check, a missed one goes to the back. */
export function advanceCheck(state: CheckState): CheckState {
  if (state.picked === null) return state
  const [current, ...rest] = state.queue
  const queue = state.right.includes(current) ? rest : [...rest, current]
  return { ...state, queue, picked: null }
}

/** Every question answered right, and the reader has moved on from the last. */
export function checkDone(state: CheckState): boolean {
  return state.queue.length === 0
}

/** The answer on screen is the last one the check needs. */
export function isLastAnswer(state: CheckState): boolean {
  return state.picked !== null && state.queue.length === 1 && state.right.includes(state.queue[0])
}
