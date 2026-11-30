// Today's ticks, drawn as they are earned. A reader finishes a quiz, goes
// Back to Today, and watches the session's concepts tick off one by one, then
// the card's own check and today's circle in the week. A tick already seen on
// Today is drawn still: what has been seen is remembered per account, exam and
// day in the browser, so a reload or a second visit doesn't play it again.
//
// Pure: the store reads and writes are `hooks/useDoneReveal.ts`'s, and the
// animation is `.done-reveal` in index.css.

import type { CSSProperties } from 'react'

/** Before the first tick: the page's own move onto the desk has to land first. */
export const REVEAL_LEAD_MS = 450
/** Between one tick and the next. */
export const REVEAL_STEP_MS = 260
/** From a tick's start to the mark landing at full size (`done-pop` in index.css). */
export const REVEAL_LAND_MS = 200

export interface SeenStore {
  day: string
  /** Keys already ticked on screen, by scope (account and exam). */
  seen: Record<string, string[]>
}

/** The store as read, or an empty one for a new day (yesterday's ticks are dropped). */
export function seenFor(raw: unknown, day: string): SeenStore {
  if (raw && typeof raw === 'object') {
    const r = raw as Partial<SeenStore>
    if (r.day === day && r.seen && typeof r.seen === 'object') {
      const seen: Record<string, string[]> = {}
      for (const [scope, keys] of Object.entries(r.seen)) {
        if (Array.isArray(keys)) seen[scope] = keys.filter((k): k is string => typeof k === 'string')
      }
      return { day, seen }
    }
  }
  return { day, seen: {} }
}

/** The keys done now that the scope has not seen yet, in the order given. */
export function newlyDone(done: readonly string[], seen: readonly string[]): string[] {
  const had = new Set(seen)
  const out: string[] = []
  for (const key of done) {
    if (had.has(key)) continue
    had.add(key)
    out.push(key)
  }
  return out
}

/** The store with `keys` added to the scope's seen list. */
export function withSeen(store: SeenStore, scope: string, keys: readonly string[]): SeenStore {
  if (keys.length === 0) return store
  const prev = store.seen[scope] ?? []
  return { day: store.day, seen: { ...store.seen, [scope]: [...new Set([...prev, ...keys])] } }
}

/** When the tick at `index` of a reveal starts, in milliseconds. */
export function revealDelay(index: number): number {
  return REVEAL_LEAD_MS + index * REVEAL_STEP_MS
}

/**
 * The attributes that tick a mark off as it lands: the class that plays it and
 * its place in the run as a delay. Nothing for a mark that isn't new.
 */
export function revealProps(index: number | undefined): { className?: string; style?: CSSProperties } {
  if (index === undefined) return {}
  return { className: 'done-reveal', style: { '--reveal-delay': `${revealDelay(index)}ms` } as CSSProperties }
}
