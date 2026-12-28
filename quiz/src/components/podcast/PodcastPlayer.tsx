import { lazy, Suspense, useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { openConceptOverlay } from '@/hooks/useConceptPopup'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, ExternalLink, Gem, Headphones, Loader2, Maximize2, X } from 'lucide-react'
import { PlayButton, SkipButton } from '@/components/podcast/PlayerControls'
import { TakeQuizButton } from '@/components/podcast/TakeQuizButton'
import { Scrubber } from '@/components/podcast/Scrubber'
import { usePodcast, PODCAST_RATES, type PodcastEpisode, type ShowEpisode } from '@/stores/podcastStore'
import { chapterIndexAt, chapterLabel, clockLabel } from '@/lib/podcast'
import { wikiRoute } from '@/lib/wikiRoutes'
import { Popup } from '@/components/ui/Popup'
import { PodcastFocus } from '@/components/podcast/PodcastFocus'
import { isTypingTarget } from '@/hooks/useKeyboard'
import { playSound } from '@/lib/soundEngine'
import { cn } from '@/lib/utils'

// The read-along draws KaTeX and reads the vault's pages: its own chunk, fetched when the player opens.
const ReadAlong = lazy(() => import('@/components/podcast/ReadAlong').then(m => ({ default: m.ReadAlong })))

/**
 * The daily podcast's player (docs/daily-podcast.md): a pill in the resume
 * dock while an episode is loaded and, when opened, the episode as a popup
 * that opens on the read-along — the words being read, the spoken one marked —
 * with the scrubber and controls held at the foot, where focus mode and the
 * pill have theirs, and one row per chapter below the words. Closing the popup
 * folds it back to the pill and the episode plays on; only **End episode** stops it. The audio itself is the
 * store's (stores/podcastStore.ts), so it keeps playing as the reader moves
 * around the app; this is only a view of it. **Focus** (the button right of
 * the play controls, or F) lays the read-along alone over the whole screen
 * (PodcastFocus.tsx); leaving it comes back to the popup where it was.
 */
export function PodcastPlayer() {
  const episode = usePodcast(s => s.episode)
  const show = usePodcast(s => s.show)
  const panelOpen = usePodcast(s => s.panelOpen)
  const closePanel = usePodcast(s => s.closePanel)
  const openPanel = usePodcast(s => s.openPanel)
  const panelId = useId()

  if (!episode && !show) return null

  return (
    <div className="flex flex-col items-center pointer-events-auto" data-testid="podcast-player">
      {panelOpen && episode && <EpisodePanel id={panelId} episode={episode} onClose={closePanel} />}
      {panelOpen && show && <ShowPanel id={panelId} show={show} onClose={closePanel} />}
      <Pill
        episode={episode}
        show={show}
        expanded={panelOpen}
        controls={panelId}
        onOpen={() => (panelOpen ? closePanel() : openPanel())}
      />
    </div>
  )
}

