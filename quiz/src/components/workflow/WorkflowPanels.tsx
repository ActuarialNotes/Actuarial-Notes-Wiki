import { useState, type ClipboardEvent } from 'react'
import { FileText, Library, LogIn, Plus, RotateCcw, X } from 'lucide-react'
import { InputMark } from '@/components/tools/StepCard'
import { EntityLogo } from '@/components/cowork/EntityLogo'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { MetaPill } from '@/components/wiki/ResourcePills'
import { formatPublished, resourceKindLabel, type SourceEntity, type SourceResource } from '@/lib/coworkSources'
import { type ToolSpec } from '@/lib/tools'
import { listed } from '@/lib/toolTemplate'
import {
  CSV_DATA,
  TEMPLATE_PREFIX,
  answerOf,
  runOrder,
  stepName,
  stepTable,
  stepTool,
  tableMap,
  toDoLabel,
  upstream,
  type StepRun,
  type Workflow,
  type WorkflowResolver,
  type WorkflowStep,
} from '@/lib/workflow'
import {
  columnKind,
  mappableFields,
  mappingSentences,
  pasteCells,
  triangleShaped,
  type CsvMapping,
  type CsvTable,
  type FieldMap,
} from '@/lib/workflowCsv'
import { wellFor } from '@/components/ui/well'
import { cn } from '@/lib/utils'
import { playSound } from '@/lib/soundEngine'
import { readingOf } from '@/lib/workflowRead'
import { DataDrop, type DataFile } from './DataDrop'
import { DataNotes, DataQuestions } from './DataRead'

/** A document in Data Sources, with who published it. */
export interface OpenSource {
  resource: SourceResource
  entity?: SourceEntity
}

export const textArea =
  'w-full resize-y rounded-[14px] border-[1.5px] border-foreground bg-ground px-3.5 py-2.5 text-[15px] text-foreground placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
export const fieldLabel = 'block text-[15px] font-bold text-foreground'
export const listRow =
  'flex w-full items-center gap-2 rounded-[14px] border border-border px-3 py-2 text-left text-[15px] transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
export const secondaryButton =
  'inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] border-foreground px-4 py-2 text-[15px] font-semibold text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/**
 * The calculations a table's columns can fill: every one that isn't behind
 * the table. Choosing one opens which column fills which of its inputs.
 */
