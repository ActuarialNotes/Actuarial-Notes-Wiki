import { useEffect, useMemo, useRef, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { usePodcast, podcastClock, type PodcastEpisode } from '@/stores/podcastStore'
import { chapterIndexAt, clipTimingsFile, parseClipTimings, podcastBaseUrl, type ClipTimings } from '@/lib/podcast'
import { blockStart, clipPieces, formulaScrollLeft, readAlong, readAlongTokenAt, tokenProgress, type ReadAlongBlock } from '@/lib/podcastReadAlong'
import { fetchWikiFile } from '@/lib/github'
import { entryRefToRepoPath } from '@/lib/wikiRoutes'
import { Block } from '@/components/wiki/ListenText'
import { useMathHtml } from '@/hooks/useMathHtml'
import { cn } from '@/lib/utils'

type Page = { name: string; markdown: string | null; failed: boolean }

/**
 * The podcast's read-along, the body of the episode popup (docs/daily-podcast.md, "Read along"): the words of
 * the clip playing — the concept's name, definition, formulas, bullets, *The
 * idea* and trap, as the voice reads them — with the spoken word marked, kept
 * in view, and moving on to the next concept with the episode. A paragraph
 * tapped plays from there. Where each word falls is read off the timings the
 * recorder wrote beside the clip, or estimated from the clip's length for a
 * clip without them (lib/podcastReadAlong.ts). It is drawn as a class's board
 * (pages/Class.tsx): the same large type, formula boxes, and the spoken word
 * inverted in ink (`.class-board` in index.css). It is what the player opens
 * on: the controls are held at the foot, over it, and the chapters follow it
 * (PodcastPlayer.tsx). `--read-head` and `--read-foot` are the room kept clear
 * of what is held at the top and foot when the spoken word is scrolled to.
 */
export function ReadAlong({ episode }: { episode: PodcastEpisode }) {
  const time = usePodcast(s => s.time)
  const playing = usePodcast(s => s.playing)
  const seek = usePodcast(s => s.seek)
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
  // A formula is scrolled by the voice below, so only its box is brought into
  // view: scrolling the token itself would pull the formula sideways too.
  useEffect(() => {
    if (active == null) return
    const el = textRef.current?.querySelector<HTMLElement>(`[data-tok="${active}"]`)
    const target = el?.closest<HTMLElement>('[data-read-formula]') ?? el
    target?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
  }, [active])

  // A formula wider than its box scrolls along as it is read, so the part
  // being said is the part on screen.
  const activeIsMath = active != null && words?.tokens.find(t => t.index === active)?.type === 'math'
  useEffect(() => {
    if (!activeIsMath || active == null || !words || !chapter || !entry) return
    const el = textRef.current?.querySelector<HTMLElement>(`[data-tok="${active}"]`)
    const scroller = el && formulaScroller(el)
    if (!scroller) return
    const place = () => {
      const progress = tokenProgress(words.marks, active, podcastClock() - chapter.start, entry.seconds)
      if (progress == null) return
      scroller.scrollLeft = formulaScrollLeft(progress, scroller.scrollWidth - scroller.clientWidth)
    }
    place()
    if (!playing) return
    let frame = 0
    const tick = () => { place(); frame = requestAnimationFrame(tick) }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [activeIsMath, active, words, chapter, entry, playing, time])

  const playFrom = (block: ReadAlongBlock) => {
    if (!words || !chapter) return
    const t = blockStart(block, words.marks)
    if (t != null) seek(chapter.start + t + 0.01)
  }

  return (
    <div data-testid="podcast-read-along">
      <div
        ref={textRef}
        className="class-board prose max-w-none pb-6 pt-2 text-[19px] dark:prose-invert prose-p:my-3 prose-p:leading-relaxed [&_[data-tok]]:scroll-mb-[var(--read-foot,15rem)] [&_[data-tok]]:scroll-mt-[var(--read-head,8rem)] [&_[data-read-formula]]:scroll-mb-[var(--read-foot,15rem)] [&_[data-read-formula]]:scroll-mt-[var(--read-head,8rem)]"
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
            data-read-formula={block.role === 'formula' || block.kind === 'math' ? '' : undefined}
            className={cn(
              'cursor-pointer',
              block.role === 'title' && 'text-display font-bold leading-tight [&_p]:my-2',
              block.role === 'label' && 'mt-5 text-[15px] font-semibold [&_p]:mb-1',
              block.role === 'formula' && 'my-3 rounded-[18px] border border-border px-4 py-1',
            )}
          >
            <Block block={block} activeIndex={active} mathHtml={mathHtml} />
          </div>
        ))}
      </div>

    </div>
  )
}

/** The box a formula scrolls in: the nearest element, from the token out to its block, wider inside than out. */
function formulaScroller(token: HTMLElement): HTMLElement | null {
  const inner = token.querySelector<HTMLElement>('.katex-display')
  if (inner && inner.scrollWidth > inner.clientWidth) return inner
  let el: HTMLElement | null = token
  while (el && !el.classList.contains('class-board')) {
    if (el.scrollWidth > el.clientWidth + 1) return el
    if (el.hasAttribute('data-read-formula')) return null
    el = el.parentElement
  }
  return null
}
