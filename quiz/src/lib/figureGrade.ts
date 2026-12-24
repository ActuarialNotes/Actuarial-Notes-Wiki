/**
 * Grading a figures brief (an Exam P, FM or MAS-I project, `docs/pcpa-project.md`): each
 * figure the candidate delivers, against the value the attempt's data gives
 * (`lib/examPData.ts`, `lib/examFMData.ts`).
 *
 * A figure is **correct** within its tolerance (relative, wide enough for a
 * figure rounded to three significant figures), **close** within five times
 * that, and otherwise wrong. A wrong figure that matches one of the case's
 * traps (the figure a planted problem gives when it is missed) says which
 * problem: that is the margin note a grader would write. A figure the scope
 * lets a candidate reach another way has that value in `accepted`, and either
 * is right.
 *
 * The grade is worked out once, when the project is delivered, and kept on the
 * attempt (`gradeFigures`): a later fix to a brief or its generator never
 * changes a result someone has already been given.
 *
 * Pure and tested.
 */

import type { FigureUnit } from '@/data/pcpaProjects'
import type { FigureTruth } from './examPData'
import type { GeneratedCase, PlantedIssue } from './pcpaData'

export type FigureMark = 'correct' | 'partial' | 'incorrect' | 'unanswered'

/** How far past the tolerance a figure is still "close". */
export const CLOSE_FACTOR = 5

/**
 * A figure as typed: `$1,234.50`, `0.247`, `24.7%`, `5.256 years`. A
 * probability typed as a percentage without the sign (24.7) is read as one,
 * since no probability is over 1; so is a rate (5.812 is 5.812%), since no
 * rate the briefs ask for is over 100%. Under 1 the two readings can't be told
 * apart (0.52 is 52%, 0.52% is not), which is why the form says how it read
 * the figure (`readAs`). Null when what was typed isn't a figure of this unit:
 * no number, a percent sign on dollars, a chance over 100%, a negative.
 */
export function parseFigure(input: string, unit: FigureUnit): number | null {
  let text = input.trim().replace(/[$,\s]/g, '')
  if (unit === 'years') text = text.replace(/(years?|yrs?)$/i, '')
  const share = unit === 'probability' || unit === 'rate'
  const percent = text.endsWith('%')
  if (percent) text = text.slice(0, -1)
  if (!/^-?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(text) || (percent && !share)) return null
  const value = Number(text)
  if (!Number.isFinite(value) || value < 0) return null
  if (!share) return value
  const read = percent || value > 1 ? value / 100 : value
  return read > 1 ? null : read
}

/** What the form says under a figure's field: how it was read, or what it takes. Null while it is empty. */
export function readAs(input: string, unit: FigureUnit): { ok: boolean; text: string } | null {
  if (!input.trim()) return null
  const value = parseFigure(input, unit)
  if (value === null) return { ok: false, text: EXPECTS[unit] }
  if (unit === 'probability') return { ok: true, text: `Reads as ${percentText(value)}` }
  return { ok: true, text: `Reads as ${formatFigure(value, unit)}` }
}

const EXPECTS: Record<FigureUnit, string> = {
  probability: 'Enter a probability from 0 to 1, or a percentage with its % sign.',
  dollars: 'Enter an amount in dollars.',
  rate: 'Enter a rate as a percentage, like 5.812%.',
  years: 'Enter a number of years.',
  number: 'Enter a number.',
}

/** A share as a percentage, to at least three significant figures: 24.7%, 0.455%. */
function percentText(value: number): string {
  const p = 100 * value
  return `${p >= 10 || p === 0 ? p.toFixed(1) : p.toPrecision(3)}%`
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
  if ([truth.value, ...(truth.accepted ?? [])].some(v => within(value, v, figure.tolerance))) return { mark: 'correct', value }
  const trap = truth.traps.find(t => within(value, t.value, figure.tolerance) && !within(t.value, truth.value, figure.tolerance))
  if (trap) return { mark: 'incorrect', value, trap: trap.issue }
  return { mark: within(value, truth.value, figure.tolerance * CLOSE_FACTOR) ? 'partial' : 'incorrect', value }
}

/** The figure as the results print it: `0.247`, `$1,234.56`, `5.812%`, `5.256 years`, `1.608`, `162`. */
export function formatFigure(value: number, unit: FigureUnit): string {
  if (unit === 'dollars') return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  if (unit === 'rate') return `${(100 * value).toFixed(3)}%`
  if (unit === 'years') return `${value.toFixed(3)} years`
  if (unit === 'number') return Number.isInteger(value) ? value.toLocaleString('en-US') : value.toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 })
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

/** One figure as it was graded, with everything the results print about it. */
export interface GradedFigure {
  id: string
  /** What was typed. */
  given: string
  value: number | null
  truth: number
  /** What the model behind the data gives. */
  model: number
  mark: FigureMark
  /** The planted problems a wrong figure matches, by title. */
  missed: string[]
}

/** A delivered figures project, graded: kept on the attempt from the moment it is delivered. */
export interface FiguresGrade {
  figures: GradedFigure[]
  issues: PlantedIssue[]
  facts: { label: string; value: string }[]
  /** A strong answer's points as they stood at delivery, which the note is checked against. */
  points?: string[]
}

export function gradeFigures(
  answers: Record<string, string>,
  generated: Pick<GeneratedCase, 'figures' | 'issues' | 'facts'>,
  questions: readonly { id: string; figure?: { unit: FigureUnit; tolerance: number } }[],
): FiguresGrade {
  const title = (id: string) => generated.issues.find(i => i.id === id)?.title ?? id
  return {
    figures: questions.flatMap(q => {
      const truth = generated.figures?.[q.id]
      if (!truth || !q.figure) return []
      const g = gradeFigure(answers[q.id], truth, q.figure)
      return [{
        id: q.id,
        given: answers[q.id] ?? '',
        value: g.value,
        truth: truth.value,
        model: truth.model,
        mark: g.mark,
        missed: g.trap ? trapIssues(g.trap).map(title) : [],
      }]
    }),
    issues: generated.issues,
    facts: generated.facts,
  }
}

/** A saved grade, or undefined for one that can't be read. */
export function savedGrade(raw: unknown): FiguresGrade | undefined {
  const g = raw as FiguresGrade | null | undefined
  if (!g || typeof g !== 'object' || !Array.isArray(g.figures) || !Array.isArray(g.issues) || !Array.isArray(g.facts)) return undefined
  return g.figures.every(f => f && typeof f.id === 'string' && typeof f.truth === 'number' && Array.isArray(f.missed)) ? g : undefined
}

/** "2 of 3 right", with the close ones named: "2 of 3 right, 1 close". */
export function scoreLine(marks: readonly { mark: FigureMark }[]): string {
  const right = marks.filter(m => m.mark === 'correct').length
  const close = marks.filter(m => m.mark === 'partial').length
  return `${right} of ${marks.length} right${close ? `, ${close} close` : ''}`
}
