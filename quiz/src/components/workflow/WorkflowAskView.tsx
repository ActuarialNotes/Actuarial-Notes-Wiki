// What a task and a judgment hold, open (docs/workflows.md, "Tasks and
// judgments"). The rules are `lib/workflowAsk.ts`; these only draw them.

import { useState, type ReactNode } from 'react'
import { Circle, Plus, X } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import {
  TASK_COLUMNS,
  answerTask,
  approve,
  askToDo,
  basis,
  nextOptionId,
  optionNumber,
  toggleSeen,
  withoutOptions,
  type Judgment,
  type JudgmentOption,
  type Task,
  type TaskForm,
} from '@/lib/workflowAsk'
import { runOrder, stepName, upstream, uses, valueOf, waitingOn, type StepRun, type Workflow, type WorkflowStep } from '@/lib/workflow'
import type { CsvTable } from '@/lib/workflowCsv'
import { shownValue } from '@/lib/toolTemplate'
import { cn } from '@/lib/utils'
import { TableGrid, fieldLabel, secondaryButton, textArea } from './WorkflowPanels'
import type { StepPatch } from './WorkflowStepView'

type Runs = ReadonlyMap<string, StepRun>

interface AskProps {
  workflow: Workflow
  step: WorkflowStep
  runs: Runs
  /** On a strict run, the steps with no result to show (`heldIn`). */
  held: ReadonlyMap<string, string[]>
  onUpdate: (patch: StepPatch) => void
}

function Field({ label, field, children }: { label: string; field: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5" data-field={field}>
      <span className={fieldLabel}>{label}</span>
      {children}
    </label>
  )
}

function NameField({ step, placeholder, onUpdate }: { step: WorkflowStep; placeholder: string; onUpdate: AskProps['onUpdate'] }) {
  return (
    <Field label="Name" field="name">
      <input value={step.label ?? ''} onChange={e => onUpdate({ label: e.target.value })} placeholder={placeholder} className={textArea} data-testid="workflow-ask-name" />
    </Field>
  )
}

const tick = (on: boolean) => (on ? <CheckMark className="h-6 w-6 shrink-0" /> : <Circle className="h-6 w-6 shrink-0" strokeWidth={1.5} aria-hidden />)

