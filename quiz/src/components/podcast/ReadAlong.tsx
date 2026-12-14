import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ChevronDown, ListMusic, Loader2 } from 'lucide-react'
import { usePodcast, podcastClock, type PodcastEpisode } from '@/stores/podcastStore'
import { chapterIndexAt, chapterLabel, clipTimingsFile, clockLabel, parseClipTimings, podcastBaseUrl, type ClipTimings } from '@/lib/podcast'
import { blockStart, clipPieces, readAlong, readAlongTokenAt, type ReadAlongBlock } from '@/lib/podcastReadAlong'
import { fetchWikiFile } from '@/lib/github'
import { entryRefToRepoPath } from '@/lib/wikiRoutes'
import { openConceptOverlay } from '@/hooks/useConceptPopup'
import { Popup } from '@/components/ui/Popup'
import { Block } from '@/components/wiki/ListenText'
import { useMathHtml } from '@/hooks/useMathHtml'
import { PlayButton, SkipButton } from '@/components/podcast/PlayerControls'
import { cn } from '@/lib/utils'

type Page = { name: string; markdown: string | null; failed: boolean }

/**
 * The podcast's read-along (docs/daily-podcast.md, "Read along"): the words of
 * the clip playing — the concept's name, definition, formulas, bullets, *The
 * idea* and trap, as the voice reads them — with the spoken word marked, kept
 * in view, and moving on to the next concept with the episode. A paragraph
 * tapped plays from there. Where each word falls is read off the timings the
 * recorder wrote beside the clip, or estimated from the clip's length for a
 * clip without them (lib/podcastReadAlong.ts). It is drawn as a class's board
 * (pages/Class.tsx): the same large type, formula boxes, and the spoken word
 * inverted in ink (`.class-board` in index.css).
 */
