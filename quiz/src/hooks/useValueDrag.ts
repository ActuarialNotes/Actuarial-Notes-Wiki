import { useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { isSliderDetent } from '@/lib/distributionPlot'
import { playSound } from '@/lib/soundEngine'
import { dragIntent, dragSteps, draggedValue, type DragScale } from '@/lib/valueDrag'

/** On a box that can be dragged: up and down still scrolls the page, and the cursor says which way it goes. */
export const DRAG_BOX = '[touch-action:pan-y_pinch-zoom] [&:not(:focus)]:cursor-ew-resize'

interface Press {
  id: number
  x: number
  y: number
  mouse: boolean
  /** `scroll`: it went up or down first, and is the page's. `done`: a drag let go, whose click is not a tap. */
  phase: 'pressed' | 'dragging' | 'scroll' | 'done'
  scale: DragScale
  from: number
  raw: unknown
  last: number
}

/**
 * **Drag a number to change it** (docs/style-guide.md §13.17): the handlers for
 * a box that is typed in, so pulling it sideways raises or lowers its number. A
 * tap or a click still puts the cursor in it, and once the cursor is in it a
 * drag selects text as it does anywhere.
 */
export function useValueDrag({ value, raw, scale, onChange, display = n => n, mouseOnly = false }: {
  /** The number in the box, or null when it holds none: there is nothing to move, so it is only typed in. */
  value: number | null
  /** What is stored, put back as it was (a published figure's reference) when a drag ends where it began. */
  raw: unknown
  scale: (value: number) => DragScale
  onChange: (value: unknown) => void
  /** The number as it is printed, for the click at a round one. */
  display?: (value: number) => number
  /** Where a finger's sideways drag already does something else, such as scrolling a wide table. */
  mouseOnly?: boolean
}) {
  const press = useRef<Press | null>(null)
  const [dragging, setDragging] = useState<'mouse' | 'touch' | null>(null)

  const end = (e: PointerEvent<HTMLInputElement>, cancelled: boolean) => {
    const p = press.current
    if (!p || p.id !== e.pointerId) return
    if (p.phase === 'dragging') {
      p.phase = 'done'
      if (cancelled && p.last !== p.from) onChange(p.raw)
      setDragging(null)
    } else if (cancelled) press.current = null
  }

  return {
    dragging,
    handlers: {
      onPointerDown: (e: PointerEvent<HTMLInputElement>) => {
        // A second finger doesn't take over a drag.
        if (press.current?.phase === 'dragging') return
        press.current = null
        const mouse = e.pointerType === 'mouse'
        if (value === null || !Number.isFinite(value) || e.button !== 0 || (mouseOnly && !mouse) || document.activeElement === e.currentTarget) return
        press.current = { id: e.pointerId, x: e.clientX, y: e.clientY, mouse, phase: 'pressed', scale: scale(value), from: value, raw, last: value }
      },
      onPointerMove: (e: PointerEvent<HTMLInputElement>) => {
        const p = press.current
        if (!p || p.id !== e.pointerId || p.phase === 'scroll' || p.phase === 'done') return
        // The button let go outside the window: no pointerup reached the box.
        if (p.mouse && e.buttons === 0) { press.current = null; setDragging(null); return }
        const dx = e.clientX - p.x
        if (p.phase === 'pressed') {
          const intent = dragIntent(dx, e.clientY - p.y)
          if (!intent) return
          // A mouse has no page to scroll by dragging, so it waits for a sideways move.
          if (intent === 'scroll') { if (!p.mouse) p.phase = 'scroll'; return }
          p.phase = 'dragging'
          e.currentTarget.setPointerCapture?.(e.pointerId)
          if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
          setDragging(p.mouse ? 'mouse' : 'touch')
        }
        const next = draggedValue(p.from, dragSteps(dx), p.scale)
        if (next === p.last) return
        p.last = next
        if (isSliderDetent(display(next))) playSound('sliderDetent')
        onChange(next === p.from ? p.raw : next)
      },
      onPointerUp: (e: PointerEvent<HTMLInputElement>) => end(e, false),
      onPointerCancel: (e: PointerEvent<HTMLInputElement>) => end(e, true),
      // A mouse press would put the cursor in the box and start selecting; it waits for the click instead.
      onMouseDown: (e: MouseEvent<HTMLInputElement>) => {
        const p = press.current
        if (p && (p.mouse || p.phase === 'done')) e.preventDefault()
      },
      onClick: (e: MouseEvent<HTMLInputElement>) => {
        const p = press.current
        press.current = null
        if (p?.mouse && p.phase === 'pressed') e.currentTarget.focus()
      },
    },
  }
}
