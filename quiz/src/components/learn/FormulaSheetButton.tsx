// The exam page's way to its formula sheet (docs/formula-sheet.md): a button in
// the header drawn as the thing it opens, a printed page, with what is on it.
// On a phone's cover it is glass like the two buttons over it (`.cover-actions`).

import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { OUTLINE_TILE, OUTLINE_TILE_PRESSABLE } from '@/components/ui/OutlineCard'
import { formulaSheetRoute } from '@/lib/formulaSheet'
import { cn } from '@/lib/utils'

/** A page of three columns: each line its left edge, its top and its width. */
const LINES: [number, number, number][] = [
  [5, 13, 8], [5, 17, 6], [5, 21, 8], [5, 27, 5], [5, 31, 8], [5, 35, 7], [5, 41, 8],
  [16, 13, 6], [16, 17, 8], [16, 23, 8], [16, 27, 5], [16, 31, 7], [16, 37, 8], [16, 41, 6],
  [27, 13, 8], [27, 19, 7], [27, 23, 8], [27, 27, 6], [27, 33, 8], [27, 37, 5],
]

/** Paper in either theme, as the PDF is. */
function SheetArt() {
  return (
    <svg viewBox="0 0 40 50" className="h-[50px] w-10 shrink-0 -rotate-3 rounded-[4px] bg-white text-black shadow-md ring-1 ring-black/15" aria-hidden="true">
      <rect x="5" y="5" width="17" height="3" rx="1" fill="currentColor" />
      {LINES.map(([x, y, width]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={width} height="1.5" rx="0.75" fill="currentColor" opacity="0.5" />
      ))}
    </svg>
  )
}

export function FormulaSheetButton({ examFile, formulas }: {
  /** The exam page's file name, without `.md`. */
  examFile: string
  /** How many formulas the sheet holds; an exam with none has no sheet. */
  formulas: number
}) {
  if (formulas === 0) return null
  return (
    <Link
      to={formulaSheetRoute(examFile)}
      data-testid="exam-formula-sheet"
      className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'flex w-full items-center gap-4 px-4 py-3')}
    >
      <SheetArt />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[17px] font-bold leading-snug">Formula sheet</span>
        <span className="text-[15px] tabular-nums">{formulas === 1 ? '1 formula' : `${formulas} formulas`}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
    </Link>
  )
}