/** The steps this one may use, each with its result now. One that rests on this step isn't offered: it would close a loop. */
function UsesPicker({ workflow, step, runs, held, onUpdate }: AskProps) {
  const steps = runOrder(workflow).filter(s => s.id !== step.id && !upstream(workflow, s.id).has(step.id))
  if (!steps.length) return null
  return (
    <fieldset className="space-y-1.5">
      <legend className={fieldLabel}>Can use</legend>
      <ul className="divide-y divide-border border-y border-border">
        {steps.map(s => {
          const on = !!step.sees?.includes(s.id)
          const value = held.has(s.id) ? null : valueOf(s, runs)
          return (
            <li key={s.id}>
              <button type="button" role="checkbox" aria-checked={on} onClick={() => onUpdate(toggleSeen(step, s.id))} className="flex min-h-12 w-full items-center gap-3 py-1.5 text-left text-[16px] hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" data-testid="workflow-ask-uses" data-ref={s.id}>
                {tick(on)}
                <span className="min-w-0 flex-1 font-semibold [overflow-wrap:anywhere]">{stepName(s)}</span>
                {value && (
                  <span className="max-w-[48%] shrink-0 text-right">
                    {value.label && <span className="block text-[13px] leading-tight">{value.label}</span>}
                    <span className="block tabular-nums">{value.text}</span>
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </fieldset>
  )
}

const FORMS: { form: TaskForm; label: string }[] = [
  { form: 'words', label: 'Words' },
  { form: 'number', label: 'A number' },
  { form: 'table', label: 'A table' },
]

/** **A task**: what to do, what it may use, the form the answer takes, and the answer. */
export function TaskView({ workflow, step, task, runs, held, onUpdate }: AskProps & { task: Task }) {
  // Kept as typed, so a comma can be followed by a column not written yet.
  const [columns, setColumns] = useState(() => (step.csv?.columns ?? TASK_COLUMNS).join(', '))
  const changed = askToDo(workflow, step, runs).includes('recheck')
  const answer = (edit: { answer?: string; csv?: CsvTable }) => onUpdate(answerTask(workflow, step, edit, runs))
  const setForm = (form: TaskForm) => onUpdate({
    task: { ...task, form },
    ...(form === 'table' && !step.csv ? { csv: { name: 'Answer', columns: [...TASK_COLUMNS], rows: [TASK_COLUMNS.map(() => '')] } } : {}),
  })
  const typeColumns = (text: string) => {
    setColumns(text)
    const names = text.split(',').map(c => c.trim()).filter(Boolean)
    // Cells stay under their place, so renaming a column keeps what is in it.
    if (names.length && step.csv) onUpdate({ csv: { ...step.csv, columns: names, rows: step.csv.rows.map(r => names.map((_, j) => r[j] ?? '')) } })
  }
  return (
    <div className="space-y-5" data-testid="workflow-task">
      <NameField step={step} placeholder="Task" onUpdate={onUpdate} />
      <Field label="What to do" field="instructions">
        <textarea value={task.instructions} onChange={e => onUpdate({ task: { ...task, instructions: e.target.value } })} rows={3} placeholder="Find any rule changes that affect these figures." className={textArea} data-testid="workflow-task-instructions" />
      </Field>
      <UsesPicker workflow={workflow} step={step} runs={runs} held={held} onUpdate={onUpdate} />
      <fieldset className="space-y-2">
        <legend className={fieldLabel}>Answer as</legend>
        <div className="flex flex-wrap gap-2">
          {FORMS.map(({ form, label }) => (
            <button key={form} type="button" role="radio" aria-checked={task.form === form} onClick={() => setForm(form)} className={cn(secondaryButton, task.form === form && 'bg-pick text-pick-foreground hover:bg-pick')} data-testid={`workflow-task-form-${form}`}>{label}</button>
          ))}
        </div>
        {task.form === 'table' && (
          <Field label="Columns" field="columns">
            <input value={columns} onChange={e => typeColumns(e.target.value)} className={textArea} data-testid="workflow-task-columns" />
          </Field>
        )}
      </fieldset>
      {task.form === 'table' ? step.csv && (
        <div className="space-y-2" data-field="answer">
          <p className={fieldLabel}>Answer</p>
          <TableGrid table={step.csv} onChange={csv => answer({ csv })} />
          <button type="button" onClick={() => answer({ csv: { ...step.csv!, rows: [...step.csv!.rows, step.csv!.columns.map(() => '')] } })} className={secondaryButton} data-testid="workflow-task-add-row">
            <Plus className="h-4 w-4" aria-hidden />
            Add a row
          </button>
        </div>
      ) : (
        <Field label="Answer" field="answer">
          {task.form === 'number'
            ? <input value={task.answer ?? ''} onChange={e => answer({ answer: e.target.value })} inputMode="decimal" className={cn(textArea, 'tabular-nums')} data-testid="workflow-task-answer" />
            : <textarea value={task.answer ?? ''} onChange={e => answer({ answer: e.target.value })} rows={5} className={textArea} data-testid="workflow-task-answer" />}
        </Field>
      )}
      {changed && (
        <div className="space-y-2" data-field="recheck" data-testid="workflow-task-changed">
          <p className="text-[15px]">The question or a step it uses has changed since this was answered.</p>
          <button type="button" onClick={() => onUpdate({ task: { ...task, on: basis(workflow, step, runs) } })} className={secondaryButton} data-testid="workflow-task-keep">Keep this answer</button>
        </div>
      )}
    </div>
  )
}

const approvedOn = (at: number) => new Date(at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

/** **A judgment**: the question, the options with the one chosen, why, and the approval. */
export function JudgmentView({ workflow, step, judgment, runs, held, onUpdate }: AskProps & { judgment: Judgment }) {
  // A strict run shows no figure from a step with something still to do, so there is nothing yet to approve.
  const waits = [...new Set(uses(step).flatMap(id => held.get(id) ?? []))]
  // The name on the last approval here, so it is typed once a workflow.
  const [by, setBy] = useState(() => judgment.approved?.by ?? workflow.steps.flatMap(s => s.judgment?.approved ?? []).sort((a, b) => b.at - a.at)[0]?.by ?? '')
  const todo = askToDo(workflow, step, runs)
  const set = (patch: Partial<Judgment>) => onUpdate({ judgment: { ...judgment, ...patch } })
  const setOption = (id: string, patch: Partial<JudgmentOption>) => set({ options: judgment.options.map(o => (o.id === id ? { ...o, ...patch } : o)) })
  // A step it uses can stand as an option, its number read live rather than copied.
  const offered = (step.sees ?? []).flatMap(id => {
    const s = workflow.steps.find(x => x.id === id)
    return s && !judgment.options.some(o => o.from === id) && optionNumber({ id: '', label: '', from: id }, runs) ? [s] : []
  })
  const addStepOption = (s: WorkflowStep) => {
    // It takes the place of the first option still blank.
    const at = judgment.options.findIndex(o => !o.label.trim() && !o.value?.trim() && !o.from)
    const option = { id: at < 0 ? nextOptionId(judgment.options) : judgment.options[at].id, label: stepName(s), from: s.id }
    set({ options: at < 0 ? [...judgment.options, option] : judgment.options.map((o, i) => (i === at ? option : o)) })
  }
  const { approved } = judgment
  const stands = !todo.length
  return (
    <div className="space-y-5" data-testid="workflow-judgment">
      <NameField step={step} placeholder="Judgment" onUpdate={onUpdate} />
      <Field label="Question" field="question">
        <textarea value={judgment.question} onChange={e => set({ question: e.target.value })} rows={2} placeholder="Which estimate do we use?" className={textArea} data-testid="workflow-judgment-question" />
      </Field>
      <UsesPicker workflow={workflow} step={step} runs={runs} held={held} onUpdate={onUpdate} />
      <fieldset className="space-y-2" data-field="options">
        <legend className={fieldLabel}>Options</legend>
        <ul className="space-y-2" data-field="choice">
          {judgment.options.map((o, i) => {
            const name = o.label.trim() || `option ${i + 1}`
            const live = o.from && !held.has(o.from) ? optionNumber(o, runs) : undefined
            const on = judgment.choice === o.id
            return (
              <li key={o.id} className="flex items-center gap-0.5" data-testid="workflow-judgment-option">
                <button type="button" role="radio" aria-checked={on} aria-label={`Choose ${name}`} disabled={!o.label.trim()} onClick={() => set({ choice: o.id })} className="flex h-11 w-8 shrink-0 items-center disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" data-testid="workflow-judgment-choose">{tick(on)}</button>
                <input value={o.label} onChange={e => setOption(o.id, { label: e.target.value })} placeholder={`Option ${i + 1}`} aria-label={`Option ${i + 1}`} className={cn(textArea, 'min-w-0 flex-1 px-2')} data-testid="workflow-judgment-label" />
                {o.from ? (
                  <span className="min-w-16 shrink-0 pl-1 text-right text-[15px] font-semibold tabular-nums" data-testid="workflow-judgment-live">{live && 'value' in live ? shownValue(live.value, live.unit) : '—'}</span>
                ) : (
                  <input value={o.value ?? ''} onChange={e => setOption(o.id, { value: e.target.value })} inputMode="decimal" placeholder="Number" aria-label={`Number for ${name}`} className={cn(textArea, 'w-24 shrink-0 px-2 text-right tabular-nums')} data-testid="workflow-judgment-value" />
                )}
                <button type="button" onClick={() => onUpdate({ judgment: withoutOptions(judgment, x => x.id === o.id) })} aria-label={`Remove ${name}`} className="flex h-11 w-9 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5">
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </li>
            )
          })}
        </ul>
        <div className="flex flex-wrap gap-2">
          {offered.map(s => (
            <button key={s.id} type="button" onClick={() => addStepOption(s)} className={secondaryButton} data-testid="workflow-judgment-add-step">
              <Plus className="h-4 w-4 shrink-0" aria-hidden />
              Add {stepName(s)}
            </button>
          ))}
          <button type="button" onClick={() => set({ options: [...judgment.options, { id: nextOptionId(judgment.options), label: '' }] })} className={secondaryButton} data-testid="workflow-judgment-add-option">
            <Plus className="h-4 w-4 shrink-0" aria-hidden />
            Add an option
          </button>
        </div>
      </fieldset>
      <Field label="Reason" field="reason">
        <textarea value={judgment.reason ?? ''} onChange={e => set({ reason: e.target.value })} rows={3} placeholder="Why this one, and not the others." className={textArea} data-testid="workflow-judgment-reason" />
      </Field>
      <div className="space-y-2.5" data-field="approval" data-testid="workflow-judgment-approval">
        {approved && (
          <p className="text-[15px]" data-testid="workflow-judgment-approved">
            <span className="font-semibold">Approved by {approved.by} on {approvedOn(approved.at)}.</span>
            {!stands && ' It has changed since, so approve it again.'}
          </p>
        )}
        {stands ? (
          <button type="button" onClick={() => set({ approved: undefined })} className={secondaryButton} data-testid="workflow-judgment-withdraw">Take back the approval</button>
        ) : (
          <>
            <label className="block space-y-1.5">
              <span className={fieldLabel}>Approved by</span>
              <input value={by} onChange={e => setBy(e.target.value)} placeholder="Your name" autoComplete="name" className={textArea} data-testid="workflow-judgment-by" />
            </label>
            {waits.length > 0 && <p className="text-[15px]" data-testid="workflow-judgment-waiting">{waitingOn(workflow, waits)}.</p>}
            <Button size="main" disabled={!by.trim() || waits.length > 0 || todo.some(t => t !== 'approval')} onClick={() => onUpdate({ judgment: approve(workflow, step, by, runs, Date.now()) })} data-testid="workflow-judgment-approve">Approve</Button>
          </>
        )}
      </div>
    </div>
  )
}