function Pill({
  episode, show, expanded, controls, onOpen,
}: {
  episode: PodcastEpisode | null
  show: ShowEpisode | null
  expanded: boolean
  controls: string
  onOpen: () => void
}) {
  const status = usePodcast(s => s.status)
  const time = usePodcast(s => s.time)
  const duration = usePodcast(s => s.duration)
  const stop = usePodcast(s => s.stop)
  const chapter = episode ? episode.chapters[chapterIndexAt(episode.chapters, time)] : undefined
  const label = status === 'error'
    ? "Couldn't load the episode"
    : show ? show.title : chapter ? chapterLabel(chapter) : "Today's episode"
  const left = (episode?.seconds ?? duration) - time

  return (
    <div className="inline-flex h-14 items-center gap-1 rounded-full border-[1.5px] border-foreground bg-ground pl-1.5 pr-1.5 text-[15px] font-medium text-foreground">
      <PlayButton size="sm" outline />
      <button
        type="button"
        onClick={onOpen}
        aria-expanded={expanded}
        aria-haspopup="dialog"
        aria-controls={expanded ? controls : undefined}
        className="flex h-11 min-w-0 max-w-[11rem] items-center gap-3 rounded-full px-3 hover:bg-foreground/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:max-w-[16rem]"
      >
        <span className="truncate">{label}</span>
        {left > 0 && <span className="shrink-0 tabular-nums">{clockLabel(left)}</span>}
      </button>
      {/* The two ways out of the pill, spelled out: open the player, or end the episode. */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={expanded ? 'Minimise the player' : 'Open the player'}
        title={expanded ? 'Minimise' : 'Open'}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {expanded ? <ChevronDown className="h-5 w-5" aria-hidden /> : <ChevronUp className="h-5 w-5" aria-hidden />}
      </button>
      <button
        type="button"
        onClick={stop}
        aria-label="Stop and close the player"
        title="End episode"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X className="h-5 w-5" aria-hidden />
      </button>
    </div>
  )
}

/** The popup's top line, held while the words scroll under it: what is playing, and Minimise. */
const PANEL_HEAD =
  'sticky -top-3 z-10 -mx-5 -mt-3 flex shrink-0 items-start gap-4 border-b border-border bg-ground px-5 pb-3 pt-3 sm:-top-4 sm:-mx-6 sm:-mt-4 sm:px-6 sm:pt-4'

/**
 * The player itself — scrubber, then the controls — held at the popup's foot.
 * Its bottom padding and the controls' gap are focus mode's (PodcastFocus.tsx),
 * so on a phone Play and the skips don't move going in and out of it.
 */
function PlayerFoot({ children }: { children: ReactNode }) {
  return (
    <div
      data-testid="podcast-foot"
      className="sticky -bottom-6 z-10 -mx-5 -mb-6 mt-auto flex shrink-0 flex-col gap-2 border-t border-border bg-ground px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-1 sm:-mx-6 sm:px-6"
    >
      {children}
    </div>
  )
}

function EpisodePanel({ id, episode, onClose }: { id: string; episode: PodcastEpisode; onClose: () => void }) {
  const status = usePodcast(s => s.status)
  const time = usePodcast(s => s.time)
  const rate = usePodcast(s => s.rate)
  const seek = usePodcast(s => s.seek)
  const setRate = usePodcast(s => s.setRate)
  const goToChapter = usePodcast(s => s.goToChapter)
  const gems = usePodcast(s => s.gems)
  const ended = usePodcast(s => s.ended)
  const stop = usePodcast(s => s.stop)
  // A concept is read over the page the player is on; the link's address is
  // its own page, for a new tab.
  const readConcept = (e: MouseEvent<HTMLAnchorElement>, name: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    onClose()
    e.preventDefault()
    openConceptOverlay([name])
  }
  const headingId = useId()
  const current = chapterIndexAt(episode.chapters, time)
  const ready = status === 'ready'
  // Focus mode: the read-along alone on the ground. The popup stays mounted
  // under it (suspended, so Esc and Tab are focus mode's) and the read-along
  // moves into it, so leaving it lands back where the reader was.
  const [focus, setFocus] = useState(false)
  // The desk lamp's pull chain on the way in and out, as on Flashcards.
  const focusSeen = useRef(focus)
  useEffect(() => {
    if (focusSeen.current === focus) return
    focusSeen.current = focus
    playSound(focus ? 'focusOn' : 'focusOff')
  }, [focus])
  useEffect(() => {
    if (focus) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'f' && e.key !== 'F') return
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e)) return
      e.preventDefault()
      setFocus(true)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [focus])
  const readAlong = (
    <Suspense fallback={<div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin" aria-label="Loading" /></div>}>
      <ReadAlong episode={episode} />
    </Suspense>
  )
  const nextRate = PODCAST_RATES[(PODCAST_RATES.indexOf(rate as typeof PODCAST_RATES[number]) + 1) % PODCAST_RATES.length]

  return (
    <>
    {focus && <PodcastFocus episode={episode} onExit={() => setFocus(false)}>{readAlong}</PodcastFocus>}
    <Popup onClose={onClose} labelledBy={headingId} full suspended={focus} className="gap-0 sm:max-w-2xl sm:pt-4">
      <div id={id} data-testid="podcast-panel" className="contents">
        <div className={PANEL_HEAD}>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-foreground">
            <Headphones className="h-5 w-5" aria-hidden />
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <h2 id={headingId} className="text-lg font-bold leading-snug">Today's episode · {episode.examLabel}</h2>
            {episode.facts.length > 0 && <p className="mt-1 text-[15px] text-foreground">{episode.facts.join(' · ')}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Minimise the player"
            className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground hover:bg-foreground/5"
          >
            <ChevronDown className="h-5 w-5" aria-hidden />
          </button>
        </div>

        {gems != null && (
          <p className="mt-4 flex items-center justify-center gap-2 text-base font-semibold" role="status" data-testid="podcast-gems">
            <Gem className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            {gems} gems for hearing it to the end
          </p>
        )}

        {status === 'error' && (
          <p className="mt-4 text-[15px] text-foreground" role="alert">The episode didn't load. Check your connection and try again from Today.</p>
        )}

        {!focus && readAlong}
        {!focus && <TakeQuizButton episode={episode} className="mb-6 mt-2 shrink-0" />}

        <h3 className="mt-2 border-t border-border pb-1 pt-4 text-[15px] font-semibold">Chapters</h3>
        <ol className="-mx-2" aria-label="Chapters">
          {episode.chapters.map((c, i) => (
            <li key={`${c.kind}-${c.name}`} className={cn('flex min-h-12 items-center gap-1 rounded-[14px] border-[1.5px] border-transparent', i === current && 'border-foreground font-semibold')}>
              <button
                type="button"
                // The tape run forward (or back) to another clip.
                data-sound={i === current ? undefined : 'tapeSkip'}
                onClick={() => goToChapter(i)}
                disabled={!ready}
                aria-current={i === current ? 'true' : undefined}
                className={cn(
                  'flex min-h-12 min-w-0 flex-1 items-center gap-3 px-3 py-2.5 text-left text-base',
                  c.kind === 'refresher' && 'pl-6',
                )}
              >
                <span className="min-w-0 flex-1 truncate">{chapterLabel(c)}</span>
                <span className="shrink-0 text-[15px] tabular-nums">{clockLabel(c.start)}</span>
              </button>
              {c.kind !== 'bridge' && (
                <Link
                  to={wikiRoute({ kind: 'concept', name: c.name })}
                  onClick={e => readConcept(e, c.name)}
                  className="mr-1.5 shrink-0 rounded-full border-[1.5px] border-foreground px-3 py-1.5 text-[15px] font-semibold hover:bg-foreground/5"
                >
                  Read
                </Link>
              )}
            </li>
          ))}
        </ol>

        {episode.unread.length > 0 && (
          <p className="mt-4 text-[15px] leading-relaxed text-foreground">
            <span>Not in this episode: </span>
            {episode.unread.map((name, i) => (
              <span key={name}>
                {i > 0 && ', '}
                <Link to={wikiRoute({ kind: 'concept', name })} onClick={e => readConcept(e, name)} className="font-semibold text-foreground underline-offset-2 hover:underline">{name}</Link>
              </span>
            ))}
          </p>
        )}

        <button
          type="button"
          onClick={stop}
          className="my-6 self-center min-h-11 rounded-full px-4 py-2 text-[15px] font-semibold text-foreground hover:bg-foreground/5"
        >
          End episode
        </button>

        <PlayerFoot>
          <div>
            <Scrubber
              time={time}
              length={episode.seconds}
              disabled={!ready}
              onSeek={seek}
              marks={episode.chapters.map(c => c.start)}
              describe={t => {
                const c = episode.chapters[chapterIndexAt(episode.chapters, t)]
                return c ? chapterLabel(c) : null
              }}
            />
            <div className="mt-0.5 flex justify-between text-[15px] font-semibold tabular-nums text-foreground">
              <span>{clockLabel(time)}</span>
              <span>{clockLabel(episode.seconds)}</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setRate(nextRate)}
              className="flex h-12 w-14 items-center justify-center rounded-full text-[15px] font-semibold tabular-nums hover:bg-foreground/5"
              aria-label={`Speed ${rate}×. Change speed`}
            >
              {rate}×
            </button>
            <SkipButton seconds={-15} />
            <PlayButton size="lg" outline={ended} />
            <SkipButton seconds={15} />
            <button
              type="button"
              onClick={() => setFocus(true)}
              data-sound="none"
              aria-pressed={focus}
              aria-label="Focus mode"
              title="Focus mode (F)"
              className="flex h-12 w-14 items-center justify-center rounded-full hover:bg-foreground/5"
            >
              <Maximize2 className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </PlayerFoot>
      </div>
    </Popup>
    </>
  )
}

