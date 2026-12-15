// Vercel serverless function — the Community tab's **Media**: the newest
// podcast episodes, videos and articles the actuarial bodies publish, read off
// their own RSS and Atom feeds (docs/community.md, "Media").
//
//   GET /api/community-media
//   → { feeds: [{ id, title, kind, place, home, source, checked, feedUrl, ok }],
//       items: [{ id, feed, kind, title, publishedAt, url, image, seconds,
//                 audio, youtubeId, excerpt, body }],
//       asOf }
//
// Why a function: none of these hosts sends CORS headers a page on our origin
// could use, and one CDN entry an hour means one read of each feed per hour
// rather than one per reader.
//
// **Transcribed, never constructed.** Every feed below is one its publisher
// links from its own page (`source`, read on `checked`); nothing is searched
// for. An item's title, date, link, audio file, video id, picture and words are
// passed through as the feed states them. Its words are the feed's own HTML cut
// to plain paragraphs (tags dropped, entities decoded); nothing is summarised.
// Two things are left out: an item with no title, date or link of its own, and
// WordPress's "The post … appeared first on …" trailer, which is the feed
// software's, not the author's. A feed that can't be read is marked `ok: false`
// and the rest still answer.

/** The feeds, by id. `place` is the group in data/communityPlaces.ts that publishes it. */
export const MEDIA_FEEDS = [
  {
    id: 'soa-podcasts',
    title: 'SOA Podcasts',
    kind: 'podcast',
    place: 'soa',
    url: 'https://soapodcasts.libsyn.com/rssfeed',
    home: 'https://www.soa.org/resources/podcasts/',
    source: 'https://www.soa.org/resources/podcasts/',
    checked: '2026-12-15',
  },
  {
    id: 'soa-research-insights',
    title: 'Research Insights',
    kind: 'podcast',
    place: 'soa',
    url: 'https://researchinsights.libsyn.com/rss',
    home: 'https://researchinsights.libsyn.com/',
    source: 'https://www.soa.org/resources/podcasts/',
    checked: '2026-12-15',
  },
  {
    id: 'soa-get-plugged-in',
    title: 'Get Plugged In',
    kind: 'podcast',
    place: 'soa',
    url: 'https://getpluggedin.libsyn.com/rss',
    home: 'https://getpluggedin.libsyn.com/',
    source: 'https://www.soa.org/resources/podcasts/',
    checked: '2026-12-15',
  },
  {
    id: 'akur8-academy-podcast',
    title: 'The Akur8 Academy Podcast',
    kind: 'podcast',
    place: 'akur8-academy-podcast',
    url: 'https://feed.ausha.co/K8k4NTg6k78O',
    home: 'https://podcast.ausha.co/akur8-academy',
    source: 'https://podcast.ausha.co/akur8-academy',
    checked: '2026-12-15',
  },
  {
    id: 'soa-youtube',
    title: 'Society of Actuaries on YouTube',
    kind: 'video',
    place: 'soa',
    url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCQ8zTeS51cePcyIIND_-TNA',
    home: 'https://www.youtube.com/user/SocietyofActuaries',
    source: 'https://www.soa.org/',
    checked: '2026-12-15',
  },
  {
    id: 'cas-youtube',
    title: 'Casualty Actuarial Society on YouTube',
    kind: 'video',
    place: 'cas',
    url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC2z6DDlNnvbm8gA8xXKiueg',
    home: 'https://www.youtube.com/user/CASwebmaster',
    source: 'https://www.casact.org/',
    checked: '2026-12-15',
  },
  {
    id: 'cia-youtube',
    title: 'Canadian Institute of Actuaries on YouTube',
    kind: 'video',
    place: 'cia',
    url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCFSM7L2pvBl-Fjgb2I2aj3g',
    home: 'https://www.youtube.com/@canadianinstituteofactuaries',
    source: 'https://www.cia-ica.ca/',
    checked: '2026-12-15',
  },
  {
    id: 'actuaries-institute-youtube',
    title: 'Actuaries Institute on YouTube',
    kind: 'video',
    place: 'actuaries-institute',
    url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCWj3gsgnMMEFqRb4SD3854Q',
    home: 'https://www.youtube.com/@ActuariesInstituteAu',
    source: 'https://www.actuaries.asn.au/',
    checked: '2026-12-15',
  },
  {
    id: 'coaching-actuaries-youtube',
    title: 'Coaching Actuaries on YouTube',
    kind: 'video',
    place: 'coaching-actuaries-discord',
    url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC8ATl8sQ7UjCDOBZ74R6_Ew',
    home: 'https://www.youtube.com/user/coachingactuaries',
    source: 'https://www.coachingactuaries.com/',
    checked: '2026-12-15',
  },
  {
    id: 'actuarial-review',
    title: 'Actuarial Review',
    kind: 'article',
    place: 'actuarial-review',
    url: 'https://ar.casact.org/feed/',
    home: 'https://ar.casact.org/',
    source: 'https://ar.casact.org/',
    checked: '2026-12-15',
  },
  {
    id: 'actuarial-talk',
    title: 'Actuarial Talk',
    kind: 'podcast',
    place: 'actuarial-talk',
    url: 'https://feeds.buzzsprout.com/2184532.rss',
    home: 'https://www.buzzsprout.com/2184532',
    source: 'https://www.buzzsprout.com/2184532',
    checked: '2026-12-15',
  },
  {
    id: 'the-actuary-podcast',
    title: 'The Actuary Podcast',
    kind: 'podcast',
    place: 'the-actuary-podcast',
    url: 'https://rss.buzzsprout.com/1854959.rss',
    home: 'https://www.theactuary.com/sections/knowledge/podcasts',
    source: 'https://rss.buzzsprout.com/1854959.rss',
    checked: '2026-12-15',
  },
  {
    id: 'we-are-actuaries',
    title: 'We Are Actuaries',
    kind: 'podcast',
    place: 'we-are-actuaries',
    url: 'https://feeds.buzzsprout.com/2066242.rss',
    home: 'https://guardianactuarial.com.au/podcast',
    source: 'https://www.buzzsprout.com/2066242',
    checked: '2026-12-15',
  },
  {
    id: 'critical-point',
    title: 'Critical Point',
    kind: 'podcast',
    place: 'critical-point',
    url: 'https://rss.buzzsprout.com/173398.rss',
    home: 'https://www.milliman.com',
    source: 'https://rss.buzzsprout.com/173398.rss',
    checked: '2026-12-15',
  },
  {
    id: 'the-reinsurance-podcast',
    title: 'The Reinsurance Podcast',
    kind: 'podcast',
    place: 'the-reinsurance-podcast',
    url: 'https://anchor.fm/s/7e741c8c/podcast/rss',
    home: 'https://supercede.com/podcasts',
    source: 'https://supercede.com/podcasts',
    checked: '2026-12-15',
  },
  {
    id: 'sai-youtube',
    title: 'Society of Actuaries in Ireland on YouTube',
    kind: 'video',
    place: 'society-of-actuaries-in-ireland',
    url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCbqwt3Slk9Thscb1RW8mRUw',
    home: 'https://www.youtube.com/channel/UCbqwt3Slk9Thscb1RW8mRUw',
    source: 'https://web.actuaries.ie/',
    checked: '2026-12-15',
  },
  {
    id: 'iaa-youtube',
    title: 'International Actuarial Association on YouTube',
    kind: 'video',
    place: 'iaa',
    url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCJKMcPnHQ2lsE3DwIuUbNTg',
    home: 'https://www.youtube.com/user/actuariesORG',
    source: 'https://actuaries.org/',
    checked: '2026-12-15',
  },
  {
    id: 'etched-actuarial',
    title: 'Etched Actuarial',
    kind: 'video',
    place: 'etched-actuarial',
    url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCKxgukKbWx23BaErgv5Rm-g',
    home: 'https://www.youtube.com/@EtchedActuarial',
    source: 'https://www.youtube.com/@EtchedActuarial',
    checked: '2026-12-15',
  },
]

