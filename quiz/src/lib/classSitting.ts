// The class, v2 (docs/classes.md §11): what keeps a class going, what stops
// it, and what Ami says between the parts. Pure; the room is
// hooks/useClassRoom.ts, the player stores/classStore.ts.
//
//   1. **It keeps going.** Once started, a class runs on for `LINGER_SECONDS`
//      after the last reader leaves, its votes taking their first option, then
//      pauses where it got to. The next reader resumes it there
//      (`resumeSitting`, over the sitting's record in `class_sittings`).
//   2. **A raised hand, not a pause.** Alone, a hand stops the class and offers
//      the page's own parts to hear again (`clarifyParts`). With others, a
//      second hand is needed. A stop is a **hold** on the room's clock, which
//      the sitting's leader writes, so every device stops and goes on together.
//   3. **It sounds like a class.** Fixed sentences between the parts, chosen by
//      what the room did (`interludeAfterCheck`).
//   4. **The chat is quicker.** One-tap replies for the moment on the board.
//
// Nothing here is written by a model: a clarifying part is a stretch of the
// concept's recording, and every sentence is in `CLASS_BRIDGES`.

import { livePosition, VOTE_SECONDS, type ClassPlan, type ClassStep, type PathItem } from './classes'
import { blockStart, type ReadAlong } from './podcastReadAlong'
import type { ClassBridge } from './podcast'

/** How long a class runs on with nobody in it, before it pauses. */
export const LINGER_SECONDS = 600
/** How long a hold waits for the hand to choose what to hear, before the class carries on. */
export const HOLD_PICK_SECONDS = 30
/** The gap after a replayed stretch, before the class goes on. */
export const REPLAY_TAIL = 1

export type SittingState = 'live' | 'lingering' | 'paused'

/**
 * Where a sitting stands: `live` while someone is in it, `lingering` for
 * `LINGER_SECONDS` after the last one left (it plays on to nobody, so a
 * reader who comes back finds it where it would be), then `paused`.
 */
export function sittingState(lastSeen: number | null, now: number): SittingState {
  if (lastSeen == null) return 'live'
  return now - lastSeen < LINGER_SECONDS * 1000 ? 'lingering' : 'paused'
}

// ── Holds ────────────────────────────────────────────────────────────────────

/**
 * A stretch of the room's clock the class stood still for: a raised hand, or a
 * pause while nobody was in it. Times are **raw** seconds since the sitting
 * started; the class's own clock is the raw one with every hold taken out
 * (`heldClock`).
 */
export interface Hold {
  at: number
  /** How long it held; null while open (the hand is choosing what to hear). */
  w: number | null
  /** What was chosen: a part's id, or null (carry on, timed out, a pause). */
  part: string | null
  /** When it was chosen (raw), and the stretch replayed from then (track seconds). */
  p: number | null
  from: number | null
  to: number | null
}

/** The class's clock at raw clock `raw`: every hold before it taken out, an open one holding. */
export function heldClock(raw: number, holds: readonly Hold[]): number {
  let e = raw
  for (const h of holds) e -= Math.min(Math.max(0, raw - h.at), h.w ?? Infinity)
  return Math.max(0, e)
}

/** The hold the room is in at raw clock `raw`, by index; -1 for none. */
export function holdAt(holds: readonly Hold[], raw: number): number {
  return holds.findIndex(h => raw >= h.at && (h.w == null || raw < h.at + h.w))
}

/** A hold opened by hands. */
export function openHold(at: number): Hold {
  return { at, w: null, part: null, p: null, from: null, to: null }
}

/**
 * How long the room stays still after a choice while Ami says so as an aside,
 * so her words don't land on the track's: "Let's hear that part again." before
 * a replay, "Good. Carrying on." before the class goes on.
 */
export const AGAIN_LEAD = 2.5
export const CARRY_ON_LEAD = 2

