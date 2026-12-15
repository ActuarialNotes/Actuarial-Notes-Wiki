import { afterEach, describe, expect, it, vi } from 'vitest'
// Exercises the serverless handler (quiz/api/community-media.js) with the
// feeds stubbed: what an RSS or Atom item becomes, and what is refused.
import handler, {
  capParagraphs,
  decodeEntities,
  durationSeconds,
  httpsUrl,
  itemsFromFeed,
  MEDIA_FEEDS,
  paragraphsOf,
} from '../../api/community-media.js'
import { COMMUNITY_PLACES } from '@/data/communityPlaces'
import { parseMedia } from './community/media'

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

const podcast = { id: 'pod', kind: 'podcast' }
const RSS = `<?xml version="1.0"?><rss><channel><title>Show</title>
<itunes:image href="https://static.example.com/show.png"/>
<item>
  <title>Episode &amp; one</title>
  <pubDate>Wed, 09 Dec 2026 15:00:00 +0000</pubDate>
  <guid isPermaLink="false"><![CDATA[g1]]></guid>
  <link><![CDATA[https://show.example.com/ep1]]></link>
  <content:encoded><![CDATA[<p>First <b>para</b>.</p><p style="x">Second &#8217;para&#8217;.</p><script>bad()</script><ul><li>a</li><li>b</li></ul>]]></content:encoded>
  <enclosure url="https://traffic.example.com/ep1.mp3" length="1" type="audio/mpeg" />
  <itunes:duration>15:24</itunes:duration>
</item>
<item>
  <title>No date</title>
  <link>https://show.example.com/ep2</link>
</item>
<item>
  <title>Plain post</title>
  <pubDate>Tue, 01 Sep 2026 16:59:45 +0000</pubDate>
  <link>http://show.example.com/post</link>
  <description><![CDATA[<p>Body.</p><p>The post <a href="x">Plain post</a> appeared first on <a href="y">Mag</a>.</p>]]></description>
  <enclosure url="http://insecure.example.com/a.mp3" type="audio/mpeg" />
</item>
</channel></rss>`

const ATOM = `<feed xmlns="http://www.w3.org/2005/Atom"><title>Chan</title>
<entry><id>yt:video:N4tGrUJPOuc</id><yt:videoId>N4tGrUJPOuc</yt:videoId><title>A video</title>
<published>2026-11-20T15:43:59+00:00</published>
<media:group><media:description>Line one.
Line two.

Next para.</media:description></media:group></entry>
<entry><yt:videoId>"><script></yt:videoId><title>Bad</title><published>2026-11-20T15:43:59+00:00</published></entry>
</feed>`

afterEach(() => vi.unstubAllGlobals())

describe('reading a feed', () => {
  it('reads an episode: its audio, length, artwork and words', () => {
    const [ep, post] = itemsFromFeed(RSS, podcast)
    expect(ep).toMatchObject({
      kind: 'episode',
      title: 'Episode & one',
      publishedAt: '2026-12-09T15:00:00.000Z',
      url: 'https://show.example.com/ep1',
      image: 'https://static.example.com/show.png',
      seconds: 924,
      audio: { url: 'https://traffic.example.com/ep1.mp3', type: 'audio/mpeg' },
      body: ['First para.', 'Second ’para’.', '• a', '• b'],
    })
    expect(ep.id).toMatch(/^pod:/)
    // An http audio file can't play on an https page, so the item is an article that links out.
    expect(post).toMatchObject({ kind: 'article', url: 'https://show.example.com/post', audio: null, body: ['Body.'] })
  })

  it('drops an item with no date', () => {
    expect(itemsFromFeed(RSS, podcast).map(i => i.title)).not.toContain('No date')
  })

  it('reads a YouTube entry and refuses a malformed video id', () => {
    const items = itemsFromFeed(ATOM, { id: 'yt', kind: 'video' })
    expect(items).toHaveLength(1)
    expect(items[0]).toMatchObject({
      kind: 'video',
      youtubeId: 'N4tGrUJPOuc',
      url: 'https://www.youtube.com/watch?v=N4tGrUJPOuc',
      image: 'https://i.ytimg.com/vi/N4tGrUJPOuc/hqdefault.jpg',
      body: ['Line one.\nLine two.', 'Next para.'],
    })
  })

  it('answers nothing for what isn’t a feed', () => {
    expect(itemsFromFeed('<html>blocked</html>', podcast)).toEqual([])
    expect(itemsFromFeed(undefined, podcast)).toEqual([])
  })
})

describe('the helpers', () => {
  it('decodes entities', () => {
    expect(decodeEntities('A &amp; B &#8211; &#x2019;s &nbsp;&bogus;')).toBe('A & B – ’s  &bogus;')
  })
  it('reads a length', () => {
    expect(durationSeconds('15:24')).toBe(924)
    expect(durationSeconds('1:02:03')).toBe(3723)
    expect(durationSeconds('1800')).toBe(1800)
    expect(durationSeconds('soon')).toBeNull()
  })
  it('keeps only https addresses', () => {
    expect(httpsUrl('https://a.example.com/x?a=1&amp;b=2')).toBe('https://a.example.com/x?a=1&b=2')
    expect(httpsUrl('http://a.example.com/')).toBeNull()
    expect(httpsUrl('javascript:alert(1)')).toBeNull()
  })
  it('cuts the words at a word', () => {
    const out = capParagraphs(['a'.repeat(50), 'word '.repeat(60)], 200)
    expect(out[0]).toBe('a'.repeat(50))
    expect(out[1].endsWith('…')).toBe(true)
    expect(out.join('').length).toBeLessThanOrEqual(201)
  })
  it('drops markup it never shows', () => {
    expect(paragraphsOf('<style>p{}</style><p>Hi</p><iframe src="x"></iframe>')).toEqual(['Hi'])
  })
})

describe('the catalogue', () => {
  it('names a group the catalogue holds for every feed, and https addresses', () => {
    const places = new Set(COMMUNITY_PLACES.map(p => p.id))
    const ids = new Set<string>()
    for (const f of MEDIA_FEEDS) {
      expect(ids.has(f.id)).toBe(false)
      ids.add(f.id)
      expect(places.has(f.place), f.id).toBe(true)
      for (const u of [f.url, f.home, f.source]) expect(u.startsWith('https://'), `${f.id} ${u}`).toBe(true)
      expect(f.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })
})

describe('handler', () => {
  it('answers every feed, marking the ones that failed, and what the client reads back', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url: string) => {
      if (url.includes('youtube')) return new Response(ATOM, { status: 200 })
      if (url.includes('ar.casact')) return new Response('nope', { status: 403 })
      return new Response(RSS, { status: 200 })
    }))
    const res = mockRes()
    await handler({ method: 'GET' }, res)
    const body = res.body as { feeds: { id: string; ok: boolean; feedUrl: string }[]; items: unknown[] }
    expect(res.statusCode).toBe(200)
    expect(body.feeds).toHaveLength(MEDIA_FEEDS.length)
    expect(body.feeds.find(f => f.id === 'actuarial-review')?.ok).toBe(false)
    expect(body.feeds.find(f => f.id === 'soa-podcasts')).toMatchObject({ ok: true, feedUrl: 'https://soapodcasts.libsyn.com/rssfeed' })
    expect(res.headers['Cache-Control']).toContain('s-maxage=3600')
    const parsed = parseMedia(JSON.parse(JSON.stringify(body)))
    expect(parsed.items.length).toBe(body.items.length)
  })

  it('refuses other methods', async () => {
    const res = mockRes()
    await handler({ method: 'POST' }, res)
    expect(res.statusCode).toBe(405)
  })
})
