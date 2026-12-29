import { useMemo } from 'react'
import { create } from 'zustand'
import {
  EMPTY_TITLE,
  TEMPLATES,
  addStep,
  fromTemplate,
  newWorkflow,
  parseWorkflow,
  resolverFor,
  type NewStep,
  type Workflow,
  type WorkflowResolver,
  type WorkflowTemplate,
} from '@/lib/workflow'
import { duplicateWorkflow } from '@/lib/workflowLibrary'

/**
 * The reader's workflows (docs/workflows.md): every one they have built, and
 * which is open. Every workflow with a step is in the **library** — the grid
 * `/workflows` opens on, and what the + menu offers as sub-workflows
 * (`lib/workflowLibrary.ts`); there is no separate Save, since every change is
 * kept as it is made. Which is open follows the address (`/workflows/:id`).
 * A template that has only been looked at is the one exception: it is held as
 * `draft`, out of the library, and saved on its first change, so opening one to
 * see what it does leaves nothing behind. Its address names the template
 * (`?template=`), which is how a reload finds it again.
 * localStorage only, like Concept Craft's board — a workflow is a plan for a calculation, not a record anyone else needs —
 * and read back field by field (`parseWorkflow`), so a page always opens.
 *
 * The edits themselves are the pure reducers in `lib/workflow.ts`; the store
 * only keeps the result and the clock.
 */

const STORAGE_KEY = 'actuarial_workflows_v1'
/**
 * Where the first Workflow Builder (as Workflows was called) kept a reader's own Anthropic API key. The
 * in-browser deploy that used it is gone (docs/workflows.md, "Running it
 * in Claude"); a key left behind is a secret no page should hold, so it is
 * deleted on the next visit.
 */
const RETIRED_KEY_STORAGE = 'actuarial_anthropic_api_key'

interface Saved {
  workflows: Workflow[]
  currentId: string | null
}

