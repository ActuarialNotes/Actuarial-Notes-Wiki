import { useEffect, useRef, type RefObject } from 'react'
import {
  backdropOpacity,
  closesOnRelease,
  coastHeight,
  DRAG_SLOP,
  flickCloses,
  releaseVelocity,
  SETTLE_EASE,
  settleMs,
  sheetPlacement,
  startsDrag,
  startsResize,
} from '@/lib/sheetDrag'

/** Below `sm`, where a popup is a sheet from the foot of the screen with a handle. */
const SHEET_QUERY = '(max-width: 639.98px)'
/** How long after closing a sheet that is still mounted counts as kept open. */
const KEPT_OPEN_MS = 1000
/** The most of the screen a sheet with no `max-height` of its own may take. */
const MAX_FRACTION = 0.92

const OWN_TOUCHES = 'input, textarea, select, [contenteditable="true"], [role="slider"], [data-no-sheet-drag]'
/** A control inside a grip keeps its own touches. */
const CONTROLS = 'button, a, [role="button"], [role="menuitem"], [role="tab"]'

/**
 * Whether a touch on `target` pulls the sheet as its handle does: on the
 * handle itself, or on the plain part of a grip (`data-sheet-grip`, a pane's
 * header row), which gives the finger a bigger place to take hold of.
 */
function onGrip(target: Element): boolean {
  if (target.closest('[data-sheet-handle]')) return true
  return !!target.closest('[data-sheet-grip]') && !target.closest(CONTROLS)
}

/**
 * Whether a finger moving `dy` (down is positive) over `target` scrolls
 * something inside `panel`. When nothing in the panel can go that way, the
 * browser hands the scroll to the page behind the sheet, which is never what
 * a touch on a sheet means.
 */
function scrollsInside(target: Element | null, panel: HTMLElement, dy: number): boolean {
  for (let node = target; node; node = node.parentElement) {
    if (node.scrollHeight > node.clientHeight + 1) {
      const overflow = getComputedStyle(node).overflowY
      if (overflow === 'auto' || overflow === 'scroll') {
        if (dy > 0 ? node.scrollTop > 0 : node.scrollTop + node.clientHeight < node.scrollHeight - 1) return true
      }
    }
    if (node === panel) return false
  }
  return false
}

/** Whether `target` and everything up to `panel` is scrolled to its top. */
function atTop(target: Element | null, panel: HTMLElement): boolean {
  for (let node = target; node; node = node.parentElement) {
    if (node.scrollTop > 0) return false
    if (node === panel) return true
  }
  return panel.scrollTop <= 0
}

export interface SheetDragOptions {
  /** The dimmed page, when it is its own element: it fades with the pull. */
  backdrop?: RefObject<HTMLElement | null>
  enabled?: boolean
  /**
   * Only the handle drags the sheet. For a pane whose content pans and
   * scrolls on its own (the concept reader, a document).
   */
  handleOnly?: boolean
  /**
   * The sheet rises from the foot of the screen at every width, so the handle
   * works at every width and with a mouse. Otherwise only below `sm`.
   */
  anyWidth?: boolean
  /** The smallest height the handle shrinks the sheet to. Default: the height it opened at. */
  minHeight?: number
  /**
   * The sheet's new height when the handle is let go (`done` is always true
   * now). While the finger moves, the hook sizes the sheet itself: a caller
   * re-rendering on every move made the drag lag behind the finger.
   */
  onResize?: (height: number, done: boolean) => void
}

/**
 * **Pull a sheet by its handle to resize it, and down to close it**
 * (lib/sheetDrag.ts). A drag up on the handle (marked `data-sheet-handle`)
 * makes the sheet taller; a drag down makes it shorter, and once it is at its
 * smallest the sheet goes with the finger. Letting go far enough down, or
 * with a flick, slides it off and calls `onClose`; anything less puts it back
 * at the height it was dragged to. A touch that moves down anywhere on the
 * sheet while its content is scrolled to the top pulls it the same way.
 *
 * Only on a phone, where a popup is a sheet, unless `anyWidth`. A text field,
 * a slider or anything marked `data-no-sheet-drag` keeps its own touches.
 * The plain part of a header marked `data-sheet-grip` pulls like the handle.
 * And a touch on the sheet never scrolls the page behind it: a move up or
 * down that nothing in the sheet can scroll is held still.
 */
