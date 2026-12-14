// The performance debrief at the top of Today (Pro): the past week's answers
// on the exam in focus, as three figures. Pure; drawn by `DebriefCard` in
// components/today/AnalyticsPeek.tsx.

import { accuracyPercent, spanChange, type AccuracyTrend } from './accuracyTrend'

/** The span the debrief covers, in days. One of `ACCURACY_SPANS`. */
export const DEBRIEF_SPAN = 7

export interface Debrief {
  answered: number
  correct: number
  /** Accuracy over the span; null with no answers in it. */
  percent: number | null
  /** Points up or down on the span before; null unless both have enough answers. */
  change: number | null
  /** Days in the span with at least one answer. */
  daysStudied: number
}

export function debriefOf(trend: AccuracyTrend): Debrief {
  return {
    answered: trend.total.answered,
    correct: trend.total.correct,
    percent: accuracyPercent(trend.total),
    change: spanChange(trend),
    daysStudied: trend.days.filter(d => d.answered > 0).length,
  }
}
