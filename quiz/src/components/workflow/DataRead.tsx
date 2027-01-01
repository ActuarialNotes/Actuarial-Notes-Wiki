import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, ListPlus } from 'lucide-react'
import { INK_MENU_ICON } from '@/components/ui/ink'
import { Button } from '@/components/ui/button'
import { Popup, PopupFoot } from '@/components/ui/Popup'
import { listed } from '@/lib/toolTemplate'
import type { ToolSpec } from '@/lib/tools'
import { cn } from '@/lib/utils'
import { triangleShaped, type ClaimsBasis, type CsvTable } from '@/lib/workflowCsv'
import { goalsFor } from '@/lib/workflowGoals'
import { answer, claimsSaid, fall, notesOf, questionsFor, readingOf, unanswered, undoNote, whyNoTriangle, type Question } from '@/lib/workflowRead'
import { PERIODS } from '@/lib/triangleAges'
import { ToolTile } from './AreaTile'
import { WORK_OUT } from './WorkflowAddMenu'
import { PopupHead } from './WorkflowPanels'

/**
 * **What a file was read as** (docs/workflows.md, "Your data, as a CSV"): the
 * reading in words, a picture of it, what was left out with the way to put it
 * back, and a question for anything the file doesn't settle. The same parts are
 * drawn on the page of an empty workflow (`DataStart`), over a workflow being
 * added to (`DataCheck`) and in the file's own step (`CsvView`).
 */

// ─── The parts ───────────────────────────────────────────────────────────────

interface Option { value: string; label: string }

