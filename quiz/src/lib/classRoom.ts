// A class's room (docs/classes.md §6b): the other candidates taking the same
// class, their chat, and how many have answered each check. Pure: the channel
// is lib/classTransport.ts, the hook hooks/useClassRoom.ts.
//
// One Realtime channel per class, named after the exam and the class, with
// presence (who is here, and which sitting they are in) and broadcasts (chat,
// answers). Like Quiz Battle's rooms, nothing is stored: a message is relayed
// to whoever is in the room and forgotten. The channel is public to anyone who
// knows its name, so every message is parsed field by field.
//
// Ami doesn't read the chat yet. A class is her recording; the plan for her to
// answer the room is docs/classes.md §6c.

/** Bumped when a message's shape changes, so two builds don't misread each other. */
export const ROOM_VERSION = 1

/** The Realtime channel of one class. */
export function classRoomChannel(examKey: string, classId: string, part: number): string {
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '')
  return `class:${clean(examKey)}:${clean(classId)}:${part}`
}

// ── Who is here ──────────────────────────────────────────────────────────────

/** What each device tracks on the channel. */
export interface RoomEntry {
  /** This device's id in the room (random per visit). */
  id: string
  /** The name its chat is shown under. */
  name: string
  /** When its sitting started (ms since the epoch): everyone with the same start hears the same moment. */
  start: number
}

const MAX_NAME = 40
export const MAX_MESSAGE = 280

function str(v: unknown, max: number): string | null {
  if (typeof v !== 'string') return null
  const t = v.replace(/\s+/g, ' ').trim()
  return t && t.length <= max ? t : null
}

export function parseRoomEntry(raw: unknown): RoomEntry | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  const id = str(r.id, 64)
  const name = str(r.name, MAX_NAME)
  const start = typeof r.start === 'number' && Number.isFinite(r.start) ? r.start : null
  return id && name && start != null ? { id, name, start } : null
}

/** Presence as it arrives (any shape, possibly repeated) → one entry per id. */
export function roomEntries(raw: readonly unknown[]): RoomEntry[] {
  const byId = new Map<string, RoomEntry>()
  for (const r of raw) {
    const e = parseRoomEntry(r)
    if (e) byId.set(e.id, e)
  }
  return [...byId.values()]
}

/**
 * The sitting a newcomer joins: the most recently started one still running
 * (the most class left to share), or null to start one now. Every device
 * computes this from the same presence, so the people who arrive together
 * land in one sitting. A start in the future (a wrong clock) is ignored.
 */
export function pickSitting(entries: readonly RoomEntry[], now: number, liveSeconds: number): number | null {
  let best: number | null = null
  for (const e of entries) {
    if (e.start > now + 5000) continue
    if (now - e.start >= liveSeconds * 1000) continue
    if (best == null || e.start > best) best = e.start
  }
  return best
}

/**
 * Two devices that both found the room empty started two sittings a moment
 * apart. Within `grace` seconds of its own start, a device moves to the
 * earlier one (every device moves the same way, so they meet); after that it
 * stays, since moving would jump what it is hearing.
 */
export function mergeSitting(mine: number, entries: readonly RoomEntry[], now: number, grace = 8): number {
  if (now - mine > grace * 1000) return mine
  let best = mine
  for (const e of entries) {
    if (e.start < best && mine - e.start <= grace * 1000) best = e.start
  }
  return best
}

/** How many are in each sitting: mine, and the whole room. */
export function roomCounts(entries: readonly RoomEntry[], start: number): { sitting: number; room: number } {
  return { sitting: entries.filter(e => e.start === start).length, room: entries.length }
}

// ── What is said ─────────────────────────────────────────────────────────────

export interface ChatMessage {
  t: 'chat'
  v: number
  /** A random id: the same message heard twice is shown once. */
  id: string
  /** The sender's room id. */
  from: string
  name: string
  text: string
  /** Sent at, ms since the epoch (the sender's clock). */
  at: number
}

/** An answer to a check: counted, never shown as a person's. */
export interface AnswerMessage {
  t: 'answer'
  v: number
  from: string
  /** The sitting and the check's question: answers to another sitting's check aren't counted here. */
  start: number
  question: string
  /** The option picked. */
  key: string
}

export type RoomMessage = ChatMessage | AnswerMessage

export function parseRoomMessage(raw: unknown): RoomMessage | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  if (r.v !== ROOM_VERSION) return null
  if (r.t === 'chat') {
    const id = str(r.id, 64)
    const from = str(r.from, 64)
    const name = str(r.name, MAX_NAME)
    const text = typeof r.text === 'string' ? r.text.trim() : ''
    const at = typeof r.at === 'number' && Number.isFinite(r.at) ? r.at : null
    if (!id || !from || !name || !text || text.length > MAX_MESSAGE || at == null) return null
    return { t: 'chat', v: ROOM_VERSION, id, from, name, text, at }
  }
  if (r.t === 'answer') {
    const from = str(r.from, 64)
    const question = str(r.question, 120)
    const key = typeof r.key === 'string' && /^[A-Za-z0-9]{1,3}$/.test(r.key) ? r.key : null
    const start = typeof r.start === 'number' && Number.isFinite(r.start) ? r.start : null
    if (!from || !question || !key || start == null) return null
    return { t: 'answer', v: ROOM_VERSION, from, start, question, key }
  }
  return null
}

/** What a reader types, as it is sent: spaces collapsed at the ends, cut to the limit; null for nothing. */
export function chatText(typed: string): string | null {
  const t = typed.trim()
  return t ? t.slice(0, MAX_MESSAGE) : null
}

/**
 * Whether a reader may send now, given when they last sent: one message every
 * 2 seconds, and at most 6 in any 30. Kept on the sender's side; a receiver
 * also drops a sender past it (`overLimit`).
 */
export function canSend(sentAt: readonly number[], now: number): boolean {
  const last = sentAt[sentAt.length - 1]
  if (last != null && now - last < 2000) return false
  return sentAt.filter(t => now - t < 30_000).length < 6
}

/** A sender heard more often than `canSend` allows: their extra messages are dropped. */
export function overLimit(heardAt: readonly number[], now: number): boolean {
  return heardAt.filter(t => now - t < 30_000).length >= 8
}

/** Answers to one check of one sitting: the count, and how many picked each option. */
export function tallyAnswers(answers: readonly AnswerMessage[], start: number, question: string): { total: number; byKey: Record<string, number> } {
  const latest = new Map<string, string>()
  for (const a of answers) if (a.start === start && a.question === question) latest.set(a.from, a.key)
  const byKey: Record<string, number> = {}
  for (const k of latest.values()) byKey[k] = (byKey[k] ?? 0) + 1
  return { total: latest.size, byKey }
}

/** The name a reader's chat goes under: the name they set, never anything from their email. */
export function roomName(metadata: Record<string, unknown> | null | undefined): string {
  for (const key of ['display_name', 'full_name'] as const) {
    const v = metadata?.[key]
    if (typeof v === 'string' && v.trim()) return v.trim().slice(0, MAX_NAME)
  }
  return 'Candidate'
}
