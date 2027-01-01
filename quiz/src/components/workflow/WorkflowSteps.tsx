import { useState, type ReactNode } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { InputMark } from '@/components/tools/StepCard'
import { listed } from '@/lib/toolTemplate'
import {
  CSV_DATA,
  innerErrors,
  isDocument,
  kindLabel,
  runOrder,
  stepName,
  stepTable,
  toDoLabel,
  uses,
  valueOf,
  waitingOn,
  type RowValue,
  type StepRun,
  type ToDo,
  type Workflow,
  type WorkflowStep,
} from '@/lib/workflow'
import { triangleShaped } from '@/lib/workflowCsv'
import { readingOf } from '@/lib/workflowRead'
import { cn } from '@/lib/utils'
import { StepTile } from './AreaTile'

const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

/** A document's table's figures still to be read off it: its blank cells, past the label column. */
function blankCells(table: { rows: string[][] }): number {
  return table.rows.reduce((n, r) => n + r.slice(1).filter(c => c.trim() === '').length, 0)
}

/** What a closed row says under the step's name: what it uses, or what it holds. */
function rowLine(workflow: Workflow, step: WorkflowStep, run: StepRun | undefined): string | null {
  const from = uses(step).flatMap(id => workflow.steps.find(s => s.id === id) ?? []).map(stepName)
  if (from.length) return `Uses ${listed(from)}`
  const table = stepTable(step)
  if (table) {
    const blanks = isDocument(step) ? blankCells(table) : 0
    return blanks ? `${count(blanks, 'figure')} to fill in` : triangleShaped(table) ? readingOf(table).detail : `${count(table.rows.length, 'row')} · ${count(table.columns.length, 'column')}`
  }
  if (step.ref === CSV_DATA) return 'The file was lost'
  if (step.kind === 'workflow') {
    if (!run?.inner) return run?.error ?? null
    const stuck = innerErrors(run)
    return stuck ? `${count(stuck, 'step needs', 'steps need')} a value` : count(run.inner.workflow.steps.length, 'step')
  }
  return step.note?.trim() || null
}

/**
 * **The steps** (docs/workflows-redesign.md §6): a numbered list in the order
 * they run, on one line down the left. A closed row is the step's name, what it
 * uses and its result under the result's own label; a result that rests on a
 * number the reader hasn't set is grey. The steps the open one uses are filled
 * on the line, and the line between them is lit.
 *
 * On a phone the open step is drawn in its place in the list (`children`); on a
 * wide screen it is beside the list, and its row here is outlined.
 */
export function WorkflowSteps({ workflow, runs, todo, grey, held, openId, wide, colour = false, onSelect, children }: {
  workflow: Workflow
  runs: ReadonlyMap<string, StepRun>
  todo: readonly ToDo[]
  /** Steps whose result rests on a default or a missing number (`restsOnDefault`). */
  grey: ReadonlySet<string>
  /** The steps with no result to show, each with the steps it waits on (`heldIn`). */
  held: ReadonlyMap<string, string[]>
  openId: string | null
  wide: boolean
  /** Each step wears its practice area's icon and colour. Off on a tool's page. */
  colour?: boolean
  onSelect: (id: string) => void
  /** The open step's card, drawn in the list on a phone. */
  children?: ReactNode
}) {
  const order = runOrder(workflow)
  const openAt = order.findIndex(s => s.id === openId)
  const used = new Set(openAt >= 0 ? uses(order[openAt]) : [])
  const litFrom = order.findIndex(s => used.has(s.id))
  const lit = (i: number) => litFrom >= 0 && i >= litFrom && i < openAt
  return (
    <ol data-testid="workflow-steps">
      {order.map((step, i) => {
        const open = step.id === openId
        const run = runs.get(step.id)
        const last = i === order.length - 1
        const inline = open && !wide
        const line = !last && <span className={cn('absolute left-[14px] w-0.5', inline ? (i === 0 ? 'top-10' : 'top-0') : 'top-[2.75rem]', 'bottom-[-0.75rem]', lit(i) ? 'bg-foreground' : 'bg-border')} aria-hidden data-lit={lit(i) || undefined} />
        if (inline) {
          return (
            <li key={step.id} className="relative scroll-mt-20 py-2" data-step-row={step.id}>
              {line}
              <div className="relative rounded-[22px] border-[1.5px] border-foreground bg-ground">{children}</div>
            </li>
          )
        }
        return (
          <li key={step.id} className="relative scroll-mt-20" data-step-row={step.id}>
            {line}
            <StepRow
              step={step}
              number={i + 1}
              filled={used.has(step.id)}
              colour={colour}
              open={open}
              quiet={!wide && openAt >= 0}
              line={rowLine(workflow, step, run)}
              value={held.has(step.id) ? null : valueOf(step, runs)}
              waiting={held.has(step.id) && !markOf(todo, step.id) ? waitingOn(workflow, held.get(step.id)!) : null}
              mark={markOf(todo, step.id)}
              grey={grey.has(step.id)}
              onSelect={() => onSelect(step.id)}
            />
          </li>
        )
      })}
    </ol>
  )
}

function markOf(todo: readonly ToDo[], id: string): 'missing' | 'default' | null {
  const own = todo.filter(t => t.step === id)
  return own.some(t => t.status === 'missing') ? 'missing' : own.length ? 'default' : null
}