/** One question about a file, its answers side by side. Nothing is chosen until the reader or the file says. */
function Ask({ question, title, detail, options, value, onChoose }: { question: Question; title: string; detail?: string; options: readonly Option[]; value?: string; onChoose: (value: string) => void }) {
  const id = `data-ask-${question}`
  return (
    <div className="space-y-2" data-testid="data-ask" data-question={question} data-answered={value !== undefined || undefined}>
      <p id={id} className="text-[15px] font-bold">{title}</p>
      {detail && <p className="text-[15px]">{detail}</p>}
      <div role="group" aria-labelledby={id} className="flex flex-wrap gap-2">
        {options.map(o => (
          <button
            key={o.value}
            type="button"
            aria-pressed={o.value === value}
            onClick={() => onChoose(o.value)}
            className={cn(
              'min-h-11 rounded-full border-[1.5px] border-foreground px-4 py-1.5 text-[15px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground',
              o.value === value ? 'bg-foreground text-ground' : 'hover:bg-foreground/10',
            )}
            data-testid="data-answer"
            data-value={o.value}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

/** Everything a file leaves open, each with its answer so far. */
export function DataQuestions({ table, onChange }: { table: CsvTable; onChange: (table: CsvTable) => void }) {
  const said = claimsSaid(table)
  const falls = fall(table)
  const asks = questionsFor(table)
  if (!asks.length) return null
  return (
    <div className="space-y-5">
      {asks.map(q => {
        if (q === 'amount') {
          const list = table.list!
          return <Ask key={q} question={q} title="Which column holds the claims?" options={list.amounts.map(j => ({ value: String(j), label: list.columns[j] }))} value={list.amount === undefined ? undefined : String(list.amount)} onChoose={v => onChange(answer(table, { amount: Number(v) }))} />
        }
        if (q === 'period') {
          return <Ask key={q} question={q} title="How long is each development period?" detail={`The headers count the periods (${table.columns.slice(1, 4).join(', ')}) and don’t say how long one is.`} options={PERIODS.map(p => ({ value: String(p.months), label: p.label }))} value={table.period ? String(table.period) : undefined} onChoose={v => onChange(answer(table, { period: Number(v) }))} />
        }
        if (q === 'running') {
          return <Ask key={q} question={q} title="Does each amount include the ones before it?" detail={`${falls!.origin} goes down from ${falls!.from} to ${falls!.to}.`} options={[{ value: 'running', label: 'Yes, they’re running totals' }, { value: 'each', label: 'No, add them up' }]} value={table.amounts && (table.amounts === 'running' ? 'running' : 'each')} onChoose={v => onChange(answer(table, { running: v === 'running' }))} />
        }
        return <Ask key={q} question={q} title="Are these claims paid or reported?" detail={said && table.claims === said ? `The file says ${said}.` : undefined} options={[{ value: 'paid', label: 'Paid' }, { value: 'reported', label: 'Reported' }, { value: 'other', label: 'Neither' }]} value={table.claims} onChoose={v => onChange(answer(table, { claims: v as ClaimsBasis }))} />
      })}
    </div>
  )
}

/** What was left out of a file or changed in it, each with the way to undo it. */
export function DataNotes({ table, onChange }: { table: CsvTable; onChange: (table: CsvTable) => void }) {
  return (
    <>
      {notesOf(table).map(note => (
        <p key={note.kind} className="text-[15px]" data-testid="workflow-csv-left" data-kind={note.kind}>
          {note.text}{' '}
          <button type="button" onClick={() => onChange(undoNote(table, note.kind))} className="min-h-8 font-semibold underline underline-offset-4" data-testid="workflow-csv-put-back">{note.undo}</button>
        </p>
      ))}
    </>
  )
}

const PICTURE_ROWS = 5

/** The first rows of what was read, as it was read. */
function DataPicture({ table }: { table: CsvTable }) {
  const more = table.rows.length - PICTURE_ROWS
  const triangle = triangleShaped(table)
  return (
    <div className="overflow-x-auto rounded-[14px] border border-border" tabIndex={0} role="group" aria-label={table.name} data-testid="data-picture">
      <table className="w-full border-collapse text-[14px] tabular-nums">
        <thead>
          <tr className="border-b border-border">
            {table.columns.map((c, j) => <th key={j} scope="col" className={cn('whitespace-nowrap px-2.5 py-1.5 font-semibold', j > 0 && triangle ? 'text-right' : 'text-left')}>{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {table.rows.slice(0, PICTURE_ROWS).map((r, i) => (
            <tr key={i} className="border-b border-border last:border-0">
              {r.map((c, j) => <td key={j} className={cn('whitespace-nowrap px-2.5 py-1.5', j > 0 && triangle ? 'text-right' : 'text-left', j === 0 && 'font-semibold')}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {more > 0 && <p className="border-t border-border px-2.5 py-1.5 text-[14px]">and {more} more {more === 1 ? 'row' : 'rows'}</p>}
    </div>
  )
}

function DataReading({ table, onChange }: { table: CsvTable; onChange: (table: CsvTable) => void }) {
  const reading = readingOf(table)
  const why = whyNoTriangle(table)
  return (
    <div className="space-y-4">
      <div data-testid="data-reading">
        <p className="text-[17px] font-bold">{reading.title}</p>
        <p className="text-[15px]">{reading.detail}</p>
      </div>
      <DataPicture table={table} />
      {why && <p className="text-[15px]" data-testid="data-why">{why}</p>}
      <DataNotes table={table} onChange={onChange} />
      <DataQuestions table={table} onChange={onChange} />
    </div>
  )
}

/** The button that goes on with a file, held until its questions are answered. */
function GoOn({ table, label, onClick }: { table: CsvTable; label: string; onClick: () => void }) {
  const left = unanswered(table).length
  return (
    <>
      {left > 0 && <p className="text-center text-[15px]" data-testid="data-left">{left === 1 ? 'Answer the question to go on.' : `Answer the ${left} questions to go on.`}</p>}
      <Button className="h-[52px] w-full rounded-full text-[17px] font-bold" disabled={left > 0} onClick={onClick} data-testid="data-go-on">{label}</Button>
    </>
  )
}

// ─── Over a workflow ─────────────────────────────────────────────────────────

/** A file checked before it joins the steps already there, or takes another's place. */
export function DataCheck({ table: read, action, onDone, onClose }: { table: CsvTable; action: string; onDone: (table: CsvTable) => void; onClose: () => void }) {
  const [table, setTable] = useState(read)
  return (
    <Popup onClose={onClose} label={`Check ${table.name}`}>
      <div className="space-y-4" data-testid="data-check">
        <PopupHead title={table.name} onClose={onClose} />
        <DataReading table={table} onChange={setTable} />
      </div>
      <PopupFoot><GoOn table={table} label={action} onClick={() => onDone(table)} /></PopupFoot>
    </Popup>
  )
}

// ─── An empty workflow ───────────────────────────────────────────────────────

function Stage({ title, back, onBack, children }: { title: string; back: string; onBack: () => void; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null)
  // Each stage is a new screen: it starts at the top, and is read out by its title.
  useEffect(() => {
    window.scrollTo({ top: 0 })
    heading.current?.focus({ preventScroll: true })
  }, [])
  return (
    <div className="w-full space-y-4 text-left">
      <button type="button" onClick={onBack} className="-ml-1.5 inline-flex min-h-11 items-center gap-1 rounded-full pr-3 text-[15px] font-semibold hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" data-testid="data-back">
        <ChevronLeft className="h-5 w-5" aria-hidden />
        {back}
      </button>
      <h2 ref={heading} tabIndex={-1} className="text-title font-bold outline-none [overflow-wrap:anywhere]">{title}</h2>
      {children}
    </div>
  )
}

/**
 * From a file to a workflow, in two screens: check what it was read as, then
 * choose what to work out. Nothing is added until the second is answered.
 */
export function DataStart({ table: read, colour, onBack, onDone }: {
  table: CsvTable
  colour?: boolean
  /** Back to choosing a file. */
  onBack: () => void
  /** The file as it was checked, with the calculations of the goal chosen; none to add only the file. */
  onDone: (table: CsvTable, tools: ToolSpec[]) => void
}) {
  const [table, setTable] = useState(read)
  const [checked, setChecked] = useState(false)
  if (!checked) {
    return (
      <Stage key="check" title={table.name} back="Another file" onBack={onBack}>
        <div className="space-y-4" data-testid="data-check">
          <DataReading table={table} onChange={setTable} />
          <GoOn table={table} label="Next" onClick={() => setChecked(true)} />
        </div>
      </Stage>
    )
  }
  const goals = goalsFor(table)
  return (
    <Stage key="goal" title={WORK_OUT} back={table.name} onBack={() => setChecked(false)}>
      <ul className="space-y-3" data-testid="data-goals">
        {goals.map(({ goal, tools }) => (
          <GoalRow key={goal.id} id={goal.id} title={goal.title} detail={`Adds ${listed(tools.map(t => t.name))}`} lead={colour ? <ToolTile tool={tools[tools.length - 1]} /> : null} onClick={() => onDone(table, tools)} />
        ))}
        <GoalRow id="own" title="Choose the steps yourself" detail={`Adds only ${table.name}`} lead={<span className={cn(INK_MENU_ICON, 'w-8 justify-center')}><ListPlus aria-hidden /></span>} onClick={() => onDone(table, [])} />
      </ul>
      {!triangleShaped(table) && !goals.some(g => g.goal.id === 'ultimate') && (
        <p className="text-[15px]" data-testid="data-needs">Ultimate claims needs a triangle: a row for each accident year, and a column for each age.</p>
      )}
    </Stage>
  )
}

function GoalRow({ id, title, detail, lead, onClick }: { id: string; title: string; detail: string; lead: ReactNode; onClick: () => void }) {
  return (
    <li>
      <button type="button" onClick={onClick} className="flex min-h-[72px] w-full items-center gap-3 rounded-[18px] border-[1.5px] border-foreground px-4 py-3 text-left hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" data-testid="data-goal" data-goal={id}>
        {lead}
        <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
          <span className="block text-[17px] font-bold">{title}</span>
          <span className="block text-[15px]">{detail}</span>
        </span>
        <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
      </button>
    </li>
  )
}
