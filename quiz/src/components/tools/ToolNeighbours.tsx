// **Takes from** and **Use in** (docs/tool-template-v4.md): the tools in front
// of this one and after it, read off every tool's hand-offs in both
// directions. Takes from is in the More sheet; Use in is the rows under the
// inputs. Either is hidden when it has no tools. One tool in front is named
// with a way to open it; several name the first and "+ N more", and the line
// opens a list.

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { toolPath, toolSlug } from '@/lib/tools'
import type { Neighbour } from '@/lib/toolTemplate'
import { cn } from '@/lib/utils'
import { OUTLINE_TILE, OUTLINE_TILE_PRESSABLE } from '@/components/ui/OutlineCard'

/** One line: an outlined tile on the ground, its label set lighter by weight, never by colour. */
const LINE = 'flex w-full items-center gap-2 px-3.5 py-2.5 text-left text-sm text-foreground'
/** A line standing alone is its own outlined tile. */
const LINE_TILE = cn(OUTLINE_TILE, LINE, OUTLINE_TILE_PRESSABLE)

export function TakesFrom({ neighbours, linked }: {
  neighbours: Neighbour[]
  /** The tool a link was made from: once there is one, the line names only it. */
  linked?: string | null
}) {
  const [open, setOpen] = useState(false)
  const shown = linked ? neighbours.filter(n => n.tool.id === linked) : neighbours
  const list = shown.length ? shown : neighbours
  if (!list.length) return null
  if (list.length === 1) {
    const t = list[0].tool
    return (
      <Link to={`/tools/${toolSlug(t)}`} className={LINE_TILE} data-testid="tool-takes-from">
        <span className="font-normal">Takes from</span>
        <b className="min-w-0 flex-1 truncate font-semibold">{t.name}</b>
        <span className="font-normal">open</span>
        <ChevronRight className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
      </Link>
    )
  }
  return (
    <div className={cn(OUTLINE_TILE, 'overflow-hidden')} data-testid="tool-takes-from">
      <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} className={cn(LINE, 'transition-colors hover:bg-foreground/5')}>
        <span className="font-normal">Takes from</span>
        <span className="min-w-0 flex-1 truncate">
          <b className="font-semibold">{list[0].tool.name}</b> <span className="font-normal">+ {list.length - 1} more</span>
        </span>
        <ChevronDown className={cn('h-4 w-4 shrink-0 text-foreground transition-transform', open && 'rotate-180')} aria-hidden />
      </button>
      {open && (
        <ul className="divide-y divide-border border-t border-border">
          {list.map(n => (
            <li key={n.tool.id}>
              <Link to={toolPath(n.tool)} className="flex items-center gap-2 px-3.5 py-2.5 text-sm transition-colors hover:bg-foreground/5">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{n.tool.name}</span>
                  <span className="block truncate text-[13px] font-normal text-foreground">{n.tool.answers}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/**
 * **Use in**: one row per tool that takes this one's result. Opening one
 * carries the values it takes, which arrive there linked to this tool.
 */
export function UseIn({ neighbours, ready, onSend, picked = false }: {
  neighbours: Neighbour[]
  /** Whether there is a good result to send to this tool. */
  ready: (n: Neighbour) => boolean
  onSend: (n: Neighbour) => void
  /** Age-to-Age Factors has selections: Development to Ultimate takes those, not the averages. */
  picked?: boolean
}) {
  if (!neighbours.length) return null
  return (
    <div className={cn(OUTLINE_TILE, 'divide-y divide-border overflow-hidden')} data-testid="tool-gives-to">
      {neighbours.map(n => {
        const selections = picked && n.tool.id === 'reserving.development_to_ultimate'
        return (
          <button
            key={n.tool.id}
            type="button"
            onClick={() => onSend(n)}
            disabled={!ready(n)}
            aria-label={`Use ${selections ? 'selections ' : ''}in ${n.tool.name}`}
            className="flex min-h-[52px] w-full items-center gap-3 px-4 text-left text-[16px] transition-colors hover:bg-foreground/5 disabled:opacity-50"
          >
            <span className="min-w-0 flex-1">
              Use {selections ? 'selections ' : ''}in <b className="font-semibold">{n.tool.name}</b>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
          </button>
        )
      })}
    </div>
  )
}
