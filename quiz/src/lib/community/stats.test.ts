import { describe, expect, it } from 'vitest'
import { agoText, groupFacts, groupHighlight, parseStats, shortCount } from './stats'

const NOW = new Date('2026-12-14T21:00:00Z')
const wire = (over: Record<string, unknown> = {}) => ({
  members: 1503,
  online: null,
  topics: 5129,
  posts: 588104,
  comments: null,
  activeMonth: 127,
  postsMonth: 5126,
  lastPost: { title: 'Four by Three', url: 'https://community.goactuary.com/t/four-by-three/12816/309', at: '2026-12-14T20:40:08Z' },
  from: { name: 'GoActuary’s own counts', url: 'https://community.goactuary.com/about' },
  ...over,
})

describe('parseStats', () => {
  it('keeps a group’s figures and stamps when they were read', () => {
    const { groups, asOf } = parseStats({ groups: { goactuary: wire() }, asOf: '2026-12-14T20:30:00Z' })
    expect(asOf?.toISOString()).toBe('2026-12-14T20:30:00.000Z')
    expect(groups.goactuary.members).toBe(1503)
    expect(groups.goactuary.lastPost?.title).toBe('Four by Three')
    expect(groups.goactuary.readAt?.toISOString()).toBe('2026-12-14T20:30:00.000Z')
  })

  it('refuses a group with no source, a bad link or no figures', () => {
    const { groups } = parseStats({
      groups: {
        a: wire({ from: null }),
        b: wire({ from: { name: 'x', url: 'javascript:alert(1)' } }),
        c: wire({ members: null, topics: null, posts: null, activeMonth: null, postsMonth: null, lastPost: null }),
        d: wire({ members: -4, lastPost: { title: 'x', url: 'http://insecure.example/', at: '2026-12-14' } }),
      },
    })
    expect(Object.keys(groups)).toEqual(['d'])
    expect(groups.d.members).toBeNull()
    expect(groups.d.lastPost).toBeNull()
  })

  it('reads nothing from a payload that isn’t one', () => {
    expect(parseStats(null)).toEqual({ groups: {}, asOf: null })
    expect(parseStats({ groups: 'x' }).groups).toEqual({})
  })
})

describe('the row’s one figure', () => {
  const g = (over: Record<string, unknown>) => parseStats({ groups: { x: wire(over) } }).groups.x
  it('is the members first', () => {
    expect(groupHighlight(g({}), NOW)).toEqual({ value: '1,503', label: 'members' })
    expect(groupHighlight(g({ members: 77522 }), NOW)).toEqual({ value: '77.5k', label: 'members' })
  })
  it('then how long since the last post, then the posts', () => {
    expect(groupHighlight(g({ members: null }), NOW)).toEqual({ value: '19 min ago', label: 'last post' })
    expect(groupHighlight(g({ members: null, lastPost: null }), NOW)).toEqual({ value: '588k', label: 'posts' })
  })
  it('is nothing without figures', () => {
    expect(groupHighlight(undefined, NOW)).toBeNull()
  })
})

describe('formatting', () => {
  it('shortens counts without rounding up', () => {
    expect([940, 4278, 10292, 77599, 588104, 1_250_000].map(shortCount)).toEqual(['940', '4,278', '10.2k', '77.5k', '588k', '1.2M'])
  })
  it('says how long ago in words', () => {
    expect(agoText(new Date('2026-12-14T20:59:40Z'), NOW)).toBe('just now')
    expect(agoText(new Date('2026-12-14T14:00:00Z'), NOW)).toBe('7 h ago')
    expect(agoText(new Date('2026-12-13T20:00:00Z'), NOW)).toBe('1 day ago')
    expect(agoText(new Date('2026-10-03T12:00:00Z'), NOW)).toBe('on Oct 3')
  })
  it('lists only the figures the source gave, in reading order', () => {
    const stats = parseStats({ groups: { x: wire() } }).groups.x
    expect(groupFacts(stats, NOW).map(f => f.label)).toEqual([
      'Members', 'Active in the last 30 days', 'Topics', 'Posts', 'Posts in the last 30 days', 'Last post',
    ])
  })
})
