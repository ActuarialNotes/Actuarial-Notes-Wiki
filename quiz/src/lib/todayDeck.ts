// Today's deck on Flashcards: the cards of today's session, read only. Its
// cards are the Learn concepts and then the Review concepts of the session
// Today built for the exam in focus (`hooks/useTodaySession.ts` keeps it in
// the browser), whether or not they are in the reader's own deck yet. Fix
// mistakes is left out: it is questions, not concepts.
//
// What the reader has marked Got it today is kept apart from My deck's
// completed marks, per account, exam and day, so finishing today's cards never
// touches My deck, and tomorrow starts fresh.

import { todaySessionKey } from './todayConcepts'

export interface TodayDeckNames {
  learn: string[]
  review: string[]
}

const EMPTY_DECK: TodayDeckNames = { learn: [], review: [] }

function names(list: unknown, seen: Set<string>): string[] {
  if (!Array.isArray(list)) return []
  const out: string[] = []
  for (const item of list) {
    if (typeof item !== 'string' || !item.trim()) continue
    const key = item.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(item)
  }
  return out
}

/**
 * Today's deck from a kept session's raw JSON, in the session's order: Learn,
 * then Review, each concept once. Empty for a session kept on another day, or
 * one that can't be read.
 */
export function todayDeckFromRaw(raw: string | null, day: string): TodayDeckNames {
  if (!raw) return EMPTY_DECK
  try {
    const v = JSON.parse(raw) as { day?: unknown; learn?: unknown; review?: unknown }
    if (v?.day !== day) return EMPTY_DECK
    const seen = new Set<string>()
    const learn = names(v.learn, seen)
    return { learn, review: names(v.review, seen) }
  } catch {
    return EMPTY_DECK
  }
}

/** Today's deck for an exam, as the browser holds today's session. */
export function readTodayDeck(userId: string | null, examKey: string, day: string): TodayDeckNames {
  let raw: string | null = null
  try { raw = localStorage.getItem(todaySessionKey(userId, examKey)) } catch { /* private window */ }
  return todayDeckFromRaw(raw, day)
}

export const TODAY_DECK_KEY = 'actuarial_today_deck_v1'

/** Where the cards marked Got it today are kept, for one account and exam. */
export function todayDeckKey(userId: string | null, examKey: string): string {
  return `${TODAY_DECK_KEY}:${userId ?? 'visitor'}:${examKey}`
}

/** The cards marked Got it, lower-cased, from what is kept. Empty on another day. */
export function gotFromRaw(raw: string | null, day: string): Set<string> {
  if (!raw) return new Set()
  try {
    const v = JSON.parse(raw) as { day?: unknown; got?: unknown }
    if (v?.day !== day || !Array.isArray(v.got)) return new Set()
    return new Set(v.got.filter((s): s is string => typeof s === 'string').map(s => s.toLowerCase()))
  } catch {
    return new Set()
  }
}

/** What to keep for the cards marked Got it today. */
export function gotToRaw(got: ReadonlySet<string>, day: string): string {
  return JSON.stringify({ day, got: [...got] })
}

export function readTodayGot(userId: string | null, examKey: string, day: string): Set<string> {
  let raw: string | null = null
  try { raw = localStorage.getItem(todayDeckKey(userId, examKey)) } catch { /* private window */ }
  return gotFromRaw(raw, day)
}

export function saveTodayGot(userId: string | null, examKey: string, day: string, got: ReadonlySet<string>): void {
  try { localStorage.setItem(todayDeckKey(userId, examKey), gotToRaw(got, day)) } catch { /* private window */ }
}

/** How many of a list are marked Got it. */
export function gotCount(list: readonly string[], got: ReadonlySet<string>): number {
  return list.filter(n => got.has(n.toLowerCase())).length
}

/** Every card of today's deck is marked Got it (and there is at least one). */
export function todayDeckDone(deck: TodayDeckNames, got: ReadonlySet<string>): boolean {
  const all = [...deck.learn, ...deck.review]
  return all.length > 0 && gotCount(all, got) === all.length
}

/** The deck the page opens on: Today while today's session has cards, else My deck. */
export function openingDeck(deck: TodayDeckNames, mineAsked: boolean): 'today' | 'mine' {
  if (mineAsked) return 'mine'
  return deck.learn.length + deck.review.length > 0 ? 'today' : 'mine'
}

/** Today's deck's size in words: "Today", "Today · 1 of 3", "Today · Done". */
export function todayDeckLabel(deck: TodayDeckNames, got: ReadonlySet<string>): string {
  const all = [...deck.learn, ...deck.review]
  if (all.length === 0) return 'Today'
  if (todayDeckDone(deck, got)) return 'Today · Done'
  return `Today · ${gotCount(all, got)} of ${all.length}`
}