/**
 * A Community show's episode in the same popup: its artwork, the feed's
 * own notes and End episode, with the scrubber and the controls (the episode's
 * page among them) held at the foot. No read-along or chapters — a feed gives neither.
 */
function ShowPanel({ id, show, onClose }: { id: string; show: ShowEpisode; onClose: () => void }) {
  const status = usePodcast(s => s.status)
  const time = usePodcast(s => s.time)
  const duration = usePodcast(s => s.duration)
  const rate = usePodcast(s => s.rate)
  const seek = usePodcast(s => s.seek)
  const setRate = usePodcast(s => s.setRate)
  const stop = usePodcast(s => s.stop)
  const headingId = useId()
  const [unfolded, setUnfolded] = useState(false)
  const ready = status === 'ready'
  const length = duration > 0 ? duration : 0
  const nextRate = PODCAST_RATES[(PODCAST_RATES.indexOf(rate as typeof PODCAST_RATES[number]) + 1) % PODCAST_RATES.length]
  const fold = show.notes.length > 3
  const notes = fold && !unfolded ? show.notes.slice(0, 3) : show.notes

  return (
    <Popup onClose={onClose} labelledBy={headingId} full className="gap-0 sm:max-w-2xl sm:pt-4">
      <div id={id} data-testid="podcast-panel" className="contents">
        <div className={PANEL_HEAD}>
          {show.image ? (
            <img src={show.image} alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-xl border-[1.5px] border-foreground object-cover" />
          ) : (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-foreground">
              <Headphones className="h-5 w-5" aria-hidden />
            </div>
          )}
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="text-[15px] font-medium">{show.show}</p>
            <h2 id={headingId} className="mt-0.5 line-clamp-3 text-lg font-bold leading-snug">{show.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Minimise the player"
            className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground hover:bg-foreground/5"
          >
            <ChevronDown className="h-5 w-5" aria-hidden />
          </button>
        </div>

        {status === 'error' && (
          <p className="mt-4 text-[15px] text-foreground" role="alert">
            The episode didn't load from {hostName(show.audioUrl)}. Check your connection, or open the episode’s page.
          </p>
        )}

        {notes.length > 0 && (
          <div className="mt-4 flex flex-col gap-3" data-testid="show-notes">
            {notes.map((p, i) => (
              <p key={i} className="whitespace-pre-line text-base leading-relaxed">{p}</p>
            ))}
            {fold && (
              <button type="button" aria-expanded={unfolded} onClick={() => setUnfolded(u => !u)} className="self-start text-[15px] font-bold underline underline-offset-2">
                {unfolded ? 'Show less' : `Show all ${show.notes.length} paragraphs`}
              </button>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={stop}
          className="my-6 self-center min-h-11 rounded-full px-4 py-2 text-[15px] font-semibold text-foreground hover:bg-foreground/5"
        >
          End episode
        </button>

        <PlayerFoot>
          <div>
            <Scrubber
              time={time}
              length={length}
              disabled={!ready || !length}
              onSeek={seek}
              testId="show-position"
            />
            <div className="mt-0.5 flex justify-between text-[15px] font-semibold tabular-nums text-foreground">
              <span>{clockLabel(time)}</span>
              <span>{length ? `-${clockLabel(Math.max(0, length - time))}` : ''}</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setRate(nextRate)}
              className="flex h-12 w-14 items-center justify-center rounded-full text-[15px] font-semibold tabular-nums hover:bg-foreground/5"
              aria-label={`Speed ${rate}×. Change speed`}
            >
              {rate}×
            </button>
            <SkipButton seconds={-15} />
            <PlayButton size="lg" />
            <SkipButton seconds={15} />
            <a
              href={show.pageUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the episode’s page"
              title="Open the episode’s page"
              className="flex h-12 w-14 items-center justify-center rounded-full hover:bg-foreground/5"
            >
              <ExternalLink className="h-5 w-5" aria-hidden />
            </a>
          </div>
        </PlayerFoot>
      </div>
    </Popup>
  )
}

function hostName(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return 'the publisher'
  }
}
