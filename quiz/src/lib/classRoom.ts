// A class's room (docs/classes.md §6): the other candidates taking the exam's
// class, their chat, the votes that steer it and how many have answered each
// check. Pure: the channel is lib/classTransport.ts, the hook
// hooks/useClassRoom.ts.
//
// One Realtime channel per exam, with presence (who is here, which sitting
// they are in and the path that sitting has voted for) and broadcasts (chat,
// answers, votes, a decided path). A class is **on demand**: it runs while
// someone is in it. The first reader into an empty room starts a sitting; the
// next joins it where it is; when the last one leaves, it is gone. Like Quiz
// Battle's rooms, nothing is stored: a message is relayed to whoever is in the
// room and forgotten. The channel is public to anyone who knows its name, so
// every message is parsed field by field.
//
// No device is in charge of the clock (lib/classes.ts), but one decides each
// vote: the sitting's **leader**, whoever has been in it longest
// (`sittingLeader`). It counts the votes, appends the winner to its path and
// says so; everyone else takes the longest path that extends their own.
// When the leader leaves, the next longest-present takes over with the same
// path.

import { FINISH, VOTE_SECONDS, type PathItem } from './classes'
import { ANIMAL_TYPES, parseAvatarUrl, serializeAvatar } from './avatar'
import { REACTIONS, parseHolds, type Hold } from './classSitting'

/** Bumped when a message's shape changes, so two builds don't misread each other. */
export const ROOM_VERSION = 2

/** The Realtime channel of an exam's class. */
export function classRoomChannel(examKey: string): string {
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '')
  return `class:${clean(examKey)}`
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
  /** When this device came into the sitting (ms): the earliest still here leads the votes. */
  since: number
  /** What its sitting has voted for so far. */
  path: PathItem[]
  /** The reader's Gem Shop animal (`roomAvatar`), or null: their icon in the room and the chat. */
  avatar: string | null
  /** The holds its sitting has stood still for (the leader's word on them). */
  holds: Hold[]
}

const MAX_NAME = 40
const MAX_CONCEPT = 160
const MAX_PATH = 200
export const MAX_MESSAGE = 280

function str(v: unknown, max: number): string | null {
  if (typeof v !== 'string') return null
  const t = v.replace(/\s+/g, ' ').trim()
  return t && t.length <= max ? t : null
}

const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null)

/** A path as it arrives: every item a concept's name (or null, the end) and a vote's seconds; null if any isn't. */
export function parsePath(raw: unknown): PathItem[] | null {
  if (!Array.isArray(raw) || raw.length > MAX_PATH) return null
  const out: PathItem[] = []
  for (const item of raw) {
    if (!item || typeof item !== 'object') return null
    const r = item as Record<string, unknown>
    const c = r.c === null ? null : str(r.c, MAX_CONCEPT)
    const w = num(r.w)
    if ((c === null && r.c !== null) || w == null || w < 0 || w > VOTE_SECONDS) return null
    out.push({ c, w: Math.round(w * 10) / 10 })
  }
  return out
}

export function parseRoomEntry(raw: unknown): RoomEntry | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  const id = str(r.id, 64)
  const name = str(r.name, MAX_NAME)
  const start = num(r.start)
  const since = num(r.since)
  const path = parsePath(r.path)
  const holds = parseHolds(r.holds)
  return id && name && start != null && since != null && path && holds ? { id, name, start, since, path, avatar: roomAvatar(r.avatar), holds } : null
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

/** The sittings in the room, each with its members, the biggest first (an earlier start breaking a tie). */
export function sittings(entries: readonly RoomEntry[]): Array<{ start: number; members: RoomEntry[] }> {
  const by = new Map<number, RoomEntry[]>()
  for (const e of entries) by.set(e.start, [...(by.get(e.start) ?? []), e])
  return [...by.entries()]
    .map(([start, members]) => ({ start, members }))
    .sort((a, b) => b.members.length - a.members.length || a.start - b.start)
}

