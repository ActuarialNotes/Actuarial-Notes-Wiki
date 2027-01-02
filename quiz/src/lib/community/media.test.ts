import { describe, expect, it } from 'vitest'
import {
  durationLabel,
  filterMedia,
  fromSources,
  mediaFilterOptions,
  mediaSourceOptions,
  mediaSourcesParam,
  resolveMediaSources,
  searchMedia,
  mediaForPlace,
  mediaDetails,
  parseMedia,
  placesWithMedia,
  resolveMediaFilter,
  youtubeEmbedUrl,
  youtubeMessage,
  readYoutubeInfo,
} from './media'

const feeds = [
  { id: 'soa-podcasts', title: 'SOA Podcasts', kind: 'podcast', place: 'soa', home: 'https://www.soa.org/resources/podcasts/', source: 'https://www.soa.org/resources/podcasts/', checked: '2026-12-15', feedUrl: 'https://soapodcasts.libsyn.com/rssfeed', ok: true },
  { id: 'cas-youtube', title: 'CAS on YouTube', kind: 'video', place: 'cas', home: 'https://www.youtube.com/user/CASwebmaster', source: 'https://www.casact.org/', checked: '2026-12-15', feedUrl: null, ok: true },
  { id: 'ar', title: 'Actuarial Review', kind: 'article', place: null, home: 'https://ar.casact.org/', source: 'https://ar.casact.org/', checked: '2026-12-15', feedUrl: null, ok: false },
]
const episode = { id: 'soa-podcasts:a', feed: 'soa-podcasts', kind: 'episode', title: 'ALM', publishedAt: '2026-12-09T15:00:00.000Z', url: 'https://soapodcasts.libsyn.com/alm', image: null, seconds: 924, audio: { url: 'https://traffic.libsyn.com/x.mp3', type: 'audio/mpeg' }, youtubeId: null, excerpt: 'About ALM.', body: ['About ALM.'] }
const video = { id: 'cas-youtube:b', feed: 'cas-youtube', kind: 'video', title: 'Brand', publishedAt: '2026-12-10T15:00:00.000Z', url: 'https://www.youtube.com/watch?v=N4tGrUJPOuc', image: 'https://i.ytimg.com/vi/N4tGrUJPOuc/hqdefault.jpg', seconds: null, audio: null, youtubeId: 'N4tGrUJPOuc', excerpt: null, body: [] }
const article = { id: 'ar:c', feed: 'ar', kind: 'article', title: 'Volcanoes', publishedAt: '2026-11-01T00:00:00.000Z', url: 'https://ar.casact.org/volcanoes/', image: null, seconds: null, audio: null, youtubeId: null, excerpt: 'x', body: ['One.', 'Two.'] }

describe('parseMedia', () => {
  it('reads feeds and items, newest first', () => {
    const m = parseMedia({ feeds, items: [episode, article, video], asOf: '2026-12-15T00:00:00.000Z' })
    expect(m.feeds).toHaveLength(3)
    expect(m.items.map(i => i.id)).toEqual(['cas-youtube:b', 'soa-podcasts:a', 'ar:c'])
    expect(m.asOf?.toISOString()).toBe('2026-12-15T00:00:00.000Z')
  })

  it('drops what isn’t one: no audio for an episode, a bad video id, an unknown feed, a non-https link', () => {
    const m = parseMedia({
      feeds,
      items: [
        { ...episode, audio: null },
        { ...video, youtubeId: 'javascript:' },
        { ...article, id: 'x', feed: 'elsewhere' },
        { ...article, id: 'y', url: 'javascript:alert(1)' },
        { ...article, id: 'z', url: 'http://ar.casact.org/' },
        { ...article, id: 'w', publishedAt: 'soon' },
        article,
        article,
      ],
    })
    expect(m.items.map(i => i.id)).toEqual(['ar:c'])
  })

  it('keeps an audio file only on https', () => {
    const m = parseMedia({ feeds, items: [{ ...episode, audio: { url: 'http://x/y.mp3', type: 'audio/mpeg' } }] })
    expect(m.items).toHaveLength(0)
  })

  it('answers nothing for nonsense', () => {
    expect(parseMedia(null)).toEqual({ feeds: [], items: [], asOf: null })
    expect(parseMedia({ feeds: 'x', items: 3 })).toEqual({ feeds: [], items: [], asOf: null })
  })
})