function makeId(): string {
  try {
    return `wf-${crypto.randomUUID().slice(0, 8)}`
  } catch {
    return `wf-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
  }
}

export function parseSaved(raw: string | null): Saved {
  if (!raw) return { workflows: [], currentId: null }
  try {
    const parsed = JSON.parse(raw) as { workflows?: unknown; currentId?: unknown }
    const stored = Array.isArray(parsed.workflows) ? parsed.workflows as { id?: unknown }[] : []
    // One saved in the old shape may need the others, as they were saved, to say what its sub-workflows took.
    const lookup = (ref: string) => stored.find(w => w?.id === ref)
    const workflows = stored
      .map(w => parseWorkflow(w, lookup))
      .filter((w): w is Workflow => !!w)
    const currentId = typeof parsed.currentId === 'string' && workflows.some(w => w.id === parsed.currentId)
      ? parsed.currentId
      : workflows[0]?.id ?? null
    return { workflows, currentId }
  } catch {
    return { workflows: [], currentId: null }
  }
}

function load(): Saved {
  try {
    localStorage.removeItem(RETIRED_KEY_STORAGE)
    return parseSaved(localStorage.getItem(STORAGE_KEY))
  } catch {
    return { workflows: [], currentId: null }
  }
}

function persist(saved: Saved) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  } catch { /* quota or private mode: the page still works for this visit */ }
}

/** The query a template's address carries until its first change saves it. */
export const TEMPLATE_PARAM = 'template'

/** Where a new workflow opens: a template's address names it, so a reload brings the same one back. */
export function workflowPath(id: string, template?: WorkflowTemplate): string {
  return template ? `/workflows/${id}?${TEMPLATE_PARAM}=${encodeURIComponent(template.id)}` : `/workflows/${id}`
}

interface WorkflowsState extends Saved {
  /** A template opened and not yet changed: on screen, and not in the library. */
  draft: Workflow | null
  /** Start a workflow and open it: an empty one, or a template, which is kept only once it is changed. */
  create: (template?: WorkflowTemplate) => string
  /** Open a template under an id it was given before (a reload of its address). False when no template has that name. */
  openTemplate: (id: string, templateId: string) => boolean
  open: (id: string) => void
  remove: (id: string) => void
  /** Change the open workflow. `change` is one of `lib/workflow.ts`'s reducers. */
  update: (change: (wf: Workflow, now: number) => Workflow) => void
  /** Copy a workflow, without opening the copy. */
  duplicate: (id: string) => string | null
  /** Name a workflow. A blank name is taken as the default. */
  rename: (id: string, title: string) => void
  /** Steps built on a tool's page, saved to the library as a workflow under `title`. Answers its id. */
  adopt: (steps: Workflow, title: string) => string
  /** A new workflow that opens with one step, from the library's list of tools. Returns its id. */
  startWith: (step: NewStep) => string
  /** A template, copied into the library as a workflow of the reader's own, without opening it. */
  saveTemplate: (template: WorkflowTemplate) => string
}

export const useWorkflows = create<WorkflowsState>((set, get) => {
  const commit = (next: Saved) => {
    persist(next)
    set(next)
  }
  /** The draft becomes a workflow of the reader's: its first change. */
  const keep = (wf: Workflow) => {
    commit({ workflows: [wf, ...get().workflows], currentId: wf.id })
    set({ draft: null })
  }
  return {
    ...load(),
    draft: null,
    create: template => {
      const id = makeId()
      const now = Date.now()
      if (template) set({ draft: fromTemplate(template, id, now), currentId: id })
      else commit({ workflows: [newWorkflow(id, now), ...get().workflows], currentId: id })
      return id
    },
    openTemplate: (id, templateId) => {
      const template = TEMPLATES.find(t => t.id === templateId)
      if (!template || get().workflows.some(w => w.id === id)) return false
      set({ draft: fromTemplate(template, id, Date.now()), currentId: id })
      return true
    },
    open: id => {
      if (get().workflows.some(w => w.id === id)) commit({ workflows: get().workflows, currentId: id })
      else if (get().draft?.id === id) set({ currentId: id })
    },
    remove: id => {
      if (get().draft?.id === id) set({ draft: null })
      const workflows = get().workflows.filter(w => w.id !== id)
      const currentId = get().currentId === id ? workflows[0]?.id ?? null : get().currentId
      commit({ workflows, currentId })
    },
    duplicate: id => {
      const draft = get().draft
      const original = get().workflows.find(w => w.id === id) ?? (draft?.id === id ? draft : undefined)
      if (!original) return null
      const copy = duplicateWorkflow(original, makeId(), Date.now())
      commit({ workflows: [copy, ...get().workflows], currentId: get().currentId })
      return copy.id
    },
    rename: (id, title) => {
      const { workflows, currentId, draft } = get()
      const name = title.trim() || EMPTY_TITLE
      if (draft?.id === id) {
        if (name !== draft.title) keep({ ...draft, title: name, updatedAt: Date.now() })
        return
      }
      commit({ workflows: workflows.map(w => (w.id === id ? { ...w, title: name, updatedAt: Date.now() } : w)), currentId })
    },
    adopt: (steps, title) => {
      const id = makeId()
      commit({ workflows: [{ ...steps, id, title: title.trim() || EMPTY_TITLE, updatedAt: Date.now() }, ...get().workflows], currentId: id })
      return id
    },
    startWith: step => {
      const id = makeId()
      const now = Date.now()
      const { workflow } = addStep(newWorkflow(id, now), step, now)
      commit({ workflows: [workflow, ...get().workflows], currentId: id })
      return id
    },
    saveTemplate: template => {
      const id = makeId()
      const wf = fromTemplate(template, id, Date.now())
      commit({ workflows: [wf, ...get().workflows], currentId: get().currentId })
      return id
    },
    update: change => {
      const { workflows, currentId, draft } = get()
      const at = workflows.findIndex(w => w.id === currentId)
      if (at < 0 && draft && draft.id === currentId) {
        const next = change(draft, Date.now())
        if (next !== draft) keep(next)
        return
      }
      if (at < 0) return
      const next = change(workflows[at], Date.now())
      if (next === workflows[at]) return
      commit({ workflows: workflows.map((w, i) => (i === at ? next : w)), currentId })
    },
  }
})

/** Finds a sub-workflow: one of the reader's workflows, or a template. */
export function useWorkflowResolver(): WorkflowResolver {
  const workflows = useWorkflows(s => s.workflows)
  return useMemo(() => resolverFor(workflows), [workflows])
}

/** The open workflow, if any. */
export function useCurrentWorkflow(): Workflow | null {
  return useWorkflows(s => s.workflows.find(w => w.id === s.currentId) ?? (s.draft?.id === s.currentId ? s.draft : null))
}
