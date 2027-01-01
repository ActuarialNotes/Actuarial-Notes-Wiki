import { useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { INK_MENU_HEADING, INK_MENU_SEARCH } from '@/components/ui/ink'
import { toolById, type ToolSpec } from '@/lib/tools'
import { kindOfTool, type NewStep } from '@/lib/workflow'
import { cn } from '@/lib/utils'
import { DataDrop, type DataFile } from './DataDrop'
import { Row, ToolHits, WORK_OUT } from './WorkflowAddMenu'
import { ToolTile } from './AreaTile'

/** Where a workflow commonly starts, by what the reader has or wants. */
const COMMON: readonly { title: string; tool: string }[] = [
  { title: 'Start from a claims triangle', tool: 'reserving.age_to_age_factors' },
  { title: 'Fit a trend', tool: 'ratemaking.trend_fit' },
  { title: 'Price a bond', tool: 'finance.bond_price' },
]

/**
 * **An empty workflow** (docs/workflows.md, "Starting a workflow"): the
 * reader's own data first, a file or cells pasted, and one tap behind it the
 * search over every calculation, for work that starts without a file.
 */
export function StartSheet({ onAdd, onFile, onNotice, colour = false, children }: {
  onAdd: (step: NewStep) => void
  onFile: (file: DataFile) => void
  onNotice: (text: string) => void
  /** Each tool wears its practice area's icon and colour. Off on a tool's page. */
  colour?: boolean
  /** Under the search: every other kind of step (Add a step). */
  children?: ReactNode
}) {
  const [searching, setSearching] = useState(false)
  const [query, setQuery] = useState('')
  const add = (t: ToolSpec) => onAdd({ kind: kindOfTool(t), ref: t.id })
  const tile = (t: ToolSpec) => (colour ? <ToolTile tool={t} /> : undefined)
  if (!searching) {
    return (
      <div className="w-full space-y-4 text-left" data-testid="workflow-start-data">
        <h2 className="text-title font-bold">Start with your data</h2>
        <DataDrop lead onFile={onFile} onNotice={onNotice} inputTestId="workflow-start-csv-input" />
        <button type="button" onClick={() => setSearching(true)} className="flex min-h-[60px] w-full items-center gap-3 rounded-[18px] border border-border px-4 py-2.5 text-left hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" data-testid="workflow-start-without">
          <Search className="h-5 w-5 shrink-0" aria-hidden />
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-semibold">Start without a file</span>
            <span className="block text-[15px]">Search every calculation</span>
          </span>
          <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
        </button>
      </div>
    )
  }
  return (
    <div className="flex w-full flex-col items-start gap-3 text-left">
      <button type="button" onClick={() => setSearching(false)} className="-ml-1.5 inline-flex min-h-11 items-center gap-1 rounded-full pr-3 text-[15px] font-semibold hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" data-testid="workflow-start-with">
        <ChevronLeft className="h-5 w-5" aria-hidden />
        Start with your data
      </button>
      <h2 className="text-title font-bold">{WORK_OUT}</h2>
      <label className={cn(INK_MENU_SEARCH, 'w-full')}>
        <Search className="h-4 w-4 shrink-0" aria-hidden />
        <input
          type="search"
          autoFocus
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Reserve, net present value, IELR…"
          aria-label={WORK_OUT}
          className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-foreground/60"
          data-testid="workflow-start-search"
        />
      </label>
      <div className="w-full divide-y divide-border overflow-hidden rounded-[18px] border-[1.5px] border-foreground" data-testid="workflow-start">
        {query.trim() ? (
          <ToolHits query={query} row={t => <Row key={t.id} lead={tile(t)} title={t.name} subtitle={t.answers} onClick={() => add(t)} testId="workflow-start-tool" data={t.id} />} />
        ) : (
          <>
            <h3 className={INK_MENU_HEADING}>Common places to start</h3>
            {COMMON.map(({ title, tool }) => {
              const spec = toolById(tool)!
              return <Row key={tool} lead={tile(spec)} title={title} subtitle={spec.name} onClick={() => add(spec)} testId="workflow-start-tool" data={tool} />
            })}
          </>
        )}
      </div>
      {children}
    </div>
  )
}
