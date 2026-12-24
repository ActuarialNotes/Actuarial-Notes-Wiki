import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight } from 'lucide-react'
import type { WorkbookInstance } from '@fortune-sheet/react'
import { useGridTick } from '@/hooks/useGridTick'
import { FILL_LABEL, type FormulaFill } from '@/lib/formulaFill'
import { measureGrid } from '@/lib/gridGeometry'

/**
 * **Copy formula**, beside the highlighted cells: highlight a formula and the
 * empty cells after it, and this button copies it over them
 * (lib/formulaFill.ts says when it is offered). It waits for the finger or the
 * mouse to lift, sits under the range (over it where there is no room), and
 * goes once the formulas are in.
 *
 * It is a direct child of the grid but not of Fortune-sheet, so a press on it
 * neither scrolls the grid nor changes the selection.
 */

const ICONS = { down: ArrowDown, across: ArrowRight, all: ArrowDownRight }
const GAP = 14
const EDGE = 8

export default function CopyFormulaButton({ fill, grid, api, onCopy }: {
  fill: FormulaFill
  grid: RefObject<HTMLDivElement | null>
  api: RefObject<WorkbookInstance | null>
  onCopy: (fill: FormulaFill) => void
}) {
  const tick = useGridTick(grid)
  const button = useRef<HTMLButtonElement>(null)
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null)
  // The range is still being dragged out while a pointer is down. It is down
  // already when this first draws mid-drag, so a move with a button held counts.
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    const el = grid.current
    const down = (e: PointerEvent) => { if (!button.current?.contains(e.target as Node)) setDragging(true) }
    const move = (e: PointerEvent) => { if (e.buttons && !button.current?.contains(e.target as Node)) setDragging(true) }
    const up = () => setDragging(false)
    el?.addEventListener('pointerdown', down, true)
    window.addEventListener('pointermove', move, true)
    window.addEventListener('pointerup', up, true)
    window.addEventListener('pointercancel', up, true)
    return () => {
      el?.removeEventListener('pointerdown', down, true)
      window.removeEventListener('pointermove', move, true)
      window.removeEventListener('pointerup', up, true)
      window.removeEventListener('pointercancel', up, true)
    }
  }, [grid])

  const { row, column } = fill.range
  const key = `${fill.direction}:${row.join()}:${column.join()}`
  useLayoutEffect(() => {
    const m = measureGrid(grid, api)
    const el = button.current
    if (!m || !el || m.x[column[1] + 1] === undefined || m.y[row[1] + 1] === undefined) { setSpot(null); return }
    const area = {
      left: m.inner.left - m.outer.left, right: m.inner.right - m.outer.left,
      top: m.inner.top - m.outer.top, bottom: m.inner.bottom - m.outer.top,
    }
    const left = area.left + m.x[column[0]] - m.scrollLeft
    const right = area.left + m.x[column[1] + 1] - m.scrollLeft
    const top = area.top + m.y[row[0]] - m.scrollTop
    const bottom = area.top + m.y[row[1] + 1] - m.scrollTop
    // Scrolled out of sight: no button.
    if (right < area.left || left > area.right || bottom < area.top || top > area.bottom) { setSpot(null); return }
    const { offsetWidth: w, offsetHeight: h } = el
    const middle = (Math.max(left, area.left) + Math.min(right, area.right)) / 2
    const x = Math.max(area.left + EDGE, Math.min(area.right - w - EDGE, middle - w / 2))
    const lowest = area.bottom - h - EDGE
    const y = bottom + GAP <= lowest ? bottom + GAP
      : top - GAP - h >= area.top ? top - GAP - h
        : lowest
    setSpot({ x, y })
    // `key` and `tick` say when the grid is measured again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, tick])

  const Icon = ICONS[fill.direction]
  return (
    <button
      ref={button}
      type="button"
      onPointerDown={e => e.preventDefault()}
      onMouseDown={e => e.preventDefault()}
      onClick={() => onCopy(fill)}
      className="absolute z-[1006] flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-neutral-900 px-4 text-[15px] font-semibold text-white shadow-lg hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
      // The grid is light in either theme, so its button is too: black on it in both.
      style={{ left: spot?.x ?? 0, top: spot?.y ?? 0, visibility: spot && !dragging ? 'visible' : 'hidden' }}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {FILL_LABEL[fill.direction]}
    </button>
  )
}
