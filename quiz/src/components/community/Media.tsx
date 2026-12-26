// The Community screen's **Media** tab (docs/community.md, "Media"): the newest
// podcast episodes, videos and articles from the feeds the actuarial bodies
// publish (`/api/community-media`), each opened in the app. An episode plays in
// its popup, a video is embedded there, playing muted as soon as the popup
// opens (from YouTube's privacy-enhanced host, with the popup's own controls in
// place of YouTube's), and an article's words are read
// there. The button out goes to where it lives.
//
// Every word is the feed's own (lib/community/media.ts); the foot of a popup
// says which feed, found on which page, and when it was read.

import { useDeferredValue, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Check, Copy, ExternalLink, Headphones, Newspaper, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { LoadingMark } from '@/components/LoadingMark'
import { MultiSelectDropdown } from '@/components/MultiSelectDropdown'
import { ShowMore } from '@/components/ShowMore'
import { ListPanel } from '@/components/ui/ListPanel'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { usePagedList } from '@/hooks/usePagedList'
import { claimAudio, releaseAudio } from '@/lib/audioFocus'
import { readShowPosition, resumePoint } from '@/lib/community/showPosition'
import { usePodcast } from '@/stores/podcastStore'
import { agoLabel } from '@/lib/community/feed'
import {
  durationLabel,
  filterMedia,
  fromSources,
  hostOf,
  mediaFilterOptions,
  mediaMeta,
  mediaSourceOptions,
  mediaSourcesParam,
  readYoutubeInfo,
  searchMedia,
  youtubeEmbedUrl,
  youtubeMessage,
  YOUTUBE_LISTEN,
  type CommunityMedia,
  type MediaFeed,
  type MediaFilter,
  type MediaItem,
  type MediaKind,
  type YoutubeCommand,
} from '@/lib/community/media'
import type { MediaStatus } from '@/hooks/useCommunityMedia'
import { kindColour } from '@/lib/community/screen'
import { cn } from '@/lib/utils'
import { FollowButton } from './CommunityPopups'
import { Row, Tile } from './CommunityRows'

/** "10:39": where an episode was left. */
const clockLabel = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

const KIND_ICON: Record<MediaKind, typeof Play> = { episode: Headphones, video: Play, article: Newspaper }
const OUT_LINK = cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full gap-2')
const SECONDARY = cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full gap-2')

/** A row's picture: the episode's artwork, the video's frame, else the kind's icon. A small mark says which kind. */
function MediaThumb({ item }: { item: MediaItem }) {
  const Icon = KIND_ICON[item.kind]
  if (!item.image) {
    return (
      <Tile colour={kindColour('media')}>
        <Icon className="h-[22px] w-[22px]" strokeWidth={2} />
      </Tile>
    )
  }
  return (
    <span aria-hidden className="relative h-12 w-12 shrink-0">
      <img src={item.image} alt="" loading="lazy" decoding="async" width={48} height={48} className="h-12 w-12 rounded-[14px] border-[1.5px] border-border bg-foreground/5 object-cover" />
      <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-ground bg-foreground text-ground">
        <Icon className="h-3 w-3" strokeWidth={2.5} fill={item.kind === 'video' ? 'currentColor' : 'none'} />
      </span>
    </span>
  )
}

export function MediaRow({ item, feed, now, onOpen }: { item: MediaItem; feed: MediaFeed | undefined; now: Date; onOpen: () => void }) {
  return <Row testId="community-media" onClick={onOpen} leading={<MediaThumb item={item} />} title={item.title} meta={mediaMeta(item, feed, now)} />
}

/**
 * A video, playing muted as soon as its popup opens, with none of YouTube's own
 * chrome over it: the frame is drawn without controls and a layer over it
 * takes every tap, so the title bar, the big pause button and the logo never
 * come up. The popup's own buttons sit in the corner: sound on or off, and
 * pause or play (a tap on the picture does the same). Turning the sound on
 * takes the speaker, so the daily podcast or a class stops rather than playing
 * over it, and anything that takes the speaker back pauses the video.
 */
function VideoEmbed({ item }: { item: MediaItem }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(true)
  const send = (func: YoutubeCommand) => frame.current?.contentWindow?.postMessage(youtubeMessage(func), '*')

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return
      const info = readYoutubeInfo(e.data)
      if (!info) return
      if (info.playing !== undefined) setPlaying(info.playing)
      if (info.muted !== undefined) setMuted(info.muted)
    }
    window.addEventListener('message', onMessage)
    return () => {
      window.removeEventListener('message', onMessage)
      releaseAudio('community')
    }
  }, [])

  // The player answers only once it has been asked to; ask until it does.
  const listen = () => {
    let tries = 0
    const ask = () => {
      frame.current?.contentWindow?.postMessage(YOUTUBE_LISTEN, '*')
      if (++tries < 5) window.setTimeout(ask, 400)
    }
    ask()
  }

  const togglePlay = () => {
    if (playing) {
      send('pauseVideo')
      setPlaying(false)
    } else {
      send('playVideo')
      setPlaying(true)
      if (!muted) claimAudio('community', pauseForOther)
    }
  }
  const toggleSound = () => {
    if (muted) {
      send('unMute')
      send('playVideo')
      setMuted(false)
      setPlaying(true)
      claimAudio('community', pauseForOther)
    } else {
      send('mute')
      setMuted(true)
      releaseAudio('community')
    }
  }
  function pauseForOther() {
    send('pauseVideo')
    setPlaying(false)
  }

  if (!item.youtubeId) return null
  const control =
    'flex h-10 items-center justify-center gap-1.5 rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white'
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[18px] border-[1.5px] border-foreground bg-black" data-testid="community-media-video">
      <iframe
        ref={frame}
        src={youtubeEmbedUrl(item.youtubeId, window.location.origin)}
        title={item.title}
        className="pointer-events-none absolute inset-0 h-full w-full"
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        tabIndex={-1}
        onLoad={listen}
      />
      {/* Every tap lands here, never on YouTube's player, whose overlay a tap would raise. */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? 'Pause the video' : 'Play the video'}
        className="absolute inset-0 h-full w-full cursor-pointer"
        data-press="none"
        data-testid="community-media-video-surface"
      >
        {!playing && (
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm">
            <Play className="h-6 w-6" fill="currentColor" />
          </span>
        )}
      </button>
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
        <button type="button" onClick={toggleSound} className={cn(control, 'pointer-events-auto px-3.5 text-sm font-semibold')} data-testid="community-media-sound">
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          {muted ? 'Sound on' : 'Mute'}
        </button>
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause' : 'Play'}
          className={cn(control, 'pointer-events-auto w-10')}
          data-testid="community-media-play"
        >
          {playing ? <Pause className="h-4 w-4" fill="currentColor" /> : <Play className="h-4 w-4" fill="currentColor" />}
        </button>
      </div>
    </div>
  )
}

