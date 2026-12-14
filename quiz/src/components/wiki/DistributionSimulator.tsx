/**
 * An interactive replacement for the static distribution illustrations in the
 * vault (`Media/*_pdf.svg`, `Media/*_pmf.svg`).
 *
 * Instead of four frozen curves, the student gets the live distribution: every
 * parameter on a slider, the mean/SD/skewness recomputed as they drag, a
 * PDF↔CDF switch, and a Monte-Carlo simulation that draws variates and stacks
 * them into a histogram over the theoretical shape — so "the sample mean
 * converges to E[X]" is something they watch happen rather than read.
 *
 * The whole card is meant to fit a phone screen without scrolling, so the
 * chrome is kept to a minimum: the view switch and reset ride beside the title,
 * three moments across, and simulation is a single button that keeps adding
 * draws. It is drawn in the redesign's black and white (style guide §13): an
 * outlined card on the ground, one text colour, outlined controls.
 *
 * The maths lives in `lib/distributions.ts` + `lib/distributionPlot.ts`; this
 * file is state and layout only.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { RotateCcw } from 'lucide-react'
import { DistributionPlot } from '@/components/wiki/DistributionPlot'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { cn } from '@/lib/utils'
import { createRng, type Rng } from '@/lib/distributionMath'
import {
  defaultParams,
  paramMax,
  type DistParams,
  type DistributionSpec,
} from '@/lib/distributions'
import { drawSamples, formatKpi, formatStat, isSliderDetent, summarizeSamples } from '@/lib/distributionPlot'
import { playSound } from '@/lib/soundEngine'

/**
 * How many variates one press of "Simulate" draws. Fixed, and deliberately not
 * printed anywhere in the UI: the readout is the running total, so pressing the
 * button reads as "more draws" rather than as a batch-size setting.
 */
const DRAW_BATCH = 100
/** Frames the animated draw is spread over (skipped under reduced motion). */
const DRAW_FRAMES = 24

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export interface DistributionSimulatorProps {
  spec: DistributionSpec
  /** Caption carried over from the markdown embed, if any. */
  caption?: string
  /** Taller plot for the full-screen gallery. */
  size?: 'inline' | 'full'
  className?: string
}

