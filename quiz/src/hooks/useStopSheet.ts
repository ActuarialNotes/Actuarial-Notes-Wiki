import { startTransition, useLayoutEffect, useRef, type MutableRefObject, type RefObject } from 'react'
import { DRAG_SLOP, releaseVelocity, rubberBand, sheetStops, springAt, stopHeight, stopOnRelease, type SheetStop, type SheetStops } from '@/lib/sheetDrag'

/** What the page behind the sheet is told, read by its own frame loop (never through React). */
export interface SheetFoot {
  /** How much of the page's foot the sheet covers (px), never counted past its half stop. */
  px: number
  /** The sheet is all the way up: what is behind it can rest. */
  covered: boolean
}

export interface StopSheetOptions {
  /** Only on a phone; elsewhere the panel is laid out by its own classes. */
  enabled: boolean
  /** The screen the sheet lies over. */
  frame: RefObject<HTMLElement | null>
  /** The sheet, held to the frame's foot. */
  panel: RefObject<HTMLElement | null>
  /** What is behind it: given the covered height as `--sheet-foot`. */
  behind: RefObject<HTMLElement | null>
  /** The row a full sheet stops under. */
  top: RefObject<HTMLElement | null>
  stop: SheetStop
  onStop: (stop: SheetStop) => void
  /** Changes with what the sheet holds, so its head is measured again. */
  content: string
  /** How much of the screen the half stop takes (0.5 unless a sheet with a held foot needs more). */
  half?: number
}

/**
 * **A sheet that rests at stops** (`sheetStops` in lib/sheetDrag.ts), moved the
 * way a phone's own are:
 *
 * - The whole head pulls it, not only the handle.
 * - A pull up on its list (`data-sheet-scroll`) raises it until it is full, and
 *   the same finger then goes on into the list. At its top, a pull down lowers it.
 * - Let go, it springs to the stop it was thrown at, and can be caught again
 *   on the way.
 * - The lowest stop is its head (`data-sheet-head`), measured.
 *
 * The height is written straight to the element once a frame, and what is
 * behind reads the same number (`SheetFoot`), so nothing re-renders while a
 * finger is down and the two can't come apart.
 */