describe('the filter', () => {
  const m = parseMedia({ feeds, items: [episode, video, article] })
  it('offers All and each kind held, with counts', () => {
    expect(mediaFilterOptions(m.items)).toEqual([
      { value: 'all', label: 'All', count: 3 },
      { value: 'episode', label: 'Podcasts', count: 1 },
      { value: 'video', label: 'Videos', count: 1 },
      { value: 'article', label: 'Articles', count: 1 },
    ])
    expect(mediaFilterOptions(m.items.filter(i => i.kind !== 'video')).map(o => o.value)).toEqual(['all', 'episode', 'article'])
  })
  it('filters by kind', () => {
    expect(filterMedia(m.items, 'video').map(i => i.id)).toEqual(['cas-youtube:b'])
    expect(filterMedia(m.items, 'all')).toHaveLength(3)
  })
  it('searches titles, feed names and the item’s own words, newest first', () => {
    expect(searchMedia(m.items, m.feeds, '')).toHaveLength(3)
    expect(searchMedia(m.items, m.feeds, 'volcano').map(i => i.id)).toEqual(['ar:c'])
    expect(searchMedia(m.items, m.feeds, 'about alm').map(i => i.id)).toEqual(['soa-podcasts:a'])
    expect(searchMedia(m.items, m.feeds, m.feeds[0].title).map(i => i.feed)).toEqual([m.feeds[0].id])
    expect(searchMedia(m.items, m.feeds, 'zzzz')).toEqual([])
  })
  it('narrows to the chosen feeds, read from the address', () => {
    const chosen = resolveMediaSources('ar,elsewhere,cas-youtube', m.feeds)
    expect([...chosen].sort()).toEqual(['ar', 'cas-youtube'])
    expect(mediaSourcesParam(chosen)).toBe('ar,cas-youtube')
    expect(mediaSourcesParam(new Set())).toBeNull()
    expect(fromSources(m.items, chosen).map(i => i.id)).toEqual(['cas-youtube:b', 'ar:c'])
    expect(fromSources(m.items, new Set())).toHaveLength(3)
  })
  it('offers each feed with an item, podcasts first', () => {
    expect(mediaSourceOptions(m.feeds, m.items).map(o => [o.value, o.group])).toEqual([
      ['soa-podcasts', 'Podcasts'],
      ['cas-youtube', 'YouTube channels'],
      ['ar', 'Magazines'],
    ])
    expect(mediaSourceOptions(m.feeds, m.items.filter(i => i.kind === 'video')).map(o => o.value)).toEqual(['cas-youtube'])
  })
  it('resolves the address, then the last choice, then All', () => {
    expect(resolveMediaFilter('video', null)).toBe('video')
    expect(resolveMediaFilter('nonsense', 'article')).toBe('article')
    expect(resolveMediaFilter(null, null)).toBe('all')
  })
})

describe('helpers', () => {
  const m = parseMedia({ feeds, items: [episode, video, article] })
  it('says a length', () => {
    expect(durationLabel(null)).toBeNull()
    expect(durationLabel(45)).toBe('45 s')
    expect(durationLabel(924)).toBe('15 min')
    expect(durationLabel(3723)).toBe('1 h 02 min')
  })
  it('writes a row’s line', () => {
    expect(mediaDetails(m.items[1], m.feeds[0], new Date('2026-12-11T15:00:00Z')).map(d => d.text).join(' · ')).toBe('SOA Podcasts · 2d · 15 min')
  })
  it('embeds on the privacy-enhanced host', () => {
    expect(youtubeEmbedUrl('N4tGrUJPOuc')).toMatch(/^https:\/\/www\.youtube-nocookie\.com\/embed\/N4tGrUJPOuc\?/)
  })
  it('plays a video on its own, muted', () => {
    const q = new URL(youtubeEmbedUrl('N4tGrUJPOuc')).searchParams
    expect(q.get('autoplay')).toBe('1')
    expect(q.get('mute')).toBe('1')
    expect(q.get('playsinline')).toBe('1')
  })
  it('hides YouTube’s own controls and lets the popup drive the player', () => {
    const q = new URL(youtubeEmbedUrl('N4tGrUJPOuc', 'https://quiz.actuarialnotes.com')).searchParams
    expect(q.get('controls')).toBe('0')
    expect(q.get('cc_load_policy')).toBe('0')
    expect(q.get('enablejsapi')).toBe('1')
    expect(q.get('origin')).toBe('https://quiz.actuarialnotes.com')
    expect(JSON.parse(youtubeMessage('unMute'))).toEqual({ event: 'command', func: 'unMute', args: [] })
  })
  it('reads what the player reports', () => {
    expect(readYoutubeInfo(JSON.stringify({ event: 'infoDelivery', info: { playerState: 1, muted: true } }))).toEqual({ playing: true, muted: true })
    expect(readYoutubeInfo({ event: 'infoDelivery', info: { playerState: 2 } })).toEqual({ playing: false })
    expect(readYoutubeInfo(JSON.stringify({ event: 'onReady' }))).toBeNull()
    expect(readYoutubeInfo('not json')).toBeNull()
    expect(readYoutubeInfo({ event: 'infoDelivery', info: { currentTime: 3 } })).toBeNull()
  })
  it('finds a group’s newest items', () => {
    expect(mediaForPlace(m, 'soa').map(i => i.id)).toEqual(['soa-podcasts:a'])
    expect(mediaForPlace(m, 'nowhere')).toEqual([])
    expect([...placesWithMedia(m.feeds)].sort()).toEqual(['cas', 'soa'])
  })
})
