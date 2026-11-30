import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ROOM_VERSION,
  canSend,
  chatText,
  classRoomChannel,
  mergeSitting,
  overLimit,
  parseRoomMessage,
  pickSitting,
  roomEntries,
  type AnswerMessage,
  type ChatMessage,
  type RoomEntry,
} from '@/lib/classRoom'
import { classTransport, type ClassTransport } from '@/lib/classTransport'
import type { ConnectionStatus } from '@/lib/battleSession'

// A class's room (docs/classes.md §6b): who else is here, which sitting this
// reader is in, the chat and the answers counted at each check. Nothing is
// stored; leaving the page leaves the room.

/** How long to listen for the room before starting a sitting of one's own. */
const LISTEN_MS = 1500
/** The chat keeps this many messages on screen. */
const KEEP = 200

function randomId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

export interface ClassRoom {
  status: ConnectionStatus | 'solo'
  /** This device's id in the room. */
  me: string
  /** The sitting's start, once chosen. */
  start: number | null
  entries: RoomEntry[]
  messages: ChatMessage[]
  answers: AnswerMessage[]
  /** Chat names the reader has muted, by sender id. */
  muted: Set<string>
  mute: (id: string) => void
  /** Send what was typed; false if it was nothing, or too soon after the last. */
  send: (typed: string) => boolean
  sendAnswer: (question: string, key: string) => void
  /** Leave the room's sitting and start one now (Start from the beginning). */
  restart: () => void
}

export function useClassRoom(opts: {
  examKey: string
  classId: string
  part: number
  /** The class's length on the room's clock; null until its plan is known. */
  liveSeconds: number | null
  name: string
  enabled: boolean
}): ClassRoom {
  const { examKey, classId, part, liveSeconds, name, enabled } = opts
  const [me] = useState(randomId)
  const [status, setStatus] = useState<ClassRoom['status']>('connecting')
  const [start, setStart] = useState<number | null>(null)
  const [entries, setEntries] = useState<RoomEntry[]>([])
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [answers, setAnswers] = useState<AnswerMessage[]>([])
  const [muted, setMuted] = useState<Set<string>>(() => new Set())
  const transport = useRef<ClassTransport | null>(null)
  const startRef = useRef<number | null>(null)
  const sent = useRef<number[]>([])
  const heard = useRef(new Map<string, number[]>())
  const seen = useRef(new Set<string>())

  const track = useCallback((s: number) => {
    startRef.current = s
    setStart(s)
    transport.current?.track({ id: me, name, start: s })
  }, [me, name])

  useEffect(() => {
    if (!enabled || liveSeconds == null) return
    const t = classTransport(classRoomChannel(examKey, classId, part), me)
    transport.current = t
    let latest: RoomEntry[] = []
    let decided = false
    const decide = () => {
      if (decided) return
      decided = true
      const now = Date.now()
      track(pickSitting(latest.filter(e => e.id !== me), now, liveSeconds) ?? now)
    }
    const timer = setTimeout(decide, LISTEN_MS)
    t.connect({
      status: s => {
        setStatus(s)
        // No room to be had (no Realtime, a refused channel): the class plays on its own.
        if (s === 'error' || s === 'closed') {
          setStatus('solo')
          if (startRef.current == null) { decided = true; track(Date.now()) }
        }
      },
      presence: raw => {
        latest = roomEntries(raw)
        setEntries(latest)
        if (!decided && latest.some(e => e.id !== me)) decide()
        const mine = startRef.current
        if (mine != null) {
          const merged = mergeSitting(mine, latest.filter(e => e.id !== me), Date.now())
          if (merged !== mine) track(merged)
        }
      },
      message: raw => {
        const m = parseRoomMessage(raw)
        if (!m || m.from === me) return
        const now = Date.now()
        const times = (heard.current.get(m.from) ?? []).filter(x => now - x < 30_000)
        if (m.t === 'chat') {
          if (seen.current.has(m.id) || overLimit(times, now)) return
          seen.current.add(m.id)
          heard.current.set(m.from, [...times, now])
          setMessages(prev => [...prev, m].slice(-KEEP))
        } else {
          setAnswers(prev => [...prev, m].slice(-500))
        }
      },
    })
    return () => {
      clearTimeout(timer)
      t.untrack()
      t.close()
      transport.current = null
    }
  }, [enabled, liveSeconds, examKey, classId, part, me, track])

  const send = useCallback((typed: string) => {
    const text = chatText(typed)
    const now = Date.now()
    if (!text || !canSend(sent.current, now)) return false
    sent.current = [...sent.current.filter(t => now - t < 30_000), now]
    const m: ChatMessage = { t: 'chat', v: ROOM_VERSION, id: randomId(), from: me, name, text, at: now }
    seen.current.add(m.id)
    setMessages(prev => [...prev, m].slice(-KEEP))
    transport.current?.send(m)
    return true
  }, [me, name])

  const sendAnswer = useCallback((question: string, key: string) => {
    const s = startRef.current
    if (s == null) return
    const m: AnswerMessage = { t: 'answer', v: ROOM_VERSION, from: me, start: s, question, key }
    setAnswers(prev => [...prev, m])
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

  const restart = useCallback(() => track(Date.now()), [track])

  return { status, me, start, entries, messages, answers, muted, mute, send, sendAnswer, restart }
}
