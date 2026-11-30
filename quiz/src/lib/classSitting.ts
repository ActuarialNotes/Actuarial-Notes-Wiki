// The class, v2 (docs/classes.md §11): the rules the maintainer asked for on
// 2026-11-30, as pure functions, ahead of their wiring into the room.
//
//   1. **It keeps going.** Once started, a class runs on for `LINGER_SECONDS`
//      after the last reader leaves, its votes taking their first option, then
//      pauses where it got to. The next reader resumes it there.
//   2. **A raised hand, not a pause.** Alone, a hand stops the class and offers
//      the page's own parts to hear again. With others, a second hand is needed.
//   3. **It sounds like a class.** Fixed sentences between the parts, chosen by
//      what the room did (`interludeAfterCheck`).
//   4. **The chat is quicker.** One-tap replies for the moment on the board.
//
// Nothing here is written by a model: a clarifying part is a stretch of the
// concept page already recorded, and every sentence is in `CLASS_BRIDGES`.

import { livePosition, VOTE_SECONDS, type ClassPlan, type PathItem } from './classes'
import type { ClassBridge } from './podcast'

/** How long a class runs on with nobody in it, before it pauses. */
export const LINGER_SECONDS = 600

export type SittingState = 'live' | 'lingering' | 'paused'

/**
 * Where a sitting stands: `live` while someone is in it, `lingering` for
 * `LINGER_SECONDS` after the last one left (it plays on to nobody, so a
 * reader who comes back finds it where it would be), then `paused`.
 */
export function sittingState(emptySince: number | null, now: number): SittingState {
  if (emptySince == null) return 'live'
  return now - emptySince < LINGER_SECONDS * 1000 ? 'lingering' : 'paused'
}

/**
 * The room's clock of a sitting, seconds since it started, with every pause
 * taken out. `pauses` are [pausedAt, resumedAt] in ms; an open one (resumed
 * null) holds the clock where it paused.
 */
export function sittingElapsed(start: number, pauses: ReadonlyArray<readonly [number, number | null]>, now: number): number {
  let held = 0
  for (const [from, to] of pauses) {
    const end = to ?? now
    if (end > from) held += Math.min(end, now) - Math.min(from, now)
  }
  return Math.max(0, (now - start - held) / 1000)
}

/** When an empty sitting pauses (ms), and so where its clock stops. */
export function pauseAt(emptySince: number): number {
  return emptySince + LINGER_SECONDS * 1000
}

/**
 * The path of a class nobody is voting in: every vote whose window ran out
 * before `elapsed` takes its first option (what `voteWinner` gives a vote
 * nobody cast), so a class left playing goes on through its objective in the
 * page's order. Bounded, so a bad plan can't loop.
 */
export function unattendedPath(planFor: (path: readonly PathItem[]) => ClassPlan, path: readonly PathItem[], elapsed: number): PathItem[] {
  const out = [...path]
  for (let guard = 0; guard < 200; guard++) {
    const plan = planFor(out)
    const pos = livePosition(plan, elapsed)
    if (!pos.waiting) break
    const stop = plan.stops[pos.check!]
    const first = stop.options[0]
    if (!first) break
    out.push({ c: first.concept, w: VOTE_SECONDS })
  }
  return out
}

// ── A raised hand ─────────────────────────────────────────────────────────────

/** Hands it takes to stop the class: one for a reader alone, else two. */
export function handsNeeded(inSitting: number): number {
  return inSitting <= 1 ? 1 : 2
}

/** The hands up now: the latest of each reader, a hand lowered counting for nothing. */
export function handsUp(events: ReadonlyArray<{ from: string; up: boolean }>): string[] {
  const latest = new Map<string, boolean>()
  for (const e of events) latest.set(e.from, e.up)
  return [...latest].filter(([, up]) => up).map(([id]) => id)
}

/** The hands are enough: the class stops for a question. */
export function handsStop(up: number, inSitting: number): boolean {
  return up >= handsNeeded(inSitting)
}

/** A part of the concept's page the room can ask to hear again. */
export interface ClarifyOption {
  id: 'definition' | 'formula' | 'terms' | 'example' | 'idea' | 'trap'
  label: string
}

/**
 * What a raised hand can ask for, read off the concept's page in the shape
 * the concept skill writes it: the definition, the formula and its terms, the
 * worked example, The idea, the trap. Only the parts the page has.
 */
export function clarifyOptions(markdown: string): ClarifyOption[] {
  const out: ClarifyOption[] = []
  if (/\*\*[^*]+\*\*\s+(is|are)\b/.test(markdown)) out.push({ id: 'definition', label: 'Say the definition again' })
  if (/^>\s*\$\$/m.test(markdown)) out.push({ id: 'formula', label: 'Go through the formula' })
  if (/^>\s*\$\$[\s\S]*?\n\s*[-*]\s+\$/m.test(markdown)) out.push({ id: 'terms', label: 'What do the symbols mean?' })
  if (/\[!example\][^\n]*\{Example\}/i.test(markdown)) out.push({ id: 'example', label: 'Show the example again' })
  if (/\[!idea\]/i.test(markdown)) out.push({ id: 'idea', label: "What's the idea behind it?" })
  if (/\[!trap\]/i.test(markdown)) out.push({ id: 'trap', label: 'Where do people go wrong?' })
  return out
}

// ── Between the parts ────────────────────────────────────────────────────────

/** What Ami says after a check, from the room's answers: none for a room of one, or no answers. */
export function interludeAfterCheck(tally: { total: number; byKey: Record<string, number> }, right: string): ClassBridge | null {
  if (tally.total < 2) return null
  const share = (tally.byKey[right] ?? 0) / tally.total
  if (share >= 0.75) return 'class-most-got-it'
  if (share <= 0.5) return 'class-split'
  return null
}

// ── The chat ─────────────────────────────────────────────────────────────────

export type ChatMoment = 'teaching' | 'check' | 'answered' | 'vote'

/** One-tap replies for what is on the board. Never an answer to a check that is still open. */
export function quickReplies(moment: ChatMoment): string[] {
  switch (moment) {
    case 'teaching': return ['Got it', 'Slower, please', 'Lost me there']
    case 'check': return ['Thinking…', 'Need a hint']
    case 'answered': return ['Same here', 'Tricky one', 'Why not B?']
    case 'vote': return ["Let's do this one", 'Finish soon']
  }
}