export function DistributionSimulator({ spec, caption, size = 'inline', className }: DistributionSimulatorProps) {
  const [params, setParams] = useState<DistParams>(() => defaultParams(spec))
  const [view, setView] = useState<'pdf' | 'cdf'>('pdf')
  const [samples, setSamples] = useState<number[]>([])

  const rngRef = useRef<Rng>(createRng(Date.now() & 0x7fffffff))
  const frameRef = useRef<number | null>(null)
  /** The live pile of draws; the state copy is what the plot renders. */
  const samplesRef = useRef<number[]>([])
  /** Draws still owed to the animation — one press adds `DRAW_BATCH`. */
  const pendingRef = useRef(0)

  const clearSamples = useCallback(() => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    frameRef.current = null
    pendingRef.current = 0
    samplesRef.current = []
    setSamples([])
  }, [])

  // A different distribution means a different set of sliders and a different
  // sample space — start over rather than carrying either across.
  useEffect(() => {
    clearSamples()
    setParams(defaultParams(spec))
  }, [spec, clearSamples])

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    },
    [],
  )

  const setParam = useCallback(
    (key: string, value: number) => {
      // Old draws came from a different distribution — clear them so the
      // histogram never disagrees with the curve it's drawn under.
      clearSamples()
      setParams(prev => spec.normalize({ ...prev, [key]: value }))
    },
    [spec, clearSamples],
  )

  // Every press adds another batch to the pile — the counter climbing is the
  // whole point, so there is no batch-size control and no separate "draw more".
  // Presses during an animation queue up rather than cancelling it, so a rapid
  // tap always buys a full batch.
  const runSimulation = useCallback(() => {
    if (prefersReducedMotion()) {
      drawSamples(spec, params, DRAW_BATCH, rngRef.current, samplesRef.current)
      setSamples(samplesRef.current.slice())
      return
    }
    pendingRef.current += DRAW_BATCH
    if (frameRef.current !== null) return
    const chunk = Math.max(1, Math.ceil(DRAW_BATCH / DRAW_FRAMES))
    const step = () => {
      const take = Math.min(chunk, pendingRef.current)
      drawSamples(spec, params, take, rngRef.current, samplesRef.current)
      pendingRef.current -= take
      setSamples(samplesRef.current.slice())
      frameRef.current = pendingRef.current > 0 ? requestAnimationFrame(step) : null
    }
    frameRef.current = requestAnimationFrame(step)
  }, [spec, params])

  const moments = useMemo(() => spec.moments(params), [spec, params])
  const sample = useMemo(() => summarizeSamples(samples), [samples])
  const hasSamples = samples.length > 0
  const integerValued = spec.kind === 'discrete'

  return (
    <div className={cn('not-prose p-4 sm:p-5 space-y-4', OUTLINE_CARD, className)}>
      {/* Header: what's being plotted (left) + how (right).
          The switch and reset sit in their own column, top-aligned and
          `shrink-0`: the notation restates the current parameter values, so it
          changes width and reflows between one and two lines as a slider moves.
          Anything sharing a *wrapping* row with it hopped around mid-drag —
          a fixed column can't, and the notation still reserves two lines of
          height so the sliders below it don't shift either. */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {/* "Binomial", not "Binomial Distribution": the long names wrapped to
              a second line next to the switch, and the notation right below
              says what it is anyway. A soft hyphen lets "Hypergeometric" break
              as Hyper-geometric beside the switch on the narrowest phones. */}
          <p className="text-[17px] font-bold leading-tight [overflow-wrap:anywhere]">{spec.title.replace(/\s+Distribution$/, '').replace('geometric', '\u00ADgeometric')}</p>
          <p className="text-[15px] tabular-nums mt-1 leading-snug min-h-[2.75em]">{spec.notation(params)}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="grid grid-cols-2 rounded-full border-[1.5px] border-border p-[3px]"
            role="group"
            aria-label="Plot view"
          >
            {(['pdf', 'cdf'] as const).map(mode => (
              <button
                key={mode}
                type="button"
                onClick={() => setView(mode)}
                aria-pressed={view === mode}
                data-sound="select"
                className={cn(
                  'h-9 min-w-11 rounded-full px-2.5 text-sm',
                  view === mode ? 'bg-foreground font-bold text-ground' : 'font-semibold',
                )}
              >
                {mode === 'pdf' ? (spec.kind === 'discrete' ? 'PMF' : 'PDF') : 'CDF'}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              clearSamples()
              setParams(defaultParams(spec))
            }}
            className="h-11 w-11 inline-flex items-center justify-center rounded-full border-[1.5px] border-foreground hover:bg-foreground/10 transition-colors"
            aria-label="Reset parameters and draws"
            title="Reset parameters and draws"
          >
            <RotateCcw className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      {/* The headline moments, above the plot they describe. Three across on
          every width — variance is left out on purpose: σ is the one in the
          same units as the axis, and σ² is a square away from it. One outlined
          strip parted by hairlines, never filled tiles (style guide §13.1). */}
      <div className="sim-moments grid grid-cols-3 divide-x divide-border rounded-[18px] border border-border">
        <Stat
          symbol="μ"
          label="Mean"
          value={formatKpi(moments.mean)}
          sample={hasSamples ? formatKpi(sample.mean) : null}
          sampleSymbol="x̄"
        />
        <Stat
          symbol="σ"
          label="Std. dev."
          value={formatKpi(moments.sd)}
          sample={hasSamples ? formatKpi(sample.sd) : null}
          sampleSymbol="s"
        />
        {moments.skewness !== null ? (
          <Stat symbol="γ₁" label="Skewness" value={formatKpi(moments.skewness)} />
        ) : (
          <Stat
            symbol="Mo"
            label="Mode"
            value={moments.mode !== null ? formatStat(moments.mode, { integer: integerValued }) : '—'}
          />
        )}
      </div>

      <DistributionPlot
        spec={spec}
        params={params}
        view={view}
        samples={samples}
        height={size === 'full' ? 260 : 250}
      />

      {/* Parameter sliders */}
      <div className="space-y-2">
        {spec.params.map(param => {
          const min = param.min
          const max = paramMax(param, params)
          const value = params[param.key]
          const fill = max > min ? Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100)) : 0
          return (
            <div key={param.key}>
              {/* The symbol in a column of its own, large, so a row reads as
                  "λ = 4.00" at a glance; the name beside it says what it is. */}
              <div className="flex items-center gap-3">
                <span className="w-7 shrink-0 text-center text-[24px] font-semibold leading-none" aria-hidden>
                  {param.symbol}
                </span>
                <label htmlFor={`${spec.key}-${param.key}`} className="min-w-0 flex-1 text-[15px] leading-snug">
                  <span className="sr-only">{param.symbol}, </span>
                  {sentenceCase(param.label)}
                </label>
                <span className="shrink-0 text-[20px] font-bold tabular-nums">
                  {param.integer ? value : formatStat(value)}
                </span>
              </div>
              <input
                id={`${spec.key}-${param.key}`}
                type="range"
                min={min}
                max={max}
                step={param.step}
                value={value}
                onChange={e => {
                  const next = Number(e.target.value)
                  // A slide rule's notch at a round value; the rest of a drag is quiet.
                  if (next !== value && isSliderDetent(next)) playSound('sliderDetent')
                  setParam(param.key, next)
                }}
                className="sim-slider"
                style={{ '--sim-fill': `${fill}%` } as CSSProperties}
              />
            </div>
          )
        })}
      </div>

      {/* Simulation: one button, pressed as many times as you like. The running
          total is printed by the plot's readout strip, so nothing here states a
          batch size; reset (in the header) clears the draws with the
          parameters. Outlined, not filled: on a concept page the one filled
          button is Practice (style guide §13.4). */}
      <Button type="button" variant="edge" data-sound="diceRun" onClick={runSimulation} className="h-11 w-full rounded-full text-[15px]">
        Simulate
      </Button>

      {caption && <p className="text-[15px] text-center">{caption}</p>}
    </div>
  )
}

