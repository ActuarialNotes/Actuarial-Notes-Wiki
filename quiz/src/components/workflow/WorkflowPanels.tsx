import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, BookOpen, FileText, FileUp, Library, LogIn, Plus, RotateCcw, Trash2, X } from 'lucide-react'
import { ToolCard } from '@/components/tools/ToolCard'
import { EntityLogo } from '@/components/cowork/EntityLogo'
import { MetaPill } from '@/components/wiki/ResourcePills'
import { formatPublished, resourceKindLabel, type SourceEntity, type SourceResource } from '@/lib/coworkSources'
import { formatValue, type ToolResult, type ToolSpec } from '@/lib/tools'
import { formatCell } from '@/lib/toolColumns'
import {
  CSV_DATA,
  CUSTOM_DATA,
  KIND_LABEL,
  TEMPLATE_PREFIX,
  changedEntries,
  changedFrom,
  changedKey,
  edgeKind,
  edgeLabel,
  runOrder,
  stepName,
  stepOwnInput,
  stepTable,
  stepTool,
  type ChangedEntry,
  type StepRun,
  type Workflow,
  type WorkflowEdge,
  type WorkflowNode,
  type WorkflowResolver,
} from '@/lib/workflow'
import {
  columnKind,
  mappableFields,
  readCsvFile,
  triangleShaped,
  type CsvMapping,
  type CsvTable,
  type FieldMap,
} from '@/lib/workflowCsv'
import { cn } from '@/lib/utils'
import { playSound } from '@/lib/soundEngine'

export type PanelLayout = 'drawer' | 'sheet'

/**
 * The panels of a workflow's board (docs/workflows.md) — Concept Craft's
 * connection card in shape: a drawer on the right of a wide board, a sheet
 * over the bottom of a phone's, opened by tapping a step or a connection.
 */
function PanelShell({
  label,
  layout,
  kicker,
  title,
  onClose,
  children,
  testId,
  wide = false,
}: {
  label: string
  layout: PanelLayout
  kicker: ReactNode
  title: ReactNode
  onClose: () => void
  children: ReactNode
  testId: string
  /** Room for a tool's card. */
  wide?: boolean
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
  }, [])
  return (
    <aside
      aria-label={label}
      className={cn(
        'flex flex-col border-[1.5px] border-foreground bg-ground text-foreground',
        layout === 'drawer'
          ? cn('craft-drawer-in h-full rounded-[22px]', wide ? 'w-[30rem] max-w-[calc(100vw-1.5rem)]' : 'w-[22rem]')
          : 'craft-sheet-in max-h-[75dvh] w-full rounded-t-[22px] border-b-0',
      )}
      data-testid={testId}
    >
      <div className="flex items-start gap-2 px-4 pb-2 pt-4">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-foreground">{kicker}</p>
          <h2 className="text-[22px] font-bold leading-snug">{title}</h2>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="-mr-1 -mt-1 inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 pb-4 [scrollbar-width:thin]" data-math-scope="">
        {children}
      </div>
    </aside>
  )
}

const textArea =
  'w-full resize-y rounded-[14px] border-[1.5px] border-foreground bg-ground px-3.5 py-2.5 text-[15px] text-foreground placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const fieldLabel = 'block text-[15px] font-bold text-foreground'
const secondaryButton =
  'inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] border-foreground px-4 py-2 text-[15px] font-semibold text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