/**
 * An episode: its artwork and one Play button. It plays in the app's podcast
 * player (stores/podcastStore.ts) — the pill in the dock, its popup and the
 * lock-screen controls the daily episode has — so it keeps playing while the
 * reader moves around the app, and opens where they left it.
 */
function EpisodePlayer({ item, feed, onPlay }: { item: MediaItem; feed: MediaFeed | undefined; onPlay: () => void }) {
  const loaded = usePodcast(s => s.show?.id === item.id)
  const playing = usePodcast(s => s.show?.id === item.id && s.playing)
  const time = usePodcast(s => (s.show?.id === item.id ? s.time : 0))
  const playShow = usePodcast(s => s.playShow)
  const saved = loaded ? null : resumePoint(readShowPosition(item.id), item.seconds)
  if (!item.audio) return null
  const audio = item.audio
  const at = loaded ? time : saved ?? 0
  const words = playing ? 'Playing · Open the player' : at > 0 ? `Resume from ${clockLabel(at)}` : 'Play episode'
  return (
    <div className="flex flex-col gap-3 rounded-[18px] border-[1.5px] border-foreground p-3" data-testid="community-media-audio" data-audio={audio.url}>
      <div className="flex items-center gap-3">
        {item.image ? (
          <img src={item.image} alt="" width={64} height={64} className="h-16 w-16 shrink-0 rounded-[12px] border border-border object-cover" />
        ) : (
          <Tile colour={kindColour('media')}>
            <Headphones className="h-[22px] w-[22px]" strokeWidth={2} />
          </Tile>
        )}
        <div className="min-w-0 text-sm font-semibold leading-snug">
          <p className="truncate">{feed?.title}</p>
          {durationLabel(item.seconds) && <p className="tabular-nums">{durationLabel(item.seconds)}</p>}
        </div>
      </div>
      <button
        type="button"
        data-sound="none"
        data-testid="community-media-listen"
        onClick={() => {
          playShow({
            id: item.id,
            title: item.title,
            show: feed?.title ?? hostOf(item.url),
            image: item.image,
            audioUrl: audio.url,
            seconds: item.seconds,
            pageUrl: item.url,
            notes: item.body,
          })
          onPlay()
        }}
        className={cn(buttonVariants({ size: 'lg' }), 'w-full gap-2')}
      >
        {playing ? <Pause className="h-[18px] w-[18px] fill-current" aria-hidden /> : <Play className="h-[18px] w-[18px] translate-x-0.5 fill-current" aria-hidden />}
        {words}
      </button>
    </div>
  )
}

