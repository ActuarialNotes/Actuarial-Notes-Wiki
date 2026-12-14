// Vercel serverless function — the Community tab's group figures: how many
// members a group has, how much is posted there and when the last post went up.
//
//   GET /api/community-stats
//   → { groups: { [placeId]: { members, online, topics, posts, comments,
//                              activeMonth, postsMonth, lastPost, from } }, asOf }
//
// Each figure is read off the group's own public counts, one source a group:
//
// - GoActuary: its Discourse forum's /about.json (members, topics, posts, the
//   last 30 days) and /posts.json (the newest post).
// - Actuarial Outpost: its bbPress forum index (each forum's Topics and Posts
//   columns, summed) and the forum's own feed of all posts (the newest one).
// - r/actuary: the Arctic Shift archive's record of the subreddit (members,
//   posts, comments) and its newest post. Reddit refuses servers (see
//   community-feed.js), so the archive is the one way in.
// - Coaching Actuaries Discord: Discord's public invite (members, online now).
//
// SOA Engage, the CAS's community and the CIA publish no counts a server can
// read, so they get none. **Transcribed, never constructed**: a figure is
// passed through as the source states it or left out. Nothing is estimated,
// and one source failing takes out only its own group's figures.

const FETCH_TIMEOUT_MS = 8000
const UA = 'ActuarialNotes-Community/1.0 (+https://quiz.actuarialnotes.com)'

// An hour at the edge: these counts move slowly, and the "last post" is only
// ever printed as how long ago.
const CACHE_FOUND = 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'
const CACHE_FAILED = 'public, max-age=0, s-maxage=120'

const GOACTUARY = 'https://community.goactuary.com'
const OUTPOST = 'https://www.actuarialoutpost.com'
const ARCHIVE = 'https://arctic-shift.photon-reddit.com/api'
const DISCORD_INVITE = '854tcjEWxr'

