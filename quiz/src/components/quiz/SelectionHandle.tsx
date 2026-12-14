import { useLayoutEffect, useState, type PointerEvent as ReactPointerEvent, type RefObject } from 'react'
import type { WorkbookInstance } from '@fortune-sheet/react'
import { sheetSelection, type SheetRange } from '@/lib/sheetSelection'
import { cellAt, gridStarts } from '@/lib/questionSheet'

/**
 * **The selection's handle, on a phone.** A finger on the grid scrolls it
 * (hooks/useSheetTouchScroll.ts), so it can't also drag out a range. Like a
 * phone's own text selection, the selected cells carry a round handle at
 * their bottom-right corner, and dragging it stretches the range from the
 * cell first selected to the cell under the finger. That is what gives a
 * phone the range Sum, Average and Count are read off, and the cells a number
 * format is put on.
 *
 * Drawn over the grid's cell area and moved with its scroll, the way
 * FormulaRefBoxes places its outlines.
 */

const MAX_COLUMNS = 60

export default function SelectionHandle({ range, grid, api }: {
  range: SheetRange
  grid: RefObject<HTMLDivElement | null>
  api: RefObject<WorkbookInstance | null>
}) {
  const [tick, setTick] = useState(0)
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null)

  useLayoutEffect(() => {
    const el = grid.current
    if (!el) return
    const bump = () => setTick(n => n + 1)
    const bars = el.querySelectorAll('.luckysheet-scrollbars')
    bars.forEach(bar => bar.addEventListener('scroll', bump, { passive: true }))
    window.addEventListener('resize', bump)
    return () => {
      bars.forEach(bar => bar.removeEventListener('scroll', bump))
      window.removeEventListener('resize', bump)
    }
  }, [grid])

  function measure() {
    const el = grid.current
    const sheet = api.current
    const area = el?.querySelector('.fortune-cell-area')
    if (!el || !sheet || !area) return null
    const outer = el.getBoundingClientRect()
    const inner = area.getBoundingClientRect()
    const rows = sheet.getSheet().data?.length ?? 0
    const columns = Math.min(MAX_COLUMNS, sheet.getSheet().data?.[0]?.length ?? 0)
    return {
      outer, inner,
      scrollLeft: el.querySelector('.luckysheet-scrollbar-x')?.scrollLeft ?? 0,
      scrollTop: el.querySelector('.luckysheet-scrollbar-y')?.scrollTop ?? 0,
      x: gridStarts(sheet.getColumnWidth(Array.from({ length: columns }, (_, i) => i)), columns - 1),
      y: gridStarts(sheet.getRowHeight(Array.from({ length: rows }, (_, i) => i)), rows - 1),
    }
  }

  const key = `${range.row.join()}:${range.column.join()}`
  useLayoutEffect(() => {
    const m = measure()
    if (!m) { setSpot(null); return }
    const x = m.x[range.column[1] + 1]
    const y = m.y[range.row[1] + 1]
    if (x === undefined || y === undefined) { setSpot(null); return }
    const left = m.inner.left - m.outer.left + x - m.scrollLeft
    const top = m.inner.top - m.outer.top + y - m.scrollTop
    // Off the cell area (scrolled away): no handle.
    const inside = left >= m.inner.left - m.outer.left - 1 && top >= m.inner.top - m.outer.top - 1
      && left <= m.inner.right - m.outer.left + 1 && top <= m.inner.bottom - m.outer.top + 1
    setSpot(inside ? { x: left, y: top } : null)
    // `measure` reads the grid afresh; `key` and `tick` say when to.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, tick])

  function drag(e: ReactPointerEvent<HTMLDivElement>) {
    e.preventDefault()
    e.stopPropagation()
    e.currentTarget.setPointerCapture?.(e.pointerId)
    const anchor = { row: range.row[0], column: range.column[0] }
    let last = `${range.row[1]},${range.column[1]}`
    const move = (ev: PointerEvent) => {
      const m = measure()
      if (!m) return
      const cell = cellAt(m.x, m.y, ev.clientX - m.inner.left + m.scrollLeft, ev.clientY - m.inner.top + m.scrollTop)
      if (!cell) return
      const id = `${cell.row},${cell.column}`
      if (id === last) return
      last = id
      api.current?.setSelection(sheetSelection(
        [Math.min(anchor.row, cell.row), Math.max(anchor.row, cell.row)],
        [Math.min(anchor.column, cell.column), Math.max(anchor.column, cell.column)],
      ))
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }

  if (!spot) return null
  return (
    <div
      aria-hidden="true"
      title="Drag to select more cells"
      data-testid="selection-handle"
      onPointerDown={drag}
      className="absolute z-[1005] flex touch-none items-center justify-center"
      // Sized inline: the grid's direct children are stretched to its height (index.css).
      style={{ left: spot.x - 20, top: spot.y - 20, width: 40, height: 40 }}
    >
      <span className="h-4 w-4 rounded-full border-2 border-white bg-neutral-900 shadow" />
    </div>
  )
}