export function useDragToClose(
  panel: RefObject<HTMLElement | null>,
  onClose: () => void,
  { backdrop, enabled = true, handleOnly = false, anyWidth = false, minHeight, onResize }: SheetDragOptions = {},
): void {
  const close = useRef(onClose)
  close.current = onClose
  const resized = useRef(onResize)
  resized.current = onResize

  useEffect(() => {
    const el = panel.current
    if (!el || !enabled) return

    let tracking = false
    let dragging = false
    let onHandle = false
    let top = true
    let origin = { x: 0, y: 0 }
    let start = { x: 0, y: 0 }
    let startHeight = 0
    /** The height the sheet takes by itself, read before it is first resized. */
    let natural: number | null = null
    let sized = false
    let height = 0
    let offset = 0
    let samples: { t: number; y: number }[] = []
    let timer = 0
    /** The tallest the sheet may go, read once when a touch begins. */
    let limit = 0
    /** The finger's latest place, drawn on the next frame. */
    let pendingY: number | null = null
    let frame = 0
    /** Whether this touch's moves are kept from scrolling the page behind. */
    let trap: boolean | null = null
    let trapStart = { x: 0, y: 0 }

    const fade = (value: number | null) => {
      const b = backdrop?.current
      if (!b) return
      b.style.opacity = value === null ? '' : String(value)
    }
    /** Put the sheet `y` below its place: at once (`ms` 0), or settling over `ms`. */
    const place = (y: number, ms: number) => {
      el.style.transition = ms ? `transform ${ms}ms ${SETTLE_EASE}, height ${ms}ms ${SETTLE_EASE}` : 'none'
      el.style.transform = y ? `translateY(${y}px)` : ''
      const b = backdrop?.current
      if (b) b.style.transition = ms ? `opacity ${ms}ms ease-out` : 'none'
      // The height is known: reading offsetHeight here would make the
      // browser lay the sheet out again in the middle of every frame.
      fade(backdropOpacity(y, height || el.offsetHeight))
    }
    const reset = () => {
      el.style.transition = ''
      el.style.willChange = ''
      el.style.transform = ''
      const b = backdrop?.current
      if (b) b.style.transition = ''
      fade(null)
    }
    const maxHeight = () => {
      const own = parseFloat(getComputedStyle(el).maxHeight)
      const room = anyWidth ? window.innerHeight : (el.parentElement?.clientHeight || window.innerHeight)
      return Number.isFinite(own) && own > 0 ? own : room * MAX_FRACTION
    }
    const floor = () => minHeight ?? natural ?? startHeight

    const begin = (target: Element | null, x: number, y: number, t: number): boolean => {
      tracking = false
      dragging = false
      if (!anyWidth && !window.matchMedia(SHEET_QUERY).matches) return false
      if (!target || target.closest(OWN_TOUCHES)) return false
      onHandle = onGrip(target)
      if (handleOnly && !onHandle) return false
      window.clearTimeout(timer)
      tracking = true
      top = atTop(target, el)
      origin = { x, y }
      start = { x, y }
      startHeight = el.offsetHeight
      if (natural === null || !el.style.height) natural = startHeight
      height = startHeight
      offset = 0
      sized = false
      samples = [{ t, y }]
      limit = maxHeight()
      pendingY = null
      return true
    }

    /**
     * Draw the sheet where the finger is. Called once a frame however many
     * moves came in, so the sheet keeps pace with the screen rather than
     * laying itself out two or three times a frame and dropping some.
     */
    const draw = () => {
      frame = 0
      if (pendingY === null) return
      const y = pendingY
      pendingY = null
      const next = sheetPlacement(startHeight, y - start.y, floor(), limit)
      offset = next.offset
      if (next.height !== height || sized) {
        sized = true
        height = next.height
        // Back at the height it takes by itself, the sheet is left to size itself again.
        el.style.height = minHeight === undefined && height === natural ? '' : `${height}px`
      }
      place(offset, 0)
    }

    /** Returns whether the move was the sheet's (the caller then keeps the page still). */
    const move = (x: number, y: number, t: number): boolean => {
      if (!tracking) return false
      const dx = x - start.x
      const dy = y - start.y
      if (!dragging) {
        if (startsDrag(dx, dy, top, onHandle)) {
          dragging = true
          start = { x, y: y - DRAG_SLOP }
        } else if (startsResize(dx, dy, onHandle)) {
          dragging = true
          start = { x, y: y + DRAG_SLOP }
        } else {
          // Past the slop in any other direction: the content scrolls as usual.
          if (Math.abs(dx) > DRAG_SLOP || Math.abs(dy) > DRAG_SLOP) tracking = false
          return false
        }
      }
      if (!frame) el.style.willChange = 'transform, height'
      pendingY = y
      samples.push({ t, y })
      if (samples.length > 12) samples = samples.slice(-6)
      if (!frame) frame = window.requestAnimationFrame(draw)
      return true
    }

    const end = (t: number) => {
      if (!tracking) return
      tracking = false
      if (!dragging) return
      dragging = false
      // The last move, drawn now rather than on a frame after the release.
      if (frame) window.cancelAnimationFrame(frame)
      draw()
      const velocity = releaseVelocity(samples, t)
      const last = samples[samples.length - 1]
      const travelled = last ? last.y - origin.y : 0
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const closes = closesOnRelease(offset, el.offsetHeight, velocity)
        || (onHandle && flickCloses(velocity, travelled))
      if (closes) {
        // A sheet pulled shut opens next at the height it had before the pull.
        const restore = () => { if (sized) resized.current?.(startHeight, true) }
        if (still) {
          close.current()
          restore()
          return
        }
        // It leaves at the speed it was thrown.
        const away = el.offsetHeight + 40
        const ms = settleMs(away - offset, velocity)
        place(away, ms)
        timer = window.setTimeout(() => {
          close.current()
          restore()
          // The sheet stays off screen while the caller takes it away. React
          // may not unmount it before the next frame (Safari paints first),
          // so putting it back at once flashed the sheet and the dimmed page.
          // Only a caller that kept it open, well after, gets it back.
          timer = window.setTimeout(() => { if (el.isConnected) reset() }, KEPT_OPEN_MS)
        }, ms)
      } else {
        // A resized sheet carries on a little the way it was thrown.
        const rest = sized ? coastHeight(height, still ? 0 : velocity, floor(), limit) : height
        const ms = still ? 0 : settleMs(Math.max(offset, Math.abs(rest - height)), velocity)
        place(0, ms)
        if (sized) {
          height = rest
          // Back at the height it takes by itself, the sheet is left to size itself again.
          const own = minHeight === undefined && rest === natural
          el.style.height = `${rest}px`
          resized.current?.(rest, true)
          timer = window.setTimeout(() => {
            reset()
            if (own) el.style.height = ''
          }, ms)
        } else {
          timer = window.setTimeout(reset, ms)
        }
      }
    }

    const onStart = (e: TouchEvent) => {
      tracking = false
      dragging = false
      trap = null
      if (e.touches.length !== 1) return
      const t = e.touches[0]
      trapStart = { x: t.clientX, y: t.clientY }
      const target = e.target as Element | null
      if (target?.closest(OWN_TOUCHES)) trap = false
      begin(target, t.clientX, t.clientY, e.timeStamp)
    }
    const onMove = (e: TouchEvent) => {
      if (e.touches.length !== 1) { tracking = false; trap = false; return }
      const t = e.touches[0]
      if (tracking && move(t.clientX, t.clientY, e.timeStamp)) {
        if (e.cancelable) e.preventDefault()
        return
      }
      // A touch on the sheet scrolls the sheet or nothing. Decided on its
      // first move up or down: once the page has started scrolling, the
      // browser no longer lets it be stopped.
      if (trap === null) {
        const dx = t.clientX - trapStart.x
        const dy = t.clientY - trapStart.y
        if (dx === 0 && dy === 0) return
        trap = Math.abs(dy) >= Math.abs(dx) && !scrollsInside(e.target as Element | null, el, dy)
      }
      if (trap && e.cancelable) e.preventDefault()
    }
    const onEnd = (e: TouchEvent) => end(e.timeStamp)

    // A mouse drags the handle too, where the sheet is one at every width.
    const onMouseMove = (e: MouseEvent) => {
      if (move(e.clientX, e.clientY, e.timeStamp)) e.preventDefault()
    }
    const onMouseUp = (e: MouseEvent) => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      end(e.timeStamp)
    }
    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return
      const target = e.target as Element | null
      if (!target?.closest('[data-sheet-handle]')) return
      if (!begin(target, e.clientX, e.clientY, e.timeStamp)) return
      e.preventDefault()
      document.body.style.cursor = 'row-resize'
      document.body.style.userSelect = 'none'
      window.addEventListener('mousemove', onMouseMove)
      window.addEventListener('mouseup', onMouseUp)
    }

    const opts = { passive: false } as const
    el.addEventListener('touchstart', onStart, opts)
    el.addEventListener('touchmove', onMove, opts)
    el.addEventListener('touchend', onEnd, opts)
    el.addEventListener('touchcancel', onEnd, opts)
    if (anyWidth) el.addEventListener('mousedown', onMouseDown)
    return () => {
      el.removeEventListener('touchstart', onStart)
      el.removeEventListener('touchmove', onMove)
      el.removeEventListener('touchend', onEnd)
      el.removeEventListener('touchcancel', onEnd)
      el.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
      window.clearTimeout(timer)
      window.cancelAnimationFrame(frame)
    }
  }, [panel, backdrop, enabled, handleOnly, anyWidth, minHeight])
}
