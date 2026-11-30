import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ROOM_VERSION,
  canSend,
  chatText,
  classRoomChannel,
  extendsPath,
  longestPath,
  mergeSitting,
  overLimit,
  parseRoomMessage,
  pickSitting,
  roomEntries,
  roundVotes,
  sittingLeader,
  type AnswerMessage,
  type ChatMessage,
  type HandMessage,
  type ReactMessage,
  type RoomEntry,
  type VoteMessage,
} from '@/lib/classRoom'
import { FINISH, livePosition, stopElapsed, tallyVotes, voteWinner, type ClassPlan, type PathItem } from '@/lib/classes'
import {
  HOLD_PICK_SECONDS,
  closeHold,
  handsStop,
  handsUp,
  heldClock,
  holdAt,
  openHold,
  resumeSitting,
  type Hold,
} from '@/lib/classSitting'
import { HEARTBEAT_MS, readSitting, writeSitting } from '@/lib/classSittingSync'
import { classTransport, type ClassTransport } from '@/lib/classTransport'
import type { ConnectionStatus } from '@/lib/battleSession'

// An exam's class room (docs/classes.md §6, §11): who else is here, which
// sitting this reader is in, the path the sitting has voted for, the holds it
// has stood still for, the chat, the votes, the hands and the answers counted
// at each check. Nothing said is stored; where the class got to is, in
// `class_sittings`, so it can be picked up after the room empties.

/** How long to listen for the room before starting (or resuming) a sitting of one's own. */
const LISTEN_MS = 1500
/** The chat keeps this many messages on screen. */
const KEEP = 200
/** How often the leader looks at the open vote and the hands. */
const LEAD_MS = 250
/** A vote everyone has cast closes after at least this long, so the last voter sees their pick land. */
const MIN_VOTE_SECONDS = 1.5
/** How far ahead of the clock a vote is decided: the time a device has to join the chosen concept's track. */
const DECIDE_LEAD = 1.5

function randomId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

const key = (v: unknown) => JSON.stringify(v)

/** A hand as the room heard it: who, up or down, and the raw clock it was at. */
export interface HandEvent {
  from: string
  up: boolean
  at: number
}

export interface ClassRoom {
  status: ConnectionStatus | 'solo'
  /** This device's id in the room. */
  me: string
  /** The sitting's start, once chosen. */
  start: number | null
  /** What the sitting has voted for. */
  path: PathItem[]
  /** The holds the sitting has stood still for. */
  holds: Hold[]
  /** The class was picked up from its record: still playing to nobody, or where it paused. */
  resumed: 'lingering' | 'paused' | null
  entries: RoomEntry[]
  messages: ChatMessage[]
  answers: AnswerMessage[]
  votes: VoteMessage[]
  /** Hands since the last hold began, in the order heard. */
  hands: HandEvent[]
  /** Reactions to the chat, in the order heard. */
  reactions: ReactMessage[]
  /** Chat names the reader has muted, by sender id. */
  muted: Set<string>
  mute: (id: string) => void
  /** Send what was typed; false if it was nothing, or too soon after the last. */
  send: (typed: string) => boolean
  sendAnswer: (question: string, key: string) => void
  /** Vote in a round: a concept's name or `FINISH`. A second vote replaces the first. */
  sendVote: (round: number, choice: string) => void
  /** Raise or lower this reader's hand. */
  sendHand: (up: boolean) => void
  /** The hand that stopped the class chooses what to hear again (a part's id), or null to carry on. */
  sendPick: (hold: number, part: string | null) => void
  sendReaction: (target: string, emoji: string) => void
}

