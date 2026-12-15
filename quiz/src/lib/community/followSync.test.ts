import { describe, expect, it } from 'vitest'
import { followsFromRows, followWrites, hasWrites, unionFollows } from './followSync'

describe('follow sync', () => {
  it('reads rows, dropping a reply it doesn’t know', () => {
    expect(
      followsFromRows(
        [{ event_id: 'a', reply: 'going' }, { event_id: 'b', reply: 'maybe' }],
        [{ group_id: 'g' }, { group_id: 'g' }],
      ),
    ).toEqual({ rsvp: { a: 'going' }, groups: ['g'] })
  })
  it('joins the browser into the account, the account winning a clash', () => {
    const u = unionFollows({ rsvp: { a: 'going', b: 'interested' }, groups: ['x', 'y'] }, { rsvp: { a: 'not-going' }, groups: ['y', 'z'] })
    expect(u).toEqual({ rsvp: { a: 'not-going', b: 'interested' }, groups: ['y', 'z', 'x'] })
  })
  it('writes only what changed', () => {
    const w = followWrites({ rsvp: { a: 'going', b: 'going' }, groups: ['x'] }, { rsvp: { a: 'interested', c: 'going', b: 'going' }, groups: ['y'] })
    expect(w).toEqual({
      upsertRsvps: [{ event_id: 'a', reply: 'interested' }, { event_id: 'c', reply: 'going' }],
      deleteRsvps: [],
      addGroups: ['y'],
      removeGroups: ['x'],
    })
    const same = { rsvp: { a: 'going' as const }, groups: ['x'] }
    expect(hasWrites(followWrites(same, same))).toBe(false)
    expect(followWrites({ rsvp: { a: 'going' }, groups: [] }, { rsvp: {}, groups: [] }).deleteRsvps).toEqual(['a'])
  })
})