/** The newest items a feed gives, at most. */
const PER_FEED = 12
const FETCH_TIMEOUT_MS = 8000
const EXCERPT_CHARS = 280
/** An item's words, at most: an article is read here, a long one finished on its site. */
const BODY_CHARS = 12000
const MAX_FEED_BYTES = 3_000_000

const CACHE_FOUND = 'public, max-age=0, s-maxage=3600, stale-while-revalidate=21600'
const CACHE_FAILED = 'public, max-age=0, s-maxage=120'

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', middot: '·', bull: '•', copy: '©', reg: '®', trade: '™', eacute: 'é', egrave: 'è', agrave: 'à', ccedil: 'ç', ocirc: 'ô' }

/** `&amp;`, `&#8217;`, `&#x2019;` and the common named entities, as characters. */
export function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, ref) => {
    if (ref[0] === '#') {
      const code = ref[1] === 'x' || ref[1] === 'X' ? parseInt(ref.slice(2), 16) : parseInt(ref.slice(1), 10)
      return Number.isFinite(code) && code > 0 && code < 0x110000 ? String.fromCodePoint(code) : ''
    }
    return NAMED[ref.toLowerCase()] ?? whole
  })
}

/** A tag's raw content (CDATA unwrapped), or null. Namespaced names (`itunes:duration`) are fine. */
function tagText(xml, name) {
  const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'))
  if (!m) return null
  const inner = m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  return inner
}