/** The item's own words. An article is read whole; an episode's or video's notes fold past three paragraphs. */
function Words({ item }: { item: MediaItem }) {
  const fold = item.kind !== 'article' && item.body.length > 3
  const [unfolded, setUnfolded] = useState(false)
  if (!item.body.length) return null
  const shown = fold && !unfolded ? item.body.slice(0, 3) : item.body
  const cut = item.body[item.body.length - 1]?.endsWith('…')
  return (
    <div className="flex flex-col gap-3" data-testid="community-media-body">
      {shown.map((p, i) => (
        <p key={i} className="whitespace-pre-line text-base leading-relaxed">
          {p}
        </p>
      ))}
      {fold && (
        <button type="button" aria-expanded={unfolded} onClick={() => setUnfolded(u => !u)} className="self-start text-[15px] font-bold underline underline-offset-2">
          {unfolded ? 'Show less' : `Show all ${item.body.length} paragraphs`}
        </button>
      )}
      {item.kind === 'article' && cut && <p className="text-sm">The rest is on {hostOf(item.url)}.</p>}
    </div>
  )
}

/** The feed's address, copied for a podcast app. */
function CopyFeed({ url }: { url: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className={SECONDARY}
      onClick={() => {
        void navigator.clipboard?.writeText(url).then(() => setCopied(true), () => {})
      }}
    >
      {copied ? <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden /> : <Copy className="h-4 w-4" strokeWidth={2.5} aria-hidden />}
      {copied ? 'Copied. Paste it into your podcast app' : 'Copy the feed for a podcast app'}
    </button>
  )
}

const OUT_WORDS: Record<MediaKind, (item: MediaItem) => string> = {
  episode: () => 'Open the episode’s page',
  video: () => 'Watch on YouTube',
  article: item => `Read on ${hostOf(item.url)}`,
}

