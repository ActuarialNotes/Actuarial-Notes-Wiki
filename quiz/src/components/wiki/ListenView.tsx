import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Loader2, Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import { buildListenContent, toSegments } from '@/lib/listenTokens'
import { Block } from '@/components/wiki/ListenText'
import { useMathHtml } from '@/hooks/useMathHtml'
import { useListenSpeech } from '@/hooks/useListenSpeech'
import { useListenRecording } from '@/hooks/useListenRecording'
import { useSubscription } from '@/hooks/useSubscription'
import { listenSlug } from '@/lib/listenNarration'
import { listenRate, setListenRate, setListenReading } from '@/hooks/useListenCarry'
import { unlockListen } from '@/lib/listenUnlock'
import { companions, SPOTLIGHT_DIM, spokenBlock } from '@/lib/spotlight'
import { useSpotlightPref } from '@/hooks/useSpotlight'
import { NavProgressBar } from '@/components/NavProgressBar'

interface Props {
  markdown: string
  /** The concept's name, which names its recorded voice-over (`public/listen/`). */
  recordingFor?: string
  /**
   * Spotlight (lib/spotlight.ts), when the reader has it on: the block being
   * read aloud at full contrast, the rest dimmed.
   */
  spotlight?: boolean
}

// The speed button steps through these, back to the first after the last.
const RATES = [0.75, 1, 1.25, 1.5, 1.75, 2]
// Tapping through several speeds applies only the one it rests on.
const RATE_SETTLE_MS = 250
// A drag along the progress bar reads from where it rests, not every paragraph it passes.
const SCRUB_SETTLE_MS = 300