function ConnectionList({
  workflow,
  edges,
  direction,
  resolve,
  onSelectEdge,
}: {
  workflow: Workflow
  edges: WorkflowEdge[]
  direction: 'in' | 'out'
  resolve?: WorkflowResolver
  onSelectEdge: (e: WorkflowEdge) => void
}) {
  if (!edges.length) return null
  return (
    <div className="space-y-1.5">
      <p className={fieldLabel}>{direction === 'in' ? 'Comes after' : 'Leads to'}</p>
      <ul className="space-y-1">
        {edges.map(e => {
          const other = workflow.nodes.find(n => n.id === (direction === 'in' ? e.from : e.to))
          if (!other) return null
          return (
            <li key={`${e.from}>${e.to}`}>
              <button
                type="button"
                onClick={() => onSelectEdge(e)}
                className="flex w-full items-center gap-2 rounded-[14px] border border-border px-3 py-2 text-left text-[15px] transition-colors hover:bg-foreground/10"
              >
                <span className="min-w-0 flex-1 truncate">{stepName(other)}</span>
                <span className="shrink-0 text-[13px] text-foreground">{edgeLabel(edgeKind(workflow, e, resolve))}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function StepPanel({
  workflow,
  node,
  run,
  layout,
  onClose,
  onUpdate,
  onRemove,
  onRead,
  onConnectFrom,
  onSelectEdge,
  onSelectStep,
  resolve,
  onOpenWorkflow,
  onNotice,
  source,
  onReadSource,
  onSourcePage,
}: {
  workflow: Workflow
  node: WorkflowNode
  run: StepRun | undefined
  layout: PanelLayout
  onClose: () => void
  onUpdate: (patch: Partial<Pick<WorkflowNode, 'note' | 'input' | 'label' | 'data' | 'csv' | 'changed'>>) => void
  onRemove: () => void
  onRead: (concept: string) => void
  onConnectFrom: () => void
  onSelectEdge: (e: WorkflowEdge) => void
  /** Open another step's panel — the step a linked value comes from. */
  onSelectStep: (id: string) => void
  resolve?: WorkflowResolver
  /** Go into a sub-workflow: open it on the board (a template, as a copy of the reader's own). */
  onOpenWorkflow: (node: WorkflowNode) => void
  /** Say something in the board's notice line — a file that couldn't be read. */
  onNotice: (text: string) => void
  /** A source step's document and its publisher, from Cowork's Sources; null when it is no longer there. */
  source?: { resource: SourceResource; entity?: SourceEntity } | null
  /** Open a source step's document in the reader. */
  onReadSource?: (resource: SourceResource) => void
  /** Go to the source's own page in Sources. */
  onSourcePage?: (entityId: string) => void
}) {
  const spec = stepTool(node)
  const name = stepName(node)
  const piped = run?.piped.flatMap(p => p.fields) ?? []
  const pipedKey = JSON.stringify(run?.piped.map(p => [p.from, p.fields]) ?? [])
  // The card restarts when what its connections carry changes, so it shows the
  // new values. What the reader types over one of them is not a restart: the
  // card already holds it.
  const carried = JSON.stringify(run?.linked ?? {})
  // Changing a value back is: the card has to take the linked value up again.
  const [restored, setRestored] = useState(0)

  const linkedFields = useMemo(() => new Set(piped), [piped.join(',')]) // eslint-disable-line react-hooks/exhaustive-deps
  const cardRef = useRef<HTMLDivElement>(null)
  // A linked field named in the note: bring it into view on the card, and into the hand.
  const showField = (key: string) => {
    const el = cardRef.current?.querySelector<HTMLElement>(`[data-field="${key}"]`)
    if (!el) return
    el.scrollIntoView({ block: 'center', behavior: 'smooth' })
    el.querySelector<HTMLElement>('input, select, button')?.focus({ preventScroll: true })
  }

  const latest = useRef({ node, onUpdate, piped, linked: run?.linked })
  latest.current = { node, onUpdate, piped, linked: run?.linked }
  const onResult = (result: ToolResult | null) => {
    if (!result || !spec) return
    const { node: current, onUpdate: update, piped: fields, linked = {} } = latest.current
    const own = stepOwnInput(spec, result.input, fields.map(f => f.split('.')[0]))
    // What was typed over a linked value is kept beside the link (docs/workflows.md):
    // the changes to the fields linked now, with any made to a field whose link is quiet for the moment.
    const changed = {
      ...Object.fromEntries(Object.entries(current.changed ?? {}).filter(([key]) => !(changedKey(key).field in linked))),
      ...changedFrom(spec, linked, result.input),
    }
    const patch: Parameters<typeof update>[0] = {}
    if (JSON.stringify(own) !== JSON.stringify(current.input ?? {})) patch.input = own
    if (JSON.stringify(changed) !== JSON.stringify(current.changed ?? {})) patch.changed = Object.keys(changed).length ? changed : undefined
    if (Object.keys(patch).length) update(patch)
  }
  const changes = spec ? changedEntries(spec, node, run) : []
  const changeBack = (keys: string[]) => {
    const changed = { ...(node.changed ?? {}) }
    for (const key of keys) delete changed[key]
    onUpdate({ changed: Object.keys(changed).length ? changed : undefined })
    setRestored(n => n + 1)
  }

  return (
    <PanelShell
      label={`${KIND_LABEL[node.kind]}: ${name}`}
      layout={layout}
      kicker={KIND_LABEL[node.kind]}
      title={name}
      onClose={onClose}
      testId="workflow-step-panel"
      wide={!!spec || !!stepTable(node)}
    >
      {spec && <p className="text-[15px] text-foreground">{spec.answers}</p>}

      {node.kind === 'concept' && (
        <button
          type="button"
          onClick={() => onRead(node.ref)}
          className="flex w-full items-center justify-center gap-2 h-[52px] rounded-full bg-foreground px-6 text-[17px] font-bold text-ground transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          data-testid="workflow-read-concept"
        >
          <BookOpen className="h-5 w-5" aria-hidden />
          Read the page
        </button>
      )}

      {node.kind === 'source' && (
        <SourceView
          node={node}
          source={source ?? null}
          onRead={onReadSource}
          onSourcePage={onSourcePage}
          onTable={csv => onUpdate({ csv })}
        />
      )}

      {node.ref === CUSTOM_DATA && (
        <div className="space-y-3">
          <label className="block space-y-1.5">
            <span className={fieldLabel}>Name</span>
            <input
              value={node.label ?? ''}
              onChange={e => onUpdate({ label: e.target.value })}
              placeholder="Your data"
              className={textArea}
              data-testid="workflow-data-label"
            />
          </label>
          <label className="block space-y-1.5">
            <span className={fieldLabel}>What it holds</span>
            <textarea
              value={node.data ?? ''}
              onChange={e => onUpdate({ data: e.target.value })}
              rows={6}
              placeholder="Describe the data, or paste the figures: a triangle, a premium history, a table of claims."
              className={cn(textArea, 'font-mono text-[13px]')}
              data-testid="workflow-data-text"
            />
          </label>
        </div>
      )}

      {node.kind === 'workflow' && (
        <SubWorkflowView node={node} run={run} workflow={workflow} resolve={resolve} onOpen={() => onOpenWorkflow(node)} onSelectStep={onSelectStep} />
      )}

      {node.ref === CSV_DATA && node.csv && (
        <CsvView
          table={node.csv}
          onReplace={table => onUpdate({ csv: table })}
          onNotice={onNotice}
        />
      )}

      {spec && (
        <div ref={cardRef} className="space-y-2">
          {run?.piped.map(p => {
            const from = workflow.nodes.find(n => n.id === p.from)
            return from ? (
              <LinkNote key={p.from} spec={spec} fields={p.fields} from={from} onField={showField} onStep={onSelectStep} />
            ) : null
          })}
          <ChangedNote
            entries={changes}
            nameOf={id => {
              const from = workflow.nodes.find(n => n.id === id)
              return from ? stepName(from) : null
            }}
            onBack={changeBack}
          />
          <ToolCard
            key={`${node.id}:${pipedKey}:${carried}:${restored}`}
            spec={spec}
            initialInput={run?.input ?? node.input}
            onResult={onResult}
            embedded
            linked={linkedFields}
          />
        </div>
      )}

      <label className="block space-y-1.5">
        <span className={fieldLabel}>What this step is for</span>
        <textarea
          value={node.note ?? ''}
          onChange={e => onUpdate({ note: e.target.value })}
          rows={2}
          placeholder={node.kind === 'concept' ? 'What it settles: a method, a definition or a judgment.' : 'Why it is here, and what to take from it.'}
          className={textArea}
          data-testid="workflow-step-note"
        />
      </label>

      <ConnectionList workflow={workflow} edges={workflow.edges.filter(e => e.to === node.id)} direction="in" resolve={resolve} onSelectEdge={onSelectEdge} />
      <ConnectionList workflow={workflow} edges={workflow.edges.filter(e => e.from === node.id)} direction="out" resolve={resolve} onSelectEdge={onSelectEdge} />

      <div className="flex flex-wrap gap-2 pt-1">
        <button type="button" onClick={onConnectFrom} className={secondaryButton} data-testid="workflow-connect-from">
          <ArrowRight className="h-4 w-4" aria-hidden />
          Connect to…
        </button>
        <button
          type="button"
          onClick={onRemove}
          data-sound="discard"
          className={cn(secondaryButton, 'text-destructive hover:bg-destructive/10')}
          data-testid="workflow-remove-step"
        >
          <Trash2 className="h-4 w-4" aria-hidden />
          Remove
        </button>
      </div>
    </PanelShell>
  )
}

/** A linked field's name, or a table's column's for `field.column` (a method's Latest, from the triangle). */
function fieldName(spec: ToolSpec, key: string): string {
  const [field, column] = key.split('.')
  const f = spec.fields.find(x => x.key === field)
  if (column && f?.kind === 'table') return f.columns.find(c => c.key === column)?.label ?? key
  return f?.label ?? key
}

/**
 * A linked field, said in one line: "**Annual trend** linked to **Trend
 * Fit**" — the field brings itself into view on the card below, the step
 * opens its own panel. On a tint of the primary colour, because colour is
 * what a link is: the field's value on the card wears the full colour.
 */
function LinkNote({
  spec,
  fields,
  from,
  onField,
  onStep,
}: {
  spec: ToolSpec
  fields: string[]
  from: WorkflowNode
  onField: (key: string) => void
  onStep: (id: string) => void
}) {
  const link = 'font-semibold underline decoration-primary/50 underline-offset-2 hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm'
  return (
    <p className="rounded-[14px] px-3 py-2 text-[15px] ring-[1.5px] ring-primary" data-testid="workflow-link-note">
      {fields.map((key, i) => (
        <span key={key}>
          {i > 0 && (i === fields.length - 1 ? ' and ' : ', ')}
          <button type="button" onClick={() => onField(key.split('.')[0])} className={link} data-testid="workflow-link-field">
            {fieldName(spec, key)}
          </button>
        </span>
      ))}
      {' linked to '}
      <button type="button" onClick={() => onStep(from.id)} className={link} data-testid="workflow-link-step">
        {stepName(from)}
      </button>
    </p>
  )
}

/** A changed value as its field prints it. */
function changedText(entry: ChangedEntry, value: unknown): string {
  if (value == null || value === '') return 'blank'
  if (entry.column) return entry.column.kind === 'number' ? formatCell(value, entry.column.unit) : String(value)
  if (entry.field.kind === 'number') return formatValue(Number(value), entry.field.unit)
  if (entry.field.kind === 'choice') return entry.field.options.find(o => o.value === value)?.label ?? String(value)
  return String(value)
}

/**
 * What the reader typed over a linked value (docs/workflows-redesign.md §5.5):
 * "You changed 2023's CDF to 1.8000. Development to Ultimate has 1.6995.",
 * with the way back. The link is kept, so every other value still follows it.
 * Past a few, they are counted in one line.
 */
function ChangedNote({ entries, nameOf, onBack }: { entries: ChangedEntry[]; nameOf: (id: string) => string | null; onBack: (keys: string[]) => void }) {
  if (!entries.length) return null
  const box = 'flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-[14px] border-[1.5px] border-foreground px-3 py-2 text-[15px]'
  const back = 'inline-flex min-h-9 shrink-0 items-center rounded-full border-[1.5px] border-foreground px-3 text-sm font-semibold hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
  if (entries.length > 4) {
    return (
      <p className={box} data-testid="workflow-changed">
        <span className="min-w-0 flex-1">You changed {entries.length} linked values on this step.</span>
        <button type="button" onClick={() => onBack(entries.map(e => e.key))} className={back} data-testid="workflow-change-back">Change them back</button>
      </p>
    )
  }
  return (
    <>
      {entries.map(e => {
        const from = e.from ? nameOf(e.from) : null
        const what = e.column ? `${e.row}’s ${e.column.label}` : e.field.label
        const whole = e.column === undefined && (e.field.kind === 'table' || e.field.kind === 'triangle')
        return (
          <p key={e.key} className={box} data-testid="workflow-changed">
            <span className="min-w-0 flex-1">
              {whole
                ? `You changed the rows of ${e.field.label}${from ? `, so it no longer follows ${from}` : ''}.`
                : `You changed ${what} to ${changedText(e, e.value)}.${from ? ` ${from} has ${changedText(e, e.linked)}.` : ''}`}
            </span>
            <button type="button" onClick={() => onBack([e.key])} className={back} data-testid="workflow-change-back">Change it back</button>
          </p>
        )
      })}
    </>
  )
}

/**
 * A sub-workflow, at one remove: what it is for, each of its steps in run
 * order with the figure it gave, what links into it, and the way in — **Open**
 * puts it on the board to work on at full detail (a template opens as a copy
 * of the reader's own, saved to their library, and this step then points at
 * the copy).
 */
function SubWorkflowView({
  node,
  run,
  workflow,
  resolve,
  onOpen,
  onSelectStep,
}: {
  node: WorkflowNode
  run: StepRun | undefined
  workflow: Workflow
  resolve?: WorkflowResolver
  onOpen: () => void
  onSelectStep: (id: string) => void
}) {
  const inner = resolve?.(node.ref)
  const template = node.ref.startsWith(TEMPLATE_PREFIX)
  if (!inner) {
    return <p className="rounded-[14px] border-[1.5px] border-foreground px-3.5 py-2.5 text-[15px] text-foreground">{run?.error ?? 'This workflow is no longer in your library.'}</p>
  }
  const link = 'font-semibold underline decoration-primary/50 underline-offset-2 hover:decoration-primary rounded-sm'
  return (
    <div className="space-y-3">
      {inner.goal && <p className="text-[15px] text-foreground">{inner.goal}</p>}
      {run?.piped.map(p => {
        const from = workflow.nodes.find(n => n.id === p.from)
        return from ? (
          <p key={p.from} className="rounded-[14px] px-3 py-2 text-[15px] ring-[1.5px] ring-primary" data-testid="workflow-link-note">
            <span className="font-semibold">{p.fields.join(', ')}</span>
            {' linked to '}
            <button type="button" onClick={() => onSelectStep(from.id)} className={link}>{stepName(from)}</button>
          </p>
        ) : null
      })}
      <ol className="space-y-1" data-testid="workflow-inner-steps">
        {runOrder(inner).map((n, i) => {
          const r = run?.inner?.runs.get(n.id)
          const tile = r?.exits[0]?.tiles[0]
          return (
            <li key={n.id} className="flex items-baseline gap-2 rounded-[14px] border border-border px-3 py-1.5 text-[15px]">
              <span className="w-4 shrink-0 text-[13px] tabular-nums text-foreground">{i + 1}</span>
              <span className="min-w-0 flex-1 truncate">{stepName(n)}</span>
              {r?.error ? (
                <span className="shrink-0 text-[13px] font-semibold text-foreground">Needs input</span>
              ) : tile ? (
                <span className="shrink-0 text-[13px] tabular-nums text-foreground">
                  {tile.symbol} = <span className="font-semibold text-foreground">{formatValue(tile.value, tile.unit)}</span>
                </span>
              ) : null}
            </li>
          )
        })}
      </ol>
      <button
        type="button"
        // Into a sub-workflow: a manila folder's flap, standing in for the page move it makes.
        onClick={onOpen}
        data-sound="folderFlap"
        data-sound-covers
        className="flex w-full items-center justify-center gap-2 h-[52px] rounded-full bg-foreground px-6 text-[17px] font-bold text-ground transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        data-testid="workflow-open-sub"
      >
        <LogIn className="h-5 w-5" aria-hidden />
        {template ? 'Open a copy to edit' : 'Open this workflow'}
      </button>
    </div>
  )
}

/**
 * A source step: the document from Cowork's Sources the work rests on — its
 * publisher, what it is, the way into it (**Read the document**, in the same
 * reader Sources opens it in) and what it supplies. A document that publishes
 * a table brings it as the step's data: the publisher's columns and row
 * labels, each figure a cell the reader fills in from the document, so a
 * value on the board is one somebody read rather than one supplied for them.
 * Mapped onto a calculation on the connection, exactly as a CSV's columns are.
 */
function SourceView({
  node,
  source,
  onRead,
  onSourcePage,
  onTable,
}: {
  node: WorkflowNode
  source: { resource: SourceResource; entity?: SourceEntity } | null
  onRead?: (resource: SourceResource) => void
  onSourcePage?: (entityId: string) => void
  onTable: (table: CsvTable) => void
}) {
  if (!source) {
    return (
      <p className="rounded-[14px] border-[1.5px] border-foreground px-3.5 py-2.5 text-[15px] text-foreground">
        This document is no longer in Data Sources.
      </p>
    )
  }
  const { resource, entity } = source
  const shape = resource.table
  return (
    <div className="space-y-3" data-testid="workflow-source">
      {entity && (
        <button
          type="button"
          onClick={() => onSourcePage?.(entity.id)}
          className="flex w-full items-center gap-2.5 rounded-[14px] text-left transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          data-testid="workflow-source-publisher"
        >
          <EntityLogo entity={entity} size="sm" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[15px] font-medium">{entity.name}</span>
            <span className="block truncate text-[13px] text-foreground">{entity.jurisdiction}</span>
          </span>
          <Library className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
        </button>
      )}
      <div className="flex flex-wrap items-center gap-1">
        <MetaPill>{resourceKindLabel(resource.kind)}</MetaPill>
        <MetaPill>{formatPublished(resource.published)}</MetaPill>
        {resource.sample && (
          <span
            title="A stand-in for this kind of document, not a real one"
            className="rounded-full border border-foreground px-2 py-0.5 text-[13px] font-semibold text-foreground"
          >
            Sample
          </span>
        )}
      </div>
      <p className="text-[15px] text-foreground">{resource.summary}</p>
      <button
        type="button"
        onClick={() => onRead?.(resource)}
        className="flex w-full items-center justify-center gap-2 h-[52px] rounded-full bg-foreground px-6 text-[17px] font-bold text-ground transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        data-testid="workflow-read-source"
      >
        <FileText className="h-5 w-5" aria-hidden />
        Read the document
      </button>
      {resource.assumptions && resource.assumptions.length > 0 && (
        <div className="space-y-1.5">
          <p className={fieldLabel}>What it supplies</p>
          <ul className="space-y-1">
            {resource.assumptions.map(a => (
              <li key={a.label} className="rounded-[14px] border border-border px-3 py-1.5 text-[15px]">
                <span className="font-medium">{a.label}</span>
                {a.value && <span className="block text-[13px]">{a.value}</span>}
                {a.locator && <span className="block text-[13px] text-foreground">{a.locator}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {node.csv && shape && (
        <SourceTableEditor
          table={node.csv}
          locator={shape.locator}
          onChange={onTable}
          onReset={() => onTable({ name: node.csv!.name, columns: [...shape.columns], rows: shape.rows.map(r => [...r]) })}
        />
      )}
    </div>
  )
}

/**
 * A source's table, to fill in from the document: every cell editable, the
 * row labels included (an edition can add a line), rows added and taken out,
 * and the publisher's own shape restored on request. A blank figure stays
 * blank — the calculation it feeds says it needs input rather than running
 * on a value nobody read.
 */
function SourceTableEditor({
  table,
  locator,
  onChange,
  onReset,
}: {
  table: CsvTable
  locator: string
  onChange: (table: CsvTable) => void
  onReset: () => void
}) {
  const blanks = table.rows.reduce((n, r) => n + r.slice(1).filter(c => c.trim() === '').length, 0)
  const setCell = (i: number, j: number, value: string) =>
    onChange({ ...table, rows: table.rows.map((r, ri) => (ri === i ? r.map((c, cj) => (cj === j ? value : c)) : r)) })
  return (
    <div className="space-y-2" data-testid="workflow-source-table">
      <p className={fieldLabel}>{locator}</p>
      <p className="text-[13px] text-foreground">
        {blanks > 0
          ? `Read ${blanks === 1 ? 'the blank figure' : `the ${blanks} blank figures`} off the document, a rate as it is printed (“8.6%”). Then connect this step to a calculation and choose which cells fill it.`
          : 'Connect this step to a calculation, then choose which cells fill its inputs on the connection.'}
      </p>
      <div className="overflow-x-auto rounded-[14px] border border-border">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="border-b border-border">
              {table.columns.map((c, j) => (
                <th key={j} scope="col" className="whitespace-nowrap px-2 py-1.5 text-left font-semibold">{c}</th>
              ))}
              <th className="w-6" aria-hidden />
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r, i) => (
              <tr key={i} className="border-b border-border last:border-0">
                {r.map((c, j) => (
                  <td key={j} className="p-0.5">
                    <input
                      value={c}
                      onChange={e => setCell(i, j, e.target.value)}
                      aria-label={j === 0 ? `Row ${i + 1}: ${table.columns[0]}` : `${r[0] || `Row ${i + 1}`}: ${table.columns[j]}`}
                      placeholder={j === 0 ? '' : '—'}
                      className={cn(
                        'h-7 w-full rounded px-1.5 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        j === 0 ? 'min-w-[9rem] bg-transparent' : 'min-w-[4.5rem] bg-ground',
                        j > 0 && c.trim() === '' && 'ring-1 ring-inset ring-foreground',
                      )}
                      data-testid="workflow-source-cell"
                      data-row={i}
                      data-col={j}
                    />
                  </td>
                ))}
                <td className="p-0.5">
                  <button
                    type="button"
                    onClick={() => onChange({ ...table, rows: table.rows.filter((_, ri) => ri !== i) })}
                    disabled={table.rows.length <= 1}
                    aria-label={`Remove ${r[0] || `row ${i + 1}`}`}
                    className="flex h-6 w-6 items-center justify-center rounded text-foreground transition-colors hover:bg-foreground/10 hover:text-foreground disabled:opacity-30"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onChange({ ...table, rows: [...table.rows, table.columns.map(() => '')] })}
          className={secondaryButton}
          data-testid="workflow-source-add-row"
        >
          <Plus className="h-4 w-4" aria-hidden />
          Add a row
        </button>
        <button type="button" onClick={onReset} className={secondaryButton} data-testid="workflow-source-reset">
          <RotateCcw className="h-4 w-4" aria-hidden />
          Start over
        </button>
      </div>
    </div>
  )
}

const KIND_HINT = { date: 'dates', number: 'values', text: 'text' } as const

/** An uploaded CSV: its columns, with what each holds, and its first rows. */
function CsvView({ table, onReplace, onNotice }: { table: CsvTable; onReplace: (t: CsvTable) => void; onNotice: (text: string) => void }) {
  const fileRef = useRef<HTMLInputElement>(null)
  const shown = table.rows.slice(0, 8)
  return (
    <div className="space-y-3">
      <p className="text-[15px] text-foreground">
        {table.rows.length} {table.rows.length === 1 ? 'row' : 'rows'} · {table.columns.length} columns. Connect it to a calculation, then choose which columns fill
        which inputs on the connection.
      </p>
      <div className="overflow-x-auto rounded-[14px] border border-border" data-testid="workflow-csv-preview">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="border-b border-border">
              {table.columns.map((c, j) => (
                <th key={j} scope="col" className="whitespace-nowrap px-2 py-1.5 text-left font-semibold">
                  {c}
                  <span className="block font-normal text-foreground">{KIND_HINT[columnKind(table, j)]}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((r, i) => (
              <tr key={i} className="border-b border-border last:border-0">
                {r.map((c, j) => <td key={j} className="whitespace-nowrap px-2 py-1 tabular-nums">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.rows.length > shown.length && <p className="text-[13px] text-foreground">and {table.rows.length - shown.length} more rows</p>}
      <button type="button" onClick={() => fileRef.current?.click()} className={secondaryButton}>
        <FileUp className="h-4 w-4" aria-hidden />
        Replace the file
      </button>
      <input
        ref={fileRef}
        type="file"
        accept=".csv,.tsv,.txt,text/csv,text/plain"
        className="hidden"
        onChange={async e => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (!file) return
          const read = await readCsvFile(file)
          if (read.ok) {
            playSound('fileIn')
            onReplace(read.table)
          } else onNotice(read.error)
        }}
      />
    </div>
  )
}

const selectClass = 'h-11 min-w-0 max-w-full rounded-[10px] border-[1.5px] border-foreground bg-ground px-2 text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/**
 * Which of a CSV's columns fill which of a tool's inputs: for a table, a
 * column per table column; for a triangle, the whole file; for a date or a
 * number, one cell — a column and its first, last or n-th row. Starts from
 * `guessMapping`'s guess, for the reader to check; nothing is guessed for a
 * single cell.
 */
function CsvMapEditor({ table, spec, map, onChange }: { table: CsvTable; spec: ToolSpec; map: CsvMapping; onChange: (map: CsvMapping) => void }) {
  const set = (key: string, value: FieldMap | null) => {
    const next = { ...map }
    if (value) next[key] = value
    else delete next[key]
    // A column mapped onto an input: a card punched. Unmapping is a plain pick.
    if (value) playSound('cardPunch')
    onChange(next)
  }
  // A table whose first column labels its rows (a source's coverages) offers
  // its rows by those labels: "Collision", not "Row 7".
  const rowNames = table.rows.length > 0 && columnKind(table, 0) === 'text' && new Set(table.rows.map(r => r[0])).size === table.rows.length
  const columnOptions = (
    <>
      <option value="-1">—</option>
      {table.columns.map((c, j) => <option key={j} value={j}>{c} ({KIND_HINT[columnKind(table, j)]})</option>)}
    </>
  )
  return (
    <div className="space-y-3" data-testid="workflow-csv-map">
      <p className={fieldLabel}>Columns into {spec.name}</p>
      {mappableFields(spec).map(field => {
        const current = map[field.key]
        if (field.kind === 'table') {
          const cols = current?.kind === 'columns' ? current.columns : {}
          return (
            <fieldset key={field.key} className={cn('space-y-1.5 rounded-[14px] px-3 py-2', current ? 'ring-[1.5px] ring-primary' : 'border border-border')}>
              <legend className="sr-only">{field.label}</legend>
              <p className="text-[15px] font-medium">{field.label}</p>
              {field.columns.map(c => (
                <label key={c.key} className="flex items-center justify-between gap-2 text-[15px]">
                  <span className="text-foreground">{c.label}{c.optional ? ' (optional)' : ''}</span>
                  <select
                    value={cols[c.key] ?? -1}
                    onChange={e => {
                      const j = Number(e.target.value)
                      const next = { ...cols }
                      if (j < 0) delete next[c.key]
                      else next[c.key] = j
                      set(field.key, Object.keys(next).length ? { kind: 'columns', columns: next } : null)
                    }}
                    className={selectClass}
                    data-testid={`workflow-map-${field.key}-${c.key}`}
                  >
                    {columnOptions}
                  </select>
                </label>
              ))}
            </fieldset>
          )
        }
        if (field.kind === 'triangle') {
          const shaped = triangleShaped(table)
          return (
            <label key={field.key} className={cn('flex items-start gap-2 rounded-[14px] px-3 py-2 text-[15px]', current ? 'ring-[1.5px] ring-primary' : 'border border-border', !shaped && 'opacity-60')}>
              <input
                type="checkbox"
                className="mt-0.5"
                checked={!!current}
                disabled={!shaped}
                onChange={e => set(field.key, e.target.checked ? { kind: 'triangle' } : null)}
                data-testid={`workflow-map-${field.key}`}
              />
              <span>
                <span className="font-medium">{field.label}</span>
                <span className="block text-[13px] text-foreground">
                  {shaped ? 'The whole file: origins down the first column, ages across the header.' : 'Needs origins down the first column and ages (numbers) across the header.'}
                </span>
              </span>
            </label>
          )
        }
        const cell = current?.kind === 'cell' ? current : null
        return (
          <div key={field.key} className={cn('flex flex-wrap items-center justify-between gap-2 rounded-[14px] px-3 py-2 text-[15px]', cell ? 'ring-[1.5px] ring-primary' : 'border border-border')}>
            <span className="text-foreground">{field.label}</span>
            <span className="flex min-w-0 items-center gap-1.5">
              <select
                value={cell?.column ?? -1}
                onChange={e => {
                  const j = Number(e.target.value)
                  set(field.key, j < 0 ? null : { kind: 'cell', column: j, row: cell?.row ?? -1 })
                }}
                className={selectClass}
                aria-label={`${field.label}: column`}
                data-testid={`workflow-map-${field.key}`}
              >
                {columnOptions}
              </select>
              {cell && (
                <select
                  value={cell.row}
                  onChange={e => set(field.key, { ...cell, row: Number(e.target.value) })}
                  className={selectClass}
                  aria-label={`${field.label}: row`}
                >
                  <option value={-1}>Last row{rowNames ? ` (${table.rows[table.rows.length - 1]?.[0]})` : ''}</option>
                  <option value={0}>{rowNames ? table.rows[0]?.[0] : 'First row'}</option>
                  {table.rows.slice(1, 200).map((r, i) => <option key={i + 1} value={i + 1}>{rowNames ? r[0] : `Row ${i + 2}`}</option>)}
                </select>
              )}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export function EdgePanel({
  workflow,
  edge,
  runs,
  layout,
  onClose,
  onUpdate,
  onUpdateMap,
  onRemove,
  onSelectStep,
  resolve,
}: {
  workflow: Workflow
  edge: WorkflowEdge
  runs: Map<string, StepRun>
  layout: PanelLayout
  onClose: () => void
  onUpdate: (note: string) => void
  /** A CSV's or a source table's connection mapping, changed. */
  onUpdateMap: (map: CsvMapping) => void
  onRemove: () => void
  onSelectStep: (id: string) => void
  resolve?: WorkflowResolver
}) {
  const from = workflow.nodes.find(n => n.id === edge.from)
  const to = workflow.nodes.find(n => n.id === edge.to)
  if (!from || !to) return null
  const kind = edgeKind(workflow, edge, resolve)
  const target = stepTool(to)
  const table = stepTable(from)
  const mapping = table && target ? { table, spec: target } : null
  const fields = runs.get(to.id)?.piped.find(p => p.from === from.id)?.fields ?? []
  const a = stepName(from)
  const b = stepName(to)
  const says = {
    handoff: fields.length
      ? `${b} is linked to ${a}, which fills its ${fields.map(f => target?.fields.find(x => x.key === f)?.label.toLowerCase() ?? f).join(', ')}; it runs live.`
      : `${b} is linked to ${a}, once ${a} runs cleanly.`,
    feeds: mapping
      ? `Choose which of ${a}’s columns fill ${b}’s inputs, and the two are linked.`
      : `${b} uses what ${a} gives. No tool links these two, so say below what passes from one to the other. The assistant reads it when it runs the workflow.`,
    informs: `${a} is the method or idea ${b} rests on.`,
    applies: `${a} is a worked instance of ${b}.`,
  }[kind]
  const stepButton = (id: string, label: string) => (
    <button type="button" onClick={() => onSelectStep(id)} className="action-title-underline text-left">
      {label}
    </button>
  )
  return (
    <PanelShell
      label={`Connection from ${a} to ${b}`}
      layout={layout}
      kicker={kind === 'handoff' ? 'Link' : 'Connection'}
      title={(
        <span>
          {stepButton(from.id, a)}
          <ArrowRight className="mx-1.5 inline h-4 w-4 text-foreground" aria-label="to" />
          {stepButton(to.id, b)}
        </span>
      )}
      onClose={onClose}
      testId="workflow-edge-panel"
    >
      <p className="text-[15px] text-foreground" data-testid="workflow-edge-says">{says}</p>
      {mapping && <CsvMapEditor table={mapping.table} spec={mapping.spec} map={edge.map ?? {}} onChange={onUpdateMap} />}
      <label className="block space-y-1.5">
        <span className={fieldLabel}>What passes along it</span>
        <textarea
          value={edge.note ?? ''}
          onChange={e => onUpdate(e.target.value)}
          rows={2}
          placeholder={kind === 'feeds' ? 'e.g. the selected ultimate losses, by accident year' : 'Optional'}
          className={textArea}
          data-testid="workflow-edge-note"
        />
      </label>
      <button
        type="button"
        onClick={onRemove}
        data-sound="discard"
        className={cn(secondaryButton, 'text-destructive hover:bg-destructive/10')}
        data-testid="workflow-remove-edge"
      >
        <Trash2 className="h-4 w-4" aria-hidden />
        Remove connection
      </button>
    </PanelShell>
  )
}
