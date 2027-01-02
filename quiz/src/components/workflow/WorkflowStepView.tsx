import { useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ChevronRight, ChevronUp, FileText, Trash2, X } from 'lucide-react'
import { LevelSquare } from '@/components/LevelSquare'
import { StepCard, type CardMethod, type CardPage, type StepConnect, type StepInputFrom } from '@/components/tools/StepCard'
import { useConceptPractice } from '@/hooks/usePractice'
import { questionCountLabel } from '@/lib/practiceLaunch'
import { conceptTarget, usePracticeOverlay } from '@/stores/practiceOverlay'
import type { ConceptLevels } from '@/hooks/useConceptLevels'
import { toolConcept } from '@/lib/toolExam'
import type { ToolInput } from '@/lib/tools'
import {
  CSV_DATA,
  CUSTOM_DATA,
  cardInput,
  isDocument,
  stepChanges,
  stepEdits,
  stepName,
  stepStatus,
  stepTable,
  stepTool,
  type StepRun,
  type Workflow,
  type WorkflowResolver,
  type WorkflowStep,
} from '@/lib/workflow'
import { canMove, connectKey, fillers, hasSources, inputChoices, type Filler } from '@/lib/workflowConnect'
import type { SourceResource } from '@/lib/coworkSources'
import { cn } from '@/lib/utils'
import { CsvView, SourceView, SubWorkflowView, TableTargets, fieldLabel, secondaryButton, textArea, type OpenSource } from './WorkflowPanels'
import type { DataFile } from './DataDrop'
import { JudgmentView, TaskView } from './WorkflowAskView'
import { StepNumber } from './WorkflowSteps'
import { StepTile, areaStyle } from './AreaTile'
import { FAMILY } from '@/lib/familyColor'
import { stepArea } from '@/lib/workflowLibrary'

/** What a step draws on a tool's page (`CardPage`): alone, it is the tool's own page. */
export type StepPage = CardPage

export type StepPatch = Partial<Pick<WorkflowStep, 'note' | 'input' | 'label' | 'data' | 'csv' | 'changed' | 'sees' | 'task' | 'judgment'>>

/**
 * **A step, open** (docs/workflows-redesign.md §6): its calculation as a
 * `StepCard`, whose More holds the way to its method, or what a data, document
 * or sub-workflow step holds; then the concepts and documents put on it, what
 * it is for, and the way to delete it. The one drawing on a phone, in the list, and on a
 * wide screen, beside it.
 *
 * On a tool's page (`page`) Learn the method and Practice are rows, and a tool
 * that is the page's one step has no number, note or way to delete it: the
 * title strip names it, and there is nothing else to move it past.
 */
