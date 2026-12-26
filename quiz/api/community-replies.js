// Vercel serverless function — a Community post's top replies, so a reader
// sees what people answered without leaving the app.
//
//   GET /api/community-replies?post=<reddit post id>
//   → { replies: [{ id, author, createdAt, score, body, url }], asOf }
//   → { replies: [], asOf }   when the archive has none, or can't be read
//
// Read through the Arctic Shift archive, for the reasons community-feed.js
// gives. The same rule holds: **transcribed, never constructed.** A reply's
// words are its own, cut only at a word with an ellipsis when long; a reply
// the archive marks removed or deleted, a moderator's or a bot's is dropped.
// Only top-level replies are kept (an answer to the post, not to another
// reply), highest score first: the score as the archive read it, which is
// usually soon after the reply was written.

const ARCHIVE = 'https://arctic-shift.photon-reddit.com/api/comments/search'
const SUBREDDIT = 'actuary'
const LIMIT = 100
const KEEP = 3
const FETCH_TIMEOUT_MS = 8000
const BODY_CHARS = 600

const CACHE_FOUND = 'public, max-age=0, s-maxage=900, stale-while-revalidate=3600'
const CACHE_FAILED = 'public, max-age=0, s-maxage=60'

const BOTS = new Set(['AutoModerator', 'actuary-ModTeam'])

/** A reply's own text, entities decoded and blank runs closed up, cut at a word when long. */
export function replyBody(body) {
  if (typeof body !== 'string') return null
  const text = body
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x200B;/gi, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  if (!text || text === '[removed]' || text === '[deleted]') return null
  if (text.length <= BODY_CHARS) return text
  const cut = text.slice(0, BODY_CHARS)
  const lastSpace = cut.search(/\s\S*$/)
  return `${(lastSpace > BODY_CHARS * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.–—-]+$/, '')}…`
}

/** One archive record as a top-level reply to `postId`, or null when it isn't one to show. */
export function replyFromRecord(record, postId) {
  if (!record || typeof record !== 'object') return null
  const { id, author, created_utc: created, permalink, parent_id: parent } = record
  if (typeof id !== 'string' || !/^[a-z0-9]+$/i.test(id)) return null
  if (parent !== `t3_${postId}`) return null
  if (typeof permalink !== 'string' || !permalink.startsWith(`/r/${SUBREDDIT}/comments/${postId}/`)) return null
  if (typeof created !== 'number' || !Number.isFinite(created) || created <= 0) return null
  if (typeof author !== 'string' || !author || author === '[deleted]' || BOTS.has(author)) return null
  if (record.distinguished === 'moderator' || record.stickied === true) return null
  const body = replyBody(record.body)
  if (!body) return null
  return {
    id,
    author,
    createdAt: new Date(created * 1000).toISOString(),
    score: typeof record.score === 'number' && Number.isFinite(record.score) ? Math.round(record.score) : 0,
    body,
    url: `https://www.reddit.com${permalink}`,
  }
}

/** The archive's answer as a post's top replies: highest score first, the earlier on a tie. */
export function repliesFromArchive(payload, postId) {
  const records = payload && Array.isArray(payload.data) ? payload.data : []
  const seen = new Set()
  const replies = []
  for (const record of records) {
    const reply = replyFromRecord(record, postId)
    if (!reply || seen.has(reply.id)) continue
    seen.add(reply.id)
    replies.push(reply)
  }
  replies.sort((a, b) => b.score - a.score || a.createdAt.localeCompare(b.createdAt))
  return replies.slice(0, KEEP)
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    return res.status(405).json({ error: 'Method not allowed' })
  }
  const asOf = new Date().toISOString()
  const post = typeof req.query?.post === 'string' ? req.query.post : ''
  if (!/^[a-z0-9]{4,12}$/i.test(post)) return res.status(400).json({ error: 'Which post?' })
  const url = `${ARCHIVE}?link_id=${post}&limit=${LIMIT}`
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json', 'User-Agent': 'ActuarialNotes-Community/1.0 (+https://quiz.actuarialnotes.com)' },
    })
    if (!response.ok) throw new Error(`archive ${response.status}`)
    const payload = await response.json()
    // The archive answers a busy moment with `{ data: null, error }`: a failure, not "no replies".
    if (!payload || !Array.isArray(payload.data)) throw new Error('archive busy')
    const replies = repliesFromArchive(payload, post)
    res.setHeader('Cache-Control', CACHE_FOUND)
    return res.status(200).json({ replies, asOf })
  } catch {
    res.setHeader('Cache-Control', CACHE_FAILED)
    return res.status(200).json({ replies: [], asOf, unavailable: true })
  } finally {
    clearTimeout(timer)
  }
}
