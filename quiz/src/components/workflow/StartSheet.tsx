import { useState } from 'react'
import { Search } from 'lucide-react'
import { INK_MENU_HEADING, INK_MENU_SEARCH } from '@/components/ui/ink'
import { toolById, type ToolSpec } from '@/lib/tools'
import { kindOfTool, type NewStep } from '@/lib/workflow'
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
 * **An empty workflow** (docs/workflows-redesign.md, Phase 3): what do you want
 * to work out? The tools a few words find, else a few places to start, and a
 * box for the reader's own table: a file dropped or chosen, or cells pasted. Every other kind of step is in Add a step, under it.
 */
export function StartSheet({ onAdd, onUploadCsv, onNotice, colour = false }: {
  onAdd: (step: NewStep) => void
  onUploadCsv: (file: DataFile) => void
  onNotice: (text: string) => void
  /** Each tool wears its practice area's icon and colour. Off on a tool's page. */
  colour?: boolean
}) {
  const [query, setQuery] = useState('')
  const add = (t: ToolSpec) => onAdd({ kind: kindOfTool(t), ref: t.id })
  const tile = (t: ToolSpec) => (colour ? <ToolTile tool={t} /> : undefined)
  return (
    <div className="w-full space-y-3 text-left">
      <h2 className="text-title font-bold">{WORK_OUT}</h2>
      <label className={INK_MENU_SEARCH}>
        <Search className="h-4 w-4 shrink-0" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Reserve, net present value, IELR…"
          aria-label={WORK_OUT}
          className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-foreground/60"
          data-testid="workflow-start-search"
        />
      </label>
      <div className="divide-y divide-border overflow-hidden rounded-[18px] border-[1.5px] border-foreground" data-testid="workflow-start">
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
      {!query.trim() && (
        <>
          <h3 className="pt-2 text-[15px] font-bold">Or start from your own data</h3>
          <DataDrop onFile={onUploadCsv} onNotice={onNotice} inputTestId="workflow-start-csv-input" />
        </>
      )}
    </div>
  )
}