export function WorkflowStepView({
  workflow, step, number, run, runs, held, heldWhy, levels, resolve, source, documentTitle, page, colour = false,
  onClose, onUpdate, onRemove, onMove, onSource, onFill, onTable, onSelectStep, onOpenWorkflow, onFile, onNotice, onRead, onDetach, onOpenDocument, onReadSource, onSourcePage,
}: {
  workflow: Workflow
  step: WorkflowStep
  number: number
  run: StepRun | undefined
  /** Every step's run: what a task or judgment is shown of the steps it uses. */
  runs: ReadonlyMap<string, StepRun>
  /** The steps with no result to show (`heldIn`), and why this one has none. */
  held: ReadonlyMap<string, string[]>
  heldWhy: string | null
  levels: ConceptLevels
  resolve?: WorkflowResolver
  /** A document step's document; null when it is no longer in Data Sources. */
  source: OpenSource | null
  documentTitle: (ref: string) => string
  /** Set on a tool's page. */
  page?: StepPage
  /** The step wears its practice area's icon and colour, and its boxes are shaded with it. Off on a tool's page. */
  colour?: boolean
  /** Fold the step away; absent on a wide screen, where one is always open. */
  onClose?: () => void
  onUpdate: (patch: StepPatch) => void
  onRemove: () => void
  /** Trade places with the step above or below. */
  onMove: (by: -1 | 1) => void
  /** Choose where an input comes from. */
  onSource: (key: string) => void
  /** Fill an input one of the ways offered under it. */
  onFill: (key: string, how: Filler) => void
  /** Choose which of this step's columns fill a calculation's inputs. */
  onTable: (to: string) => void
  onSelectStep: (id: string) => void
  onOpenWorkflow: (step: WorkflowStep) => void
  /** Another file to take the place of this step's. */
  onFile: (file: DataFile) => void
  onNotice: (text: string) => void
  onRead: (concept: string) => void
  onDetach: (key: 'concepts' | 'documents', ref: string) => void
  onOpenDocument: (ref: string) => void
  onReadSource: (resource: SourceResource) => void
  onSourcePage: (entityId: string) => void
}) {
  const spec = stepTool(step)
  const method = spec ? toolConcept(spec) : null
  const others = (step.concepts ?? []).filter(c => c.toLowerCase() !== method?.toLowerCase())
  const title = (
    <>
      <StepNumber n={number} />
      {colour && <StepTile step={step} tone="solid" />}
      <h2 className="min-w-0 flex-1 text-[19px] font-bold leading-snug [overflow-wrap:anywhere]">{stepName(step)}</h2>
    </>
  )
  const alone = !!page?.alone
  // On a tool's page the method is a row of its own, beside Practice.
  const methodRow = page ? method : null
  return (
    <div className={colour ? cn(FAMILY, 'family-wells') : undefined} style={colour ? areaStyle(stepArea(step)) : undefined} data-testid="workflow-step-panel" data-math-scope="">
      {alone ? null : onClose ? (
        <button type="button" onClick={onClose} aria-expanded aria-label={`Close ${stepName(step)}`} className="flex min-h-14 w-full items-center gap-3 px-3.5 py-2.5 text-left" data-testid="workflow-step-close">
          {title}
          <ChevronUp className="h-5 w-5 shrink-0" aria-hidden />
        </button>
      ) : (
        <div className="flex min-h-14 items-center gap-3 px-5 pt-3">{title}</div>
      )}
      <div className={cn('space-y-5 pb-4', alone ? '' : onClose ? 'px-3.5' : 'px-5 pt-3')}>
        {spec && <CalculationView workflow={workflow} step={step} run={run} resolve={resolve} page={page} held={heldWhy ?? undefined} method={method && !page ? { level: levels.levelOf(method), onOpen: () => onRead(method) } : undefined} onUpdate={onUpdate} onSource={onSource} onFill={onFill} onSelectStep={onSelectStep} />}
        {isDocument(step) && (
          <SourceView table={step.csv} source={source} onRead={onReadSource} onSourcePage={onSourcePage} onTable={csv => onUpdate({ csv })} />
        )}
        {step.ref === CUSTOM_DATA && (
          <div className="space-y-3">
            <label className="block space-y-1.5">
              <span className={fieldLabel}>Name</span>
              <input value={step.label ?? ''} onChange={e => onUpdate({ label: e.target.value })} placeholder="Your data" className={textArea} data-testid="workflow-data-label" />
            </label>
            <label className="block space-y-1.5">
              <span className={fieldLabel}>What it holds</span>
              <textarea
                value={step.data ?? ''}
                onChange={e => onUpdate({ data: e.target.value })}
                rows={6}
                placeholder="Describe the data, or paste the figures: a triangle, a premium history, a table of claims."
                className={cn(textArea, 'font-mono text-[13px]')}
                data-testid="workflow-data-text"
              />
            </label>
          </div>
        )}
        {step.task && <TaskView workflow={workflow} step={step} task={step.task} runs={runs} held={held} onUpdate={onUpdate} />}
        {step.judgment && <JudgmentView workflow={workflow} step={step} judgment={step.judgment} runs={runs} held={held} onUpdate={onUpdate} />}
        {step.kind === 'workflow' && (
          <SubWorkflowView node={step} run={run} workflow={workflow} resolve={resolve} held={heldWhy ?? undefined} onOpen={() => onOpenWorkflow(step)} onSelectStep={onSelectStep} />
        )}
        {step.ref === CSV_DATA && step.csv && <CsvView table={step.csv} onChange={csv => onUpdate({ csv })} onFile={onFile} onNotice={onNotice} />}
        {stepTable(step) && <TableTargets workflow={workflow} step={step} onTable={onTable} />}

        {(methodRow || others.length > 0 || !!step.documents?.length) && (
          <ul className={cn('divide-y divide-border', page && 'border-y border-border')}>
            {methodRow && (
              <RestRow
                lead={<LevelSquare state={levels.levelOf(methodRow)} size="sm" />}
                label="Learn the method"
                testId="workflow-learn-method"
                onOpen={() => onRead(methodRow)}
              />
            )}
            {methodRow && <PracticeRow concept={methodRow} />}
            {others.map(name => (
              <RestRow key={name} lead={<LevelSquare state={levels.levelOf(name)} size="sm" />} label={name} testId="workflow-read-concept" onOpen={() => onRead(name)} onRemove={() => onDetach('concepts', name)} />
            ))}
            {step.documents?.map(ref => (
              <RestRow key={ref} lead={<FileText className="h-4 w-4 shrink-0" aria-hidden />} label={documentTitle(ref)} testId="workflow-open-document" onOpen={() => onOpenDocument(ref)} onRemove={() => onDetach('documents', ref)} />
            ))}
          </ul>
        )}

        {!alone && <label className="block space-y-1.5">
          <span className={fieldLabel}>Note</span>
          <textarea
            value={step.note ?? ''}
            onChange={e => onUpdate({ note: e.target.value })}
            rows={2}
            placeholder="What this step is for."
            className={textArea}
            data-testid="workflow-step-note"
          />
        </label>}

        {!alone && <div className="flex flex-wrap gap-2">
          {([[-1, 'Move up', ArrowUp], [1, 'Move down', ArrowDown]] as const).map(([by, label, Icon]) => (
            <button key={by} type="button" onClick={() => onMove(by)} disabled={!canMove(workflow, step.id, by)} className={cn(secondaryButton, 'disabled:opacity-40')} data-testid={by < 0 ? 'workflow-move-up' : 'workflow-move-down'}>
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </button>
          ))}
          <button type="button" onClick={onRemove} data-sound="discard" className={cn(secondaryButton, 'text-destructive hover:bg-destructive/10')} data-testid="workflow-remove-step">
            <Trash2 className="h-4 w-4" aria-hidden />
            Delete step
          </button>
        </div>}
      </div>
    </div>
  )
}

