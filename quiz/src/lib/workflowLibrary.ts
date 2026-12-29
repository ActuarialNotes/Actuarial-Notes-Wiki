/**
 * **The Workflows library** (`/workflows`, docs/workflows.md): what its grid
 * of cards shows. Every workflow the reader has built is in it — there is no
 * separate Save, since a workflow saves itself as it changes — newest edit
 * first, each card its steps by name, its title, its size and when
 * it was last changed. Pure and tested; `pages/WorkflowLibrary.tsx` draws it.
 */

import { evaluateWorkflow, isDocument, restsOnDefault, runOrder, stepName, stepTool, stillToDo, type Workflow, type WorkflowResolver, type WorkflowStep } from './workflow'
import { AREAS, TOOLS, type ToolSpec } from './tools'
import { searchTools } from './toolSearch'
import { FLOW_MOTIFS, alongWheel, coverMotifFor, type CoverMotif, type CoverShare } from './coverArt'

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

type Area = ToolSpec['area']

/**
 * How a practice area is drawn on the library: its family's hue (style guide
 * §14.2; one scheme, from teal round by blue, violet and rose to amber, with no
 * green in it, so a gradient between any two stays off lime) and the cover design a tool in it takes (§14.1). A workflow's cover
 * is `workflowCover`.
 */
export const AREA_LOOK: Record<Area, { hue: number; motif: CoverMotif }> = {
  data: { hue: 208, motif: 'storm' },
  reserving: { hue: 230, motif: 'cascade' },
  ratemaking: { hue: 184, motif: 'weave' },
  distributions: { hue: 280, motif: 'bell' },
  credibility: { hue: 28, motif: 'weave' },
  finance: { hue: 342, motif: 'rings' },
  capital: { hue: 310, motif: 'rings' },
  general: { hue: 254, motif: 'squeeze' },
}

/**
 * The practice area a workflow's card is drawn in: the one most of its
 * calculations are in, the earliest step's on a tie, and General when it has none.
 */
export function workflowArea(wf: Workflow): Area {
  const counts = new Map<Area, number>()
  for (const step of runOrder(wf)) {
    const area = stepTool(step)?.area
    if (area && area !== 'data') counts.set(area, (counts.get(area) ?? 0) + 1)
  }
  let best: Area = 'general'
  let most = 0
  for (const [area, count] of counts) if (count > most) [best, most] = [area, count]
  return best
}

/**
 * The practice area a step is drawn in on a workflow's page: its tool's, Data
 * Sources for a table, a file or a document, and General for a step a person
 * answers or a workflow inside this one.
 */
export function stepArea(step: Pick<WorkflowStep, 'kind' | 'ref'>): Area {
  return stepTool(step)?.area ?? (step.kind === 'data' || isDocument(step) ? 'data' : 'general')
}

/**
 * A workflow's cover (style guide §14.1). Its colours are its steps': each
 * practice area's hue, the one its steps' icon tiles wear, with as much of the
 * picture as it has of the steps, in the order the areas first run. Its design
 * is one of the ten drawn for workflows, picked by its title. With no steps it
 * is General's colour alone.
 */
export function workflowCover(wf: Workflow): { seed: string; motif: CoverMotif; colours: CoverShare[] } {
  const counts = new Map<Area, number>()
  for (const step of runOrder(wf)) {
    const area = stepArea(step)
    counts.set(area, (counts.get(area) ?? 0) + 1)
  }
  if (!counts.size) counts.set('general', 1)
  return {
    seed: wf.title,
    motif: coverMotifFor(wf.title, FLOW_MOTIFS),
    colours: [...counts].map(([area, weight]) => ({ hue: AREA_LOOK[area].hue, weight })),
  }
}

/** The library's own cover: every practice area's colour, from teal round to amber. */
export const LIBRARY_COLOURS: readonly CoverShare[] = Object.values(AREA_LOOK)
  .map(look => ({ hue: look.hue, weight: 1 }))
  .sort((a, b) => alongWheel(a.hue) - alongWheel(b.hue))

/**
 * How far along a workflow is, for its card: its steps, and how many of them
 * rest on no Default or Missing number (the steps whose results aren't grey).
 */
export function workflowProgress(wf: Workflow, resolve?: WorkflowResolver): { steps: number; yours: number } {
  const steps = wf.steps.length
  if (!steps) return { steps: 0, yours: 0 }
  const grey = restsOnDefault(wf, stillToDo(wf, evaluateWorkflow(wf, resolve)))
  return { steps, yours: steps - grey.size }
}

/** Every tool the library lists, by practice area, in the areas' own order with Data Sources last. */
export function toolsByArea(query = ''): { area: Area; label: string; tools: ToolSpec[] }[] {
  const asked = query.trim()
  const areas = [...AREAS.filter(a => a.id !== 'data'), ...AREAS.filter(a => a.id === 'data')]
  return areas
    .map(a => ({ area: a.id, label: a.label, tools: asked ? searchTools(asked, a.id) : TOOLS.filter(t => t.area === a.id) }))
    .filter(g => g.tools.length > 0)
}