export function ListenView({ markdown, recordingFor, spotlight }: Props) {
  const { blocks, tokens } = useMemo(() => buildListenContent(markdown), [markdown])
  const segments = useMemo(() => toSegments(blocks), [blocks])
  // The speed the last page was read at, so paging on keeps it.
  const [rate, setRate] = useState(listenRate)
  const [rateDraft, setRateDraft] = useState(listenRate)
  // The recorded voice (the podcast's) is part of Pro.
  const { isPro, loading: planLoading } = useSubscription()
  const recording = useListenRecording(recordingFor && isPro ? listenSlug(recordingFor) : undefined, segments)
  const { status, activeIndex, engine, play, pause, resume, rewind, applyRate, skipForward, jumpTo } = useListenSpeech(
    segments,
    rate,
    recording.status === 'ready' ? recording : null,
  )
  const containerRef = useRef<HTMLDivElement>(null)
  const didMountRef = useRef(false)

  const mathHtml = useMathHtml(tokens)

  // Auto-play from the top whenever the concept (its segments) changes — once
  // we know the reader's plan and whether the page has a recorded voice-over,
  // so the live voice never starts only to be swapped out.
  const checking = planLoading || recording.status === 'checking'
  useEffect(() => {
    if (checking) return
    play()
  }, [segments, play, checking])

  useEffect(() => {
    if (rateDraft === rate) return
    const t = setTimeout(() => setRate(rateDraft), RATE_SETTLE_MS)
    return () => clearTimeout(t)
  }, [rateDraft, rate])

  // Whether the voice is reading is what the next page opened reads on from —
  // recorded here, not on unmount, which is the page being left mid-sentence.
  useEffect(() => {
    if (status === 'playing' || status === 'loading') setListenReading(true)
    else if (status === 'paused' || status === 'ended') setListenReading(false)
  }, [status])

  // Changing speed carries on from the word being read. Skip the initial mount
  // so this doesn't double-trigger with the segments effect.
  useEffect(() => {
    setListenRate(rate)
    if (!didMountRef.current) { didMountRef.current = true; return }
    applyRate()
    // Only a new speed applies it; applyRate changes with the play status.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate])

  // Keep the spoken word in view.
  useEffect(() => {
    if (activeIndex == null) return
    const el = containerRef.current?.querySelector<HTMLElement>(`[data-tok="${activeIndex}"]`)
    el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [activeIndex])

  const { on: spotlightOn, strength } = useSpotlightPref()
  const lit = !!spotlight && spotlightOn
  const blockTokens = useMemo(() => blocks.map(b => b.tokens.map(t => t.index)), [blocks])
  const kinds = useMemo(() => blocks.map(b => (/^h[1-6]$/.test(b.kind) ? 'heading' as const : 'block' as const)), [blocks])
  const spoken = lit ? spokenBlock(blockTokens, activeIndex, status === 'ended') : -1
  const near = companions(kinds, spoken)

  const segmentOfToken = useMemo(() => {
    const map = new Map<number, number>()
    segments.forEach((seg, s) => seg.ranges.forEach(r => map.set(r.index, s)))
    return map
  }, [segments])
  const current = activeIndex == null
    ? (status === 'ended' ? segments.length : 0)
    : segmentOfToken.get(activeIndex) ?? 0
  // The paragraph the progress bar is held on while it is being dragged (1-indexed).
  const [scrubTo, setScrubTo] = useState<number | null>(null)
  useEffect(() => {
    if (scrubTo == null) return
    const t = setTimeout(() => { jumpTo(scrubTo - 1); setScrubTo(null) }, SCRUB_SETTLE_MS)
    return () => clearTimeout(t)
  }, [scrubTo, jumpTo])
  const position = scrubTo ?? Math.max(1, Math.min(current + 1, segments.length))

  // Every press is a tap, which is what lets Safari play (lib/listenUnlock.ts).
  const press = (action: () => void) => () => { unlockListen(); action() }
  const onToggle = () => {
    if (status === 'playing' || status === 'loading') pause()
    else if (status === 'paused') resume()
    else play()
  }
  const nextRate = () => {
    const after = RATES.find(r => r > rateDraft + 1e-9)
    setRateDraft(after ?? RATES[0])
  }

  if (status === 'unsupported') {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-3">
        <Volume2 className="h-8 w-8 opacity-30" />
        <span className="text-sm">This browser can't read pages aloud.</span>
      </div>
    )
  }

  const playing = status === 'playing' || status === 'loading'
  const voice = engine === 'studio' ? 'Recorded voice' : engine === 'pro' ? 'Pro voice' : 'Browser voice'

  return (
    <div>
      {/* Player */}
      <div className="not-prose sticky top-0 z-10 -mx-1 mb-4 border-b border-border bg-ground px-1 pb-3 pt-1">
        {/* Where the voice is. Pressed or dragged, it reads from that paragraph
            once the finger settles, so a drag doesn't restart the voice at
            every paragraph it passes. */}
        <div onPointerDownCapture={unlockListen} onKeyDownCapture={unlockListen}>
          <NavProgressBar
            current={position}
            total={segments.length}
            onScrub={setScrubTo}
            label="Paragraph"
            formatValue={n => `Paragraph ${n} of ${segments.length}`}
            trackClassName="rounded-full bg-foreground/15"
            fillClassName="rounded-full"
            showHandle
          />
        </div>
        <div className="mt-1 flex items-center gap-1">
          <button
            type="button"
            onClick={press(rewind)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/10"
            title="Previous paragraph"
            aria-label="Previous paragraph"
          >
            <SkipBack className="h-5 w-5" strokeWidth={2.25} />
          </button>
          <button
            type="button"
            // A pocket recorder's key: pressed down to play, popping up to pause.
            data-sound={playing ? 'listenPause' : 'listenPlay'}
            onClick={press(onToggle)}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-foreground text-foreground transition-colors hover:bg-foreground/10"
            title={playing ? 'Pause' : status === 'paused' ? 'Resume' : 'Play'}
            aria-label={playing ? 'Pause' : status === 'paused' ? 'Resume' : 'Play'}
          >
            {status === 'loading'
              ? <Loader2 className="h-5 w-5 animate-spin" />
              : playing
              ? <Pause className="h-5 w-5 fill-current" />
              : <Play className="ml-0.5 h-5 w-5 fill-current" />}
          </button>
          <button
            type="button"
            onClick={press(skipForward)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/10"
            title="Next paragraph"
            aria-label="Next paragraph"
          >
            <SkipForward className="h-5 w-5" strokeWidth={2.25} />
          </button>
          <div className="ml-2 min-w-0 flex-1 leading-tight">
            <div className="truncate text-[15px] font-semibold tabular-nums">
              {status === 'ended' && scrubTo == null ? 'Finished' : `${position} of ${segments.length}`}
            </div>
            <div className="truncate text-[13px] text-muted-foreground">{voice}</div>
          </div>
          <button
            type="button"
            onClick={nextRate}
            className="inline-flex h-9 min-w-[3.75rem] shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground px-3 text-sm font-bold tabular-nums transition-colors hover:bg-foreground/10"
            title="Speed"
            aria-label={`Speed ${rateDraft}×. Change speed`}
          >
            {rateDraft}×
          </button>
        </div>
      </div>

      {/* Reading area */}
      <div
        ref={containerRef}
        className={`prose dark:prose-invert max-w-none prose-p:my-2.5 prose-p:leading-relaxed prose-headings:font-semibold ${spoken >= 0 ? 'spotlight' : ''}`}
        style={spoken >= 0 ? { '--spotlight-dim': SPOTLIGHT_DIM[strength] } as CSSProperties : undefined}
        aria-live="off"
      >
        {blocks.map((block, i) => (
          <Block
            key={i}
            block={block}
            activeIndex={activeIndex}
            mathHtml={mathHtml}
            spotlight={i === spoken ? 'on' : near.includes(i) ? 'near' : undefined}
          />
        ))}
      </div>
    </div>
  )
}
