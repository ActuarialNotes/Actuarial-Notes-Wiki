// The popups an input is connected through (docs/workflows-redesign.md, Phase
// 3): what a new step filled in, where an input comes from, and what deleting
// a step leaves its dependents with.

import { useRef, type ReactNode } from 'react'
import { Circle } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import { INK_MENU_HEADING, INK_MENU_VALUE, inkMenuItem } from '@/components/ui/ink'
import { Popup } from '@/components/ui/Popup'
import { listed } from '@/lib/toolTemplate'
import { linkStep, stepName, stepStatus, stepTool, toDoLabel, filledFrom, type StepRun, type Workflow, type WorkflowResolver } from '@/lib/workflow'
import { filledBy, inputChoices, inputNames, type InputChoices } from '@/lib/workflowConnect'
import { inputKey } from '@/lib/workflowSources'
import { PopupHead } from './WorkflowPanels'

const nameIn = (wf: Workflow, id: string) => {
  const s = wf.steps.find(x => x.id === id)
  return s ? stepName(s) : ''
}

/** What an input is called on one of a workflow's steps, a sub-workflow's by the step inside it. */
function labelOf(wf: Workflow, runs: ReadonlyMap<string, StepRun>, id: string, key: string): string {
  const step = wf.steps.find(s => s.id === id)
  const spec = step && stepTool(step)
  return spec ? listed(inputNames(spec, key, step.links?.[key])) : toDoLabel(wf, runs, { step: id, input: key })
}

function Line({ title, detail, end, onClick, testId, data }: { title: string; detail?: string; end?: ReactNode; onClick?: () => void; testId?: string; data?: string }) {
  const body = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block [overflow-wrap:anywhere]">{title}</span>
        {detail && <span className="block text-[15px] font-normal leading-snug">{detail}</span>}
      </span>
      {end}
    </>
  )
  return onClick
    ? <button type="button" onClick={onClick} className={inkMenuItem()} data-testid={testId} data-ref={data}>{body}</button>
    : <div className="flex min-h-14 w-full items-center gap-3 px-4 py-2.5 text-[16px] font-semibold" data-testid={testId} data-ref={data}>{body}</div>
}

const LIST = '-mx-3 divide-y divide-border'

/**
 * **What a new step filled in**: each input and the step it takes its value
 * from, with Change, and Undo, which takes off exactly these links. One added
 * to fill another step's input says so too.
 */
export function FilledInSheet({ workflow, runs, step, keys, into, onChange, onUndo, onClose }: {
  workflow: Workflow
  runs: ReadonlyMap<string, StepRun>
  step: string
  keys: readonly string[]
  /** The input it was added for. */
  into?: { step: string; key: string }
  onChange: (key: string) => void
  onUndo: () => void
  onClose: () => void
}) {
  const at = workflow.steps.find(s => s.id === step)
  if (!at) return null
  const title = keys.length ? `${stepName(at)} filled in ${keys.length} ${keys.length === 1 ? 'input' : 'inputs'}` : `${stepName(at)} added`
  return (
    <Popup onClose={onClose} label={title}>
      <PopupHead title={title} onClose={onClose} />
      {keys.length > 0 && (
        <div className={LIST} data-testid="workflow-filled">
          {keys.map(key => (
            <Line
              key={key}
              title={labelOf(workflow, runs, step, key)}
              detail={`from ${nameIn(workflow, linkStep(at.links?.[key] ?? { from: '' }))}`}
              end={stepTool(at) && <span className={INK_MENU_VALUE}>Change</span>}
              // An input inside a sub-workflow is changed by opening that workflow.
              onClick={stepTool(at) ? () => onChange(key) : undefined}
              testId="workflow-filled-input"
              data={key}
            />
          ))}
        </div>
      )}
      {into && <p className="text-[16px]" data-testid="workflow-filled-into">{nameIn(workflow, into.step)} now takes {labelOf(workflow, runs, into.step, into.key)} from it.</p>}
      <div className="flex flex-col gap-2.5">
        <Button size="main" onClick={onClose} data-testid="workflow-filled-done">Done</Button>
        {keys.length > 0 && <Button variant="edge" onClick={onUndo} data-testid="workflow-filled-undo">Undo</Button>}
      </div>
    </Popup>
  )
}

/**
 * **Where an input comes from**: a step already here, one to add for it, or no
 * step at all. The one it has now is ticked.
 */