/** A hold closed by a choice at `chosen`: the stretch to replay, or none (carry on), after Ami's aside. */
export function closeHold(h: Hold, chosen: number, part: { id: string; from: number; to: number } | null): Hold {
  if (!part) return { ...h, w: Math.max(0, chosen - h.at) + CARRY_ON_LEAD, part: null, p: chosen, from: null, to: null }
  const p = chosen + AGAIN_LEAD
  return { ...h, w: Math.max(0, p - h.at) + (part.to - part.from) + REPLAY_TAIL, part: part.id, p, from: part.from, to: part.to }
}

/** Where a replay is at raw clock `raw`, in track seconds; null outside the stretch. */
export function replayAt(h: Hold, raw: number): number | null {
  if (h.p == null || h.from == null || h.to == null || raw < h.p) return null
  const t = h.from + (raw - h.p)
  return t < h.to ? t : null
}

const MAX_HOLDS = 100

/** Holds as they arrive (presence is public): every field checked, or null. */
export function parseHolds(raw: unknown): Hold[] | null {
  if (raw == null) return []
  if (!Array.isArray(raw) || raw.length > MAX_HOLDS) return null
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 && v < 1e7 ? v : null)
  const out: Hold[] = []
  for (const item of raw) {
    if (!item || typeof item !== 'object') return null
    const r = item as Record<string, unknown>
    const at = num(r.at)
    if (at == null) return null
    const part = typeof r.part === 'string' && /^[a-z]{1,20}$/.test(r.part) ? r.part : null
    out.push({ at, w: num(r.w), part, p: num(r.p), from: num(r.from), to: num(r.to) })
  }
  return out
}

// ── Nobody in it ─────────────────────────────────────────────────────────────

/**
 * The path of a class nobody is voting in: every vote whose window ran out
 * before `elapsed` (the class's clock) takes its first option, what
 * `voteWinner` gives a vote nobody cast. Bounded, so a bad plan can't loop.
 */
export function unattendedPath(planFor: (path: readonly PathItem[]) => ClassPlan, path: readonly PathItem[], elapsed: number): PathItem[] {
  const out = [...path]
  for (let guard = 0; guard < 200; guard++) {
    const plan = planFor(out)
    const pos = livePosition(plan, elapsed)
    if (!pos.waiting) break
    const first = plan.stops[pos.check!].options[0]
    if (!first) break
    out.push({ c: first.concept, w: VOTE_SECONDS })
  }
  return out
}

/** What a sitting's record keeps (`class_sittings`): enough to pick it up again. */
export interface SittingRecord {
  start: number
  path: PathItem[]
  holds: Hold[]
  /** When someone was last in it (ms). */
  lastSeen: number
}

/**
 * Picking up a sitting nobody is in: still `lingering` (it has been playing on
 * to nobody: its clock runs on, its votes taking their first option), or
 * `paused` (`LINGER_SECONDS` after the last reader left; a hold covers the
 * time since, so it resumes where it stopped). Null if it is over, or the
 * record is from the future.
 */