/** An attribute of a tag's first occurrence, or null. */
function tagAttr(xml, name, attr, where = null) {
  const re = new RegExp(`<${name}\\s[^>]*>`, 'gi')
  for (const m of xml.matchAll(re)) {
    if (where && !where.test(m[0])) continue
    const a = m[0].match(new RegExp(`\\s${attr}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'))
    if (a) return decodeEntities(a[2] ?? a[3])
  }
  return null
}

/** Plain text, one line: tags dropped, entities decoded, spaces collapsed. */
function plain(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
}

/** A feed's HTML as plain paragraphs: a block element or a line break ends one. */
export function paragraphsOf(html) {
  if (typeof html !== 'string' || !html.trim()) return []
  const cleaned = html
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<(script|style|iframe|noscript)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<li[^>]*>/gi, '\n• ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|blockquote|ul|ol|figure|tr)>/gi, '\n\n')
  // Text with no markup at all (a YouTube description) keeps its own line breaks.
  const text = decodeEntities(cleaned.replace(/<[^>]+>/g, ''))
  const out = []
  for (const block of text.split(/\n\s*\n/)) {
    const lines = block
      .split('\n')
      .map(l => l.replace(/[ \t ]+/g, ' ').trim())
      .filter(Boolean)
    if (!lines.length) continue
    const para = lines.join('\n')
    if (/^The post .+ appeared first on .+\.$/s.test(para)) continue
    out.push(para)
  }
  return out
}

/** Paragraphs cut to `limit` characters in all, the last at a word with an ellipsis. */
export function capParagraphs(paras, limit) {
  const out = []
  let used = 0
  for (const p of paras) {
    if (used + p.length <= limit) {
      out.push(p)
      used += p.length
      continue
    }
    const room = limit - used
    if (room > 80) {
      const cut = p.slice(0, room)
      const space = cut.lastIndexOf(' ')
      out.push(`${(space > room * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.–—-]+$/, '')}…`)
    }
    break
  }
  return out
}

/** The start of the words, one line, cut at a word. */
export function excerptFrom(paras) {
  const text = paras.join(' ').replace(/\s+/g, ' ').trim()
  if (!text) return null
  if (text.length <= EXCERPT_CHARS) return text
  const cut = text.slice(0, EXCERPT_CHARS)
  const space = cut.lastIndexOf(' ')
  return `${(space > EXCERPT_CHARS * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.–—-]+$/, '')}…`
}

/** "15:24", "1:02:03" or a count of seconds, as seconds; null for anything else. */
export function durationSeconds(raw) {
  if (typeof raw !== 'string') return null
  const t = raw.trim()
  if (/^\d+$/.test(t)) return Number(t) > 0 ? Number(t) : null
  const parts = t.split(':')
  if (parts.length < 2 || parts.length > 3 || !parts.every(p => /^\d{1,2}$|^\d+$/.test(p))) return null
  const s = parts.reduce((acc, p) => acc * 60 + Number(p), 0)
  return s > 0 ? s : null
}

/** An https address as given, or null. Feeds are someone else's text. */
export function httpsUrl(raw) {
  if (typeof raw !== 'string') return null
  const t = decodeEntities(raw.trim())
  try {
    const u = new URL(t)
    return u.protocol === 'https:' ? u.toString() : null
  } catch {
    return null
  }
}

/** An http(s) address as https where the host serves both (the link out), else null. */
function linkUrl(raw) {
  if (typeof raw !== 'string') return null
  const t = decodeEntities(raw.trim())
  try {
    const u = new URL(t)
    if (u.protocol === 'http:') u.protocol = 'https:'
    return u.protocol === 'https:' ? u.toString() : null
  } catch {
    return null
  }
}

function isoDate(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null
  const d = new Date(plain(raw))
  return Number.isFinite(d.getTime()) ? d.toISOString() : null
}

/** A short, stable id for an item: its feed and a hash of its guid or link. */
function itemId(feedId, key) {
  let h = 0x811c9dc5
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return `${feedId}:${(h >>> 0).toString(36)}`
}

/** One RSS `<item>` as a media item, or null when it lacks a title, date or link. */
export function itemFromRss(xml, feed) {
  const title = plain(tagText(xml, 'title') ?? '')
  const publishedAt = isoDate(tagText(xml, 'pubDate') ?? tagText(xml, 'dc:date'))
  const url = linkUrl(plain(tagText(xml, 'link') ?? ''))
  if (!title || !publishedAt || !url) return null
  const enclosureType = tagAttr(xml, 'enclosure', 'type') ?? ''
  const audioUrl = /^audio\//i.test(enclosureType) || /\.(mp3|m4a)(\?|$)/i.test(tagAttr(xml, 'enclosure', 'url') ?? '') ? httpsUrl(tagAttr(xml, 'enclosure', 'url')) : null
  const words = paragraphsOf(tagText(xml, 'content:encoded') ?? tagText(xml, 'description') ?? '')
  const image = httpsUrl(tagAttr(xml, 'itunes:image', 'href')) ?? httpsUrl(tagAttr(xml, 'media:thumbnail', 'url')) ?? httpsUrl(tagAttr(xml, 'media:content', 'url', /medium="image"|type="image\//i))
  const guid = plain(tagText(xml, 'guid') ?? '') || url
  return {
    id: itemId(feed.id, guid),
    feed: feed.id,
    kind: audioUrl ? 'episode' : feed.kind === 'video' ? 'video' : 'article',
    title,
    publishedAt,
    url,
    image,
    seconds: durationSeconds(plain(tagText(xml, 'itunes:duration') ?? '')),
    audio: audioUrl ? { url: audioUrl, type: /^audio\//i.test(enclosureType) ? enclosureType : 'audio/mpeg' } : null,
    youtubeId: null,
    excerpt: excerptFrom(words),
    body: capParagraphs(words, BODY_CHARS),
  }
}

/** One YouTube Atom `<entry>` as a video, or null without a well-formed video id. */
export function itemFromYouTube(xml, feed) {
  const youtubeId = plain(tagText(xml, 'yt:videoId') ?? '')
  if (!/^[A-Za-z0-9_-]{11}$/.test(youtubeId)) return null
  const title = plain(tagText(xml, 'title') ?? '')
  const publishedAt = isoDate(tagText(xml, 'published'))
  if (!title || !publishedAt) return null
  const words = paragraphsOf(tagText(xml, 'media:description') ?? '')
  return {
    id: itemId(feed.id, youtubeId),
    feed: feed.id,
    kind: 'video',
    title,
    publishedAt,
    url: `https://www.youtube.com/watch?v=${youtubeId}`,
    image: `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`,
    seconds: null,
    audio: null,
    youtubeId,
    excerpt: excerptFrom(words),
    body: capParagraphs(words, BODY_CHARS),
  }
}

