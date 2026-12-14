// A post's top replies (`quiz/api/community-replies.js`), read on the client:
// the endpoint has already dropped removed, deleted, moderator and bot
// replies; this is the second check, because a response is still someone
// else's JSON by the time it reaches the page. The words are kept as they came.

export interface CommunityReply {
  id: string
  author: string
  createdAt: Date
  score: number
  body: string
  url: string
}

export interface RepliesAnswer {
  replies: CommunityReply[]
  /** The archive couldn't be read, as against having no replies to show. */
  unavailable: boolean
}

export const REPLIES_ENDPOINT = '/api/community-replies'

export function repliesUrl(postId: string): string {
  return `${REPLIES_ENDPOINT}?post=${encodeURIComponent(postId)}`
}

function isReplyUrl(raw: unknown, postId: string): raw is string {
  if (typeof raw !== 'string') return false
  try {
    const url = new URL(raw)
    return url.protocol === 'https:' && url.hostname === 'www.reddit.com' && url.pathname.startsWith(`/r/actuary/comments/${postId}/`)
  } catch {
    return false
  }
}

const text = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : null)

/** One reply off the wire, or null when it isn't one. */
export function parseReply(raw: unknown, postId: string): CommunityReply | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  const id = text(r.id)
  const author = text(r.author)
  const body = text(r.body)
  if (!id || !author || !body || !isReplyUrl(r.url, postId)) return null
  const createdAt = typeof r.createdAt === 'string' ? new Date(r.createdAt) : null
  if (!createdAt || Number.isNaN(createdAt.getTime())) return null
  const score = typeof r.score === 'number' && Number.isFinite(r.score) ? Math.round(r.score) : 0
  return { id, author, createdAt, score, body, url: r.url }
}

/** The endpoint's answer, in the order it gave, one reply per id. */
export function parseReplies(payload: unknown, postId: string): RepliesAnswer {
  if (!payload || typeof payload !== 'object') return { replies: [], unavailable: true }
  const p = payload as Record<string, unknown>
  const seen = new Set<string>()
  const replies: CommunityReply[] = []
  for (const raw of Array.isArray(p.replies) ? p.replies : []) {
    const reply = parseReply(raw, postId)
    if (!reply || seen.has(reply.id)) continue
    seen.add(reply.id)
    replies.push(reply)
  }
  return { replies, unavailable: p.unavailable === true && replies.length === 0 }
}
