import { describe, expect, it } from 'vitest'
import { ANNOUNCEMENTS } from '@/data/announcements'
import {
  announcementsFor,
  inboxItems,
  itemDate,
  itemStamp,
  mergeReadMarks,
  newestUnread,
  parseReadMarks,
  proItemId,
  sameReadMarks,
  unreadCount,
  type Announcement,
} from './notifications'
import type { ProExtension } from './proExtension'

const ann = (id: string, date: string, audience: Announcement['audience'] = 'everyone'): Announcement => ({
  id, date, audience, title: id, body: [`${id} body`],
})

const pro = (id: string, created: string, seen: string | null = null): ProExtension => ({
  id,
  new_end: '2027-02-16T11:59:59.000Z',
  through_date: '2027-02-15',
  exam_id: 'FM',
  sitting_start: '2027-02-04',
  sitting_end: '2027-02-15',
  note: null,
  created_at: created,
  seen_at: seen,
})

describe('announcementsFor', () => {
  const list = [ann('new', '2026-12-18', 'existing'), ann('all', '2026-12-01'), ann('later', '2027-01-05')]

  it('shows a change to a reader who started before it', () => {
    expect(announcementsFor(list, '2026-10-02T09:00:00Z', '2026-12-18').map(a => a.id)).toEqual(['new', 'all'])
  })

  it('leaves it out for a reader who started on or after its day', () => {
    expect(announcementsFor(list, '2026-12-18T01:00:00Z', '2026-12-20').map(a => a.id)).toEqual(['all'])
  })

  it('leaves it out for a visitor with no history', () => {
    expect(announcementsFor(list, null, '2026-12-18').map(a => a.id)).toEqual(['all'])
  })

  it('holds back what is dated ahead', () => {
    expect(announcementsFor(list, null, '2027-01-05').map(a => a.id)).toEqual(['all', 'later'])
  })
})

describe('inboxItems', () => {
  it('lists announcements and Pro extensions newest first', () => {
    const items = inboxItems(
      [ann('a', '2026-12-18'), ann('b', '2026-11-01')],
      [pro('x', '2026-12-10T12:00:00Z')],
      {},
    )
    expect(items.map(i => i.id)).toEqual(['a', proItemId('x'), 'b'])
    expect(items[1].kind).toBe('pro')
    expect(items[1].title).toContain('February 15, 2027')
  })

  it('reads an item as read from its mark, or a Pro row from its seen_at', () => {
    const items = inboxItems(
      [ann('a', '2026-12-18'), ann('b', '2026-11-01')],
      [pro('x', '2026-12-10T12:00:00Z', '2026-12-11T00:00:00Z'), pro('y', '2026-12-12T12:00:00Z')],
      { b: '2026-11-02T00:00:00Z' },
    )
    expect(items.filter(i => !i.read).map(i => i.id)).toEqual(['a', proItemId('y')])
    expect(unreadCount(items)).toBe(2)
    expect(newestUnread(items)?.id).toBe('a')
  })

  it('has nothing unread when everything is read', () => {
    const items = inboxItems([ann('a', '2026-12-18')], [], { a: '2026-12-18T00:00:00Z' })
    expect(newestUnread(items)).toBeNull()
    expect(unreadCount(items)).toBe(0)
  })
})

describe('read marks', () => {
  it('parses only id → string pairs', () => {
    expect(parseReadMarks({ a: '2026-12-18', b: 3, '': 'x' })).toEqual({ a: '2026-12-18' })
    expect(parseReadMarks(null)).toEqual({})
    expect(parseReadMarks(['a'])).toEqual({})
  })

  it('joins two devices, keeping the earlier time', () => {
    const merged = mergeReadMarks({ a: '2026-12-19', b: '2026-12-01' }, { a: '2026-12-18', c: '2026-12-20' })
    expect(merged).toEqual({ a: '2026-12-18', b: '2026-12-01', c: '2026-12-20' })
    expect(sameReadMarks(merged, { ...merged })).toBe(true)
    expect(sameReadMarks(merged, { a: '2026-12-18' })).toBe(false)
  })
})

describe('itemDate', () => {
  it('drops the year within the year', () => {
    expect(itemDate('2026-12-18', new Date(2026, 11, 20))).toBe('Dec 18')
    expect(itemDate('2025-12-18', new Date(2026, 11, 20))).toBe('Dec 18, 2025')
  })
})

describe('itemStamp', () => {
  const now = new Date(2026, 11, 20, 15)
  it('stamps the month and day, with the year only when it differs', () => {
    expect(itemStamp('2026-12-18', now)).toEqual({ month: 'Dec', day: '18', year: null, ago: '2 days ago' })
    expect(itemStamp('2025-12-18', now)).toMatchObject({ year: '2025', ago: null })
  })
  it('says how long ago within the week', () => {
    expect(itemStamp('2026-12-20', now).ago).toBe('Today')
    expect(itemStamp('2026-12-19', now).ago).toBe('Yesterday')
    expect(itemStamp('2026-12-13', now).ago).toBeNull()
  })
})

describe('ANNOUNCEMENTS', () => {
  it('has unique ids, real dates and words', () => {
    const ids = new Set<string>()
    for (const a of ANNOUNCEMENTS) {
      expect(ids.has(a.id)).toBe(false)
      ids.add(a.id)
      expect(a.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(a.title.length).toBeGreaterThan(0)
      expect(a.body.length).toBeGreaterThan(0)
    }
  })

  it('is newest first', () => {
    const dates = ANNOUNCEMENTS.map(a => a.date)
    expect([...dates].sort().reverse()).toEqual(dates)
  })
})
