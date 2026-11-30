import { describe, expect, it } from 'vitest'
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
  roomCounts,
  roomEntries,
  roomName,
  roundVotes,
  sittingLeader,
  sittings,
  tallyAnswers,
  type AnswerMessage,
  type RoomEntry,
  type VoteMessage,
  roomAvatar,
  roomInitials,
} from './classRoom'
import { FINISH, type PathItem } from './classes'

const entry = (id: string, start: number, since = start, path: PathItem[] = []): RoomEntry => ({ id, name: id.toUpperCase(), start, since, path, avatar: null, holds: [] })

describe('the room', () => {
  it('is one channel per exam', () => {
    expect(classRoomChannel('CAS-5')).toBe('class:cas-5')
  })

  it('reads presence field by field, once per id', () => {
    const entries = roomEntries([
      entry('a', 1000, 1000, [{ c: 'Pure Premium', w: 4 }]),
      entry('a', 1000),
      { ...entry('b', 1000), name: '' },
      { ...entry('c', 1000), start: 'soon' },
      { ...entry('d', 1000), path: [{ c: 'X', w: 99 }] },
      { ...entry('e', 1000), path: 'everything' },
      null,
    ])
    expect(entries).toEqual([entry('a', 1000)])
  })
})

describe('the sitting', () => {
  const now = 1_000_000
  const running = (e: RoomEntry) => e.start > now - 600_000

  it('an empty room starts a class; otherwise the newcomer joins the biggest running sitting', () => {
    expect(pickSitting([], now, running)).toBeNull()
    const entries = [
      entry('a', now - 500_000, now - 500_000, [{ c: 'A', w: 3 }]),
      entry('b', now - 500_000, now - 400_000, [{ c: 'A', w: 3 }, { c: 'B', w: 5 }]),
      entry('c', now - 100_000),
      entry('d', now - 700_000),
      entry('e', now - 700_000),
      entry('f', now - 700_000),
    ]
    // The three in d's sitting are past its end; of the rest, a's sitting has two.
    expect(pickSitting(entries, now, running)).toEqual({ start: now - 500_000, path: [{ c: 'A', w: 3 }, { c: 'B', w: 5 }] })
    expect(pickSitting([entry('f', now + 60_000)], now, running)).toBeNull()
  })

  it('two who started together meet in the earlier sitting, but only at first', () => {
    expect(mergeSitting(now - 1000, [entry('a', now - 3000)], now)).toBe(now - 3000)
    expect(mergeSitting(now - 20_000, [entry('a', now - 25_000)], now)).toBe(now - 20_000)
  })

  it('counts the sitting and the room, biggest sitting first', () => {
    const entries = [entry('a', 1), entry('b', 1), entry('c', 2)]
    expect(roomCounts(entries, 1)).toEqual({ sitting: 2, room: 3 })
    expect(sittings(entries).map(s => s.start)).toEqual([1, 2])
  })

  it('is led by whoever came into it first', () => {
    const entries = [entry('b', 1, 50), entry('a', 1, 50), entry('c', 1, 10), entry('z', 2, 0)]
    expect(sittingLeader(entries, 1)!.id).toBe('c')
    expect(sittingLeader(entries.slice(0, 2), 1)!.id).toBe('a')
    expect(sittingLeader(entries, 3)).toBeNull()
  })
})

describe('the path', () => {
  const p = (...cs: Array<string | null>): PathItem[] => cs.map(c => ({ c, w: 1 }))

  it('takes the longest path that extends its own', () => {
    expect(extendsPath(p('A', 'B'), p('A'))).toBe(true)
    expect(extendsPath(p('A'), p('A', 'B'))).toBe(false)
    expect(longestPath([p('A'), p('A', 'B', null), p('C', 'D', 'E', 'F')], p('A'))).toEqual(p('A', 'B', null))
  })

  it('where two paths disagree, the leader\'s wins', () => {
    expect(longestPath([], p('A', 'B'), p('A', 'C'))).toEqual(p('A', 'C'))
    expect(longestPath([], p('A', 'B'), p('A'))).toEqual(p('A', 'B'))
  })
})

