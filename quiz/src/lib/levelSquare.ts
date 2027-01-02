/**
 * The level square: a concept's level as a small rounded square in neutral
 * shades (docs/redesign-spec.md §2.2, style guide §13.2).
 *
 *   New        empty, outlined in the line colour
 *   Level 1    the lighter grey
 *   Level 2    the darker grey
 *   Level 3    the text colour, solid
 *   Forgotten  empty, dashed outline in the text colour
 *
 * A concept in today's study plan wears a second outline in the tint, set 2px
 * off the square: the exam in focus's colour on every screen
 * (`components/PlanTint.tsx`), or the page's own exam inside one. Today's row of the
 * concepts that moved today wears it on every square. That outline is the only place the exam's colour
 * touches a square, so it reads as "today" wherever it appears.
 *
 * The shades carry no hue on purpose: on a redesigned screen green means a
 * correct answer and nothing else (`lib/answerState.ts`). `MasteryBadge` and
 * its green ladder stay for the screens not yet redesigned.
 */

import type { MasteryState } from './mastery'
import { MASTERY_LABEL } from './masteryBadge'

/** Fill and edge per state. Every class is a token, so both themes follow. */
export const LEVEL_SQUARE_LOOK: Record<MasteryState, string> = {
  new: 'border-[1.5px] border-border',
  level1: 'bg-level-1',
  level2: 'bg-level-2',
  level3: 'bg-foreground',
  forgotten: 'border-[1.5px] border-dashed border-foreground',
}

/**
 * The shade a square fills with as points build toward the next level: the
 * next level's own (style guide §13.2). Level 3 has no next level.
 */
export const LEVEL_SQUARE_NEXT_FILL: Record<MasteryState, string | null> = {
  new: 'bg-level-1',
  forgotten: 'bg-level-1',
  level1: 'bg-level-2',
  level2: 'bg-foreground',
  level3: null,
}

/**
 * How much of a square the next level's shade fills, 0 to 0.75, for points
 * `toward` (0 to 1) the next level. Kept short of full so a square never
 * looks like the next level before the concept reaches it.
 */
export function levelSquareFill(toward: number): number {
  if (!Number.isFinite(toward) || toward <= 0) return 0
  return Math.min(0.75, toward)
}

export type LevelSquareSize = 'xs' | 'sm' | 'md' | 'lg'

/**
 * `xs` (10px) sits inside a pill beside a concept's name, `sm` (14px) is the
 * key's and a row's, `md` (20px) is the grid an objective's concepts are drawn
 * as, and `lg` (28px) is that grid where each square is tapped with a finger.
 * The radius tracks the edge.
 */
export const LEVEL_SQUARE_SIZE: Record<LevelSquareSize, string> = {
  xs: 'h-2.5 w-2.5 rounded-[3px]',
  sm: 'h-3.5 w-3.5 rounded-[3px]',
  md: 'h-5 w-5 rounded-[5px]',
  lg: 'h-7 w-7 rounded-[7px]',
}

/** The outline a square takes while its concept is in today's study plan. */
export const LEVEL_SQUARE_TODAY = 'outline outline-2 outline-offset-2 outline-tint'

/** What a square says to a screen reader: its level, how far to the next, and "in today's session". */
export function levelSquareLabel(state: MasteryState, today = false, toward = 0): string {
  const level = toward > 0 && LEVEL_SQUARE_NEXT_FILL[state] ? `${MASTERY_LABEL[state]}, ${pointsWord(toward)} toward the next level` : MASTERY_LABEL[state]
  return today ? `${level}, in today's session` : level
}

/** Points as the app writes them: "½ point", "1 point", "1½ points". */
export function pointsWord(points: number): string {
  const whole = Math.floor(points + 1e-9)
  const half = points - whole >= 0.5 - 1e-9
  const figure = `${whole > 0 ? whole : ''}${half ? '½' : ''}` || '0'
  return `${figure} ${points > 0 && points <= 1 ? 'point' : 'points'}`
}

/** The ladder in the order the key lists it. */
export const LEVEL_SQUARE_ORDER: readonly MasteryState[] = ['new', 'level1', 'level2', 'level3', 'forgotten']

/**
 * One sentence for a row of squares ("14 concepts: 6 at Level 3, 2 at Level 2,
 * 1 forgotten, 5 new. 2 in today's session"), so a grid is one image to a
 * screen reader instead of fourteen.
 */
export function levelSquaresSummary(states: readonly MasteryState[], todayCount = 0): string {
  const n = states.length
  const count = (s: MasteryState) => states.filter(x => x === s).length
  const parts: string[] = []
  for (const s of ['level3', 'level2', 'level1'] as const) {
    if (count(s) > 0) parts.push(`${count(s)} at ${MASTERY_LABEL[s]}`)
  }
  if (count('forgotten') > 0) parts.push(`${count('forgotten')} forgotten`)
  if (count('new') > 0) parts.push(`${count('new')} new`)
  const head = `${n} ${n === 1 ? 'concept' : 'concepts'}`
  const body = parts.length > 0 ? `${head}: ${parts.join(', ')}` : head
  return todayCount > 0 ? `${body}. ${todayCount} in today's session` : body
}
