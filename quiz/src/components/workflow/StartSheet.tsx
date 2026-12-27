import { useRef, useState } from 'react'
import { FileSpreadsheet, Search } from 'lucide-react'
import { INK_MENU_HEADING, INK_MENU_SEARCH } from '@/components/ui/ink'
import { toolById, type ToolSpec } from '@/lib/tools'
import { kindOfTool, type NewStep } from '@/lib/workflow'
import { Row, ToolHits, WORK_OUT } from './WorkflowAddMenu'

/** Where a workflow commonly starts, by what the reader has or wants. */
const COMMON: readonly { title: string; tool: string }[] = [
  { title: 'Start from a claims triangle', tool: 'reserving.age_to_age_factors' },
  { title: 'Fit a trend', tool: 'ratemaking.trend_fit' },
  { title: 'Price a bond', tool: 'finance.bond_price' },
]

/**
 * **An empty workflow** (docs/workflows-redesign.md, Phase 3): what do you want
 * to work out? The tools a few words find, else a few places to start and the
 * reader's own file. Every other kind of step is in Add a step, under it.
 */
export function StartSheet({ onAdd, onUploadCsv }: { onAdd: (step: NewStep) => void; onUploadCsv: (file: File) => void }) {
  const [query, setQuery] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const add = (t: ToolSpec) => onAdd({ kind: kindOfTool(t), ref: t.id })
  return (
    <div className="w-full space-y-3 text-left">
      <h2 className="text-[22px] font-bold">{WORK_OUT}</h2>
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
          <ToolHits query={query} row={t => <Row key={t.id} title={t.name} subtitle={t.answers} onClick={() => add(t)} testId="workflow-start-tool" data={t.id} />} />
        ) : (
          <>
            <h3 className={INK_MENU_HEADING}>Common places to start</h3>
            {COMMON.map(({ title, tool }) => {
              const spec = toolById(tool)!
              return <Row key={tool} title={title} subtitle={spec.name} onClick={() => add(spec)} testId="workflow-start-tool" data={tool} />
            })}
            <Row title="Upload a CSV" subtitle="A table of your own" icon={FileSpreadsheet} onClick={() => fileRef.current?.click()} testId="workflow-start-csv" />
          </>
        )}
      </div>
      <input
        ref={fileRef}
        type="file"
        accept=".csv,.tsv,.txt,text/csv,text/plain"
        className="hidden"
        onChange={e => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (file) onUploadCsv(file)
        }}
        data-testid="workflow-start-csv-input"
      />
    </div>
  )
}