/**
 * **Practice**, beside Learn the method on a tool's page: questions on the
 * tool's concept, opened over the page. Not drawn for a concept no question is
 * tagged with.
 */
function PracticeRow({ concept }: { concept: string }) {
  const practice = useConceptPractice(concept)
  const openPractice = usePracticeOverlay(s => s.openTarget)
  if (!practice?.count) return null
  return (
    <li>
      <button type="button" onClick={() => openPractice(conceptTarget(concept, practice.exam))} className="flex min-h-12 w-full items-center gap-3 text-left text-[16px] font-semibold hover:bg-foreground/5" data-testid="tool-practice">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current"><path d="M7 4l13 8-13 8z" /></svg>
        <span className="min-w-0 flex-1">Practice</span>
        <span className="shrink-0 font-normal tabular-nums">{questionCountLabel(practice.count)}</span>
        <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
      </button>
    </li>
  )
}

function fillerLabel(how: Filler, nameOf: (id: string) => string): string {
  switch (how.kind) {
    case 'use': return `Use ${nameOf(how.from.step)}`
    case 'columns': return `Choose columns in ${nameOf(how.from.step)}`
    case 'add': return `Add ${how.tool.name}`
    case 'csv': return 'Upload a CSV'
  }
}

/** Something a step rests on: opened by its name, taken off by its cross. */
function RestRow({ lead, label, testId, onOpen, onRemove }: { lead: React.ReactNode; label: string; testId: string; onOpen: () => void; onRemove?: () => void }) {
  return (
    <li className="flex items-center">
      <button type="button" onClick={onOpen} className="flex min-h-12 min-w-0 flex-1 items-center gap-3 text-left text-[16px] font-semibold hover:bg-foreground/5" data-testid={testId}>
        {lead}
        <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{label}</span>
        {!onRemove && <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />}
      </button>
      {onRemove && (
        <button type="button" onClick={onRemove} aria-label={`Remove ${label}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5" data-testid="workflow-remove-attached">
          <X className="h-4 w-4" aria-hidden />
        </button>
      )}
    </li>
  )
}

/** A calculation: its card, told what each input holds, which step supplies it, and what else could. */
function CalculationView({ workflow, step, run, resolve, page, held, method, onUpdate, onSource, onFill, onSelectStep }: {
  workflow: Workflow
  page?: StepPage
  held?: string
  method?: CardMethod
  step: WorkflowStep
  run: StepRun | undefined
  resolve?: WorkflowResolver
  onUpdate: (patch: StepPatch) => void
  onSource: (key: string) => void
  onFill: (key: string, how: Filler) => void
  onSelectStep: (id: string) => void
}) {
  const spec = stepTool(step)!
  // The card starts again when what other steps supply changes, so it shows the
  // new values. What the reader types over one is not a restart: the card
  // already holds it. Changing a value back is, to take the supplied one up.
  const supplied = JSON.stringify([run?.piped.map(p => [p.from, p.fields]) ?? [], run?.linked ?? {}])
  const [restored, setRestored] = useState(0)
  const latest = useRef({ step, onUpdate, run })
  latest.current = { step, onUpdate, run }

  const nameOf = (id: string) => {
    const s = workflow.steps.find(x => x.id === id)
    return s ? stepName(s) : ''
  }
  const from: Record<string, StepInputFrom> = {}
  for (const p of run?.piped ?? []) {
    for (const filled of p.fields) {
      const field = spec.fields.find(f => f.key === filled)
      // Paid or reported isn't linked: it was said of the file, and that is where it is changed.
      if (field?.kind === 'choice' && !step.links?.[filled]) from[filled] = { id: filled, name: nameOf(p.from), onOpen: () => onSelectStep(p.from) }
      // A triangle's origins come with its latest values: that line says it for both.
      if (!step.links?.[filled]) continue
      for (const key of field?.kind === 'table' ? field.columns.map(c => `${filled}.${c.key}`) : [filled]) {
        if (key !== filled && step.links?.[key]) continue
        const at = connectKey(step, key)
        from[key] = { id: at, name: nameOf(p.from), onOpen: () => onSource(at) }
      }
    }
  }
  const connect: StepConnect = {
    keyOf: key => connectKey(step, key),
    hasSources: key => hasSources(spec, key),
    choices: key => {
      const { here, add } = inputChoices(workflow, step.id, key, resolve)
      return here.length + add.length
    },
    fillers: key => fillers(workflow, step.id, key, resolve).map(how => ({ label: fillerLabel(how, nameOf), onUse: () => onFill(key, how) })),
    onOpen: onSource,
  }
  const { changes, cells } = stepChanges(spec, step, run, nameOf)

  const onInput = (input: ToolInput) => {
    const { step: current, onUpdate: update, run: last } = latest.current
    const edits = stepEdits(spec, current, last, input)
    const patch: StepPatch = {}
    if (JSON.stringify(edits.input) !== JSON.stringify(current.input ?? {})) patch.input = edits.input
    if (JSON.stringify(edits.changed ?? {}) !== JSON.stringify(current.changed ?? {})) patch.changed = edits.changed
    if (Object.keys(patch).length) update(patch)
  }
  const changeBack = (keys: string[]) => {
    const changed = { ...(step.changed ?? {}) }
    for (const key of keys) delete changed[key]
    onUpdate({ changed: Object.keys(changed).length ? changed : undefined })
    setRestored(n => n + 1)
  }
  return (
    <StepCard
      key={`${step.id}:${supplied}:${restored}`}
      spec={spec}
      initialInput={cardInput(step, run)}
      status={stepStatus(step, run)}
      from={from}
      connect={connect}
      changes={changes}
      changedCells={cells}
      onInput={onInput}
      onChangeBack={changeBack}
      page={page}
      held={held}
      method={method}
    />
  )
}