export function MediaPopup({
  item,
  feed,
  now,
  asOf,
  placeName,
  onOpenPlace,
  following,
  onFollow,
  back,
  onClose,
}: {
  item: MediaItem
  /** Whether the reader follows the feed it is from; its items then join Your exams in the Feed. */
  following?: boolean
  onFollow?: () => void
  /** The popup this one was opened from. */
  back?: { label: string; onBack: () => void }
  feed: MediaFeed | undefined
  now: Date
  /** When the feeds were read. */
  asOf: Date | null
  /** The group that publishes it, when it is in the catalogue. */
  placeName: string | null
  onOpenPlace?: () => void
  onClose: () => void
}) {
  const titleId = useId()
  const byline = [feed?.title, agoLabel(item.publishedAt, now)].filter(Boolean).join(' · ')
  return (
    <Popup onClose={onClose} labelledBy={titleId} back={back}>
      <div className="flex flex-col gap-1.5">
        <p className="text-sm font-medium">{byline}</p>
        <PopupTitle id={titleId}>{item.title}</PopupTitle>
      </div>
      {item.kind === 'video' && <VideoEmbed item={item} />}
      {item.kind === 'episode' && <EpisodePlayer item={item} feed={feed} onPlay={onClose} />}
      <Words item={item} />
      <a href={item.url} target="_blank" rel="noopener noreferrer" className={OUT_LINK}>
        {OUT_WORDS[item.kind](item)}
        <ExternalLink className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden />
      </a>
      {feed?.kind === 'podcast' && feed.feedUrl && <CopyFeed url={feed.feedUrl} />}
      {placeName && onOpenPlace && (
        <button type="button" onClick={onOpenPlace} className={SECONDARY} data-testid="community-media-place">
          About {placeName}
        </button>
      )}
      {feed && onFollow && <FollowButton following={!!following} onToggle={onFollow} what={feed.title} filled />}
      {feed && (
        <p className="text-sm">
          From {feed.title}’s own feed, linked from{' '}
          <a href={feed.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            {hostOf(feed.source)}
          </a>
          {asOf ? `, read ${agoLabel(asOf, now) === 'now' ? 'just now' : `${agoLabel(asOf, now)} ago`}.` : '.'} Copied from the feed without changes.
        </p>
      )}
    </Popup>
  )
}

/** A group's newest items, for its popup: up to three rows that open them. */
export function GroupMedia({ items, feeds, now, onOpen }: { items: readonly MediaItem[]; feeds: readonly MediaFeed[]; now: Date; onOpen: (id: string) => void }) {
  if (!items.length) return null
  const feedById = new Map(feeds.map(f => [f.id, f]))
  return (
    <section className="flex flex-col gap-2" aria-label="Latest from its feeds" data-testid="community-group-media">
      <h3 className="text-[17px] font-bold">Latest</h3>
      <ListPanel>
        {items.map(i => (
          <MediaRow key={i.id} item={i} feed={feedById.get(i.feed)} now={now} onOpen={() => onOpen(i.id)} />
        ))}
      </ListPanel>
    </section>
  )
}

/** The tab: a search, the Source and kind filters, the items newest first a page at a time, then where they come from. */
export function MediaTab({
  media,
  status,
  filter,
  query,
  sources,
  now,
  onFilter,
  onQuery,
  onSources,
  onOpen,
  chipRow,
}: {
  media: CommunityMedia
  status: MediaStatus
  filter: MediaFilter
  /** The search, as the address holds it. */
  query: string
  /** The feeds chosen in Source; none is every feed. */
  sources: ReadonlySet<string>
  now: Date
  onFilter: (f: MediaFilter) => void
  /** Writes the search to the address. */
  onQuery: (q: string) => void
  onSources: (s: ReadonlySet<string>) => void
  onOpen: (id: string) => void
  chipRow: (props: { label: string; options: { value: MediaFilter; label: string; count?: number }[]; value: MediaFilter; onChoose: (v: MediaFilter) => void; testId?: string }) => ReactNode
}) {
  // The field is the tab's own state, so typing never waits on the address, which follows after a pause.
  const [typed, setTyped] = useState(query)
  const q = useDeferredValue(typed)
  // The newest writer, so a filter chosen during the pause isn't written over by an older address.
  const writeQuery = useRef(onQuery)
  writeQuery.current = onQuery
  useEffect(() => {
    if (typed.trim() === query) return
    const t = window.setTimeout(() => writeQuery.current(typed.trim()), 300)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typed])

  // Each filter counts what choosing it would leave, the others applied.
  const found = searchMedia(media.items, media.feeds, q)
  const inSources = fromSources(found, sources)
  const inKind = filterMedia(found, filter)
  const items = filterMedia(inSources, filter)
  const sourceCount = new Map<string, number>()
  for (const i of inKind) sourceCount.set(i.feed, (sourceCount.get(i.feed) ?? 0) + 1)
  const narrowed = !!q.trim() || sources.size > 0 || filter !== 'all'
  const paged = usePagedList(items, `community-media:${filter}:${mediaSourcesParam(sources) ?? ''}:${q.trim()}`)
  const feedById = new Map(media.feeds.map(f => [f.id, f]))
  if (status === 'loading' || status === 'idle') return <LoadingMark className="flex justify-center py-12" />
  if (status === 'unavailable') return <p className="text-[15px] leading-normal">The feeds couldn’t be read just now. Try again in a while.</p>
  return (
    <>
      <div className="flex items-center gap-2">
        <label className="block min-w-0 flex-1">
          <span className="sr-only">Search media</span>
          <input
            type="search"
            value={typed}
            onChange={e => setTyped(e.target.value)}
            placeholder="Search media"
            data-testid="community-media-search"
            className="h-12 w-full rounded-full border-[1.5px] border-border bg-ground px-4 text-base text-foreground placeholder:text-foreground/60 focus-visible:border-foreground focus-visible:outline-none"
          />
        </label>
        <div data-testid="community-media-source">
          <MultiSelectDropdown
            label="Source"
            shape="pill"
            options={mediaSourceOptions(media.feeds, media.items)}
            selected={sources}
            getCount={id => sourceCount.get(id) ?? 0}
            onToggle={id => {
              const next = new Set(sources)
              if (!next.delete(id)) next.add(id)
              onSources(next)
            }}
          />
        </div>
      </div>
      {chipRow({ label: 'Kind of media', options: mediaFilterOptions(inSources), value: filter, onChoose: onFilter, testId: 'community-media-filter' })}
      <section className="flex flex-col gap-2" aria-label="Latest">
        {items.length > 0 ? (
          <ListPanel>
            {paged.shown.map(i => (
              <MediaRow key={i.id} item={i} feed={feedById.get(i.feed)} now={now} onOpen={() => onOpen(i.id)} />
            ))}
          </ListPanel>
        ) : (
          <p className="text-[15px] leading-normal" data-testid="community-media-none">
            {q.trim() ? `Nothing matches “${q.trim()}”.` : 'Nothing here.'}{' '}
            {narrowed && (
              <button
                type="button"
                className="font-bold underline underline-offset-2"
                onClick={() => {
                  setTyped('')
                  onQuery('')
                  onSources(new Set())
                  onFilter('all')
                }}
              >
                Clear the search and filters
              </button>
            )}
          </p>
        )}
        <ShowMore nextSize={paged.nextSize} remaining={paged.remaining} noun="items" onShowMore={paged.showMore} auto />
      </section>
      <section className="flex flex-col gap-2" aria-label="Where these come from">
        <h2 className="text-[17px] font-bold">Where these come from</h2>
        <ListPanel>
          {media.feeds.map(f => (
            <a
              key={f.id}
              href={f.home}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex min-h-[52px] w-full items-center gap-3 py-2 pl-4 pr-3 text-left hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring before:pointer-events-none before:absolute before:left-4 before:right-0 before:top-0 before:h-px before:bg-border before:content-[''] first:before:hidden"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-base font-semibold">{f.title}</span>
                <span className="block text-sm font-medium">{f.ok ? FEED_KIND_WORD[f.kind] : `${FEED_KIND_WORD[f.kind]} · couldn’t be read this time`}</span>
              </span>
              <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
            </a>
          ))}
        </ListPanel>
        <p className="text-sm">Each feed is one its publisher links from its own site. Titles, dates and words are copied from the feed without changes.</p>
      </section>
    </>
  )
}

const FEED_KIND_WORD: Record<MediaFeed['kind'], string> = { podcast: 'Podcast', video: 'YouTube channel', article: 'Magazine' }