export function resumeSitting(
  r: SittingRecord,
  now: number,
  planFor: (path: readonly PathItem[]) => ClassPlan,
): { start: number; path: PathItem[]; holds: Hold[]; state: 'lingering' | 'paused' } | null {
  if (r.start > now || r.lastSeen > now + 60_000) return null
  const raw = (now - r.start) / 1000
  const seenRaw = (r.lastSeen - r.start) / 1000
  // A hold still open when everyone left closes there: nobody is choosing.
  const holds = r.holds.map(h => (h.w == null ? { ...h, w: Math.max(0, seenRaw - h.at) } : h))
  const state = sittingState(r.lastSeen, now)
  if (state === 'paused') {
    const pauseRaw = seenRaw + LINGER_SECONDS
    holds.push({ at: pauseRaw, w: Math.max(0, raw - pauseRaw), part: null, p: null, from: null, to: null })
  }
  const e = heldClock(raw, holds)
  const path = unattendedPath(planFor, r.path, e)
  if (livePosition(planFor(path), e).over) return null
  return { start: r.start, path, holds, state: state === 'paused' ? 'paused' : 'lingering' }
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

/** A stretch of a concept's recording the room can ask to hear again. */
export interface ClarifyPart {
  id: 'definition' | 'formula' | 'example' | 'idea' | 'trap'
  label: string
  /** Track seconds. */
  from: number
  to: number
}

const LABELS: Record<ClarifyPart['id'], string> = {
  definition: 'Say the definition again',
  formula: 'Go through the formula',
  example: 'Show the example again',
  idea: "What's the idea behind it?",
  trap: 'Where do people go wrong?',
}

/**
 * What a raised hand can ask to hear again, read off the concept's brief and
 * example as the class recorded them: the definition (the first sentence), the
 * formula with its terms, the idea, the trap, and the worked example. Only the
 * parts the recording has, each with where it is on the track.
 */
export function clarifyParts(steps: readonly ClassStep[], alongs: ReadonlyArray<ReadAlong | null>, concept: string): ClarifyPart[] {
  const out: ClarifyPart[] = []
  const brief = steps.findIndex(s => s.kind === 'brief' && s.concept === concept)
  const along = brief >= 0 ? alongs[brief] : null
  if (brief >= 0 && along) {
    const s = steps[brief]
    const starts = along.blocks.map(b => blockStart(b, along.marks))
    const end = (i: number) => {
      for (let j = i + 1; j < starts.length; j++) if (starts[j] != null) return s.start + starts[j]!
      return s.start + s.seconds
    }
    const text = (i: number) => along.blocks[i].tokens.map(t => (t.type === 'word' ? t.text : '')).join(' ').trim()
    const add = (id: ClarifyPart['id'], i: number, to: number) => {
      if (starts[i] == null || out.some(p => p.id === id)) return
      out.push({ id, label: LABELS[id], from: s.start + starts[i]!, to })
    }
    const firstBody = along.blocks.findIndex(b => b.role === 'body')
    if (firstBody >= 0) add('definition', firstBody, end(firstBody))
    const formula = along.blocks.findIndex(b => b.role === 'formula')
    if (formula >= 0) {
      let last = formula
      while (last + 1 < along.blocks.length && along.blocks[last + 1].role !== 'label') last++
      add('formula', formula, end(last))
    }
    along.blocks.forEach((b, i) => {
      if (b.role !== 'label') return
      const id = /idea/i.test(text(i)) ? 'idea' : /trap/i.test(text(i)) ? 'trap' : null
      if (id) add(id, i, end(Math.min(i + 1, along.blocks.length - 1)))
    })
  }
  const example = steps.find(s => s.kind === 'example' && s.concept === concept)
  if (example) out.push({ id: 'example', label: LABELS.example, from: example.start, to: example.start + example.seconds })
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
    case 'answered': return ['Same here', 'Tricky one', 'Makes sense now']
    case 'vote': return ["Let's do this one", 'Finish soon']
  }
}

/** The reactions a message can get. */
export const REACTIONS = ['👍', '❓'] as const
export type Reaction = (typeof REACTIONS)[number]

/** Reactions to the chat: per message and reaction, how many (each reader once, a second tap taking it back). */
export function tallyReactions(events: ReadonlyArray<{ from: string; target: string; emoji: string }>): Record<string, Record<string, number>> {
  const on = new Map<string, boolean>()
  for (const e of events) {
    const key = `${e.target}\u0000${e.emoji}\u0000${e.from}`
    on.set(key, !on.get(key))
  }
  const out: Record<string, Record<string, number>> = {}
  for (const [key, isOn] of on) {
    if (!isOn) continue
    const [target, emoji] = key.split('\u0000')
    out[target] = { ...(out[target] ?? {}), [emoji]: (out[target]?.[emoji] ?? 0) + 1 }
  }
  return out
}
