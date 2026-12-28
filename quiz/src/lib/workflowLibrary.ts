/**
 * **The Workflows library** (`/workflows`, docs/workflows.md): what its grid
 * of cards shows. Every workflow the reader has built is in it — there is no
 * separate Save, since a workflow saves itself as it changes — newest edit
 * first, each card its steps by name, its title, its size and when
 * it was last changed. Pure and tested; `pages/WorkflowLibrary.tsx` draws it.
 */

import { runOrder, stepName, type Workflow, type WorkflowStep } from './workflow'

/** The workflows a library lists: every one with a step in it, most recently edited first. */
export function libraryWorkflows(workflows: readonly Workflow[], query = ''): Workflow[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return workflows
    .filter(w => w.steps.length > 0)
    .filter(w => {
      if (!words.length) return true
      const text = `${w.title} ${w.goal}`.toLowerCase()
      return words.every(word => text.includes(word))
    })
    .sort((a, b) => b.updatedAt - a.updatedAt)
}

/** The workflows another one may use as a sub-workflow: the library, less the one being built. */
export function subWorkflowChoices(workflows: readonly Workflow[], hostId: string): { id: string; title: string; steps: number }[] {
  return libraryWorkflows(workflows)
    .filter(w => w.id !== hostId)
    .map(w => ({ id: w.id, title: w.title, steps: w.steps.length }))
}

/**
 * A copy of a workflow under a new id, titled as a copy, edited now. An
 * approval is of the workflow it was given on, so the copy's judgments wait for their own.
 */
export function duplicateWorkflow(wf: Workflow, id: string, now: number): Workflow {
  return { ...wf, id, title: `${wf.title} (copy)`, steps: wf.steps.map(copyStep), updatedAt: now }
}

function copyStep(step: WorkflowStep): WorkflowStep {
  if (!step.judgment) return { ...step }
  const { approved: _approved, ...judgment } = step.judgment
  return { ...step, judgment }
}

/** How many of its steps a workflow's card names. */
const THUMBNAIL_STEPS = 6

/**
 * A workflow's card, drawn as the list it opens on: its first six steps in run
 * order, by name, and how many more there are.
 */
export function workflowThumbnail(wf: Workflow): { names: string[]; more: number } {
  const names = runOrder(wf).map(stepName)
  return { names: names.slice(0, THUMBNAIL_STEPS), more: Math.max(0, names.length - THUMBNAIL_STEPS) }
}

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

/** When a workflow was last changed, as its card says it: "Edited 5 minutes ago", "Edited Mar 3". */
export function editedLabel(updatedAt: number, now: number): string {
  const ago = Math.max(0, now - updatedAt)
  if (ago < MINUTE) return 'Edited just now'
  if (ago < HOUR) {
    const m = Math.floor(ago / MINUTE)
    return `Edited ${m} minute${m === 1 ? '' : 's'} ago`
  }
  if (ago < DAY) {
    const h = Math.floor(ago / HOUR)
    return `Edited ${h} hour${h === 1 ? '' : 's'} ago`
  }
  const days = Math.floor(ago / DAY)
  if (days < 7) return `Edited ${days} day${days === 1 ? '' : 's'} ago`
  const date = new Date(updatedAt)
  const sameYear = date.getFullYear() === new Date(now).getFullYear()
  return `Edited ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }) })}`
}
