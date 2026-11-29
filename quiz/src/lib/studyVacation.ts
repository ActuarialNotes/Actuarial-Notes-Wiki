// Study vacation: the days a study plan keeps free (docs/study-plan-generation.md,
// "Study vacation"). Two kinds, both kept on the plan's config so they sync with
// it: a weekday kept free every week (`restWeekdays`, 0 = Sunday as in
// `Date.getDay`) and single dates (`vacationDays`, local YYYY-MM-DD keys).
//
// The plan books nothing on a vacation day: no introduction, no review. What it
// cannot do is stop the levels fading, which is why `longestBreak` is here: a
// break longer than Level 1's decay window lets a freshly learned concept fall
// back, and the plan sheet says so.
//
// Pure and tested.

import { DECAY_DAYS_LEVEL1 } from './mastery'

export interface VacationConfig {
  vacationDays?: readonly string[] | null
  restWeekdays?: readonly number[] | null
}

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/

/** Monday first, the way the week row and the calendar draw a week. */
export const WEEKDAYS_MONDAY_FIRST = [1, 2, 3, 4, 5, 6, 0] as const

const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function noon(day: string): Date {
  return new Date(`${day}T12:00:00`)
}

function key(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function plusDays(day: string, n: number): string {
  const d = noon(day)
  d.setDate(d.getDate() + n)
  return key(d)
}

export function weekdayOf(day: string): number {
  return noon(day).getDay()
}

export function weekdayName(weekday: number, short = false): string {
  return (short ? WEEKDAY_SHORT : WEEKDAY_NAMES)[weekday] ?? ''
}

/** The weekdays kept free: valid, unique, Monday first. All seven is no plan at all, so it counts as none. */
export function restWeekdaysOf(config: VacationConfig | null | undefined): number[] {
  const set = new Set((config?.restWeekdays ?? []).filter(n => Number.isInteger(n) && n >= 0 && n <= 6))
  if (set.size >= 7) return []
  return WEEKDAYS_MONDAY_FIRST.filter(n => set.has(n))
}

/** The dates kept free: valid, unique, in order. */
export function vacationDaysOf(config: VacationConfig | null | undefined): string[] {
  return [...new Set((config?.vacationDays ?? []).filter(d => ISO_DAY.test(d)))].sort()
}

/** Whether a day is a study vacation day. Built once per plan: it is asked for every day it books. */
export function vacationTester(config: VacationConfig | null | undefined): (day: string) => boolean {
  const weekdays = new Set(restWeekdaysOf(config))
  const days = new Set(vacationDaysOf(config))
  if (weekdays.size === 0 && days.size === 0) return () => false
  return day => days.has(day) || (weekdays.size > 0 && weekdays.has(weekdayOf(day)))
}

/** The dates with one day added or taken away. */
export function toggleVacationDay(days: readonly string[], day: string): string[] {
  const set = new Set(days)
  if (set.has(day)) set.delete(day)
  else if (ISO_DAY.test(day)) set.add(day)
  return [...set].sort()
}

/** The weekdays with one added or taken away, Monday first. Never all seven. */
export function toggleRestWeekday(weekdays: readonly number[], weekday: number): number[] {
  const set = new Set(weekdays)
  if (set.has(weekday)) set.delete(weekday)
  else if (set.size < 6) set.add(weekday)
  return WEEKDAYS_MONDAY_FIRST.filter(n => set.has(n))
}

/** The dates still to come (today kept): a past vacation day has done its work. */
export function upcomingVacationDays(days: readonly string[], today: string): string[] {
  return vacationDaysOf({ vacationDays: days }).filter(d => d >= today)
}

export interface DayRun {
  start: string
  end: string
  days: number
}

/** Consecutive dates as runs: Dec 24, 25, 26 is one run of three. */
export function vacationRuns(days: readonly string[]): DayRun[] {
  const runs: DayRun[] = []
  for (const day of vacationDaysOf({ vacationDays: days })) {
    const last = runs[runs.length - 1]
    if (last && plusDays(last.end, 1) === day) {
      last.end = day
      last.days++
    } else {
      runs.push({ start: day, end: day, days: 1 })
    }
  }
  return runs
}

function shortDate(day: string): string {
  return noon(day).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

/** "Dec 24" or "Dec 24 to Dec 26". */
export function formatRun(run: DayRun): string {
  return run.days === 1 ? shortDate(run.start) : `${shortDate(run.start)} to ${shortDate(run.end)}`
}

/**
 * What the plan sheet's Study vacation row says: "Sundays", "Sundays and 3 days",
 * "3 days", or null with nothing kept free.
 */
export function vacationSummary(config: VacationConfig | null | undefined, today: string): string | null {
  const weekdays = restWeekdaysOf(config)
  const days = upcomingVacationDays(vacationDaysOf(config), today)
    // A date that is already a weekly day off adds nothing.
    .filter(d => !weekdays.includes(weekdayOf(d)))
  const weekly = weekdays.length === 0
    ? null
    : weekdays.length <= 2
      ? weekdays.map(n => `${weekdayName(n)}s`).join(' and ')
      : `${weekdays.length} days a week`
  const dated = days.length === 0 ? null : days.length === 1 ? '1 day' : `${days.length} days`
  if (weekly && dated) return `${weekly}, and ${dated}`
  return weekly ?? dated
}

/**
 * The first vacation day from `from` (inclusive) within `horizon` days, or null.
 * Read for the nudge on the plan sheet: a fortnight of study with no day off.
 */
export function nextVacationDay(
  isVacation: (day: string) => boolean,
  from: string,
  horizon: number,
): string | null {
  for (let i = 0; i < horizon; i++) {
    const day = plusDays(from, i)
    if (isVacation(day)) return day
  }
  return null
}

/**
 * The longest run of vacation days in [from, to), weekly days off included.
 * Its length against `DECAY_DAYS_LEVEL1` is the warning on the sheet.
 */
export function longestBreak(
  isVacation: (day: string) => boolean,
  from: string,
  to: string,
): DayRun | null {
  let best: DayRun | null = null
  let start: string | null = null
  let length = 0
  for (let day = from, i = 0; day < to && i < 800; day = plusDays(day, 1), i++) {
    if (!isVacation(day)) {
      start = null
      length = 0
      continue
    }
    start ??= day
    length++
    if (!best || length > best.days) best = { start, end: day, days: length }
  }
  return best
}

/** A break long enough that Level 1 concepts learned just before it fade during it. */
export function breakOutlastsLevel1(run: DayRun | null): boolean {
  return !!run && run.days >= DECAY_DAYS_LEVEL1
}

/** Whether two configs keep the same days free (a cached plan is reused only for the same ones). */
export function sameVacation(a: VacationConfig | null | undefined, b: VacationConfig | null | undefined): boolean {
  return restWeekdaysOf(a).join() === restWeekdaysOf(b).join() &&
    vacationDaysOf(a).join() === vacationDaysOf(b).join()
}

/** A short, stable signature of the days kept free, for cache keys. */
export function vacationSignature(config: VacationConfig | null | undefined): string {
  return `${restWeekdaysOf(config).join('')}|${vacationDaysOf(config).join(',')}`
}
