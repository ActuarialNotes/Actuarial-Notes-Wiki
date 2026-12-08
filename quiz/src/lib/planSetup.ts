// The study plan's own questions in Add an exam (components/switcher/AddExamFlow.tsx):
// which day of a sitting's window the exam is on, when the reader wants to be
// ready, and the order the plan works through the syllabus. Pure; the dates are
// local calendar days, YYYY-MM-DD, as everywhere in the study plan.

import { addDays, applyPreset, type QuickSetPreset } from './studyPlan'

function isISODay(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const t = Date.parse(`${value}T12:00:00`)
  return !Number.isNaN(t) && addDays(value, 0) === value
}

// ── The day inside a window ──────────────────────────────────────────────────

/** One square of a window's calendar: a day, or a blank before or after it. */
export interface WindowDay {
  date: string
  /** The day of the month, as printed. */
  day: number
  /** Inside the window. */
  inWindow: boolean
  /** In the window and not yet past: a day the reader can pick. */
  open: boolean
}

/**
 * A sitting's window as calendar weeks, Monday first, so the reader can say
 * which day they booked. Past days in this week are in the grid but can't be
 * picked; whole weeks already gone are left out (a DISC's test window runs two
 * months, and most of it can be behind the reader).
 */
export function windowWeeks(start: string, end: string, today: string): WindowDay[][] {
  const from = today > start && today <= end ? today : start
  const back = (new Date(`${from}T12:00:00`).getDay() + 6) % 7
  const gridStart = addDays(from, -back)
  const weeks: WindowDay[][] = []
  let date = gridStart
  while (date <= end) {
    const week: WindowDay[] = []
    for (let i = 0; i < 7; i++) {
      const inWindow = date >= start && date <= end
      week.push({ date, day: Number(date.slice(8, 10)), inWindow, open: inWindow && date >= today })
      date = addDays(date, 1)
    }
    weeks.push(week)
  }
  return weeks
}

/** Whether a date falls inside a window (a one-day sitting when `end` is null). */
export function inWindow(date: string | null | undefined, start: string, end: string | null): boolean {
  if (!date) return false
  return date >= start && date <= (end ?? start)
}

// ── The ready date ───────────────────────────────────────────────────────────

/** The three buffers the ready question offers, nearest the exam first. */
export const READY_PRESETS = ['1d', '1w', '2w'] as const satisfies readonly QuickSetPreset[]
export type ReadyPreset = typeof READY_PRESETS[number]

export const READY_PRESET_LABELS: Record<ReadyPreset, string> = {
  '1d': 'The day before',
  '1w': '1 week before',
  '2w': '2 weeks before',
}

export interface ReadyOption {
  preset: ReadyPreset
  label: string
  date: string
  /** After today: a ready date a plan can be built to. */
  usable: boolean
}

export function readyOptions(examDate: string, today: string): ReadyOption[] {
  return READY_PRESETS.map(preset => {
    const date = applyPreset(examDate, preset)
    return { preset, label: READY_PRESET_LABELS[preset], date, usable: date > today }
  })
}

/** Two weeks before, or the longest buffer that still leaves a day to study; null for none. */
export function defaultReadyPreset(examDate: string, today: string): ReadyPreset | null {
  const usable = readyOptions(examDate, today).filter(o => o.usable)
  return usable.length > 0 ? usable[usable.length - 1].preset : null
}

/** Whether a ready date typed in can be the plan's: a real day after today, and not after the exam. */
export function isUsableReadyDate(value: string, examDate: string, today: string): boolean {
  return isISODay(value) && value > today && value <= examDate
}
