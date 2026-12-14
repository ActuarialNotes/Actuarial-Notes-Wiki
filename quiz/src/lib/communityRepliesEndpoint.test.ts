import { afterEach, describe, expect, it, vi } from 'vitest'
// Exercises the serverless handler (quiz/api/community-replies.js) with the
// Arctic Shift archive stubbed: a reply is passed through as the archive
// states it, or not at all.
import handler, { replyBody, replyFromRecord, repliesFromArchive } from '../../api/community-replies.js'

function mockRes() {
  const res = {
    statusCode: 0,
    body: undefined as unknown,
    headers: {} as Record<string, string>,
    status(code: number) { res.statusCode = code; return res },
    json(payload: unknown) { res.body = payload; return res },
    setHeader(key: string, value: string) { res.headers[key] = value },
  }
  return res
}

const POST = 'abc123'
const record = (over: Record<string, unknown> = {}) => ({
  id: 'c1',
  author: 'someone',
  created_utc: 1792417360,
  parent_id: `t3_${POST}`,
  permalink: `/r/actuary/comments/${POST}/title/c1/`,
  score: 6,
  body: 'Just pass exams &amp; network.',
  distinguished: null,
  stickied: false,
  ...over,
})

afterEach(() => vi.unstubAllGlobals())

describe('replyFromRecord', () => {
  it('passes a top-level reply through, its text decoded', () => {
    expect(replyFromRecord(record(), POST)).toMatchObject({
      id: 'c1',
      author: 'someone',
      score: 6,
      body: 'Just pass exams & network.',
      url: `https://www.reddit.com/r/actuary/comments/${POST}/title/c1/`,
    })
  })

  it('drops a reply to a reply, a moderator’s, a bot’s and a removed one', () => {
    expect(replyFromRecord(record({ parent_id: 't1_other' }), POST)).toBeNull()
    expect(replyFromRecord(record({ distinguished: 'moderator' }), POST)).toBeNull()
    expect(replyFromRecord(record({ author: 'AutoModerator' }), POST)).toBeNull()
    expect(replyFromRecord(record({ body: '[removed]' }), POST)).toBeNull()
    expect(replyFromRecord(record({ author: '[deleted]' }), POST)).toBeNull()
    expect(replyFromRecord(record({ permalink: '/r/other/comments/abc123/t/c1/' }), POST)).toBeNull()
  })
})

describe('replyBody', () => {
  it('keeps paragraphs, closes up blank runs and cuts a long reply at a word', () => {
    expect(replyBody('One.\n\n\n\nTwo.')).toBe('One.\n\nTwo.')
    const long = replyBody('word '.repeat(200))!
    expect(long.length).toBeLessThanOrEqual(601)
    expect(long.endsWith('word…')).toBe(true)
  })
})

describe('repliesFromArchive', () => {
  it('keeps the three highest scored, the earlier on a tie', () => {
    const replies = repliesFromArchive(
      {
        data: [
          record({ id: 'a', score: 1 }),
          record({ id: 'b', score: 9 }),
          record({ id: 'c', score: 4, created_utc: 1792417400 }),
          record({ id: 'd', score: 4, created_utc: 1792417300 }),
          record({ id: 'b', score: 9 }),
        ],
      },
      POST,
    )
    expect(replies.map(r => r.id)).toEqual(['b', 'd', 'c'])
  })
})

describe('handler', () => {
  it('answers with the replies', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => ({ data: [record()] }) })))
    const res = mockRes()
    await handler({ method: 'GET', query: { post: POST } }, res)
    expect(res.statusCode).toBe(200)
    expect((res.body as { replies: unknown[] }).replies).toHaveLength(1)
  })

  it('says the archive was busy rather than that there are no replies', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => ({ data: null, error: 'Timeout' }) })))
    const res = mockRes()
    await handler({ method: 'GET', query: { post: POST } }, res)
    expect(res.body).toMatchObject({ replies: [], unavailable: true })
    expect(res.headers['Cache-Control']).toContain('s-maxage=60')
  })

  it('refuses a malformed post id without asking the archive', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const res = mockRes()
    await handler({ method: 'GET', query: { post: '../x' } }, res)
    expect(res.statusCode).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
