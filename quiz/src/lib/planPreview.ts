// The preview of Today's Study Plan for a reader without Pro whose exam is
// close (decided 2026-12-14): the plan the app already builds for them, shown
// on Today under the free session, with one way to Upgrade. It replaces the
// "Pace my plan" row for those readers; further out, that row stays.
//
// Nothing here is a second plan: it reads the same StudyPlan Pro follows
// (lib/studyPlan.ts), so what the preview promises is what Pro delivers.

import { addDays, type StudyPlan } from './studyPlan'

/** How close the exam must be, in days, for the preview to show. */
export const PLAN_PREVIEW_DAYS = 60

/** How many of today's concepts the preview names before "and N more". */
export const PLAN_PREVIEW_NAMES = 4

/** How many days the preview's strip shows, today first. */
export const PLAN_PREVIEW_STRIP = 7

/** Whether Today shows the preview: no Pro, and an exam date 0 to 60 days away. */
export function showsPlanPreview(isPro: boolean, daysLeft: number | null): boolean {
  return !isPro && daysLeft !== null && daysLeft >= 0 && daysLeft <= PLAN_PREVIEW_DAYS
}

export interface PlanPreviewDay {
  day: string
  /** Concepts the plan puts on the day, new and review together. */
  count: number
  isToday: boolean
}

export interface PlanPreview {
  /** Today's concepts, in the plan's order, new ones first. */
  today: string[]
  /** How many of today's are new to the reader. */
  learn: number
  /** The next days, today first, each with its count. */
  days: PlanPreviewDay[]
  /** The plan's average of new concepts a day; 0 once every concept is introduced. */
  perDay: number
  /** The day the plan has the reader ready by. */
  readyBy: string
}

/**
 * What the preview draws from a plan: today's concepts, and the next week's
 * counts. Null with no plan, or when the plan has nothing on any of those days
 * (the preview would show an empty plan, which sells nothing).
 */
export function planPreview(plan: StudyPlan | null, today: string): PlanPreview | null {
  if (!plan) return null
  const learnNames: string[] = []
  const reviewNames: string[] = []
  const seen = new Set<string>()
  const counts = new Map<string, Set<string>>()
  for (const a of plan.assignments) {
    const key = a.conceptName.toLowerCase()
    const day = counts.get(a.scheduledDate) ?? new Set<string>()
    day.add(key)
    counts.set(a.scheduledDate, day)
    if (a.scheduledDate !== today || seen.has(key)) continue
    seen.add(key)
    if (a.initialState === 'new' && plan.status !== 'review_mode') learnNames.push(a.conceptName)
    else reviewNames.push(a.conceptName)
  }
  // A review-mode plan puts its review concepts on today without assignments.
  if (plan.status === 'review_mode') {
    for (const name of plan.reviewConcepts ?? []) {
      const key = name.toLowerCase()
      if (seen.has(key)) continue
      seen.add(key)
      reviewNames.push(name)
      const day = counts.get(today) ?? new Set<string>()
      day.add(key)
      counts.set(today, day)
    }
  }
  const days: PlanPreviewDay[] = []
  for (let i = 0; i < PLAN_PREVIEW_STRIP; i++) {
    const day = addDays(today, i)
    days.push({ day, count: counts.get(day)?.size ?? 0, isToday: i === 0 })
  }
  if (days.every(d => d.count === 0)) return null
  return {
    today: [...learnNames, ...reviewNames],
    learn: learnNames.length,
    days,
    perDay: plan.status === 'review_mode' ? 0 : Math.max(0, Math.round(plan.conceptsPerDay)),
    readyBy: plan.effectiveReadyDate,
  }
}

/** "Bayes Theorem, Variance, Covariance, Mode and 3 more". */
export function previewNames(names: readonly string[], shown = PLAN_PREVIEW_NAMES): string {
  if (names.length <= shown) return names.join(', ')
  return `${names.slice(0, shown).join(', ')} and ${names.length - shown} more`
}

/** The preview's one line about the pace. Today already prints the days left. */
export function previewPace(preview: PlanPreview, readyLabel: string): string {
  if (preview.perDay === 0) return 'Every concept is in: review until your exam.'
  const per = preview.perDay === 1 ? '1 new concept a day' : `${preview.perDay} new concepts a day`
  return `${per}, ready by ${readyLabel}.`
}
