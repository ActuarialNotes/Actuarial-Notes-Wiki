/**
 * Grading a figures brief (an Exam P or FM project, `docs/pcpa-project.md`): each
 * figure the candidate hands back, against the value the attempt's data gives
 * (`lib/examPData.ts`, `lib/examFMData.ts`).
 *
 * A figure is **correct** within its tolerance (relative, wide enough for a
 * figure rounded to three significant figures), **close** within five times
 * that, and otherwise wrong. A wrong figure that matches one of the case's
 * traps (the figure a planted problem gives when it is missed) says which
 * problem: that is the margin note a grader would write.
 *
 * Pure and tested.
 */

import type { FigureUnit } from '@/data/pcpaProjects'
import type { FigureTruth } from './examPData'

export type FigureMark = 'correct' | 'partial' | 'incorrect' | 'unanswered'

/** How far past the tolerance a figure is still "close". */
export const CLOSE_FACTOR = 5

/**
 * A figure as typed: `$1,234.50`, `0.247`, `24.7%`. A probability typed as a
 * percentage without the sign (24.7) is read as one, since no probability is
 * over 1; so is a rate (5.812 is 5.812%), since no rate the briefs ask for is
 * over 100%. Null when nothing that reads as a number was typed.
 */
export function parseFigure(input: string, unit: FigureUnit): number | null {
  const text = input.trim().replace(/[$,\s]/g, '')
  if (!text) return null
  const percent = text.endsWith('%')
  const value = Number(percent ? text.slice(0, -1) : text)
  if (!Number.isFinite(value)) return null
  if ((unit === 'probability' || unit === 'rate') && (percent || (value > 1 && value <= 100))) return value / 100
  return value
}

/** Whether `value` is within `tolerance` of `target`, relative to the target. */
export function within(value: number, target: number, tolerance: number): boolean {
  if (target === 0) return Math.abs(value) <= tolerance
  return Math.abs(value - target) <= tolerance * Math.abs(target)
}

export interface FigureGrade {
  mark: FigureMark
  /** The figure as read, or null when none was given. */
  value: number | null
  /** The planted problem a wrong figure matches, by the issue's id: `duplicates`, or `duplicates+open-reviews`. */
  trap?: string
}

export function gradeFigure(input: string | undefined, truth: FigureTruth, figure: { unit: FigureUnit; tolerance: number }): FigureGrade {
  const value = parseFigure(input ?? '', figure.unit)
  if (value === null) return { mark: 'unanswered', value: null }
  if (within(value, truth.value, figure.tolerance)) return { mark: 'correct', value }
  const trap = truth.traps.find(t => within(value, t.value, figure.tolerance) && !within(t.value, truth.value, figure.tolerance))
  if (trap) return { mark: 'incorrect', value, trap: trap.issue }
  return { mark: within(value, truth.value, figure.tolerance * CLOSE_FACTOR) ? 'partial' : 'incorrect', value }
}

/** The figure as the results print it: `0.247`, `$1,234.56`, `5.812%`, `5.256 years`. */
export function formatFigure(value: number, unit: FigureUnit): string {
  if (unit === 'dollars') return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  if (unit === 'rate') return `${(100 * value).toFixed(3)}%`
  if (unit === 'years') return `${value.toFixed(3)} years`
  return value < 0.01 ? value.toPrecision(3) : value.toFixed(value < 0.1 ? 4 : 3)
}

/** The issues a trap names, one or two of them. */
export function trapIssues(trap: string): string[] {
  return trap.split('+')
}

/** How many figures were right, out of how many: what the results' headline says. */
export function figureScore(grades: readonly FigureGrade[]): { correct: number; close: number; total: number } {
  return {
    correct: grades.filter(g => g.mark === 'correct').length,
    close: grades.filter(g => g.mark === 'partial').length,
    total: grades.length,
  }
}

/** How far a figures brief's answers are: what the Deliver tab, the Work view's bar and the foot say. */
export function figuresProgress(attempt: { answers: Record<string, string> }, projectCase: { questions: readonly { id: string; figure?: { unit: FigureUnit } }[] }) {
  const figures = projectCase.questions.filter(q => q.figure)
  const filled = figures.filter(q => parseFigure(attempt.answers[q.id] ?? '', q.figure!.unit) !== null).length
  const noteWords = (attempt.answers.note ?? '').trim().split(/\s+/).filter(Boolean).length
  return { total: figures.length, filled, noteWords, ready: filled === figures.length && noteWords > 0 }
}