/** "rate (mean count)" → "Rate (mean count)": the specs write labels mid-sentence. */
function sentenceCase(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function Stat({
  symbol,
  label,
  value,
  sample = null,
  sampleSymbol,
}: {
  symbol: string
  label: string
  value: string
  sample?: string | null
  sampleSymbol?: string
}) {
  // The name on top, then the symbol beside its value as it would be written
  // (μ 4.0), then the simulated figure under it in the same form (x̄ 3.9).
  // The symbols are set large: they are what a reader matches to the formula.
  // The sizes follow the strip's own width (`.sim-moments` in index.css), so a
  // narrow phone shrinks the type rather than cutting a figure off.
  return (
    <div className="min-w-0 px-2.5 py-3 sm:px-3">
      <p className="sim-moment-label font-semibold leading-none">{label}</p>
      <p className="mt-2 flex items-baseline gap-1.5 leading-none">
        <span className="sim-moment-symbol font-medium" aria-hidden>{symbol}</span>
        <span className="sr-only">{label}</span>
        <span className="sim-moment-value font-bold tabular-nums">{value}</span>
      </p>
      {/* Always a line here, blank before the first draw, so the strip keeps
          its height when the simulated figures arrive. */}
      <p className="mt-2 flex min-h-[18px] items-baseline gap-1.5 leading-none tabular-nums">
        {sample !== null && (
          <>
            <span className="text-[17px] font-medium" aria-hidden>{sampleSymbol ?? 'sim'}</span>
            <span className="sr-only">Simulated</span>
            <span className="text-[15px]">{sample}</span>
          </>
        )}
      </p>
    </div>
  )
}
