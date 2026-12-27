import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calculator, Database, FileDown, Search, Workflow as WorkflowIcon, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { ToolCard } from '@/components/tools/ToolCard'
import { ProjectDialog } from './shared'
import { useWorkflowResolver, useWorkflows } from '@/hooks/useWorkflows'
import { appTab, outputPath, resultCsv, workflowCsv, type AppKind, type AppRef } from '@/lib/project/workspaceApps'
import { searchTools } from '@/lib/toolSearch'
import { TOOLS, toolBySlug, toolSlug, formatValue, type ToolResult } from '@/lib/tools'
import { evaluateWorkflow, runOrder, stepName, stepTool } from '@/lib/workflow'
import { libraryWorkflows } from '@/lib/workflowLibrary'
import { cn } from '@/lib/utils'

/**
 * Apps in the project workspace (`lib/project/workspaceApps.ts`): Apply's
 * calculators, Data Sources and saved workflows opened as tabs beside the
 * scripts, each result saved into `output/` as a CSV the code can read.
 */

const APP_ICON: Record<AppKind, typeof Calculator> = { tool: Calculator, workflow: WorkflowIcon }

/** The name an app's tab and row carry. */
function useAppName(): (ref: AppRef) => string {
  const workflows = useWorkflows(s => s.workflows)
  return (ref: AppRef) => {
    if (ref.kind === 'tool') return toolBySlug(ref.id)?.name ?? ref.id
    return workflows.find(w => w.id === ref.id)?.title ?? 'Workflow'
  }
}

/** An app's name, for its tab. */
export function AppTabName({ appRef }: { appRef: AppRef }) {
  return <>{useAppName()(appRef)}</>
}

type PickerTab = 'calculators' | 'data' | 'workflows'

/** Picks an app to add: a calculator, a Data Source or a saved workflow. */
export function AppPicker({ initial, tools, workflows: canWorkflows, onPick, onClose }: {
  initial: PickerTab
  tools: boolean
  workflows: boolean
  onPick: (ref: AppRef) => void
  onClose: () => void
}) {
  const [tab, setTab] = useState<PickerTab>(initial)
  const [query, setQuery] = useState('')
  const workflows = useWorkflows(s => s.workflows)
  const options = [
    ...(tools ? [{ value: 'calculators' as const, label: 'Calculators' }, { value: 'data' as const, label: 'Data Sources' }] : []),
    ...(canWorkflows ? [{ value: 'workflows' as const, label: 'Workflows' }] : []),
  ]
  const rows = useMemo(() => {
    if (tab === 'workflows') {
      return libraryWorkflows(workflows, query).map(w => ({ ref: { kind: 'workflow' as const, id: w.id }, name: w.title, line: `${w.steps.length} steps` }))
    }
    const pool = TOOLS.filter(t => (tab === 'data' ? t.area === 'data' : t.area !== 'data'))
    return searchTools(query, null, pool).map(t => ({ ref: { kind: 'tool' as const, id: toolSlug(t) }, name: t.name, line: t.answers }))
  }, [tab, query, workflows])

  return (
    <ProjectDialog title="Add to the workspace" onClose={onClose} wide>
      <div className="space-y-3">
        {options.length > 1 && <SegmentedControl<PickerTab> size="sm" label="Kind" value={tab} onChange={setTab} options={options} />}
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden />
          <Input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search" aria-label="Search" className="pl-9" autoFocus />
        </label>
        <ul className="max-h-[50vh] space-y-0.5 overflow-y-auto" data-testid="workspace-app-picker">
          {rows.map(r => (
            <li key={appTab(r.ref)}>
              <button type="button" onClick={() => onPick(r.ref)} className="flex w-full flex-col items-start gap-0.5 rounded-[10px] px-2.5 py-2 text-left hover:bg-foreground/5">
                <span className="text-[15px] font-semibold">{r.name}</span>
                {r.line && <span className="line-clamp-1 text-[13px]">{r.line}</span>}
              </button>
            </li>
          ))}
          {rows.length === 0 && (
            <li className="px-2.5 py-3 text-[15px]">{tab === 'workflows' && !query ? 'No saved workflows yet. Build one in Apply.' : 'Nothing matches.'}</li>
          )}
        </ul>
      </div>
    </ProjectDialog>
  )
}