export function useStopSheet({ enabled, frame, panel, behind, top, stop, onStop, content, half }: StopSheetOptions): MutableRefObject<SheetFoot> {
  const foot = useRef<SheetFoot>({ px: 0, covered: false })
  const told = useRef(onStop)
  told.current = onStop
  const wanted = useRef(stop)
  const go = useRef<((stop: SheetStop) => void) | null>(null)
  const remeasure = useRef<(() => void) | null>(null)

  useLayoutEffect(() => {
    const el = panel.current
    const box = frame.current
    if (!enabled || !el || !box) return
    const report = foot.current
    const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let stops: SheetStops = { half: 0, full: 0 }
    let height = 0
    let raf = 0
    /** Set while the sheet is on its way to `wanted`. */
    let settling = false

    const measure = () => {
      const head = el.querySelector<HTMLElement>('[data-sheet-head]')
      const from = box.getBoundingClientRect().top
      const gap = top.current ? top.current.getBoundingClientRect().bottom - from : 56
      stops = sheetStops(box.clientHeight, gap, head ? head.getBoundingClientRect().bottom - el.getBoundingClientRect().top : null, half)
    }
    const put = (px: number) => {
      height = px
      el.style.height = `${px}px`
      const covered = Math.min(px, stops.half)
      if (covered !== report.px) behind.current?.style.setProperty('--sheet-foot', `${covered}px`)
      report.px = covered
      report.covered = px >= stops.full - 1
    }
    const halt = () => {
      window.cancelAnimationFrame(raf)
      raf = 0
      settling = false
    }
    /** To `wanted`, from wherever the sheet is, at the speed (px/ms, up is positive) it has. */
    const settle = (velocity = 0) => {
      halt()
      const from = height
      const to = stopHeight(stops, wanted.current)
      if (still() || Math.abs(to - from) < 0.5) { put(to); return }
      settling = true
      let began = 0
      const step = (now: number) => {
        began ||= now
        const at = springAt(from, to, velocity, now - began)
        if (now - began > 60 && Math.abs(at - to) < 0.5) { settling = false; raf = 0; put(to); return }
        put(at)
        raf = window.requestAnimationFrame(step)
      }
      raf = window.requestAnimationFrame(step)
    }

    // ── The finger ──
    /** What the touch is: not yet known, the sheet's, or the browser's own (a scroll, a row of chips). */
    let mode: 'none' | 'wait' | 'drag' | 'native' = 'none'
    let start = { x: 0, y: 0 }
    let startHeight = 0
    let scroller: HTMLElement | null = null
    let startScroll = 0
    let y = 0
    let samples: { t: number; y: number }[] = []
    let drawing = 0

    const drawFinger = () => {
      drawing = 0
      const wantedPx = startHeight - (y - start.y)
      const low = stops.peek ?? stops.half
      if (wantedPx > stops.full && scroller) {
        // Full, and the finger still going up: on into the list.
        scroller.scrollTop = startScroll + wantedPx - stops.full
        put(stops.full)
      } else {
        if (scroller && scroller.scrollTop !== startScroll) scroller.scrollTop = startScroll
        put(wantedPx > stops.full ? stops.full + rubberBand(wantedPx - stops.full, 16)
          : wantedPx < low ? low - rubberBand(low - wantedPx, 24)
          : wantedPx)
      }
    }
    const begin = (target: Element | null, x: number, at: number, t: number) => {
      halt()
      mode = 'wait'
      start = { x, y: at }
      startHeight = height
      scroller = target?.closest<HTMLElement>('[data-sheet-scroll]') ?? null
      startScroll = scroller?.scrollTop ?? 0
      samples = [{ t, y: at }]
    }
    /** Whether the move is the sheet's (the caller then keeps the browser off it). */
    const move = (x: number, at: number, t: number): boolean => {
      if (mode === 'wait') {
        const dx = x - start.x
        const dy = at - start.y
        if (dx === 0 && dy === 0) return false
        // Decided on the first move: once the browser has begun a scroll it can't be taken back.
        const lists = scroller && (dy > 0 ? startScroll > 0 : startHeight >= stops.full - 1)
        if (Math.abs(dx) > Math.abs(dy) || lists) {
          mode = 'native'
          return false
        }
        mode = 'drag'
      }
      if (mode !== 'drag') return false
      y = at
      samples.push({ t, y: at })
      if (samples.length > 12) samples = samples.slice(-6)
      if (!drawing) drawing = window.requestAnimationFrame(drawFinger)
      return true
    }
    /** Whether it was a pull; a press is left to the control under it. */
    const end = (t: number): boolean => {
      const was = mode
      mode = 'none'
      if (was !== 'drag') {
        // Caught on its way and let go again without a pull: it carries on.
        settle()
        return false
      }
      if (drawing) { window.cancelAnimationFrame(drawing); drawFinger() }
      const moved = Math.abs(y - start.y)
      if (moved > DRAG_SLOP) {
        const velocity = releaseVelocity(samples, t)
        const next = stopOnRelease(height, velocity, stops)
        wanted.current = next
        settle(-velocity)
        // Only labels follow the stop: they wait for the sheet.
        startTransition(() => told.current(next))
      } else settle()
      return moved > DRAG_SLOP
    }

    const onStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) { if (mode === 'drag') end(e.timeStamp); mode = 'native'; return }
      begin(e.target as Element | null, e.touches[0].clientX, e.touches[0].clientY, e.timeStamp)
    }
    const onMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && move(e.touches[0].clientX, e.touches[0].clientY, e.timeStamp) && e.cancelable) e.preventDefault()
    }
    const onEnd = (e: TouchEvent) => { if (e.touches.length === 0) end(e.timeStamp) }

    // A mouse, on a narrow window: the handle alone.
    const onMouseMove = (e: MouseEvent) => { if (move(start.x, e.clientY, e.timeStamp)) e.preventDefault() }
    const onMouseUp = (e: MouseEvent) => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
      // The click that follows a pull is not a press of the handle.
      if (end(e.timeStamp)) {
        const swallow = (c: MouseEvent) => { c.stopPropagation(); c.preventDefault() }
        window.addEventListener('click', swallow, { capture: true, once: true })
        window.setTimeout(() => window.removeEventListener('click', swallow, true), 0)
      }
    }
    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0 || !(e.target as Element | null)?.closest('[data-sheet-handle]')) return
      begin(null, e.clientX, e.clientY, e.timeStamp)
      window.addEventListener('mousemove', onMouseMove)
      window.addEventListener('mouseup', onMouseUp)
    }

    const opts = { passive: false } as const
    el.addEventListener('touchstart', onStart, opts)
    el.addEventListener('touchmove', onMove, opts)
    el.addEventListener('touchend', onEnd)
    el.addEventListener('touchcancel', onEnd)
    el.addEventListener('mousedown', onMouseDown)

    /** The screen or the head changed size: the stops move, and a resting sheet with them. */
    const fit = () => {
      const before = stopHeight(stops, wanted.current)
      measure()
      if (mode === 'drag') return
      const now = stopHeight(stops, wanted.current)
      if (settling) { if (Math.abs(now - before) > 0.5) settle() }
      else put(now)
    }
    let headSeen: Element | null = null
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(fit) : null
    const watch = () => {
      const head = el.querySelector('[data-sheet-head]')
      if (head === headSeen) return
      if (headSeen) ro?.unobserve(headSeen)
      if (head) ro?.observe(head)
      headSeen = head
    }
    ro?.observe(box)
    fit()
    watch()
    go.current = next => { wanted.current = next; if (mode !== 'drag') settle() }
    remeasure.current = () => { measure(); watch() }

    const back = behind.current
    return () => {
      halt()
      window.cancelAnimationFrame(drawing)
      ro?.disconnect()
      el.removeEventListener('touchstart', onStart)
      el.removeEventListener('touchmove', onMove)
      el.removeEventListener('touchend', onEnd)
      el.removeEventListener('touchcancel', onEnd)
      el.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
      el.style.height = ''
      back?.style.removeProperty('--sheet-foot')
      report.px = 0
      report.covered = false
      go.current = null
      remeasure.current = null
    }
  }, [enabled, frame, panel, behind, top, half])

  // What the sheet holds, or the stop the page asked for, changed.
  useLayoutEffect(() => {
    remeasure.current?.()
    if (go.current) go.current(stop)
    else wanted.current = stop
  }, [stop, content])

  return foot
}
