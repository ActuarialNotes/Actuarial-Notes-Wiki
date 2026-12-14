import { afterEach, describe, expect, it, vi } from 'vitest'
// Exercises the serverless handler (quiz/api/community-stats.js) with every
// source stubbed: a figure is passed through as its source states it, and one
// source failing takes out only its own group.
import handler, { discordStats, goActuaryStats, outpostStats, redditStats } from '../../api/community-stats.js'

afterEach(() => vi.unstubAllGlobals())

const ABOUT = { about: { stats: { users_count: 1503, topics_count: 5129, posts_count: 588104, active_users_30_days: 127, posts_30_days: 5126 } } }
const POSTS = { latest_posts: [{ topic_title: 'Four by Three', topic_slug: 'four-by-three', topic_id: 12816, post_number: 309, created_at: '2026-12-14T20:40:08.659Z' }] }
const AO_INDEX = `
  <li class="bbp-forum-topic-count">Topics</li><li class="bbp-forum-reply-count">Posts</li>
  <li class="bbp-forum-topic-count">483</li><li class="bbp-forum-reply-count">8,166</li>
  <li class="bbp-forum-topic-count">118</li><li class="bbp-forum-reply-count">1,351</li>`
const AO_FEED = `<rss><channel><title>All Posts</title><item><title>Reply To: Exam 8 &#038; bootcamp</title>
  <link>https://www.actuarialoutpost.com/forums/topic/exam-8/#post-1</link><pubDate>Mon, 14 Dec 2026 06:58:30 +0000</pubDate></item></channel></rss>`
const SUB = { data: [{ subscribers: 77522, _meta: { num_posts: 71939, num_comments: 661756 } }] }
const NEWEST = { data: [{ title: 'IFOA -> CAS', permalink: '/r/actuary/comments/abc/ifoa_cas/', created_utc: 1797282584 }] }
const INVITE = { approximate_member_count: 4278, approximate_presence_count: 348 }

describe('each source', () => {
  it('GoActuary: its counts and newest post', () => {
    expect(goActuaryStats(ABOUT, POSTS)).toMatchObject({
      members: 1503, topics: 5129, posts: 588104, activeMonth: 127, postsMonth: 5126,
      lastPost: { title: 'Four by Three', url: 'https://community.goactuary.com/t/four-by-three/12816/309' },
    })
    expect(goActuaryStats({}, POSTS)).toBeNull()
  })

  it('Actuarial Outpost: its forums summed, its newest post without "Reply To"', () => {
    expect(outpostStats(AO_INDEX, AO_FEED)).toMatchObject({
      members: null, topics: 601, posts: 9517,
      lastPost: { title: 'Exam 8 & bootcamp', at: '2026-12-14T06:58:30.000Z' },
    })
    expect(outpostStats('<html></html>', AO_FEED)).toBeNull()
  })

  it('r/actuary: the archive’s counts and newest post', () => {
    expect(redditStats(SUB, NEWEST)).toMatchObject({
      members: 77522, posts: 71939, comments: 661756,
      lastPost: { title: 'IFOA -> CAS', url: 'https://www.reddit.com/r/actuary/comments/abc/ifoa_cas/' },
    })
    expect(redditStats(SUB, { data: [{ title: 'x', permalink: '/r/other/comments/1/', created_utc: 1 }] })?.lastPost).toBeNull()
  })

  it('Discord: members and online now', () => {
    expect(discordStats(INVITE)).toMatchObject({ members: 4278, online: 348 })
    expect(discordStats({ message: 'Unknown Invite' })).toBeNull()
  })
})

describe('handler', () => {
  it('answers with the groups whose sources answered', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url: string) => {
      const body = url.includes('goactuary.com/about') ? ABOUT
        : url.includes('goactuary.com/posts') ? POSTS
        : url.includes('discord.com') ? INVITE
        : null
      if (body === null) return { ok: false, status: 503 }
      return { ok: true, json: async () => body, text: async () => JSON.stringify(body) }
    }))
    const res = { statusCode: 0, body: undefined as unknown, headers: {} as Record<string, string>,
      status(c: number) { res.statusCode = c; return res }, json(p: unknown) { res.body = p; return res },
      setHeader(k: string, v: string) { res.headers[k] = v } }
    await handler({ method: 'GET' }, res)
    expect(res.statusCode).toBe(200)
    expect(Object.keys((res.body as { groups: object }).groups).sort()).toEqual(['coaching-actuaries-discord', 'goactuary'])
    expect(res.headers['Cache-Control']).toContain('s-maxage=3600')
  })
})