/** A step's place in the order, filled for one the open step uses. */
export function StepNumber({ n, filled = false }: { n: number; filled?: boolean }) {
  return (
    <span
      className={cn(
        'relative z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground text-[14px] font-bold tabular-nums',
        filled ? 'bg-foreground text-ground' : 'bg-ground',
      )}
      data-filled={filled || undefined}
    >
      {n}
    </span>
  )
}

function StepRow({ step, number, filled, colour, open, quiet, line, value, waiting, mark, grey, onSelect }: {
  step: WorkflowStep
  number: number
  filled: boolean
  colour: boolean
  open: boolean
  /** Another step is open on a phone: this row keeps to its name and result. */
  quiet: boolean
  line: string | null
  value: RowValue | null
  /** Its result is held for a step above: "Waiting on Chain Ladder", in place of what it uses. */
  waiting: string | null
  mark: 'missing' | 'default' | null
  grey: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={open ? 'step' : undefined}
      aria-expanded={open}
      data-workflow-step={step.id}
      data-kind={isDocument(step) ? 'source' : step.kind}
      aria-label={`Step ${number}, ${kindLabel(step)}: ${stepName(step)}${value ? `, ${value.label ? `${value.label} ` : ''}${value.text}` : ''}${mark ? `, ${mark === 'missing' ? 'Missing' : 'Default'}` : ''}${waiting ? `, ${waiting}` : ''}`}
      className="group flex w-full items-start gap-3 rounded-[18px] py-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="pt-2"><StepNumber n={number} filled={filled} /></span>
      <span className={cn('flex min-h-[3.25rem] min-w-0 flex-1 items-start gap-3 rounded-[14px] border-[1.5px] px-2.5 py-2 transition-colors', open ? 'border-foreground' : 'border-transparent group-hover:border-border')}>
        {colour && <StepTile step={step} className="mt-0.5" />}
        <span className="min-w-0 flex-1">
          <span className="block text-[16px] font-semibold leading-snug [overflow-wrap:anywhere]" data-testid="workflow-step-name">{stepName(step)}</span>
          {waiting ? <span className="line-clamp-2 block text-[14px] leading-snug" data-testid="workflow-step-waiting">{waiting}</span>
            : !quiet && line && <span className="line-clamp-2 block text-[14px] leading-snug" data-testid="workflow-step-line">{line}</span>}
        </span>
        <span className="flex max-w-[48%] shrink-0 flex-col items-end gap-1 text-right">
          {value && (
            <span className={cn('block', grey && 'text-muted-foreground')} data-testid="workflow-step-value" data-grey={grey || undefined}>
              {value.label && <span className="block text-[13px] leading-tight">{value.label}</span>}
              <span className="line-clamp-3 block text-[16px] font-bold leading-snug tabular-nums">{value.text}</span>
            </span>
          )}
          {mark && <InputMark status={mark} />}
        </span>
      </span>
    </button>
  )
}

/** Past this many steps with something to do, the list waits to be opened. */
const OPEN_UP_TO = 2

/**
 * **Still to do**: the inputs with nothing in them, then the numbers that are
 * still the tool's own, each step a button that opens it on the first of them.
 */
export function StillToDo({ workflow, runs, todo, strict, onOpen }: {
  workflow: Workflow
  runs: ReadonlyMap<string, StepRun>
  todo: readonly ToDo[]
  /** A strict run: the results that rest on these aren't shown. */
  strict?: boolean
  onOpen: (step: string, input: string) => void
}) {
  const steps = new Set(todo.map(t => t.step)).size
  const [chosen, setChosen] = useState<boolean | null>(null)
  if (!todo.length) return null
  const open = chosen ?? steps <= OPEN_UP_TO
  const missing = todo.filter(t => t.status === 'missing')
  const defaults = todo.filter(t => t.status === 'default')
  const counted = [missing.length ? `${missing.length} missing` : null, defaults.length ? count(defaults.length, 'default number') : null].filter(Boolean).join(', ')
  const Chevron = open ? ChevronUp : ChevronDown
  return (
    <section className="rounded-[18px] border-[1.5px] border-dashed border-foreground" aria-label="Still to do" data-testid="workflow-todo">
      <button type="button" onClick={() => setChosen(!open)} aria-expanded={open} className="flex min-h-12 w-full items-center gap-3 px-4 py-2 text-left" data-testid="workflow-todo-toggle">
        <span className="min-w-0 flex-1 text-[16px] font-bold">Still to do</span>
        <span className="text-[15px]" data-testid="workflow-todo-count">{counted}</span>
        <Chevron className="h-4 w-4 shrink-0" aria-hidden />
      </button>
      {open && (
        <div className="space-y-3 px-4 pb-3">
          {strict && <p className="text-[15px]" data-testid="workflow-todo-strict">Strict run is on, so a result that rests on one of these isn’t shown.</p>}
          {([['Missing', missing], ['Default numbers', defaults]] as const).map(([title, list]) => list.length > 0 && (
            <div key={title}>
              <h3 className="text-[15px] font-bold">{title}</h3>
              <ul>
                {runOrder(workflow).filter(s => list.some(t => t.step === s.id)).map(s => {
                  const own = list.filter(t => t.step === s.id)
                  return (
                    <li key={s.id}>
                      <button type="button" onClick={() => onOpen(s.id, own[0].input)} className="block min-h-9 w-full py-1 text-left text-[15px] hover:underline" data-testid="workflow-todo-item">
                        <span className="font-semibold">{stepName(s)}</span>: {listed(own.map(t => toDoLabel(workflow, runs, t)))}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
