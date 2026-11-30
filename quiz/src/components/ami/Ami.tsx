import { useEffect, useRef } from 'react'
import {
  AMI_BANDS,
  REST_BLEND,
  RIBBON_LAYERS,
  blendTarget,
  isSilent,
  loopPoints,
  loopStyle,
  ringAt,
  smoothBands,
  stepBlend,
  wordEnvelope,
  wordPulse,
  amiLabel,
  type AmiState,
  type AmiWord,
} from '@/lib/ami'
import { cn } from '@/lib/utils'

// Ami (docs/classes.md §3): a ribbon of ink loops that moves with her voice,
// and a ring at her centre that pulses on every word. Drawn on a canvas in the
// text colour, so she is black on white and white on black and follows the
// theme as it changes. The geometry is lib/ami.ts.

export type AmiSize = 'stage' | 'card' | 'pill'

const LAYERS: Record<AmiSize, number> = { stage: RIBBON_LAYERS, card: 3, pill: 1 }
const POINTS: Record<AmiSize, number> = { stage: 120, card: 72, pill: 40 }

export interface AmiProps {
  state: AmiState
  size?: AmiSize
  /** The live spectrum, read every frame; null when there is none. */
  bands?: () => number[] | null
  /** Seconds on the track, read every frame, for the word timings. */
  time?: () => number
  /** The words' starts on the track. */
  words?: readonly AmiWord[]
  /** When rings left her edge (performance.now). */
  rings?: readonly number[]
  className?: string
}

export function Ami({ state, size = 'stage', bands, time, words, rings, className }: AmiProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  // Everything the frame loop reads, kept current without restarting it.
  const live = useRef({ state, bands, time, words, rings })
  live.current = { state, bands, time, words, rings }

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const g = el.getContext('2d')
    if (!g) return
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
    const layers = reduce ? 1 : LAYERS[size]
    const n = POINTS[size]
    let blend = REST_BLEND
    let smooth = new Array<number>(AMI_BANDS).fill(0)
    const history: number[][] = []
    let pulse = 0
    let last = performance.now()
    let frame = 0
    let width = 0
    let height = 0
    let ratio = 1

    const resize = () => {
      ratio = window.devicePixelRatio || 1
      width = el.clientWidth
      height = el.clientHeight
      el.width = Math.round(width * ratio)
      el.height = Math.round(height * ratio)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      if (document.hidden || width === 0) return
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const { state: st, bands: readBands, time: readTime, words: ws, rings: rs } = live.current
      const voiced = st === 'speaking' || st === 'writing'
      const t = readTime?.() ?? now / 1000
      let raw = voiced ? readBands?.() ?? null : null
      if (voiced && (!raw || isSilent(raw)) && ws && ws.length) raw = wordEnvelope(ws, t)
      smooth = smoothBands(smooth, raw ?? new Array(AMI_BANDS).fill(0))
      history.unshift(smooth)
      if (history.length > layers * 3) history.pop()
      blend = stepBlend(blend, blendTarget(st), dt)
      const p = voiced && ws && ws.length ? wordPulse(ws, t) : 0
      pulse = Math.max(p, pulse * Math.exp(-dt / 0.16))

      const ink = getComputedStyle(el).color
      g.setTransform(ratio, 0, 0, ratio, 0, 0)
      g.clearRect(0, 0, width, height)
      g.strokeStyle = ink
      g.fillStyle = ink
      g.lineJoin = 'round'
      const cx = width / 2
      const cy = height / 2
      const r0 = Math.min(width, height) * (size === 'pill' ? 0.36 : 0.3)
      const drift = reduce ? 0 : now / 1000
      const base = size === 'stage' ? 1.25 : 1

      for (let layer = layers - 1; layer >= 0; layer--) {
        const b = history[Math.min(layer * 3, history.length - 1)] ?? smooth
        g.globalAlpha = loopStyle(layer).alpha
        const loud = ((b[0] ?? 0) + (b[1] ?? 0)) / 2
        g.lineWidth = reduce ? base + 3 * loud * blend.speak : layer === 0 ? base * 1.2 : base * 0.8
        g.beginPath()
        let pen = false
        for (const pt of loopPoints(n, cx, cy, r0, b, drift, layer, blend)) {
          if (!pt) { pen = false; continue }
          if (pen) g.lineTo(pt[0], pt[1])
          else g.moveTo(pt[0], pt[1])
          pen = true
        }
        g.stroke()
      }

      // The core: a ring, and a dot that brightens on each word.
      if (size !== 'card') {
        g.globalAlpha = 1
        g.lineWidth = base
        g.beginPath()
        g.arc(cx, cy, r0 * 0.07 * (1 + pulse * 0.9), 0, Math.PI * 2)
        g.stroke()
        g.globalAlpha = 0.35 + pulse * 0.65
        g.beginPath()
        g.arc(cx, cy, Math.max(1, r0 * 0.025 * (1 + pulse)), 0, Math.PI * 2)
        g.fill()
      }

      if (!reduce && rs) {
        for (const at of rs) {
          const ring = ringAt((now - at) / 1000)
          if (!ring) continue
          g.globalAlpha = ring.alpha
          g.lineWidth = base
          g.beginPath()
          g.arc(cx, cy, r0 * ring.scale, 0, Math.PI * 2)
          g.stroke()
        }
      }
      g.globalAlpha = 1
    }
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
    }
  }, [size])

  return <canvas ref={canvas} role="img" aria-label={amiLabel(state)} className={cn('block h-full w-full text-foreground', className)} />
}
