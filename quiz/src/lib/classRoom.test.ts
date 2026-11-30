import { describe, expect, it } from 'vitest'
import {
  ROOM_VERSION,
  canSend,
  chatText,
  classRoomChannel,
  mergeSitting,
  overLimit,
  parseRoomMessage,
  pickSitting,
  roomCounts,
  roomEntries,
  roomName,
  tallyAnswers,
  type AnswerMessage,
} from './classRoom'

describe('the room', () => {
  it('is one channel per exam, class and part', () => {
    expect(classRoomChannel('CAS-5', 'Ratemaking Basics', 1)).toBe('class:cas-5:ratemaking-basics:1')
  })

  it('reads presence field by field, once per id', () => {
    const entries = roomEntries([
      { id: 'a', name: 'Ana', start: 1000 },
      { id: 'a', name: 'Ana', start: 1000 },
      { id: 'b', name: '', start: 1000 },
      { id: 'c', name: 'Cy', start: 'soon' },
      null,
    ])
    expect(entries).toEqual([{ id: 'a', name: 'Ana', start: 1000 }])
  })
})

describe('the sitting', () => {
  const live = 600 // a ten-minute class
  const now = 1_000_000

  it('joins the most recently started sitting still running, else none', () => {
    const entries = [
      { id: 'a', name: 'A', start: now - 500_000 },
      { id: 'b', name: 'B', start: now - 100_000 },
      { id: 'c', name: 'C', start: now - 700_000 },
    ]
    expect(pickSitting(entries, now, live)).toBe(now - 100_000)
    expect(pickSitting([{ id: 'c', name: 'C', start: now - 700_000 }], now, live)).toBeNull()
    expect(pickSitting([{ id: 'f', name: 'F', start: now + 60_000 }], now, live)).toBeNull()
  })

  it('two who started together meet in the earlier sitting, but only at first', () => {
    const entries = [{ id: 'a', name: 'A', start: now - 3000 }]
    expect(mergeSitting(now - 1000, entries, now)).toBe(now - 3000)
    expect(mergeSitting(now - 20_000, [{ id: 'a', name: 'A', start: now - 25_000 }], now)).toBe(now - 20_000)
  })

  it('counts the sitting and the room', () => {
    const entries = [{ id: 'a', name: 'A', start: 1 }, { id: 'b', name: 'B', start: 1 }, { id: 'c', name: 'C', start: 2 }]
    expect(roomCounts(entries, 1)).toEqual({ sitting: 2, room: 3 })
  })
})

describe('what is said', () => {
  it('reads a chat message, and nothing that isn\'t one', () => {
    const ok = { t: 'chat', v: ROOM_VERSION, id: 'm1', from: 'a', name: 'Ana', text: ' Hi ', at: 5 }
    expect(parseRoomMessage(ok)).toEqual({ ...ok, text: 'Hi' })
    expect(parseRoomMessage({ ...ok, v: 99 })).toBeNull()
    expect(parseRoomMessage({ ...ok, text: 'x'.repeat(281) })).toBeNull()
    expect(parseRoomMessage({ ...ok, text: '   ' })).toBeNull()
    expect(parseRoomMessage('hi')).toBeNull()
  })

  it('reads an answer, and counts each person\'s last one for that sitting\'s check', () => {
    const a = (from: string, key: string, start = 1, question = 'q1'): AnswerMessage => ({ t: 'answer', v: ROOM_VERSION, from, start, question, key })
    expect(parseRoomMessage({ ...a('x', 'A') })).toEqual(a('x', 'A'))
    expect(parseRoomMessage({ ...a('x', 'A; drop') })).toBeNull()
    expect(tallyAnswers([a('x', 'A'), a('x', 'B'), a('y', 'B'), a('z', 'A', 2), a('w', 'C', 1, 'q2')], 1, 'q1'))
      .toEqual({ total: 2, byKey: { B: 2 } })
  })

  it('keeps a sender to one message every 2 seconds and 6 in 30', () => {
    expect(canSend([], 0)).toBe(true)
    expect(canSend([0], 1000)).toBe(false)
    expect(canSend([0, 3000, 6000, 9000, 12000, 15000], 18000)).toBe(false)
    expect(canSend([0, 3000, 6000, 9000, 12000, 15000], 31000)).toBe(true)
    expect(overLimit(Array.from({ length: 8 }, (_, i) => i * 100), 1000)).toBe(true)
  })

  it('sends what was typed, cut to the limit', () => {
    expect(chatText('  ')).toBeNull()
    expect(chatText('x'.repeat(300))!.length).toBe(280)
  })

  it('names a reader by the name they set, never their email', () => {
    expect(roomName({ display_name: ' Jo ' })).toBe('Jo')
    expect(roomName({ email: 'jo@example.com' })).toBe('Candidate')
  })
})
