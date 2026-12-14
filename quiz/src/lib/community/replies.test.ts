import { describe, expect, it } from 'vitest'
import { parseReplies, repliesUrl } from './replies'

const wire = (over: Record<string, unknown> = {}) => ({
  id: 'c1',
  author: 'someone',
  createdAt: '2026-10-18T12:00:00.000Z',
  score: 6,
  body: 'Just pass exams.',
  url: 'https://www.reddit.com/r/actuary/comments/abc123/title/c1/',
  ...over,
})

describe('parseReplies', () => {
  it('reads replies in the order given, one per id', () => {
    const answer = parseReplies({ replies: [wire(), wire({ id: 'c2' }), wire()] }, 'abc123')
    expect(answer.replies.map(r => r.id)).toEqual(['c1', 'c2'])
    expect(answer.unavailable).toBe(false)
  })

  it('refuses a reply on another post, or off reddit', () => {
    const answer = parseReplies(
      { replies: [wire({ url: 'https://www.reddit.com/r/actuary/comments/zzz/t/c1/' }), wire({ url: 'https://evil.example/r/actuary/comments/abc123/' }), wire({ body: ' ' })] },
      'abc123',
    )
    expect(answer.replies).toEqual([])
  })

  it('tells a failure from no replies', () => {
    expect(parseReplies({ replies: [], unavailable: true }, 'abc123').unavailable).toBe(true)
    expect(parseReplies({ replies: [] }, 'abc123').unavailable).toBe(false)
    expect(parseReplies(null, 'abc123').unavailable).toBe(true)
  })

  it('builds the address', () => {
    expect(repliesUrl('abc123')).toBe('/api/community-replies?post=abc123')
  })
})