export function TableTargets({ workflow, step, onTable }: { workflow: Workflow; step: WorkflowStep; onTable: (to: string) => void }) {
  const behind = upstream(workflow, step.id)
  const targets = runOrder(workflow).filter(s => stepTool(s) && mappableFields(stepTool(s)!).length > 0 && !behind.has(s.id))
  if (!targets.length) return null
  return (
    <div className="space-y-1.5">
      <p className={fieldLabel}>Choose what it fills</p>
      <ul className="space-y-1">
        {targets.map(s => {
          const table = stepTable(step)
          const uses = table ? mappingSentences(table, stepTool(s)!, tableMap(s, step.id)) : []
          return (
            <li key={s.id}>
              <button type="button" onClick={() => onTable(s.id)} className={listRow} data-testid="workflow-table-target">
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{stepName(s)}</span>
                  {uses.map(u => <span key={u} className="block text-[13px] text-foreground [overflow-wrap:anywhere]">{u}</span>)}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/**
 * A sub-workflow, at one remove: what it is for, each of its steps in run
 * order with the figure it gave, what links into it, and the way in — **Open**
 * goes to its own page to work on it at full detail (a template opens as a copy
 * of the reader's own, saved to their library, and this step then points at
 * the copy).
 */
export function SubWorkflowView({
  node,
  run,
  workflow,
  resolve,
  held,
  onOpen,
  onSelectStep,
}: {
  node: WorkflowStep
  run: StepRun | undefined
  workflow: Workflow
  resolve?: WorkflowResolver
  /** Why a strict run shows no result for it, or for the steps inside it. */
  held?: string
  onOpen: () => void
  onSelectStep: (id: string) => void
}) {
  const inner = resolve?.(node.ref)
  const template = node.ref.startsWith(TEMPLATE_PREFIX)
  if (!inner) {
    return <p className="rounded-[14px] border-[1.5px] border-foreground px-3.5 py-2.5 text-[15px] text-foreground">{run?.error ?? 'This workflow is no longer in your library.'}</p>
  }
  return (
    <div className="space-y-3">
      {inner.goal && <p className="text-[15px] text-foreground">{inner.goal}</p>}
      {held && <p className="text-[16px]" data-testid="step-held"><span className="font-bold">No result yet.</span> {held}</p>}
      {run?.piped.map(p => {
        const from = workflow.steps.find(n => n.id === p.from)
        return from ? (
          <p key={p.from} className="text-[15px]" data-testid="step-from">
            {listed(p.fields.map(input => toDoLabel(workflow, new Map(run ? [[node.id, run]] : []), { step: node.id, input })))}
            {' from '}
            <button type="button" onClick={() => onSelectStep(from.id)} className="text-left font-semibold underline-offset-4 hover:underline" data-testid="step-from-name">{stepName(from)}</button>
          </p>
        ) : null
      })}
      <ol className="space-y-1" data-testid="workflow-inner-steps">
        {runOrder(inner).map((n, i) => {
          const r = run?.inner?.runs.get(n.id)
          const tile = held ? undefined : answerOf(r)
          return (
            <li key={n.id} className="flex items-baseline gap-2 rounded-[14px] border border-border px-3 py-1.5 text-[15px]">
              <span className="w-4 shrink-0 text-[13px] tabular-nums text-foreground">{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block">{stepName(n)}</span>
                {tile && <span className="block text-[13px]">{tile.label}</span>}
              </span>
              {r?.error ? (
                <InputMark status="missing" />
              ) : tile ? (
                <span className="shrink-0 font-semibold tabular-nums">{tile.text}</span>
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
 * value in the workflow is one somebody read rather than one supplied for them.
 * Its cells fill a calculation's inputs exactly as a CSV's columns do.
 */
export function SourceView({
  table,
  source,
  onRead,
  onSourcePage,
  onTable,
}: {
  /** Its table, as the reader has filled it in; none for a document that publishes none. */
  table?: CsvTable
  source: OpenSource | null
  onRead?: (resource: SourceResource) => void
  onSourcePage?: (entityId: string) => void
  onTable?: (table: CsvTable) => void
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
      {table && shape && onTable && (
        <SourceTableEditor
          table={table}
          locator={shape.locator}
          onChange={onTable}
          onReset={() => onTable({ name: table.name, columns: [...shape.columns], rows: shape.rows.map(r => [...r]) })}
        />
      )}
    </div>
  )
}

/**
 * A table typed in cell by cell: every cell editable, and a row taken out by
 * its cross. A block pasted from a spreadsheet or a chat fills from the cell it
 * lands on, adding the rows it needs.
 */
export function TableGrid({ table, onChange }: { table: CsvTable; onChange: (table: CsvTable) => void }) {
  const setCell = (i: number, j: number, value: string) =>
    onChange({ ...table, rows: table.rows.map((r, ri) => (ri === i ? r.map((c, cj) => (cj === j ? value : c)) : r)) })
  const paste = (e: ClipboardEvent, i: number, j: number) => {
    const text = e.clipboardData.getData('text/plain').replace(/\r/g, '').replace(/\n+$/, '')
    if (!/[\t\n]/.test(text)) return
    e.preventDefault()
    onChange(pasteCells(table, i, j, text))
  }
  return (
    <div className="overflow-x-auto rounded-[14px] border border-border">
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr className="border-b border-border">
            {table.columns.map((c, j) => (
              <th key={j} scope="col" className={cn('whitespace-nowrap px-2 py-1.5 font-semibold', j === 0 ? 'text-left' : 'text-right')}>{c}</th>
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
                    onPaste={e => paste(e, i, j)}
                    aria-label={j === 0 ? `Row ${i + 1}: ${table.columns[0]}` : `${r[0] || `Row ${i + 1}`}: ${table.columns[j]}`}
                    placeholder={j === 0 ? '' : '—'}
                    // Every cell is typed in, the row's name included, so every one is a box.
                    className={cn('h-9 w-full rounded-[8px] px-1.5 text-[14px] tabular-nums', j === 0 ? 'min-w-[9rem] font-semibold' : 'min-w-[4.5rem] text-right', wellFor({ missing: j > 0 && c.trim() === '' }))}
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
  return (
    <div className="space-y-2" data-testid="workflow-source-table">
      <p className={fieldLabel}>{locator}</p>
      <p className="text-[13px] text-foreground">
        {blanks > 0
          ? `Read ${blanks === 1 ? 'the blank figure' : `the ${blanks} blank figures`} off the document, a rate as it is printed (“8.6%”). Then add a calculation and choose which cells fill it.`
          : 'Add a calculation, then choose which cells fill it.'}
      </p>
      <TableGrid table={table} onChange={onChange} />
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

/** Rows of a file drawn before the rest are asked for. */
const CSV_ROWS = 8

/**
 * An uploaded CSV: its columns, with what each holds, and its rows. It is read,
 * not typed in, so no cell is a box: the step keeps the file as it was, and a
 * figure is changed in the calculation it fills, where the change is said.
 * Another file dropped on it, chosen or pasted replaces it.
 */
export function CsvView({ table, onChange, onFile, onNotice }: {
  table: CsvTable
  /** The same file, with a question answered or something put back. */
  onChange: (t: CsvTable) => void
  /** Another file, to take its place. */
  onFile: (file: DataFile) => void
  onNotice: (text: string) => void
}) {
  const [all, setAll] = useState(false)
  const kinds = table.columns.map((_, j) => columnKind(table, j))
  const shown = all ? table.rows : table.rows.slice(0, CSV_ROWS)
  const triangle = triangleShaped(table)
  const reading = readingOf(table)
  return (
    <DataDrop onFile={onFile} onNotice={onNotice} choose="Replace the file">
      <p className="text-[15px] text-foreground" data-testid="workflow-csv-reading">
        {triangle ? `${reading.title}. ${reading.detail}.` : `${table.rows.length} ${table.rows.length === 1 ? 'row' : 'rows'} · ${table.columns.length} columns. Add a calculation, then choose which columns fill it.`}
      </p>
      <DataNotes table={table} onChange={onChange} />
      <div className={cn('overflow-auto rounded-[14px] border border-border', all && 'max-h-[26rem]')} data-testid="workflow-csv-preview">
        <table className="w-full border-collapse text-[14px]">
          <thead>
            <tr>
              {table.columns.map((c, j) => (
                <th key={j} scope="col" className={cn('sticky top-0 whitespace-nowrap border-b border-border bg-ground px-2 py-1.5 text-[13px] font-semibold', kinds[j] === 'number' ? 'text-right' : 'text-left')}>
                  {c}
                  {!triangle && <span className="block font-normal text-foreground">{KIND_HINT[kinds[j]]}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((r, i) => (
              <tr key={i} className="border-b border-border last:border-0">
                {r.map((c, j) => <td key={j} className={cn('whitespace-nowrap px-2 py-1.5 tabular-nums', kinds[j] === 'number' && 'text-right')}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.rows.length > CSV_ROWS && (
        <button type="button" onClick={() => setAll(a => !a)} aria-expanded={all} className="min-h-8 text-[15px] font-semibold underline underline-offset-4" data-testid="workflow-csv-all">
          {all ? 'Show fewer rows' : `Show all ${table.rows.length} rows`}
        </button>
      )}
      <DataQuestions table={table} onChange={onChange} />
    </DataDrop>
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
            <fieldset key={field.key} className={cn('space-y-1.5 rounded-[14px] px-3 py-2', current ? 'border-[1.5px] border-foreground' : 'border border-border')}>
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
            <label key={field.key} className={cn('flex items-start gap-2 rounded-[14px] px-3 py-2 text-[15px]', current ? 'border-[1.5px] border-foreground' : 'border border-border', !shaped && 'opacity-60')}>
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
                  {shaped ? 'The whole file: origins down the first column, ages across the header.' : 'Needs origins down the first column and ages across the header.'}
                </span>
              </span>
            </label>
          )
        }
        const cell = current?.kind === 'cell' ? current : null
        return (
          <div key={field.key} className={cn('flex flex-wrap items-center justify-between gap-2 rounded-[14px] px-3 py-2 text-[15px]', cell ? 'border-[1.5px] border-foreground' : 'border border-border')}>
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

/** Which of a table step's columns fill a calculation's inputs. */
export function TablePopup({ from, to, onClose, onTable, onUpdateMap }: {
  from: WorkflowStep
  to: WorkflowStep
  onClose: () => void
  /** The reader's file with a question answered; what is left open in it is asked here too. */
  onTable: (table: CsvTable) => void
  onUpdateMap: (map: CsvMapping) => void
}) {
  const spec = stepTool(to)
  const table = stepTable(from)
  if (!spec || !table) return null
  const title = `${stepName(from)} into ${stepName(to)}`
  return (
    <Popup onClose={onClose} label={title}>
      <div className="space-y-4" data-testid="workflow-table-panel">
        <PopupHead title={title} onClose={onClose} />
        <CsvMapEditor table={table} spec={spec} map={tableMap(to, from.id)} onChange={onUpdateMap} />
        {from.ref === CSV_DATA && <DataQuestions table={table} onChange={onTable} />}
      </div>
    </Popup>
  )
}

/** A document a step rests on: what it is, and the way into it. */
export function DocumentPopup({ name, source, onClose, onRead, onSourcePage }: {
  name: string
  source: OpenSource | null
  onClose: () => void
  onRead: (resource: SourceResource) => void
  onSourcePage: (entityId: string) => void
}) {
  return (
    <Popup onClose={onClose} label={name}>
      <div className="space-y-4" data-testid="workflow-document">
        <PopupHead title={name} onClose={onClose} />
        <SourceView source={source} onRead={onRead} onSourcePage={onSourcePage} />
      </div>
    </Popup>
  )
}

/** A popup's title with its close button. */
export function PopupHead({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="flex items-start gap-2">
      <PopupTitle className="min-w-0 flex-1 [overflow-wrap:anywhere]">{title}</PopupTitle>
      <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 -mt-1.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <X className="h-5 w-5" aria-hidden />
      </button>
    </div>
  )
}
