import { useCallback, useState } from 'react'
import { X } from 'lucide-react'
import type { ToolInput, ToolResult, ToolSpec } from '@/lib/tools'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import { ToolCard } from './ToolCard'

/** What a source sheet is filling, and how it reads the source's result back. */
export interface Sourcing {
  title: string
  /** How the values are matched to the card's rows, in one line. */
  how: string
  tool: ToolSpec
  initial?: ToolInput
  apply: (result: ToolResult) => void
}

/**
 * The sheet a column's (or a scalar's) **From a tool** opens
 * (docs/actuarial-tools.md §6.6): the source tool's own card, live, filled
 * from the card being worked where it can be, over that card — Send to… run
 * backwards, so a chain can start from the tool the reader is in. **Use
 * these** reads the source's result into the column and closes. Drawn as
 * the redesign's popup (style guide §13.5).
 */
export function SourceSheet({ sourcing, onClose }: { sourcing: Sourcing; onClose: () => void }) {
  const [result, setResult] = useState<ToolResult | null>(null)
  const onResult = useCallback((r: ToolResult | null) => setResult(r), [])

  return (
    <Popup onClose={onClose} label={sourcing.title} layer="z-[70]" className="sm:max-w-2xl">
      <div className="flex flex-col gap-[18px]" data-testid="source-sheet">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <PopupTitle>{sourcing.title}</PopupTitle>
            <p className="mt-1 text-[15px]">{sourcing.how}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <ToolCard spec={sourcing.tool} initialInput={sourcing.initial} onResult={onResult} embedded />
        <div className="flex flex-col gap-2.5">
          <Button
            size="main"
            className="w-full"
            disabled={!result}
            onClick={() => {
              if (!result) return
              sourcing.apply(result)
              onClose()
            }}
          >
            Use these
          </Button>
          <Button variant="edge" size="lg" className="w-full text-[17px]" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </Popup>
  )
}
