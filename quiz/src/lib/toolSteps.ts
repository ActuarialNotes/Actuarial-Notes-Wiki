// **A tool's page is a list of steps** (docs/workflows.md, "A tool's page";
// docs/workflows-redesign.md, Phase 4). It opens as one step, the tool. *Use
// in* adds the next tool below it, filled in, and the page is then a workflow
// nobody has saved: the same steps, links and marks as one in the library,
// kept for this tab only. An account with Workflows can save it; one with only
// Tools works on it here and is shown nothing of Workflows.
//
// Pure: the page (`pages/Tools.tsx`) holds the storage and the clock.

import { defaultInput, type ToolInput, type ToolSpec } from '@/lib/tools'
import { givesTo, inputLabel, listed, marksDefault, type InputStatus, type Neighbour } from '@/lib/toolTemplate'
import { addStep, kindOfTool, newWorkflow, parseWorkflow, runOrder, stepName, stepOwnInput, stepTool, updateStep, type Workflow, type WorkflowStep } from '@/lib/workflow'
import { inputKey } from '@/lib/workflowSources'

/** The id a page's steps go by. No workflow in the library has one like it. */
export const pageWorkflowId = (spec: Pick<ToolSpec, 'id'>) => `page:${spec.id}`

/** The run link's input, as the step's own: the fields it moves off the tool's defaults. */
function ownInput(spec: ToolSpec, given: unknown): ToolInput | undefined {
  if (!given || typeof given !== 'object' || Array.isArray(given)) return undefined
  const known = Object.fromEntries(spec.fields.flatMap(f => {
    const v = (given as Record<string, unknown>)[f.key]
    return v === undefined || v === null ? [] : [[f.key, v]]
  }))
  const own = stepOwnInput(spec, { ...defaultInput(spec), ...known } as ToolInput)
  return Object.keys(own).length ? own : undefined
}

/** The page as it opens: the tool as its one step, holding a run link's numbers when it came by one. */
export function startSteps(spec: ToolSpec, given: unknown, now: number): Workflow {
  const { workflow, id } = addStep(newWorkflow(pageWorkflowId(spec), now, spec.name), { kind: kindOfTool(spec), ref: spec.id }, now)
  const input = ownInput(spec, given)
  return input ? updateStep(workflow, id, { input }, now) : workflow
}

/** What a tab keeps of a page: its steps, and the run link it was opened by. */
export interface KeptSteps {
  /** The address's query and fragment when the steps were started. */
  run: string
  workflow: Workflow
}

export const keepSteps = (kept: KeptSteps): string => JSON.stringify(kept)

/**
 * The steps this tab kept for the page, when they were started from the same
 * run link (a different link is a different run, and starts again) and still
 * read as steps. Null otherwise.
 */
export function keptSteps(raw: string | null, spec: ToolSpec, run: string): Workflow | null {
  if (!raw) return null
  try {
    const kept = JSON.parse(raw) as Partial<KeptSteps>
    if (kept.run !== run) return null
    const workflow = parseWorkflow(kept.workflow)
    return workflow && workflow.id === pageWorkflowId(spec) && workflow.steps.length ? workflow : null
  } catch {
    return null
  }
}

/** Whether the page is still one tool, drawn as the tool's own page. */
export const isAlone = (wf: Pick<Workflow, 'steps'>) => wf.steps.length === 1

/**
 * What the title strip calls the page. One step is that tool. More is an
 * unsaved workflow to an account that has Workflows, and the first tool "+ 2
 * more" to one that doesn't, which is told nothing of Workflows.
 */
export function pageTitle(wf: Workflow, hasWorkflows: boolean): string {
  const order = runOrder(wf)
  if (!order.length) return wf.title
  if (order.length === 1) return stepName(order[0])
  return hasWorkflows ? 'Unsaved workflow' : `${stepName(order[0])} + ${order.length - 1} more`
}

/** What a page's steps are called once saved, until the reader renames them: "Age-to-Age Factors to Chain Ladder". */
export function savedTitle(wf: Workflow): string {
  const order = runOrder(wf)
  if (!order.length) return wf.title
  const first = stepName(order[0])
  const last = stepName(order[order.length - 1])
  return first === last ? first : `${first} to ${last}`
}

/** The tools that take this step's result and aren't on the page yet: its *Use in* rows. */
export function toolsToUseIn(wf: Pick<Workflow, 'steps'>, step: Pick<WorkflowStep, 'kind' | 'ref'>): Neighbour[] {
  const spec = stepTool(step)
  if (!spec) return []
  const here = new Set(wf.steps.map(s => s.ref))
  return givesTo(spec).filter(n => !here.has(n.tool.id))
}

/**
 * A tool by itself says once, under its answer, which numbers are still its
 * own (Q3), in place of a mark on each. Null when every number is the reader's.
 */
export function defaultsLine(spec: ToolSpec, status: Readonly<Record<string, InputStatus>>): string | null {
  const marked = Object.keys(status).filter(key => {
    const { field, column } = inputKey(key)
    const f = spec.fields.find(x => x.key === field)
    return !!f && marksDefault(f, column)
  })
  const defaults = marked.filter(key => status[key] === 'default')
  if (!defaults.length) return null
  if (defaults.length === marked.length) return marked.length === 1 ? 'This is still the tool’s default.' : 'Every number here is still the tool’s default.'
  const names = defaults.map(key => inputLabel(spec, key))
  if (names.length > 3) return `${names.length} numbers are still the tool’s defaults.`
  return `${listed(names)} ${names.length === 1 ? 'is still the tool’s default' : 'are still the tool’s defaults'}.`
}