describe('the votes', () => {
  const v = (from: string, choice: string, round = 0, start = 1): VoteMessage => ({ t: 'vote', v: ROOM_VERSION, from, start, round, choice })

  it('reads a vote and a path, and nothing malformed', () => {
    expect(parseRoomMessage(v('x', 'Pure Premium'))).toEqual(v('x', 'Pure Premium'))
    expect(parseRoomMessage(v('x', FINISH))).toEqual(v('x', FINISH))
    expect(parseRoomMessage({ ...v('x', 'A'), round: 1.5 })).toBeNull()
    expect(parseRoomMessage({ ...v('x', 'A'), round: -1 })).toBeNull()
    const path = { t: 'path', v: ROOM_VERSION, from: 'x', start: 1, path: [{ c: 'A', w: 2 }, { c: null, w: 3 }] }
    expect(parseRoomMessage(path)).toEqual(path)
    expect(parseRoomMessage({ ...path, path: [{ c: 7, w: 2 }] })).toBeNull()
  })

  it('counts one round of one sitting', () => {
    expect(roundVotes([v('x', 'A'), v('y', 'B', 1), v('z', 'C', 0, 2)], 1, 0)).toEqual([{ from: 'x', id: 'A' }])
  })
})

describe('what is said', () => {
  it('reads a chat message, and nothing that isn\'t one', () => {
    const ok = { t: 'chat', v: ROOM_VERSION, id: 'm1', from: 'a', name: 'Ana', text: ' Hi ', at: 5 }
    expect(parseRoomMessage(ok)).toEqual({ ...ok, text: 'Hi', avatar: null })
    expect(parseRoomMessage({ ...ok, v: 99 })).toBeNull()
    expect(parseRoomMessage({ ...ok, text: 'x'.repeat(281) })).toBeNull()
    expect(parseRoomMessage({ ...ok, text: '   ' })).toBeNull()
    expect(parseRoomMessage('hi')).toBeNull()
  })

  it('carries a Gem Shop animal as the icon, and never a photo', () => {
    const fox = '{"type":"animal","value":"fox","variant":"arctic"}'
    expect(roomAvatar(fox)).toBe(fox)
    expect(roomAvatar('https://lh3.googleusercontent.com/a/photo.jpg')).toBeNull()
    expect(roomAvatar('{"type":"custom","value":"https://x.test/me.png"}')).toBeNull()
    expect(roomAvatar('{"type":"animal","value":"lion"}')).toBeNull()
    expect(roomAvatar('{"type":"animal","value":"owl","variant":"<script>"}')).toBe('{"type":"animal","value":"owl"}')
    expect(roomAvatar(42)).toBeNull()
    const ok = { t: 'chat', v: ROOM_VERSION, id: 'm2', from: 'a', name: 'Ana', text: 'Hi', at: 5, avatar: fox }
    expect((parseRoomMessage(ok) as { avatar: string | null }).avatar).toBe(fox)
    expect(roomInitials('Priya  Shah')).toBe('PS')
    expect(roomInitials('Candidate')).toBe('C')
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

describe('hands, holds and reactions on the wire', () => {
  it('reads each field by field', () => {
    const base = { v: ROOM_VERSION, from: 'a', start: 5 }
    expect(parseRoomMessage({ ...base, t: 'hand', up: true, at: 12.5 })).toEqual({ ...base, t: 'hand', up: true, at: 12.5 })
    expect(parseRoomMessage({ ...base, t: 'hand', up: 'yes', at: 1 })).toBeNull()
    expect(parseRoomMessage({ ...base, t: 'pick', hold: 10, part: 'formula' })).toMatchObject({ part: 'formula' })
    expect(parseRoomMessage({ ...base, t: 'pick', hold: 10, part: null })).toMatchObject({ part: null })
    expect(parseRoomMessage({ ...base, t: 'pick', hold: 10, part: 'DROP TABLE' })).toBeNull()
    expect(parseRoomMessage({ ...base, t: 'holds', holds: [{ at: 3, w: 4 }] })).toMatchObject({ holds: [{ at: 3, w: 4 }] })
    expect(parseRoomMessage({ ...base, t: 'holds', holds: [{ at: 'x' }] })).toBeNull()
    expect(parseRoomMessage({ v: ROOM_VERSION, t: 'react', from: 'a', target: 'm1', emoji: '👍' })).toMatchObject({ emoji: '👍' })
    expect(parseRoomMessage({ v: ROOM_VERSION, t: 'react', from: 'a', target: 'm1', emoji: '💣' })).toBeNull()
  })

  it('carries a sitting’s holds in presence, and drops an entry whose holds are malformed', () => {
    const e = { id: 'a', name: 'A', start: 1, since: 1, path: [], holds: [{ at: 3, w: null }] }
    expect(roomEntries([e])[0].holds[0]).toMatchObject({ at: 3, w: null })
    expect(roomEntries([{ ...e, holds: 'x' }])).toEqual([])
  })
})
