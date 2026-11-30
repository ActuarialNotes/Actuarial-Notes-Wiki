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
  type RoomEntry,
  type VoteMessage,
} from '@/lib/classRoom'
import { FINISH, livePosition, stopElapsed, tallyVotes, voteWinner, type ClassPlan, type PathItem } from '@/lib/classes'
import { classTransport, type ClassTransport } from '@/lib/classTransport'
import type { ConnectionStatus } from '@/lib/battleSession'

// An exam's class room (docs/classes.md §6): who else is here, which sitting
// this reader is in, the path the sitting has voted for, the chat, the votes
// and the answers counted at each check. Nothing is stored; leaving the page
// leaves the room, and a room nobody is in has no class running.

/** How long to listen for the room before starting a sitting of one's own. */
const LISTEN_MS = 1500
/** The chat keeps this many messages on screen. */
const KEEP = 200
/** How often the leader looks at the open vote. */
const LEAD_MS = 250
/** A vote everyone has cast closes after at least this long, so the last voter sees their pick land. */
const MIN_VOTE_SECONDS = 1.5

function randomId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

const pathKey = (p: readonly PathItem[]) => JSON.stringify(p)

export interface ClassRoom {
  status: ConnectionStatus | 'solo'
  /** This device's id in the room. */
  me: string
  /** The sitting's start, once chosen. */
  start: number | null
  /** What the sitting has voted for. */
  path: PathItem[]
  entries: RoomEntry[]
  messages: ChatMessage[]
  answers: AnswerMessage[]
  votes: VoteMessage[]
  /** Chat names the reader has muted, by sender id. */
  muted: Set<string>
  mute: (id: string) => void
  /** Send what was typed; false if it was nothing, or too soon after the last. */
  send: (typed: string) => boolean
  sendAnswer: (question: string, key: string) => void
  /** Vote in a round: a concept's name or `FINISH`. A second vote replaces the first. */
  sendVote: (round: number, choice: string) => void
}

export function useClassRoom(opts: {
  examKey: string
  /** The class's plan for a path; null until the class's data is in. */
  planFor: ((path: readonly PathItem[]) => ClassPlan) | null
  name: string
  /** The reader's icon, already through `roomAvatar`; null for none. */
  avatar?: string | null
  enabled: boolean
}): ClassRoom {
  const { examKey, planFor, name, enabled } = opts
  const avatar = opts.avatar ?? null
  const [me] = useState(randomId)
  const [since] = useState(() => Date.now())
  const [status, setStatus] = useState<ClassRoom['status']>('connecting')
  const [start, setStart] = useState<number | null>(null)
  const [path, setPath] = useState<PathItem[]>([])
  const [entries, setEntries] = useState<RoomEntry[]>([])
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [answers, setAnswers] = useState<AnswerMessage[]>([])
  const [votes, setVotes] = useState<VoteMessage[]>([])
  const [muted, setMuted] = useState<Set<string>>(() => new Set())
  const transport = useRef<ClassTransport | null>(null)
  const startRef = useRef<number | null>(null)
  const pathRef = useRef<PathItem[]>([])
  const entriesRef = useRef<RoomEntry[]>([])
  const votesRef = useRef<VoteMessage[]>([])
  const planForRef = useRef(planFor)
  planForRef.current = planFor
  const sent = useRef<number[]>([])
  const heard = useRef(new Map<string, number[]>())
  const seen = useRef(new Set<string>())
  const ready = planFor != null

  const track = useCallback((s: number, p: PathItem[]) => {
    startRef.current = s
    pathRef.current = p
    setStart(s)
    setPath(p)
    transport.current?.track({ id: me, name, start: s, since, path: p, avatar })
  }, [me, name, since, avatar])

  /** Take a path heard from the sitting if it is the longer one (or the leader's, where the two disagree). */
  const adopt = useCallback((heardPaths: ReadonlyArray<readonly PathItem[]>, leaderPath?: readonly PathItem[]) => {
    const s = startRef.current
    if (s == null) return
    const next = longestPath(heardPaths, pathRef.current, leaderPath)
    if (pathKey(next) !== pathKey(pathRef.current)) track(s, next)
  }, [track])

  useEffect(() => {
    if (!enabled || !ready) return
    const t = classTransport(classRoomChannel(examKey), me)
    transport.current = t
    let latest: RoomEntry[] = []
    let decided = false
    const running = (e: RoomEntry) => {
      const plan = planForRef.current?.(e.path)
      return !!plan && !livePosition(plan, (Date.now() - e.start) / 1000).over
    }
    const decide = () => {
      if (decided) return
      decided = true
      const now = Date.now()
      const found = pickSitting(latest.filter(e => e.id !== me), now, running)
      track(found?.start ?? now, found?.path ?? [])
    }
    const timer = setTimeout(decide, LISTEN_MS)
    t.connect({
      status: s => {
        setStatus(s)
        // No room to be had (no Realtime, a refused channel): the class plays on its own.
        if (s === 'error' || s === 'closed') {
          setStatus('solo')
          if (startRef.current == null) { decided = true; track(Date.now(), []) }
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
          track(merged, leader?.path ?? [])
          return
        }
        const sitting = others.filter(e => e.start === mine)
        const leader = sittingLeader(latest, mine)
        adopt(sitting.map(e => e.path), leader && leader.id !== me ? leader.path : undefined)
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
        } else if (m.start === startRef.current) {
          const leader = sittingLeader(entriesRef.current, m.start)
          adopt([m.path], leader?.id === m.from ? m.path : undefined)
        }
      },
    })
    return () => {
      clearTimeout(timer)
      t.untrack()
      t.close()
      transport.current = null
    }
  }, [enabled, ready, examKey, me, track, adopt])

  // The leader decides each vote: when its window closes, or as soon as everyone in the sitting has voted.
  useEffect(() => {
    if (!enabled || !ready) return
    const id = setInterval(() => {
      const s = startRef.current
      const plan = planForRef.current?.(pathRef.current)
      if (s == null || !plan) return
      const present = entriesRef.current.filter(e => e.start === s)
      const leader = sittingLeader(present.some(e => e.id === me) ? present : [...present, { id: me, name, start: s, since, path: pathRef.current, avatar }], s)
      if (leader?.id !== me) return
      const last = plan.stops.length - 1
      const stop = plan.stops[last]
      if (!stop || stop.kind !== 'vote' || stop.round !== pathRef.current.length || plan.finished) return
      const into = (Date.now() - s) / 1000 - stopElapsed(plan, last)
      if (into < 0) return
      const tally = tallyVotes(roundVotes(votesRef.current, s, stop.round))
      const everyone = tally.total >= Math.max(1, present.length) && into >= MIN_VOTE_SECONDS
      if (!everyone && into < stop.seconds) return
      const winner = voteWinner(stop.options, tally.byId)
      if (!winner) return
      const next = [...pathRef.current, { c: winner.concept, w: Math.round(Math.min(stop.seconds, into) * 10) / 10 }]
      if (!extendsPath(next, pathRef.current)) return
      track(s, next)
      transport.current?.send({ t: 'path', v: ROOM_VERSION, from: me, start: s, path: next })
    }, LEAD_MS)
    return () => clearInterval(id)
  }, [enabled, ready, me, name, since, avatar, track])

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

  const mute = useCallback((id: string) => {
    setMuted(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  return { status, me, start, path, entries, messages, answers, votes, muted, mute, send, sendAnswer, sendVote }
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
