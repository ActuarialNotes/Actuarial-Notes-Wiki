import { useEffect, useMemo, useRef, useState } from 'react'
import { Loader2, Pause, Play, SkipBack, SkipForward, Sparkles, Volume2 } from 'lucide-react'
import { buildListenContent, toSegments } from '@/lib/listenTokens'
import { Block } from '@/components/wiki/ListenText'
import { useMathHtml } from '@/hooks/useMathHtml'
import { useListenSpeech } from '@/hooks/useListenSpeech'
import { useListenRecording } from '@/hooks/useListenRecording'
import { listenSlug } from '@/lib/listenNarration'
import { listenRate, listenVoice, setListenRate, setListenReading, setListenVoice, type ListenVoiceChoice } from '@/hooks/useListenCarry'
import { useSubscription } from '@/hooks/useSubscription'

interface Props {
  markdown: string
  /** The concept's name, which names its recorded voice-over (`public/listen/`). */
  recordingFor?: string
}

const RATE_MIN = 0.5
const RATE_MAX = 2.5
const RATE_STEP = 0.25
// A drag across the slider passes several speeds; only the one it rests on is applied.
const RATE_SETTLE_MS = 250

export function ListenView({ markdown, recordingFor }: Props) {
  const { blocks, tokens } = useMemo(() => buildListenContent(markdown), [markdown])
  const segments = useMemo(() => toSegments(blocks), [blocks])
  // The speed the last page was read at, so paging on keeps it.
  const [rate, setRate] = useState(listenRate)
  const [rateDraft, setRateDraft] = useState(listenRate)
  // The recorded voice is Pro's, and a Pro reader's default; anyone else hears the browser voice.
  const { isPro, loading: subscriptionLoading } = useSubscription()
  const [voiceChoice, setVoiceChoice] = useState<ListenVoiceChoice>(listenVoice)
  const wantsRecording = isPro && voiceChoice === 'recorded'
  const recording = useListenRecording(wantsRecording && recordingFor ? listenSlug(recordingFor) : undefined, segments)
  const { status, activeIndex, engine, play, pause, resume, rewind, applyRate, skipForward, continueHere } = useListenSpeech(
    segments,
    rate,
    recording.status === 'ready' ? recording : null,
    isPro && voiceChoice === 'browser',
  )
  const containerRef = useRef<HTMLDivElement>(null)
  const didMountRef = useRef(false)

  const mathHtml = useMathHtml(tokens)

  // Auto-play from the top whenever the concept (its segments) changes — once
  // we know whether the reader has Pro and the page a recorded voice-over, so
  // the live voice never starts only to be swapped out. A change of voice
  // reads on from the word being read.
  const checking = subscriptionLoading || recording.status === 'checking'
  const voiceKey = recording.status === 'ready' ? 'recorded' : wantsRecording ? 'live' : voiceChoice
  const playedRef = useRef<{ segments: typeof segments; voice: string } | null>(null)
  useEffect(() => {
    if (checking) return
    const last = playedRef.current
    playedRef.current = { segments, voice: voiceKey }
    if (!last || last.segments !== segments) play()
    else if (last.voice !== voiceKey) continueHere()
    // continueHere changes with the word being read; only a new page or voice restarts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [segments, play, checking, voiceKey])

  const switchVoice = () => {
    const next: ListenVoiceChoice = voiceChoice === 'recorded' ? 'browser' : 'recorded'
    setListenVoice(next)
    setVoiceChoice(next)
  }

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

  const onToggle = () => {
    if (status === 'playing') pause()
    else if (status === 'paused') resume()
    else play()
  }

  if (status === 'unsupported') {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-3 text-muted-foreground">
        <Volume2 className="h-8 w-8 opacity-30" />
        <span className="text-sm">Text-to-speech isn't supported in this browser.</span>
      </div>
    )
  }

  return (
    <div>
      {/* Control bar */}
      <div className="sticky top-0 z-10 px-2 py-1.5 mb-3 flex items-center gap-2 rounded-full bg-muted/80 backdrop-blur">
        <button
          type="button"
          onClick={onToggle}
          className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shrink-0"
          title={status === 'playing' ? 'Pause' : status === 'paused' ? 'Resume' : 'Play'}
          aria-label={status === 'playing' ? 'Pause' : 'Play'}
        >
          {status === 'loading'
            ? <Loader2 className="h-4 w-4 animate-spin" />
            : status === 'playing'
            ? <Pause className="h-4 w-4" />
            : <Play className="h-4 w-4" />}
        </button>
        <button
          type="button"
          onClick={() => rewind()}
          className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-background hover:bg-accent text-foreground shrink-0"
          title="Previous paragraph"
          aria-label="Previous paragraph"
        >
          <SkipBack className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => skipForward()}
          className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-background hover:bg-accent text-foreground shrink-0"
          title="Next paragraph"
          aria-label="Next paragraph"
        >
          <SkipForward className="h-4 w-4" />
        </button>
        <label className="flex items-center gap-2 ml-1 min-w-0">
          <input
            type="range"
            min={RATE_MIN}
            max={RATE_MAX}
            step={RATE_STEP}
            value={rateDraft}
            onChange={e => setRateDraft(Number(e.target.value))}
            className="w-24 sm:w-32 accent-primary cursor-pointer"
            aria-label="Speed"
            aria-valuetext={`${rateDraft}×`}
          />
          <span className="text-xs font-semibold tabular-nums text-foreground w-9 shrink-0">{rateDraft}×</span>
        </label>
        {isPro ? (
          <button
            type="button"
            onClick={switchVoice}
            className="ml-auto pr-2 inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground shrink-0"
            title={voiceChoice === 'recorded' ? 'Use the browser voice' : 'Use the Pro voice'}
          >
            <VoiceLabel engine={engine} />
          </button>
        ) : (
          <span className="ml-auto pr-2 inline-flex items-center gap-1 text-[11px] text-muted-foreground shrink-0">
            <VoiceLabel engine={engine} />
          </span>
        )}
      </div>

      {/* Reading area */}
      <div
        ref={containerRef}
        className="prose dark:prose-invert max-w-none prose-p:my-2.5 prose-p:leading-relaxed prose-headings:font-semibold"
        aria-live="off"
      >
        {blocks.map((block, i) => (
          <Block key={i} block={block} activeIndex={activeIndex} mathHtml={mathHtml} />
        ))}
      </div>
    </div>
  )
}

function VoiceLabel({ engine }: { engine: ReturnType<typeof useListenSpeech>['engine'] }) {
  if (engine === 'studio') return <><Sparkles className="h-3 w-3" /> Recorded voice</>
  if (engine === 'pro') return <><Sparkles className="h-3 w-3" /> Pro voice</>
  return <><Volume2 className="h-3 w-3" /> Browser voice</>
}
