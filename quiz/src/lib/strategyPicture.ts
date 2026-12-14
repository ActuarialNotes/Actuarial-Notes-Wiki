// The picture over "How do you want to study?" (`components/switcher/StrategyPicture.tsx`),
// as data: one bar for each learning objective of the exam being added, as tall
// as its weight on the exam, and the order the study plan works through them
// under each strategy.
//
// The order is the plan's own (`orderConceptsForPlan` in `studyPlanOrder.ts`):
// syllabus order as the page lists the objectives, or heaviest first, a stable
// sort so objectives of equal weight keep their syllabus order. An objective
// with no weight counts as 1, as `studyPlan.ts` counts it, so an unweighted
// syllabus (the DISCs, the CIA modules) draws equal bars that don't move: the
// two orders are the same for it, and the picture says so.

import type { TargetStrengthLevel } from './studyPlan'
import type { WikiTopic } from './wikiParser'
import { parseExamWeight } from './examWeight'

export interface StrategyBar {
  /** What the axis prints: the objective's own letter or number, else its place. */
  label: string
  /** The objective's name, without its letter. */
  name: string
  /** The weight the plan orders by (a range's midpoint, 1 when none is given). */
  weight: number
  /** Height as a percent of the picture, the heaviest at 100. */
  height: number
}

/** The shortest bar drawn, so a 0% objective still shows as a bar. */
const MIN_HEIGHT = 14
/** The height of every bar when the syllabus gives no weights to compare. */
const EVEN_HEIGHT = 64

const LEAD_RE = /^([A-Z]\d{0,2}|\d{1,2})[.)]\s+(.*)$/

/** One bar per objective the plan studies (one with no concepts is never scheduled). */
export function strategyBars(topics: WikiTopic[]): StrategyBar[] {
  const studied = topics.filter(t => t.concepts.length > 0)
  const weights = studied.map(t => parseExamWeight(t.weight) ?? 1)
  const max = Math.max(...weights)
  const even = weights.every(w => w === weights[0])
  return studied.map((t, i) => {
    const lead = LEAD_RE.exec(t.name)
    const height = even ? EVEN_HEIGHT : Math.max(MIN_HEIGHT, Math.round((weights[i] / max) * 100))
    return { label: lead ? lead[1] : String(i + 1), name: lead ? lead[2] : t.name, weight: weights[i], height }
  })
}

/** The bars' indices in the order the plan studies them under a strategy. */
export function studyOrder(bars: StrategyBar[], strategy: TargetStrengthLevel): number[] {
  const order = bars.map((_, i) => i)
  if (strategy !== 'strong_key') return order
  return order.sort((a, b) => bars[b].weight - bars[a].weight)
}

/** The slot (study position) of every bar under a strategy. */
export function slotsFor(bars: StrategyBar[], strategy: TargetStrengthLevel): number[] {
  const slots = new Array<number>(bars.length)
  studyOrder(bars, strategy).forEach((bar, slot) => { slots[bar] = slot })
  return slots
}

/** Whether choosing between the strategies changes anything for this exam. */
export function ordersDiffer(bars: StrategyBar[]): boolean {
  return studyOrder(bars, 'strong_key').some((bar, slot) => bar !== slot)
}
