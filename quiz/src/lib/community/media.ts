// The Community screen's **Media** tab as data (docs/community.md, "Media"):
// what `/api/community-media` answers, read field by field, and what the tab
// does with it — the kind filter, a row's line, a podcast's length, a video's
// embed address and the latest items a group's popup lists. Pure and tested.
//
// The endpoint reads each publisher's own RSS or Atom feed and passes its words
// through; nothing here rewrites them. A field that isn't the expected shape is
// dropped, and an item missing what makes it one is dropped whole.

import { foldText, rankMatch } from '../appSearch'
import { agoLabel, type RowDetail } from './feed'

export const MEDIA_ENDPOINT = '/api/community-media'

export type MediaFeedKind = 'podcast' | 'video' | 'article'
export type MediaKind = 'episode' | 'video' | 'article'

export interface MediaFeed {
  id: string
  title: string
  kind: MediaFeedKind
  /** The group in the catalogue that publishes it. */
  place: string | null
  /** The show's or channel's own page. */
  home: string
  /** The publisher's page the feed was found on, and the day it was read. */
  source: string
  checked: string
  /** The feed itself, for a podcast app. */
  feedUrl: string | null
  /** Whether it could be read this time. */
  ok: boolean
}

export interface MediaItem {
  id: string
  feed: string
  kind: MediaKind
  title: string
  publishedAt: Date
  url: string
  image: string | null
  /** An episode's length, as its feed gives it. */
  seconds: number | null
  audio: { url: string; type: string } | null
  youtubeId: string | null
  excerpt: string | null
  /** The item's own words, as paragraphs. */
  body: string[]
}

export interface CommunityMedia {
  feeds: MediaFeed[]
  items: MediaItem[]
  asOf: Date | null
}

const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v : null)

function https(v: unknown): string | null {
  const s = str(v)
  if (!s) return null
  try {
    return new URL(s).protocol === 'https:' ? s : null
  } catch {
    return null
  }
}

const FEED_KINDS: readonly MediaFeedKind[] = ['podcast', 'video', 'article']
const ITEM_KINDS: readonly MediaKind[] = ['episode', 'video', 'article']

function parseFeedMeta(raw: unknown): MediaFeed | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  const id = str(r.id)
  const title = str(r.title)
  const home = https(r.home)
  const source = https(r.source)
  if (!id || !title || !home || !source || !FEED_KINDS.includes(r.kind as MediaFeedKind)) return null
  return {
    id,
    title,
    kind: r.kind as MediaFeedKind,
    place: str(r.place),
    home,
    source,
    checked: str(r.checked) ?? '',
    feedUrl: https(r.feedUrl),
    ok: r.ok === true,
  }
}

function parseItem(raw: unknown, feeds: ReadonlySet<string>): MediaItem | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  const id = str(r.id)
  const feed = str(r.feed)
  const title = str(r.title)
  const url = https(r.url)
  const at = str(r.publishedAt) ? new Date(r.publishedAt as string) : null
  if (!id || !feed || !feeds.has(feed) || !title || !url || !at || !Number.isFinite(at.getTime())) return null
  if (!ITEM_KINDS.includes(r.kind as MediaKind)) return null
  const kind = r.kind as MediaKind
  const audioRaw = r.audio && typeof r.audio === 'object' ? (r.audio as Record<string, unknown>) : null
  const audioUrl = https(audioRaw?.url)
  const audio = audioUrl ? { url: audioUrl, type: str(audioRaw?.type) ?? 'audio/mpeg' } : null
  const youtubeId = typeof r.youtubeId === 'string' && /^[A-Za-z0-9_-]{11}$/.test(r.youtubeId) ? r.youtubeId : null
  // An episode is something to play and a video something to embed; without that it isn't one.
  if (kind === 'episode' && !audio) return null
  if (kind === 'video' && !youtubeId) return null
  const seconds = typeof r.seconds === 'number' && Number.isFinite(r.seconds) && r.seconds > 0 ? Math.round(r.seconds) : null
  return {
    id,
    feed,
    kind,
    title,
    publishedAt: at,
    url,
    image: https(r.image),
    seconds,
    audio,
    youtubeId,
    excerpt: str(r.excerpt),
    body: Array.isArray(r.body) ? r.body.filter((p): p is string => typeof p === 'string' && !!p.trim()) : [],
  }
}