/** The Tools and Workflows rows under the project's files. */
export function AppRows({ apps, activePath, onOpen, onRemove }: {
  apps: AppRef[]
  activePath: string | null
  onOpen: (ref: AppRef) => void
  onRemove: (ref: AppRef) => void
}) {
  const name = useAppName()
  if (!apps.length) return null
  return (
    <div className="pt-2" data-testid="workspace-apps">
      <p className="flex items-center gap-1.5 px-1.5 py-1.5 text-[15px] font-semibold"><Calculator className="h-4 w-4" aria-hidden /> apps</p>
      {apps.map(ref => {
        const Icon = APP_ICON[ref.kind]
        const path = appTab(ref)
        return (
          <div key={path} className={cn('group flex items-center rounded-[10px] pr-1 text-[15px]', activePath === path ? 'font-semibold shadow-[inset_2px_0_0_hsl(var(--foreground))]' : 'hover:bg-foreground/5')}>
            <button type="button" onClick={() => onOpen(ref)} className="flex min-w-0 flex-1 items-center gap-2 py-1.5 pl-[22px] text-left">
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              <span className="truncate">{name(ref)}</span>
            </button>
            <button type="button" aria-label={`Remove ${name(ref)}`} onClick={() => onRemove(ref)} className="flex h-7 w-7 items-center justify-center rounded-full opacity-100 hover:bg-foreground/10 lg:opacity-0 lg:group-hover:opacity-100">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )
      })}
    </div>
  )
}

function SaveBar({ label, disabled, onSave, saved, extra }: { label: string; disabled: boolean; onSave: () => void; saved: string | null; extra?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2">
      <Button size="sm" variant="edge" onClick={onSave} disabled={disabled} data-testid="workspace-app-save">
        <FileDown className="mr-1.5 h-4 w-4" aria-hidden /> {label}
      </Button>
      {extra}
      {saved && <span className="text-[13px]" role="status">Saved to <span className="font-mono font-semibold">{saved}</span></span>}
    </div>
  )
}

/** A calculator or Data Source in a tab: the tool's own card, and Save to output. */
export function ToolAppPane({ slug, taken, onSave }: { slug: string; taken: (path: string) => boolean; onSave: (path: string, text: string) => void }) {
  const spec = toolBySlug(slug)
  const [result, setResult] = useState<ToolResult | null>(null)
  const [saved, setSaved] = useState<string | null>(null)
  if (!spec) return <p className="p-8 text-center text-[15px]">This tool is no longer in the catalogue.</p>
  const save = () => {
    if (!result) return
    const path = outputPath(spec.name, taken)
    onSave(path, resultCsv(result))
    setSaved(path)
  }
  return (
    <div className="flex h-full min-h-0 flex-col bg-ground" data-testid="workspace-tool">
      <SaveBar label="Save result to output" disabled={!result} onSave={save} saved={saved} extra={
        <span className="flex items-center gap-1.5 text-[13px]">{spec.area === 'data' ? <Database className="h-3.5 w-3.5" aria-hidden /> : null}{spec.area === 'data' ? 'Data Source' : 'Calculator'}</span>
      } />
      <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
        <div className="mx-auto max-w-xl">
          <ToolCard spec={spec} onResult={r => { setResult(prev => { if (prev?.inputHash !== r?.inputHash) setSaved(null); return r }) }} persist />
        </div>
      </div>
    </div>
  )
}

/** A saved workflow in a tab: its calculations in run order with their figures, and Save to output. */
export function WorkflowAppPane({ id, taken, onSave }: { id: string; taken: (path: string) => boolean; onSave: (path: string, text: string) => void }) {
  const workflow = useWorkflows(s => s.workflows.find(w => w.id === id) ?? null)
  const resolve = useWorkflowResolver()
  const [saved, setSaved] = useState<string | null>(null)
  const steps = useMemo(() => {
    if (!workflow) return []
    const runs = evaluateWorkflow(workflow, resolve)
    return runOrder(workflow)
      .filter(n => stepTool(n))
      .map(n => ({ id: n.id, name: stepName(n), result: runs.get(n.id)?.result ?? null, error: runs.get(n.id)?.error ?? null }))
  }, [workflow, resolve])
  if (!workflow) return <p className="p-8 text-center text-[15px]">This workflow is no longer in your library.</p>
  const save = () => {
    const path = outputPath(workflow.title, taken)
    onSave(path, workflowCsv(steps))
    setSaved(path)
  }
  return (
    <div className="flex h-full min-h-0 flex-col bg-ground" data-testid="workspace-workflow">
      <SaveBar label="Save figures to output" disabled={!steps.some(s => s.result)} onSave={save} saved={saved} extra={
        <Link to={`/workflows/${workflow.id}`} target="_blank" rel="noopener" className="text-[13px] font-semibold underline underline-offset-4">Open the workflow</Link>
      } />
      <ol className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3 sm:p-4">
        {steps.map((s, i) => (
          <li key={s.id} className="rounded-xl border border-border p-3">
            <p className="text-[15px] font-semibold">{i + 1}. {s.name}</p>
            {s.result ? (
              <dl className="mt-1.5 grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5 text-[14px]">
                {s.result.tiles.map(t => (
                  <div key={t.label} className="contents">
                    <dt>{t.label}</dt>
                    <dd className="text-right font-semibold tabular-nums">{formatValue(t.value, t.unit)}</dd>
                  </div>
                ))}
              </dl>
            ) : <p className="mt-1 text-[13px]">{s.error ?? 'Waiting on an input.'}</p>}
          </li>
        ))}
        {steps.length === 0 && <li className="text-[15px]">This workflow has no calculations.</li>}
      </ol>
    </div>
  )
}
