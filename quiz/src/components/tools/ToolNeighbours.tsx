// **Use in** (docs/workflows.md, "A tool's page"): the tools that take a step's
// result, read off its tool's hand-offs, each adding that tool below it, filled
// in. Hidden when there are none.

import { ChevronRight } from 'lucide-react'
import type { Neighbour } from '@/lib/toolTemplate'
import { cn } from '@/lib/utils'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'

/**
 * **Use in**: one row per tool that takes this one's result. A row adds that
 * tool as the next step, its inputs filled from this one.
 */
export function UseIn({ neighbours, ready, onSend, picked = false }: {
  neighbours: readonly Neighbour[]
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