const num = v => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.round(v) : null)
const iso = v => {
  if (typeof v !== 'string' && typeof v !== 'number') return null
  const d = typeof v === 'number' ? new Date(v * 1000) : new Date(v)
  return Number.isNaN(d.getTime()) ? null : d.toISOString()
}
const decode = s =>
  s
    .replace(/&#0?38;|&amp;/g, '&')
    .replace(/&#8211;/g, '–')
    .replace(/&#8217;/g, '’')
    .replace(/&#8220;|&#8221;|&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim()

function lastPost(title, url, at, host) {
  if (typeof title !== 'string' || !title.trim() || !at) return null
  try {
    const u = new URL(url)
    if (u.protocol !== 'https:' || u.hostname !== host) return null
  } catch {
    return null
  }
  return { title: decode(title), url, at }
}

/** GoActuary's /about.json and /posts.json as its figures. */
export function goActuaryStats(about, posts) {
  const s = about && about.about && about.about.stats
  if (!s || typeof s !== 'object') return null
  const latest = posts && Array.isArray(posts.latest_posts) ? posts.latest_posts[0] : null
  const url = latest && typeof latest.topic_slug === 'string' && num(latest.topic_id) !== null
    ? `${GOACTUARY}/t/${latest.topic_slug}/${latest.topic_id}/${num(latest.post_number) ?? 1}`
    : null
  return {
    members: num(s.users_count),
    online: null,
    topics: num(s.topics_count),
    posts: num(s.posts_count),
    comments: null,
    activeMonth: num(s.active_users_30_days),
    postsMonth: num(s.posts_30_days),
    lastPost: latest && url ? lastPost(latest.topic_title, url, iso(latest.created_at), 'community.goactuary.com') : null,
    from: { name: 'GoActuary’s own counts', url: `${GOACTUARY}/about` },
  }
}

/** Actuarial Outpost's forum index (HTML) and its feed of all posts (RSS) as its figures. */
export function outpostStats(indexHtml, feedXml) {
  if (typeof indexHtml !== 'string') return null
  let topics = 0
  let posts = 0
  let rows = 0
  for (const m of indexHtml.matchAll(/class="bbp-forum-topic-count">([\d,]+)<[\s\S]*?class="bbp-forum-reply-count">([\d,]+)</g)) {
    topics += Number(m[1].replace(/,/g, ''))
    posts += Number(m[2].replace(/,/g, ''))
    rows += 1
  }
  if (!rows) return null
  let latest = null
  if (typeof feedXml === 'string') {
    const item = feedXml.match(/<item>([\s\S]*?)<\/item>/)
    if (item) {
      const title = item[1].match(/<title>([^<]*)<\/title>/)
      const link = item[1].match(/<link>([^<]*)<\/link>/)
      const date = item[1].match(/<pubDate>([^<]*)<\/pubDate>/)
      if (title && link && date) latest = lastPost(title[1].replace(/^Reply To:\s*/, ''), link[1].trim(), iso(date[1]), 'www.actuarialoutpost.com')
    }
  }
  return {
    members: null,
    online: null,
    topics,
    posts,
    comments: null,
    activeMonth: null,
    postsMonth: null,
    lastPost: latest,
    from: { name: 'Actuarial Outpost’s forum index', url: `${OUTPOST}/forums/` },
  }
}

/** The archive's record of r/actuary and its newest post as the subreddit's figures. */
export function redditStats(subreddit, newest) {
  const s = subreddit && Array.isArray(subreddit.data) ? subreddit.data[0] : null
  if (!s || typeof s !== 'object') return null
  const meta = s._meta && typeof s._meta === 'object' ? s._meta : {}
  const p = newest && Array.isArray(newest.data) ? newest.data[0] : null
  const url = p && typeof p.permalink === 'string' && p.permalink.startsWith('/r/actuary/comments/') ? `https://www.reddit.com${p.permalink}` : null
  return {
    members: num(s.subscribers),
    online: null,
    topics: null,
    posts: num(meta.num_posts),
    comments: num(meta.num_comments),
    activeMonth: null,
    postsMonth: null,
    lastPost: p && url ? lastPost(p.title, url, iso(p.created_utc), 'www.reddit.com') : null,
    from: { name: 'the Arctic Shift archive of r/actuary', url: 'https://arctic-shift.photon-reddit.com/' },
  }
}

/** Discord's public invite as the server's figures. */
export function discordStats(invite) {
  if (!invite || typeof invite !== 'object') return null
  const members = num(invite.approximate_member_count)
  if (members === null) return null
  return {
    members,
    online: num(invite.approximate_presence_count),
    topics: null,
    posts: null,
    comments: null,
    activeMonth: null,
    postsMonth: null,
    lastPost: null,
    from: { name: 'Discord’s invite to the server', url: `https://discord.gg/${DISCORD_INVITE}` },
  }
}

async function get(url, kind = 'json') {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { 'User-Agent': UA } })
    if (!response.ok) return null
    return kind === 'json' ? await response.json() : await response.text()
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

/** Every group's figures, each source on its own: a failure leaves its group out. */
export async function readGroupStats() {
  // The archive asks callers to slow down, so its two reads go one after the other.
  const archive = (async () => [
    await get(`${ARCHIVE}/subreddits/search?subreddit=actuary&limit=1`),
    await get(`${ARCHIVE}/posts/search?subreddit=actuary&limit=1&sort=desc`),
  ])()
  const [goAbout, goPosts, aoIndex, aoFeed, [sub, newest], invite] = await Promise.all([
    get(`${GOACTUARY}/about.json`),
    get(`${GOACTUARY}/posts.json`),
    get(`${OUTPOST}/forums/`, 'text'),
    get(`${OUTPOST}/forums/feed/`, 'text'),
    archive,
    get(`https://discord.com/api/v9/invites/${DISCORD_INVITE}?with_counts=true`),
  ])
  const groups = {}
  const add = (id, stats) => { if (stats) groups[id] = stats }
  add('goactuary', goActuaryStats(goAbout, goPosts))
  add('actuarial-outpost', outpostStats(aoIndex, aoFeed))
  add('r-actuary', redditStats(sub, newest))
  add('coaching-actuaries-discord', discordStats(invite))
  return groups
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    return res.status(405).json({ error: 'Method not allowed' })
  }
  const asOf = new Date().toISOString()
  const groups = await readGroupStats()
  res.setHeader('Cache-Control', Object.keys(groups).length ? CACHE_FOUND : CACHE_FAILED)
  return res.status(200).json({ groups, asOf })
}