export function SourceSheet({ workflow, run, step: id, input, resolve, here: hereTitle = 'In this workflow', onStep, onAdd, onCsv, onType, onDefault, onClose }: {
  workflow: Workflow
  run: StepRun | undefined
  step: string
  input: string
  resolve?: WorkflowResolver
  /** What the steps already there are listed under; a tool's page isn't called a workflow. */
  here?: string
  onStep: (from: InputChoices['here'][number]) => void
  onAdd: (choice: InputChoices['add'][number]) => void
  onCsv: (file: File) => void
  onType: () => void
  onDefault: () => void
  onClose: () => void
}) {
  const fileRef = useRef<HTMLInputElement>(null)
  const step = workflow.steps.find(s => s.id === id)
  const spec = step && stepTool(step)
  const field = spec?.fields.find(f => f.key === inputKey(input).field)
  if (!step || !spec || !field) return null
  const names = inputNames(spec, input)
  const title = `Where ${names.length > 1 ? 'do' : 'does'} ${listed(names)} come from?`
  const { here, add, csv } = inputChoices(workflow, id, input, resolve)
  const from = filledBy(step, input)
  const status = stepStatus(step, run)
  const held = from ? null : status[input] ?? (Object.entries(status).some(([k, s]) => k.startsWith(`${input}.`) && s === 'yours') ? 'yours' : 'default')
  const tick = (on: boolean) => (on ? <CheckMark className="h-6 w-6 shrink-0 text-foreground" label="Now" /> : <Circle className="h-6 w-6 shrink-0" strokeWidth={1.5} aria-hidden />)
  const one = field.kind === 'number' || field.kind === 'date'
  return (
    <Popup onClose={onClose} label={title}>
      <PopupHead title={title} onClose={onClose} />
      <div className={LIST} data-testid="workflow-source">
        {here.length > 0 && (
          <>
            <h3 className={INK_MENU_HEADING}>{hereTitle}</h3>
            {here.map(h => (
              <Line key={h.step} title={nameIn(workflow, h.step)} detail={h.via === 'table' ? 'Choose which of its columns' : h.how} end={tick(from === h.step)} onClick={() => onStep(h)} testId="workflow-source-step" data={h.step} />
            ))}
          </>
        )}
        {(add.length > 0 || csv) && (
          <>
            <h3 className={INK_MENU_HEADING}>Add a step for it</h3>
            {add.map(a => <Line key={a.tool.id} title={a.tool.name} detail={a.how} onClick={() => onAdd(a)} testId="workflow-source-add" data={a.tool.id} />)}
            {csv && <Line title="Upload a CSV" detail="A table of your own" onClick={() => fileRef.current?.click()} testId="workflow-source-csv" />}
          </>
        )}
        <h3 className={INK_MENU_HEADING}>Without a step</h3>
        <Line
          title={field.kind === 'choice' ? 'Choose it yourself' : `Type ${one ? 'it' : 'them'} in`}
          detail={from ? `Starts from the ${one ? 'number' : field.kind === 'choice' ? 'choice' : 'numbers'} there now` : undefined}
          end={tick(held === 'yours')}
          onClick={onType}
          testId="workflow-source-type"
        />
        <Line title={`The tool’s default ${one ? 'number' : field.kind === 'choice' ? 'choice' : 'numbers'}`} end={tick(held === 'default')} onClick={onDefault} testId="workflow-source-default" />
      </div>
      <input
        ref={fileRef}
        type="file"
        accept=".csv,.tsv,.txt,text/csv,text/plain"
        className="hidden"
        onChange={e => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (file) onCsv(file)
        }}
        data-testid="workflow-source-csv-input"
      />
    </Popup>
  )
}

/** **Deleting a step others use**: which they are, and what is left in their inputs. */
export function DeleteStepPopup({ workflow, step, onDelete, onClose }: {
  workflow: Workflow
  step: string
  onDelete: (keep: boolean) => void
  onClose: () => void
}) {
  const users = filledFrom(workflow, step).flatMap(id => workflow.steps.find(s => s.id === id) ?? [])
  const title = `Delete ${nameIn(workflow, step)}?`
  return (
    <Popup onClose={onClose} label={title}>
      <PopupHead title={title} onClose={onClose} />
      <p className="text-[16px]" data-testid="workflow-delete-users">{listed(users.map(stepName))} {users.length === 1 ? 'uses' : 'use'} its numbers.</p>
      <div className="flex flex-col gap-2.5">
        {/* A sub-workflow has nowhere of its own to keep a number taken into it. */}
        {users.every(s => stepTool(s)) && <Button size="main" onClick={() => onDelete(true)} data-sound="discard" data-testid="workflow-delete-keep">Delete and keep the numbers</Button>}
        <Button variant="edge" onClick={() => onDelete(false)} data-sound="discard" data-testid="workflow-delete-default">Delete and go back to defaults</Button>
      </div>
    </Popup>
  )
}