/** Who decides a sitting's votes: whoever came into it first (the lowest id breaking a tie). */
export function sittingLeader(entries: readonly RoomEntry[], start: number): RoomEntry | null {
  let best: RoomEntry | null = null
  for (const e of entries) {
    if (e.start !== start) continue
    if (!best || e.since < best.since || (e.since === best.since && e.id < best.id)) best = e
  }
  return best
}

/**
 * The sitting a newcomer joins: the biggest one still running, or null to
 * start one now (the room is empty, or every sitting in it is over). A start
 * in the future (a wrong clock) is ignored.
 */
export function pickSitting(entries: readonly RoomEntry[], now: number, running: (e: RoomEntry) => boolean): { start: number; path: PathItem[] } | null {
  for (const s of sittings(entries.filter(e => e.start <= now + 5000))) {
    const leader = sittingLeader(s.members, s.start)!
    if (!running(leader)) continue
    return { start: s.start, path: longestPath(s.members.map(m => m.path), leader.path) }
  }
  return null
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

const same = (a: PathItem, b: PathItem) => a.c === b.c

/** `longer` starts with every choice of `shorter`. */
export function extendsPath(longer: readonly PathItem[], shorter: readonly PathItem[]): boolean {
  return longer.length >= shorter.length && shorter.every((p, i) => same(p, longer[i]))
}

/**
 * The path a device holds, given the paths it has heard from its sitting:
 * the longest that extends its own. A path that disagrees with its own (two
 * leaders, a moment apart) loses to its own, unless it is the leader's.
 */
export function longestPath(heard: ReadonlyArray<readonly PathItem[]>, mine: readonly PathItem[], leader?: readonly PathItem[]): PathItem[] {
  let best: readonly PathItem[] = mine
  if (leader && !extendsPath(leader, mine) && !extendsPath(mine, leader)) best = leader
  for (const p of heard) if (p.length > best.length && extendsPath(p, best)) best = p
  return [...best]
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
  /** The sender's icon (`roomAvatar`), or null. */
  avatar: string | null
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

/** A vote for what comes next: counted, never shown as a person's. */
export interface VoteMessage {
  t: 'vote'
  v: number
  from: string
  start: number
  /** The path's index it decides. */
  round: number
  /** A concept's name, or `FINISH`. */
  choice: string
}

/** The leader's path, sent the moment a vote is decided (presence catches up a moment later). */
export interface PathMessage {
  t: 'path'
  v: number
  from: string
  start: number
  path: PathItem[]
}

/** A hand raised or lowered; `at` is the sitting's raw clock when it was. */
export interface HandMessage {
  t: 'hand'
  v: number
  from: string
  start: number
  up: boolean
  at: number
}

/** What the hand that stopped the class chose to hear again (a part's id), or null to carry on. */
export interface PickMessage {
  t: 'pick'
  v: number
  from: string
  start: number
  /** The hold it answers, by its start. */
  hold: number
  part: string | null
}

/** The leader's holds, sent the moment one opens or closes. */
export interface HoldsMessage {
  t: 'holds'
  v: number
  from: string
  start: number
  holds: Hold[]
}

/** A reaction to a chat message; a second one from the same reader takes it back. */
export interface ReactMessage {
  t: 'react'
  v: number
  from: string
  /** The message's id. */
  target: string
  emoji: string
}

export type RoomMessage = ChatMessage | AnswerMessage | VoteMessage | PathMessage | HandMessage | PickMessage | HoldsMessage | ReactMessage

export function parseRoomMessage(raw: unknown): RoomMessage | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  if (r.v !== ROOM_VERSION) return null
  const from = str(r.from, 64)
  const start = num(r.start)
  if (r.t === 'chat') {
    const id = str(r.id, 64)
    const name = str(r.name, MAX_NAME)
    const text = typeof r.text === 'string' ? r.text.trim() : ''
    const at = num(r.at)
    if (!id || !from || !name || !text || text.length > MAX_MESSAGE || at == null) return null
    return { t: 'chat', v: ROOM_VERSION, id, from, name, text, at, avatar: roomAvatar(r.avatar) }
  }
  if (r.t === 'answer') {
    const question = str(r.question, 120)
    const key = typeof r.key === 'string' && /^[A-Za-z0-9]{1,3}$/.test(r.key) ? r.key : null
    if (!from || !question || !key || start == null) return null
    return { t: 'answer', v: ROOM_VERSION, from, start, question, key }
  }
  if (r.t === 'vote') {
    const round = num(r.round)
    const choice = r.choice === FINISH ? FINISH : str(r.choice, MAX_CONCEPT)
    if (!from || start == null || round == null || round < 0 || round > MAX_PATH || !Number.isInteger(round) || !choice) return null
    return { t: 'vote', v: ROOM_VERSION, from, start, round, choice }
  }
  if (r.t === 'hand') {
    const at = num(r.at)
    if (!from || start == null || typeof r.up !== 'boolean' || at == null || at < 0) return null
    return { t: 'hand', v: ROOM_VERSION, from, start, up: r.up, at }
  }
  if (r.t === 'pick') {
    const hold = num(r.hold)
    const part = r.part === null ? null : typeof r.part === 'string' && /^[a-z]{1,20}$/.test(r.part) ? r.part : undefined
    if (!from || start == null || hold == null || part === undefined) return null
    return { t: 'pick', v: ROOM_VERSION, from, start, hold, part }
  }
  if (r.t === 'holds') {
    const holds = parseHolds(r.holds)
    if (!from || start == null || !holds) return null
    return { t: 'holds', v: ROOM_VERSION, from, start, holds }
  }
  if (r.t === 'react') {
    const target = str(r.target, 64)
    const emoji = (REACTIONS as readonly string[]).includes(r.emoji as string) ? (r.emoji as string) : null
    if (!from || !target || !emoji) return null
    return { t: 'react', v: ROOM_VERSION, from, target, emoji }
  }
  if (r.t === 'path') {
    const path = parsePath(r.path)
    if (!from || start == null || !path) return null
    return { t: 'path', v: ROOM_VERSION, from, start, path }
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

/** One round's votes in one sitting, as `tallyVotes` reads them. */
export function roundVotes(votes: readonly VoteMessage[], start: number, round: number): Array<{ from: string; id: string }> {
  return votes.filter(v => v.start === start && v.round === round).map(v => ({ from: v.from, id: v.choice }))
}

/** The name a reader's chat goes under: the name they set, never anything from their email. */
export function roomName(metadata: Record<string, unknown> | null | undefined): string {
  for (const key of ['display_name', 'full_name'] as const) {
    const v = metadata?.[key]
    if (typeof v === 'string' && v.trim()) return v.trim().slice(0, MAX_NAME)
  }
  return 'Candidate'
}

/**
 * The icon a reader is shown with in the room: their Gem Shop animal and its
 * colourway, re-serialized from what was parsed, or null. Only an animal goes
 * on the channel: a photo's URL is never sent, and anything else arriving is
 * dropped (the channel is public to anyone who knows its name).
 */
export function roomAvatar(raw: unknown): string | null {
  if (typeof raw !== 'string' || raw.length > 400) return null
  const a = parseAvatarUrl(raw)
  if (a.type !== 'animal' || !ANIMAL_TYPES.includes(a.value)) return null
  const variant = a.variant && /^[a-z0-9-]{1,40}$/i.test(a.variant) ? a.variant : undefined
  return serializeAvatar({ type: 'animal', value: a.value, ...(variant ? { variant } : {}) })
}

/** Two letters for a reader with no animal: "Priya Shah" → "PS". */
export function roomInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase() || '?'
}