/** The endpoint's answer, read field by field; newest first, one per id. */
export function parseMedia(json: unknown): CommunityMedia {
  const r = json && typeof json === 'object' ? (json as Record<string, unknown>) : {}
  const feeds = (Array.isArray(r.feeds) ? r.feeds : []).map(parseFeedMeta).filter((f): f is MediaFeed => !!f)
  const ids = new Set(feeds.map(f => f.id))
  const seen = new Set<string>()
  const items: MediaItem[] = []
  for (const raw of Array.isArray(r.items) ? r.items : []) {
    const item = parseItem(raw, ids)
    if (!item || seen.has(item.id)) continue
    seen.add(item.id)
    items.push(item)
  }
  items.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
  const asOf = str(r.asOf) ? new Date(r.asOf as string) : null
  return { feeds, items, asOf: asOf && Number.isFinite(asOf.getTime()) ? asOf : null }
}

/** The tab's filter: everything, or one kind. */
export type MediaFilter = 'all' | MediaKind

const FILTER_LABEL: Record<MediaFilter, string> = { all: 'All', episode: 'Podcasts', video: 'Videos', article: 'Articles' }

export function resolveMediaFilter(raw: string | null, last: unknown): MediaFilter {
  const ok = (v: unknown): v is MediaFilter => v === 'all' || ITEM_KINDS.includes(v as MediaKind)
  if (ok(raw)) return raw
  if (ok(last)) return last
  return 'all'
}

/** All, then each kind the items hold, with its count. */
export function mediaFilterOptions(items: readonly MediaItem[]): { value: MediaFilter; label: string; count: number }[] {
  const out: { value: MediaFilter; label: string; count: number }[] = [{ value: 'all', label: FILTER_LABEL.all, count: items.length }]
  for (const kind of ITEM_KINDS) {
    const count = items.filter(i => i.kind === kind).length
    if (count) out.push({ value: kind, label: FILTER_LABEL[kind], count })
  }
  return out
}

export function filterMedia(items: readonly MediaItem[], filter: MediaFilter): MediaItem[] {
  return filter === 'all' ? [...items] : items.filter(i => i.kind === filter)
}

/** The Source filter's heading for each kind of feed. */
const SOURCE_GROUP: Record<MediaFeedKind, string> = { podcast: 'Podcasts', video: 'YouTube channels', article: 'Magazines' }

/** The feeds chosen in the Source filter, from the address (`?source=a,b`); a feed the answer doesn't hold is dropped. */
export function resolveMediaSources(raw: string | null, feeds: readonly MediaFeed[]): Set<string> {
  const known = new Set(feeds.map(f => f.id))
  return new Set((raw ?? '').split(',').filter(id => known.has(id)))
}

/** The address's value for the chosen feeds; null for none. */
export function mediaSourcesParam(sources: ReadonlySet<string>): string | null {
  return sources.size ? [...sources].sort().join(',') : null
}

/** The Source filter's options: each feed with an item, podcasts, then channels, then magazines, by name. */
export function mediaSourceOptions(feeds: readonly MediaFeed[], items: readonly MediaItem[]): { value: string; label: string; group: string }[] {
  const held = new Set(items.map(i => i.feed))
  return FEED_KINDS.flatMap(kind =>
    feeds
      .filter(f => f.kind === kind && held.has(f.id))
      .sort((a, b) => a.title.localeCompare(b.title))
      .map(f => ({ value: f.id, label: f.title, group: SOURCE_GROUP[kind] })),
  )
}

/**
 * The items a search keeps, still newest first: the query is matched on an
 * item's title, its feed's name and its own words, by the app's one ranking
 * (lib/appSearch.ts). An empty query keeps everything.
 */
export function searchMedia(items: readonly MediaItem[], feeds: readonly MediaFeed[], query: string): MediaItem[] {
  const q = foldText(query)
  if (!q) return [...items]
  const feedTitle = new Map(feeds.map(f => [f.id, f.title]))
  return items.filter(i => [i.title, feedTitle.get(i.feed), i.excerpt, i.body.join(' ')].some(part => !!part && rankMatch(part, q) !== null))
}

