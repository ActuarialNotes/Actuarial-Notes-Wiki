import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { playSound } from '@/lib/soundEngine'
import { zoomCue } from '@/lib/soundInteractions'
import {
  MATH_FOCUS_BASE_PX,
  fitScale,
  stepIndex,
} from '@/lib/mathFocus'
import { NavProgressBar } from '@/components/NavProgressBar'

interface Props {
  /** Detached copies of the equations in the tapped scope, in reading order. */
  equations: HTMLElement[]
  initialIndex: number
  /** The title of the page or popup the equation was tapped on ('' for none). */
  title?: string
  onClose: () => void
}

const ZOOM_STEP = 0.25
const ZOOM_MIN = 0.5
const ZOOM_MAX = 4

function clampZoom(z: number) {
  return Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, z))
}

/**
 * Focus mode for a single equation: the tapped formula blown up to fill the
 * screen, with Previous/Next stepping through the rest of the equations around
 * it. Mounted by `components/MathFocus.tsx`, never rendered directly.
 *
 * The equations arrive as already-detached DOM nodes rather than as LaTeX
 * source, which is what lets this work anywhere KaTeX has rendered — the wiki,
 * a flashcard, a quiz question — without the caller knowing what it drew.
 */
export function MathFocusOverlay({ equations, initialIndex, title = '', onClose }: Props) {
  const [index, setIndex] = useState(initialIndex)
  const [zoom, setZoomState] = useState(1)
  const zoomRef = useRef(1)
  const [fit, setFit] = useState(1)
  const stageRef = useRef<HTMLDivElement>(null)
  const holderRef = useRef<HTMLDivElement>(null)

  const count = equations.length
  const canPrev = index > 0
  const canNext = index < count - 1

  /**
   * Every zoom goes through here, so it is heard as the loupe moving
   * (docs/sound-design.md, "The loupe"). A key press is a step and always
   * sounds; the slider and a reset sound only where they cross a half-octave
   * (`zoomCue`), so a drag along the slider is a ratchet, not a buzz.
   */
  const setZoom = useCallback((next: number, { stepped = false } = {}) => {
    const from = zoomRef.current
    const to = clampZoom(next)
    if (to === from) return
    const cue = stepped ? (to > from ? 'lensIn' : 'lensOut') : zoomCue(from, to)
    if (cue) playSound(cue)
    zoomRef.current = to
    setZoomState(to)
  }, [])

  // The next equation under the loupe, or a knock against the end of the
  // stack. Stepping resets the zoom quietly: the step is the one sound.
  const indexRef = useRef(initialIndex)
  const step = useCallback((delta: -1 | 1) => {
    const current = indexRef.current
    const next = stepIndex(current, delta, count)
    if (next === current) { playSound('viewEdge'); return }
    playSound(delta > 0 ? 'viewNext' : 'viewPrev')
    indexRef.current = next
    setIndex(next)
    zoomRef.current = 1
    setZoomState(1)
  }, [count])

  // Mount the copy and work out how far it can be blown up. Measuring happens
  // at MATH_FOCUS_BASE_PX and the result is applied as a font size (rather than
  // a transform) so the glyphs stay crisp at every scale.
  useLayoutEffect(() => {
    const holder = holderRef.current
    const stage = stageRef.current
    const source = equations[index]
    if (!holder || !stage || !source) return
    holder.replaceChildren(source.cloneNode(true))

    function measure() {
      if (!holder || !stage) return
      holder.style.fontSize = `${MATH_FOCUS_BASE_PX}px`
      // The inner .katex box is inline-block, so it reports the equation's own
      // size; .katex-display is a full-width block and would always "fit".
      const box = holder.querySelector<HTMLElement>('.katex') ?? holder
      const rect = box.getBoundingClientRect()
      setFit(fitScale(rect.width, rect.height, stage.clientWidth - 32, stage.clientHeight - 32))
    }

    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [equations, index])

  useLayoutEffect(() => {
    const holder = holderRef.current
    if (holder) holder.style.fontSize = `${MATH_FOCUS_BASE_PX * fit * zoom}px`
  }, [fit, zoom])

  // Esc leaves, arrows step, +/− zoom — the shortcuts the image gallery and the
  // concept popup already train.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') step(-1)
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === '+' || e.key === '=') setZoom(zoomRef.current + ZOOM_STEP, { stepped: true })
      else if (e.key === '-') setZoom(zoomRef.current - ZOOM_STEP, { stepped: true })
      else if (e.key === '0') setZoom(1, { stepped: true })
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, step, setZoom])

  // Focus mode covers the viewport, so lock the page behind it — restoring
  // whatever was there rather than clearing, since this can open on top of a
  // surface that locked scrolling first (the popup's own focus mode).
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [])

  return (
    <div
      // Excludes the magnified copy from the delegated tap-to-magnify listener,
      // which would otherwise treat a tap on the equation as a fresh request.
      data-math-magnify="none"
      data-overlay-sound="lens"
      className="fixed inset-0 z-[85] flex flex-col bg-background/95 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Equation focus"
      onWheel={e => e.stopPropagation()}
    >
      {/* Top bar — the page's title, so the reader still knows whose formula
          this is, with the position after it; exit on the right. */}
      <div className="flex items-center justify-between gap-3 h-16 shrink-0 pl-4 pr-3 sm:pl-6">
        <div className="flex min-w-0 items-baseline gap-3">
          {title && (
            <span className="min-w-0 truncate text-lg font-bold sm:text-xl" title={title}>{title}</span>
          )}
          <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
            {count > 1 ? `${index + 1} / ${count}` : title ? '' : 'Equation'}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          data-sound="none"
          className="shrink-0 text-muted-foreground hover:text-foreground p-1"
          title="Close (Esc)"
          aria-label="Close equation focus"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Stage — a tap on the empty space around the equation closes, matching
          the image gallery. The equation itself scrolls when it's too wide to
          fit even at the minimum scale. */}
      <div
        ref={stageRef}
        className="flex-1 min-h-0 overflow-auto flex px-4"
        onClick={e => { if (e.target === e.currentTarget) onClose() }}
      >
        {/* `m-auto` centres the equation rather than `justify-center` on the
            stage: auto margins collapse when the copy outgrows the stage, so an
            oversized equation stays scrollable from its left edge. */}
        <div
          ref={holderRef}
          className="m-auto text-foreground [&_.katex-display]:!my-0 [&_.katex-display]:!overflow-visible [&_.katex-display]:!pb-0 [&_.katex-display>.katex]:!w-auto [&_.katex-display>.katex]:!min-w-0"
        />
      </div>

      {/* Zoom — the same slider the image gallery uses (`.zoom-slider`), which
          on a phone is dragged with the thumb that's already holding the
          device. 1× is the fitted size; the scale is relative to it. The two
          custom properties recolour the shared control for the themed
          background this overlay sits on, rather than the gallery's black. */}
      <div
        className="flex items-center gap-4 shrink-0 px-6 py-3"
        style={{
          '--zoom-slider-track': 'hsl(var(--foreground) / 0.18)',
          '--zoom-slider-thumb': 'hsl(var(--foreground))',
        } as CSSProperties}
      >
        <span className="text-base text-muted-foreground tabular-nums w-8 shrink-0">
          {ZOOM_MIN}×
        </span>
        <input
          type="range"
          min={ZOOM_MIN}
          max={ZOOM_MAX}
          step={0.05}
          value={zoom}
          onChange={e => setZoom(parseFloat(e.target.value))}
          className="zoom-slider flex-1"
          aria-label="Zoom"
        />
        <span className="text-base text-muted-foreground tabular-nums w-8 shrink-0 text-right">
          {ZOOM_MAX}×
        </span>
        <span className="text-base text-foreground tabular-nums w-12 text-right shrink-0 font-semibold">
          {zoom.toFixed(1)}×
        </span>
        {Math.abs(zoom - 1) > 0.001 && (
          <button
            type="button"
            onClick={() => setZoom(1, { stepped: true })}
            data-sound="none"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors shrink-0"
          >
            reset
          </button>
        )}
      </div>

      {/* Footer nav — the same Previous / Next shape as the concept popup. */}
      {count > 1 && (
        <>
        <NavProgressBar
          current={index + 1}
          total={count}
          className="border-t"
          label={`Equation ${index + 1} of ${count}`}
          onScrub={next => { indexRef.current = next - 1; setIndex(next - 1) }}
          formatValue={n => `Equation ${n} of ${count}`}
        />
        <div className="flex items-stretch h-16 shrink-0 bg-background/60">
          <button
            type="button"
            disabled={!canPrev}
            data-sound="none"
            onClick={() => step(-1)}
            className="flex-1 flex items-center justify-center gap-2 px-4 text-base sm:text-sm font-medium hover:bg-accent/60 active:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="h-6 w-6 sm:h-5 sm:w-5" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            disabled={!canNext}
            data-sound="none"
            onClick={() => step(1)}
            className="flex-1 flex items-center justify-center gap-2 px-4 text-base sm:text-sm font-medium hover:bg-accent/60 active:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="h-6 w-6 sm:h-5 sm:w-5" />
          </button>
        </div>
        </>
      )}
    </div>
  )
}