export function ReadAlong({ episode }: { episode: PodcastEpisode }) {
  const time = usePodcast(s => s.time)
  const playing = usePodcast(s => s.playing)
  const seek = usePodcast(s => s.seek)
  const closeReadAlong = usePodcast(s => s.closeReadAlong)
  const openPanel = usePodcast(s => s.openPanel)
  const headingId = useId()
  const index = Math.max(0, chapterIndexAt(episode.chapters, time))
  const chapter = episode.chapters[index]
  const entry = episode.entries[index]
  const textRef = useRef<HTMLDivElement>(null)

  const [page, setPage] = useState<Page | null>(null)
  const kind = chapter?.kind
  const chapterName = chapter?.name
  useEffect(() => {
    if (!chapterName || kind === 'bridge') return
    let cancelled = false
    const name = chapterName
    fetchWikiFile(entryRefToRepoPath({ kind: 'concept', name }))
      .then(markdown => { if (!cancelled) setPage({ name, markdown, failed: false }) })
      .catch(() => { if (!cancelled) setPage({ name, markdown: null, failed: true }) })
    return () => { cancelled = true }
  }, [kind, chapterName])

  // The clip's word timings, when the recorder wrote them. Until they arrive
  // (or if they can't be read) the words are timed by the estimate.
  const clip = entry ? episode.clips[entry.key] : undefined
  const timingsFile = clip?.timed ? clipTimingsFile(clip.a) : null
  const [timings, setTimings] = useState<{ file: string; timings: ClipTimings | null } | null>(null)
  useEffect(() => {
    if (!timingsFile) return
    let cancelled = false
    fetch(`${podcastBaseUrl(import.meta.env)}/${timingsFile}`)
      .then(res => (res.ok ? res.json() : null))
      .then(raw => { if (!cancelled) setTimings({ file: timingsFile, timings: parseClipTimings(raw) }) })
      .catch(() => { if (!cancelled) setTimings({ file: timingsFile, timings: null }) })
    return () => { cancelled = true }
  }, [timingsFile])
  const clipTimings = timingsFile && timings?.file === timingsFile ? timings.timings : null

  const isConcept = chapter?.kind !== 'bridge'
  const markdown = isConcept && page?.name === chapter?.name ? page.markdown : null
  const loading = isConcept && page?.name !== chapter?.name
  const failed = isConcept && page?.name === chapter?.name && page.failed

  const words = useMemo(() => {
    if (!chapter || !entry) return null
    const pieces = clipPieces(chapter.kind, chapter.name, markdown)
    return pieces ? readAlong(pieces, entry.seconds, clipTimings) : null
  }, [chapter, entry, markdown, clipTimings])
  const mathHtml = useMathHtml(words?.tokens ?? [])

  // The spoken word: read off the audio every frame while it plays (the
  // store's `time` moves a few times a second, too slow for a word).
  const [active, setActive] = useState<number | null>(null)
  useEffect(() => {
    if (!words || !chapter) { setActive(null); return }
    const at = () => readAlongTokenAt(words.marks, podcastClock() - chapter.start)
    setActive(at())
    if (!playing) return
    let frame = 0
    const tick = () => {
      const next = at()
      setActive(prev => (prev === next ? prev : next))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [words, chapter, playing, time])

  // Keep the word in view; a new chapter starts at the top.
  useEffect(() => {
    textRef.current?.closest('[role="dialog"]')?.scrollTo({ top: 0 })
  }, [index])
  useEffect(() => {
    if (active == null) return
    textRef.current?.querySelector<HTMLElement>(`[data-tok="${active}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [active])

  const playFrom = (block: ReadAlongBlock) => {
    if (!words || !chapter) return
    const t = blockStart(block, words.marks)
    if (t != null) seek(chapter.start + t + 0.01)
  }

  const readPage = () => {
    if (!chapter || chapter.kind === 'bridge') return
    closeReadAlong()
    openConceptOverlay([chapter.name])
  }

  return (
    <Popup onClose={closeReadAlong} labelledBy={headingId} full className="gap-0 sm:max-w-2xl sm:pt-4">
      <div className="sticky -top-3 z-10 -mx-5 -mt-3 bg-ground px-5 pb-4 pt-3 sm:-top-6 sm:-mx-6 sm:-mt-6 sm:px-6 sm:pt-6" data-testid="podcast-read-along">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[15px] text-foreground">Read along · {episode.examLabel}</p>
            <h2 id={headingId} className="truncate text-lg font-bold leading-snug">{chapter ? chapterLabel(chapter) : "Today's episode"}</h2>
          </div>
          <button
            type="button"
            onClick={openPanel}
            aria-label="Chapters"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5"
          >
            <ListMusic className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={closeReadAlong}
            aria-label="Minimise the read-along"
            className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5"
          >
            <ChevronDown className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <PlayButton size="sm" />
          <SkipButton seconds={-15} size="sm" />
          <SkipButton seconds={15} size="sm" />
          <span className="ml-auto text-[15px] tabular-nums text-foreground">
            {clockLabel(time)} / {clockLabel(episode.seconds)}
          </span>
        </div>
      </div>

      <div
        ref={textRef}
        className="class-board prose max-w-none pb-6 pt-2 text-[19px] dark:prose-invert prose-p:my-3 prose-p:leading-relaxed [&_[data-tok]]:scroll-mb-24 [&_[data-tok]]:scroll-mt-40"
        aria-live="off"
      >
        {loading && (
          <div className="flex justify-center py-12 text-foreground"><Loader2 className="h-6 w-6 animate-spin" aria-label="Loading" /></div>
        )}
        {failed && <p>This page didn't load. The episode plays on.</p>}
        {!loading && !failed && !words && <p>There are no words to show for this part.</p>}
        {words?.blocks.map((block, i) => (
          <div
            key={i}
            onClick={() => playFrom(block)}
            className={cn(
              'cursor-pointer',
              block.role === 'title' && 'text-[28px] font-bold leading-tight [&_p]:my-2',
              block.role === 'label' && 'mt-5 text-[15px] font-semibold [&_p]:mb-1',
              block.role === 'formula' && 'my-3 rounded-[18px] border border-border px-4 py-1',
            )}
          >
            <Block block={block} activeIndex={active} mathHtml={mathHtml} />
          </div>
        ))}
      </div>

      {isConcept && chapter && (
        <button
          type="button"
          onClick={readPage}
          className="flex h-12 w-full shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground text-base font-semibold hover:bg-foreground/5"
        >
          Read the whole page
        </button>
      )}
    </Popup>
  )
}