export function useClassRoom(opts: {
  examKey: string
  /** The class's plan for a path; null until the class's data is in. */
  planFor: ((path: readonly PathItem[]) => ClassPlan) | null
  /** A part's stretch by id, for the concept on the board now (the leader replays it). */
  partFor?: (id: string) => { id: string; from: number; to: number } | null
  name: string
  /** The reader's icon, already through `roomAvatar`; null for none. */
  avatar?: string | null
  /** Signed in: the leader writes the sitting's record under this id. */
  userId?: string | null
  enabled: boolean
}): ClassRoom {
  const { examKey, planFor, name, enabled } = opts
  const avatar = opts.avatar ?? null
  const userId = opts.userId ?? null
  const [me] = useState(randomId)
  const [since] = useState(() => Date.now())
  const [status, setStatus] = useState<ClassRoom['status']>('connecting')
  const [start, setStart] = useState<number | null>(null)
  const [path, setPath] = useState<PathItem[]>([])
  const [holds, setHolds] = useState<Hold[]>([])
  const [resumed, setResumed] = useState<ClassRoom['resumed']>(null)
  const [entries, setEntries] = useState<RoomEntry[]>([])
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [answers, setAnswers] = useState<AnswerMessage[]>([])
  const [votes, setVotes] = useState<VoteMessage[]>([])
  const [handLog, setHandLog] = useState<Array<HandEvent & { start: number }>>([])
  const [reactions, setReactions] = useState<ReactMessage[]>([])
  const [muted, setMuted] = useState<Set<string>>(() => new Set())
  const transport = useRef<ClassTransport | null>(null)
  const startRef = useRef<number | null>(null)
  const pathRef = useRef<PathItem[]>([])
  const holdsRef = useRef<Hold[]>([])
  const entriesRef = useRef<RoomEntry[]>([])
  const votesRef = useRef<VoteMessage[]>([])
  const handsRef = useRef<Array<HandEvent & { start: number }>>([])
  const picksRef = useRef<Array<{ from: string; start: number; hold: number; part: string | null }>>([])
  const planForRef = useRef(planFor)
  planForRef.current = planFor
  const partForRef = useRef(opts.partFor)
  partForRef.current = opts.partFor
  const sent = useRef<number[]>([])
  const heard = useRef(new Map<string, number[]>())
  const seen = useRef(new Set<string>())
  const ready = planFor != null

  const track = useCallback((s: number, p: PathItem[], h: Hold[] = holdsRef.current) => {
    startRef.current = s
    pathRef.current = p
    holdsRef.current = h
    setStart(s)
    setPath(p)
    setHolds(h)
    transport.current?.track({ id: me, name, start: s, since, path: p, avatar, holds: h })
  }, [me, name, since, avatar])

  /** Take a path heard from the sitting if it is the longer one (or the leader's, where the two disagree). */
  const adopt = useCallback((heardPaths: ReadonlyArray<readonly PathItem[]>, leaderPath?: readonly PathItem[], leaderHolds?: Hold[]) => {
    const s = startRef.current
    if (s == null) return
    const next = longestPath(heardPaths, pathRef.current, leaderPath)
    const nextHolds = leaderHolds ?? holdsRef.current
    if (key(next) !== key(pathRef.current) || key(nextHolds) !== key(holdsRef.current)) track(s, next, nextHolds)
  }, [track])

  useEffect(() => {
    if (!enabled || !ready) return
    const t = classTransport(classRoomChannel(examKey), me)
    transport.current = t
    let latest: RoomEntry[] = []
    let decided = false
    let alive = true
    const running = (e: RoomEntry) => {
      const plan = planForRef.current?.(e.path)
      return !!plan && !livePosition(plan, heldClock((Date.now() - e.start) / 1000, e.holds)).over
    }
    const decide = () => {
      if (decided) return
      decided = true
      // Connected again (a new channel, the effect run again): stay in the sitting already chosen.
      if (startRef.current != null) {
        track(startRef.current, pathRef.current, holdsRef.current)
        return
      }
      const now = Date.now()
      const found = pickSitting(latest.filter(e => e.id !== me), now, running)
      if (found) {
        const leader = sittingLeader(latest, found.start)
        track(found.start, found.path, leader?.holds ?? [])
        return
      }
      // Nobody here: pick the class up from its record, if it is still going or paused (§11.1).
      void readSitting(examKey).then(record => {
        if (!alive) return
        if (startRef.current != null) { track(startRef.current, pathRef.current, holdsRef.current); return }
        const plan = planForRef.current
        const r = record && plan ? resumeSitting(record, Date.now(), plan) : null
        if (r) {
          setResumed(r.state)
          track(r.start, r.path, r.holds)
        } else track(Date.now(), [], [])
      })
    }
    const timer = setTimeout(decide, LISTEN_MS)
    t.connect({
      status: s => {
        setStatus(s)
        // No room to be had (no Realtime, a refused channel): the class plays on its own.
        if (s === 'error' || s === 'closed') {
          setStatus('solo')
          if (!decided) decide()
        }
      },
      presence: raw => {
        latest = roomEntries(raw)
        entriesRef.current = latest
        setEntries(latest)
        if (!decided && latest.some(e => e.id !== me)) decide()
        const mine = startRef.current
        if (mine == null) return
        const others = latest.filter(e => e.id !== me)
        const merged = mergeSitting(mine, others, Date.now())
        if (merged !== mine) {
          const leader = sittingLeader(others, merged)
          track(merged, leader?.path ?? [], leader?.holds ?? [])
          return
        }
        const sitting = others.filter(e => e.start === mine)
        const leader = sittingLeader(latest, mine)
        const theirs = leader && leader.id !== me ? leader : null
        adopt(sitting.map(e => e.path), theirs?.path, theirs?.holds)
      },
      message: raw => {
        const m = parseRoomMessage(raw)
        if (!m || m.from === me) return
        const now = Date.now()
        if (m.t === 'chat') {
          const times = (heard.current.get(m.from) ?? []).filter(x => now - x < 30_000)
          if (seen.current.has(m.id) || overLimit(times, now)) return
          seen.current.add(m.id)
          heard.current.set(m.from, [...times, now])
          setMessages(prev => [...prev, m].slice(-KEEP))
        } else if (m.t === 'answer') {
          setAnswers(prev => [...prev, m].slice(-500))
        } else if (m.t === 'vote') {
          votesRef.current = [...votesRef.current, m].slice(-500)
          setVotes(votesRef.current)
        } else if (m.t === 'react') {
          setReactions(prev => [...prev, m].slice(-1000))
        } else if (m.t === 'hand') {
          handsRef.current = [...handsRef.current, { from: m.from, up: m.up, at: m.at, start: m.start }].slice(-200)
          setHandLog(handsRef.current)
        } else if (m.t === 'pick') {
          picksRef.current = [...picksRef.current, m].slice(-50)
        } else if (m.start === startRef.current) {
          const leader = sittingLeader(entriesRef.current, m.start)
          const fromLeader = leader?.id === m.from
          if (m.t === 'path') adopt([m.path], fromLeader ? m.path : undefined)
          else if (fromLeader) track(m.start, pathRef.current, m.holds)
        }
      },
    })
    return () => {
      alive = false
      clearTimeout(timer)
      t.untrack()
      t.close()
      transport.current = null
    }
  }, [enabled, ready, examKey, me, track, adopt])

  // The leader decides each vote (when its window closes, or as soon as everyone in the sitting has
  // voted), opens a hold when the hands are enough, and closes it on the hand's choice or its timeout.
  useEffect(() => {
    if (!enabled || !ready) return
    const id = setInterval(() => {
      const s = startRef.current
      const plan = planForRef.current?.(pathRef.current)
      if (s == null || !plan) return
      const present = entriesRef.current.filter(e => e.start === s)
      const self = { id: me, name, start: s, since, path: pathRef.current, avatar, holds: holdsRef.current }
      const sitting = present.some(e => e.id === me) ? present : [...present, self]
      const leader = sittingLeader(sitting, s)
      if (leader?.id !== me) return
      const raw = (Date.now() - s) / 1000
      const hs = holdsRef.current
      const open = holdAt(hs, raw)

      // Hands: a hold opens when they are enough; the first hand chooses.
      if (open < 0 || hs[open].w != null) {
        const last = hs[hs.length - 1]
        const after = last ? last.at + (last.w ?? 0) : -Infinity
        const members = new Set(sitting.map(e => e.id))
        const up = handsUp(handsRef.current.filter(h => h.start === s && h.at >= after && members.has(h.from)))
        if (open < 0 && up.length > 0 && handsStop(up.length, sitting.length) && !livePosition(plan, heldClock(raw, hs)).over) {
          const next = [...hs, openHold(raw)]
          track(s, pathRef.current, next)
          transport.current?.send({ t: 'holds', v: ROOM_VERSION, from: me, start: s, holds: next })
          return
        }
      } else {
        const h = hs[open]
        const pick = picksRef.current.find(p => p.start === s && p.hold === h.at)
        const timedOut = raw - h.at >= HOLD_PICK_SECONDS
        if (pick || timedOut) {
          const part = pick?.part ? partForRef.current?.(pick.part) ?? null : null
          const next = hs.map((x, i) => (i === open ? closeHold(x, raw, part) : x))
          track(s, pathRef.current, next)
          transport.current?.send({ t: 'holds', v: ROOM_VERSION, from: me, start: s, holds: next })
        }
        return
      }

      // The open vote.
      const e = heldClock(raw, hs)
      const last = plan.stops.length - 1
      const stop = plan.stops[last]
      if (!stop || stop.kind !== 'vote' || stop.round !== pathRef.current.length || plan.finished) return
      const into = e - stopElapsed(plan, last)
      if (into < 0) return
      const tally = tallyVotes(roundVotes(votesRef.current, s, stop.round))
      const everyone = tally.total >= Math.max(1, sitting.length) && into >= MIN_VOTE_SECONDS
      if (!everyone && into < stop.seconds - DECIDE_LEAD) return
      const winner = voteWinner(stop.options, tally.byId)
      if (!winner) return
      // The chosen concept starts DECIDE_LEAD from now, so every device joins its track in the vote's silence.
      const next = [...pathRef.current, { c: winner.concept, w: Math.round(Math.min(stop.seconds, into + DECIDE_LEAD) * 10) / 10 }]
      if (!extendsPath(next, pathRef.current)) return
      track(s, next)
      transport.current?.send({ t: 'path', v: ROOM_VERSION, from: me, start: s, path: next })
    }, LEAD_MS)
    return () => clearInterval(id)
  }, [enabled, ready, me, name, since, avatar, track])

  // The leader keeps the sitting's record, so the class can be picked up after the room empties.
  useEffect(() => {
    if (!enabled || !ready || !userId) return
    const beat = () => {
      const s = startRef.current
      if (s == null) return
      const sitting = entriesRef.current.filter(e => e.start === s)
      const leader = sittingLeader(sitting.length ? sitting : [{ id: me, name, start: s, since, path: [], avatar: null, holds: [] }], s)
      if (leader && leader.id !== me) return
      void writeSitting(examKey, userId, { start: s, path: pathRef.current, holds: holdsRef.current })
    }
    const first = setTimeout(beat, LISTEN_MS + 500)
    const id = setInterval(beat, HEARTBEAT_MS)
    const leaving = () => beat()
    window.addEventListener('pagehide', leaving)
    return () => {
      clearTimeout(first)
      clearInterval(id)
      window.removeEventListener('pagehide', leaving)
      beat()
    }
  }, [enabled, ready, userId, examKey, me, name, since])

  const send = useCallback((typed: string) => {
    const text = chatText(typed)
    const now = Date.now()
    if (!text || !canSend(sent.current, now)) return false
    sent.current = [...sent.current.filter(t => now - t < 30_000), now]
    const m: ChatMessage = { t: 'chat', v: ROOM_VERSION, id: randomId(), from: me, name, text, at: now, avatar }
    seen.current.add(m.id)
    setMessages(prev => [...prev, m].slice(-KEEP))
    transport.current?.send(m)
    return true
  }, [me, name, avatar])

  const sendAnswer = useCallback((question: string, key: string) => {
    const s = startRef.current
    if (s == null) return
    const m: AnswerMessage = { t: 'answer', v: ROOM_VERSION, from: me, start: s, question, key }
    setAnswers(prev => [...prev, m])
    transport.current?.send(m)
  }, [me])

  const sendVote = useCallback((round: number, choice: string) => {
    const s = startRef.current
    if (s == null || round !== pathRef.current.length) return
    const m: VoteMessage = { t: 'vote', v: ROOM_VERSION, from: me, start: s, round, choice: choice === FINISH ? FINISH : choice }
    votesRef.current = [...votesRef.current, m].slice(-500)
    setVotes(votesRef.current)
    transport.current?.send(m)
  }, [me])

  const sendHand = useCallback((up: boolean) => {
    const s = startRef.current
    if (s == null) return
    const at = (Date.now() - s) / 1000
    const m: HandMessage = { t: 'hand', v: ROOM_VERSION, from: me, start: s, up, at }
    handsRef.current = [...handsRef.current, { from: me, up, at, start: s }].slice(-200)
    setHandLog(handsRef.current)
    transport.current?.send(m)
  }, [me])

  const sendPick = useCallback((hold: number, part: string | null) => {
    const s = startRef.current
    if (s == null) return
    picksRef.current = [...picksRef.current, { from: me, start: s, hold, part }]
    transport.current?.send({ t: 'pick', v: ROOM_VERSION, from: me, start: s, hold, part })
  }, [me])

  const sendReaction = useCallback((target: string, emoji: string) => {
    const m: ReactMessage = { t: 'react', v: ROOM_VERSION, from: me, target, emoji }
    setReactions(prev => [...prev, m].slice(-1000))
    transport.current?.send(m)
  }, [me])

  const mute = useCallback((id: string) => {
    setMuted(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  // Hands since the last hold began: what the button and the chat show.
  const lastHold = holds[holds.length - 1]
  const handsSince = lastHold ? (lastHold.w == null ? lastHold.at - 60 : lastHold.at + lastHold.w) : -Infinity
  const hands = handLog.filter(h => h.start === start && h.at >= handsSince).map(({ from, up, at }) => ({ from, up, at }))

  return {
    status, me, start, path, holds, resumed, entries, messages, answers, votes, hands, reactions, muted,
    mute, send, sendAnswer, sendVote, sendHand, sendPick, sendReaction,
  }
}

/**
 * The exam's class room seen from outside (Today's row): who is in it, by
 * presence alone. Nothing is tracked, so looking doesn't put anyone in it.
 */
export function useClassRoomPeek(examKey: string | null, enabled: boolean): { inRoom: number; on: string | null } {
  const [entries, setEntries] = useState<RoomEntry[]>([])
  useEffect(() => {
    if (!enabled || !examKey) return
    const t = classTransport(classRoomChannel(examKey), `peek-${randomId()}`)
    t.connect({ status: () => {}, message: () => {}, presence: raw => setEntries(roomEntries(raw)) })
    return () => { t.close(); setEntries([]) }
  }, [examKey, enabled])
  // The concept the biggest sitting is on: the last one it chose.
  const biggest = new Map<number, RoomEntry[]>()
  for (const e of entries) biggest.set(e.start, [...(biggest.get(e.start) ?? []), e])
  const top = [...biggest.values()].sort((a, b) => b.length - a.length)[0]
  const on = top ? [...(sittingLeader(top, top[0].start)?.path ?? [])].reverse().find(p => p.c)?.c ?? null : null
  return { inRoom: entries.length, on }
}
