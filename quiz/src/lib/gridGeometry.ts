import type { RefObject } from 'react'
import type { WorkbookInstance } from '@fortune-sheet/react'
import { gridStarts } from './questionSheet'

const MAX_COLUMNS = 60

/** Where Fortune-sheet has drawn its cells, for what is laid over the grid (the selection's handle, the copy button). */
export function measureGrid(grid: RefObject<HTMLDivElement | null>, api: RefObject<WorkbookInstance | null>) {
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
