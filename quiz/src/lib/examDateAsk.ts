// "When is your exam?", asked on a question page right after the reader's
// first answer there (docs/seo.md, "Question pages"). A reader who lands on a
// question from a search has answered it before they have told the app
// anything; the date is the one fact that turns that answer into a plan, so it
// is asked while the answer is still on screen, and saved without leaving the
// page.
//
// This module is the decision and the small record behind it: whether to ask,
// and which exams the reader said "Not now" to on this device. Pure but for the
// storage wrappers, which take an injectable store.

import type { KeyValueStore } from './funnel'

/** Where the reader's "Not now" answers are kept, by exam progress key. */
export const EXAM_DATE_SKIPPED_KEY = 'actuarial_exam_date_ask_skipped'

export interface ExamDateAskInput {
  /** The exam's progress key (`P`, `CAS-5`); null when the question's bank has no study guide. */
  examKey: string | null
  /** The exam is in development: it can't be added yet. */
  inDevelopment: boolean
  /** The reader's status for the exam, if it is one of theirs (`in_progress`, `completed`…). */
  status: string | undefined
  /** The date the reader already gave for it, if any. */
  targetDate: string | null | undefined
  /** The exams the reader said "Not now" to on this device. */
  skipped: readonly string[]
}

/**
 * Ask when the exam can be studied, the reader hasn't passed it, hasn't given
 * its date, and hasn't said "Not now" to it here. An exam the reader has added
 * without a date is asked about too: the answer fills in the date.
 */
export function shouldAskExamDate(input: ExamDateAskInput): boolean {
  const { examKey, inDevelopment, status, targetDate, skipped } = input
  if (!examKey || inDevelopment) return false
  if (status === 'completed') return false
  if (targetDate) return false
  return !skipped.includes(examKey)
}

/** Read the stored "Not now" list; anything unreadable reads as empty. */
export function parseSkipped(raw: string | null): string[] {
  if (!raw) return []
  try {
    const value: unknown = JSON.parse(raw)
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []
  } catch {
    return []
  }
}

/** The list with one more exam in it, each exam once. */
export function withSkipped(skipped: readonly string[], examKey: string): string[] {
  return skipped.includes(examKey) ? [...skipped] : [...skipped, examKey]
}

function defaultStore(): KeyValueStore | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage
  } catch {
    return null
  }
}

export function loadSkipped(store: KeyValueStore | null = defaultStore()): string[] {
  if (!store) return []
  try {
    return parseSkipped(store.getItem(EXAM_DATE_SKIPPED_KEY))
  } catch {
    return []
  }
}

export function saveSkipped(examKey: string, store: KeyValueStore | null = defaultStore()): void {
  if (!store) return
  try {
    store.setItem(EXAM_DATE_SKIPPED_KEY, JSON.stringify(withSkipped(loadSkipped(store), examKey)))
  } catch {
    /* storage full or blocked: the question is asked again next time */
  }
}

// ── On Today ─────────────────────────────────────────────────────────────────
// Today asks about the exam in focus until it has a date. "Not sure yet" there
// puts the question off until tomorrow, not for good: the date is what Today's
// plan, the days-left count and the week row are built on, so a reader with an
// exam and no date is asked again each day until they give one.

/** Where Today's "Not sure yet" answers are kept: exam progress key → the day it was said. */
export const EXAM_DATE_TODAY_SKIPPED_KEY = 'actuarial_exam_date_ask_today_skipped'

/** Read Today's "Not sure yet" days; anything unreadable reads as none. */
export function parseSkippedDays(raw: string | null): Record<string, string> {
  if (!raw) return {}
  try {
    const value: unknown = JSON.parse(raw)
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
    const out: Record<string, string> = {}
    for (const [key, day] of Object.entries(value)) if (typeof day === 'string') out[key] = day
    return out
  } catch {
    return {}
  }
}

/** The exams the reader said "Not sure yet" to on Today on this day (`YYYY-MM-DD`). */
export function skippedOnDay(days: Readonly<Record<string, string>>, day: string): string[] {
  return Object.entries(days).filter(([, d]) => d === day).map(([key]) => key)
}

export function loadSkippedToday(day: string, store: KeyValueStore | null = defaultStore()): string[] {
  if (!store) return []
  try {
    return skippedOnDay(parseSkippedDays(store.getItem(EXAM_DATE_TODAY_SKIPPED_KEY)), day)
  } catch {
    return []
  }
}

export function saveSkippedToday(examKey: string, day: string, store: KeyValueStore | null = defaultStore()): void {
  if (!store) return
  try {
    const days = parseSkippedDays(store.getItem(EXAM_DATE_TODAY_SKIPPED_KEY))
    store.setItem(EXAM_DATE_TODAY_SKIPPED_KEY, JSON.stringify({ ...days, [examKey]: day }))
  } catch {
    /* storage full or blocked: the question is asked again on the next visit */
  }
}