/** The items in the chosen feeds; none chosen keeps everything. */
export function fromSources(items: readonly MediaItem[], sources: ReadonlySet<string>): MediaItem[] {
  return sources.size ? items.filter(i => sources.has(i.feed)) : [...items]
}

/** "15 min", "1 h 02 min", "45 s". */
export function durationLabel(seconds: number | null): string | null {
  if (!seconds || seconds <= 0) return null
  if (seconds < 60) return `${seconds} s`
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes} min`
  return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')} min`
}

/** What a row says under its title: the show, when, and an episode's length. */
export function mediaDetails(item: MediaItem, feed: MediaFeed | undefined, now: Date): RowDetail<'feed' | 'posted' | 'length'>[] {
  const length = durationLabel(item.seconds)
  return [
    ...(feed ? [{ kind: 'feed' as const, text: feed.title }] : []),
    { kind: 'posted', text: agoLabel(item.publishedAt, now) },
    ...(length ? [{ kind: 'length' as const, text: length }] : []),
  ]
}

/** The word for what the popup's button out opens. */
export const KIND_NOUN: Record<MediaKind, string> = { episode: 'Episode', video: 'Video', article: 'Article' }

/**
 * A video's embed, on YouTube's privacy-enhanced host, playing muted as soon
 * as it is drawn (a browser lets a video start on its own only without sound).
 * `playsinline` keeps it in the popup on an iPhone rather than full screen.
 * YouTube's own controls are off (`controls=0`, no captions, no cards, no
 * keyboard): the popup draws its own over the frame and drives the player
 * through `enablejsapi`, so the title bar, the big pause button and the logo
 * never come up over the picture. `origin` is the page's, which the player
 * needs before it answers messages.
 */
export function youtubeEmbedUrl(id: string, origin?: string): string {
  const q = 'autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&cc_load_policy=0&disablekb=1&fs=0&enablejsapi=1'
  const o = origin ? `&origin=${encodeURIComponent(origin)}` : ''
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${q}${o}`
}

/** The YouTube player's own commands the popup sends (the IFrame API's wire format). */
export type YoutubeCommand = 'playVideo' | 'pauseVideo' | 'mute' | 'unMute'

/** One command as the message the embedded player reads. */
export function youtubeMessage(func: YoutubeCommand): string {
  return JSON.stringify({ event: 'command', func, args: [] })
}

/** The message that asks the player to report its state from now on. */
export const YOUTUBE_LISTEN = JSON.stringify({ event: 'listening', id: 'community-media' })

/** What the player reports: playing or not, and muted or not; null for any other message. */
export function readYoutubeInfo(data: unknown): { playing?: boolean; muted?: boolean } | null {
  let msg: unknown = data
  if (typeof data === 'string') {
    try {
      msg = JSON.parse(data)
    } catch {
      return null
    }
  }
  if (!msg || typeof msg !== 'object') return null
  const m = msg as { event?: unknown; info?: unknown }
  if (m.event !== 'infoDelivery' && m.event !== 'initialDelivery') return null
  if (!m.info || typeof m.info !== 'object') return null
  const info = m.info as { playerState?: unknown; muted?: unknown }
  const out: { playing?: boolean; muted?: boolean } = {}
  // 1 playing, 3 buffering: both mean the video is on its way.
  if (typeof info.playerState === 'number') out.playing = info.playerState === 1 || info.playerState === 3
  if (typeof info.muted === 'boolean') out.muted = info.muted
  return out.playing === undefined && out.muted === undefined ? null : out
}

/** A group's newest items, across every feed it publishes. */
export function mediaForPlace(media: CommunityMedia, placeId: string, limit = 3): MediaItem[] {
  const feeds = new Set(media.feeds.filter(f => f.place === placeId).map(f => f.id))
  if (!feeds.size) return []
  return media.items.filter(i => feeds.has(i.feed)).slice(0, limit)
}

/** The groups with a feed, so a popup knows whether to ask for it. */
export function placesWithMedia(feeds: readonly MediaFeed[]): Set<string> {
  return new Set(feeds.flatMap(f => (f.place ? [f.place] : [])))
}

/** The host of an address, for "Read on ar.casact.org". */
export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