/** A feed's XML as its newest items, one per id. RSS and Atom (YouTube's) are both read. */
export function itemsFromFeed(xml, feed) {
  if (typeof xml !== 'string') return []
  const atom = /<feed[\s>]/i.test(xml) && /<entry[\s>]/i.test(xml)
  const blocks = atom ? xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) ?? [] : xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? []
  // A podcast's own artwork stands in for an episode that has none.
  const channelImage = atom ? null : httpsUrl(tagAttr(xml.split(/<item[\s>]/i)[0], 'itunes:image', 'href'))
  const seen = new Set()
  const items = []
  for (const block of blocks) {
    const item = atom ? itemFromYouTube(block, feed) : itemFromRss(block, feed)
    if (!item || seen.has(item.id)) continue
    seen.add(item.id)
    if (!item.image && channelImage) item.image = channelImage
    items.push(item)
  }
  return items.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, PER_FEED)
}

async function readFeed(feed) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const response = await fetch(feed.url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/rss+xml, application/atom+xml, application/xml;q=0.9, text/xml;q=0.8',
        'User-Agent': 'ActuarialNotes-Community/1.0 (+https://quiz.actuarialnotes.com)',
      },
    })
    if (!response.ok) throw new Error(`feed ${response.status}`)
    const text = await response.text()
    if (text.length > MAX_FEED_BYTES) throw new Error('feed too large')
    return itemsFromFeed(text, feed)
  } finally {
    clearTimeout(timer)
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    return res.status(405).json({ error: 'Method not allowed' })
  }
  const asOf = new Date().toISOString()
  const results = await Promise.allSettled(MEDIA_FEEDS.map(readFeed))
  const items = []
  const feeds = MEDIA_FEEDS.map((feed, i) => {
    const r = results[i]
    const ok = r.status === 'fulfilled' && r.value.length > 0
    if (ok) items.push(...r.value)
    const { url, ...meta } = feed
    return { ...meta, feedUrl: url, ok }
  })
  items.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  res.setHeader('Cache-Control', items.length ? CACHE_FOUND : CACHE_FAILED)
  return res.status(200).json({ feeds, items, asOf })
}
