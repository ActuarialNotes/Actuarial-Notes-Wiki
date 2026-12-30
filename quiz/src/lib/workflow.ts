/**
 * **Workflows** (docs/workflows.md) — a workflow as data, and the pure
 * functions that keep one valid and run it.
 *
 * A workflow is a list of **steps**, in the reader's order. Five kinds:
 * - **data** — a Data Sources tool (a published table: life table, price
 *   index, yield curve), the reader's own data described in words, a CSV they
 *   uploaded (`lib/workflowCsv.ts`), or a document from Data Sources that
 *   publishes a table, whose shape the step carries as its `csv` for the
 *   reader to fill in from the document;
 * - **tool** — a calculation: any other Actuarial Tool (`lib/tools`);
 * - **workflow** — a whole workflow from the reader's library, or a template,
 *   as one step: a **sub-workflow**;
 * - **task** and **judgment** — answered by a person or their assistant, not
 *   the engine (`lib/workflowAsk.ts`).
 *
 * **A link belongs to the input it fills**, not to a pair of steps
 * (docs/workflows-redesign.md §4). `step.links` is keyed by the input — a
 * field, or `field.column` for one column of a table — and says which step the
 * value is from and how it is read: a source of the registry
 * (`lib/workflowSources.ts`), or a CSV's or a document table's columns. What a
 * step uses (`uses`) and what uses it (`usedBy`) are derived. A step runs after
 * every step it uses, and otherwise where the reader put it (`runOrder`).
 *
 * The concepts a step rests on and the documents behind it sit on the step
 * (`concepts`, `documents`); they are not steps.
 *
 * Into and out of a sub-workflow a link names the step inside it by its path:
 * `n3/trend` is the trend of step n3 inside, and `from: 'n2/n1'` is step n1 of
 * the sub-workflow n2.
 *
 * Nothing here is invented: a step's figures are what its tool computes from
 * what the reader typed or a link carried, and where each input came from is
 * said rather than assumed (`stepStatus`, `stillToDo`). Pure and tested. A
 * workflow saved in the old shape, a board of cards and lines, is read by
 * `lib/workflowOld.ts`.
 */

import { defaultInput, formatValue, readNumber, runTool, toolById, ToolInputError, type FieldValue, type NumberUnit, type TableColumn, type TableField, type TableRow, type Tile, type ToolField, type ToolInput, type ToolResult, type ToolSpec, type Triangle } from './tools'
import { assumptionRef } from './tools/bank'
import { filedRef } from './tools/filings'
import { TRIANGLE_METHODS, TRIANGLE_TOOL, formatCell, triangleRows } from './toolColumns'
import { answerLine, columnMissing, columnSource, inputLabel, listed, marksDefault, scalarSource, tilesInOrder, type InputStatus } from './toolTemplate'
import { csvInput, guessMapping, matchColumns, parseCsvTable, parseMapping, triangleShaped, type CsvMapping, type CsvTable, type FieldMap } from './workflowCsv'
import { ASK_LABEL, JUDGMENT, TASK, answerNumber, askAnswer, askToDo, askUses, forgetStep, isAsk, newAsk, parseJudgment, parseTask, type AskToDo, type Judgment, type Task } from './workflowAsk'
import { fromOldShape, type RawLookup } from './workflowOld'
import { inputKey, sourceById, sourceId, sourcesFor } from './workflowSources'
import type { SourceResource } from './coworkSources'

export type StepKind = 'data' | 'tool' | 'workflow' | 'task' | 'judgment'

/** The `ref` of a data step that is the reader's own data, described in words. */
export const CUSTOM_DATA = 'custom'
/** The `ref` of a data step that is a CSV the reader uploaded. */
export const CSV_DATA = 'csv'
/** A sub-workflow's `ref` for a template, rather than a workflow in the reader's library. */
export const TEMPLATE_PREFIX = 'template:'

/** Where one input's value comes from. */
export type Link =
  /** Another calculation's result, read by a source of the registry (`WorkflowSource.id`). */
  | { from: string; via: 'source'; source: string }
  /** A CSV's or a document table's columns, or one cell of it. */
  | { from: string; via: 'csv'; map: FieldMap }
  /** A task's number, or the number of the option a judgment chose. */
  | { from: string; via: 'answer' }

export interface WorkflowStep {
  id: string
  kind: StepKind
  /**
   * A tool's id (`reserving.chain_ladder`), `CUSTOM_DATA` or `CSV_DATA`, a
   * document's id in Data Sources, or — for a sub-workflow — a library
   * workflow's id or `template:<id>`; `TASK` or `JUDGMENT`.
   */
  ref: string
  /** The name of the reader's own data, a task or a judgment, or a sub-workflow's or a document's title, as last seen. */
  label?: string
  /** What this step is for, in the reader's words. */
  note?: string
  /** The reader's own data: a description, or the figures pasted in. */
  data?: string
  /** An uploaded CSV, as it was read, or a document's table, as the reader has filled it in. */
  csv?: CsvTable
  /** The reader's own values: only what they moved off its default (`stepOwnInput`). */
  input?: ToolInput
  /** Where each linked input comes from, by field, `field.column`, or `<inner step>/<input>` on a sub-workflow. */
  links?: Record<string, Link>
  /**
   * What the reader typed over a value a link brings: by `field`, or by
   * `field.column.rowLabel` for one cell of a table. The link is kept and the
   * reader's value is laid over what it brings (`withChanged`); a whole table
   * under its field's key is the reader's own, rows and all.
   */
  changed?: Record<string, ChangedValue>
  /** Concept pages the reader put with the step, beside those its tool already names. */
  concepts?: string[]
  /** Documents behind the step that publish no table, by their id in Data Sources. */
  documents?: string[]
  /** The steps a task or judgment may use, by id. */
  sees?: string[]
  task?: Task
  judgment?: Judgment
}

/** A value typed over a linked one: a number, a word, a blank, or a whole table. */
export type ChangedValue = FieldValue | null

export interface Workflow {
  id: string
  title: string
  /** What the workflow is for — the goal the brief for Claude opens with. */
  goal: string
  updatedAt: number
  /** The shape it is stored in. Anything else is read by `lib/workflowOld.ts`. */
  version: typeof WORKFLOW_VERSION
  /** In the reader's order. */
  steps: WorkflowStep[]
  /** A strict run: no result is given that rests on a default or a missing number (`heldBack`). */
  strict?: true
}

export const EMPTY_TITLE = 'Untitled workflow'
export const WORKFLOW_VERSION = 3

export function newWorkflow(id: string, now: number, title = EMPTY_TITLE): Workflow {
  return { id, title, goal: '', updatedAt: now, version: WORKFLOW_VERSION, steps: [] }
}

// ─── What a step is ──────────────────────────────────────────────────────────

/** The tool behind a step (none for the reader's own data, a CSV, a document, a sub-workflow, a task or a judgment). */
export function stepTool(step: Pick<WorkflowStep, 'kind' | 'ref'>): ToolSpec | undefined {
  return step.kind === 'data' || step.kind === 'tool' ? toolById(step.ref) : undefined
}

/** Is the step a document from Data Sources, held for the table it publishes? */
export function isDocument(step: Pick<WorkflowStep, 'kind' | 'ref'>): boolean {
  return step.kind === 'data' && step.ref !== CUSTOM_DATA && step.ref !== CSV_DATA && !toolById(step.ref)
}

/** The table a step holds, whose columns a link can read: an uploaded CSV, a document's table, or a task's answer. */
export function stepTable(step: Pick<WorkflowStep, 'kind' | 'ref' | 'csv' | 'task'>): CsvTable | undefined {
  return step.ref === CSV_DATA || isDocument(step) || step.task?.form === 'table' ? step.csv : undefined
}

/** A step's name, as its card prints it. */
export function stepName(step: Pick<WorkflowStep, 'kind' | 'ref' | 'label' | 'csv'>): string {
  if (step.kind === 'workflow') return step.label?.trim() || 'Workflow'
  if (isAsk(step)) return step.label?.trim() || kindLabel(step)
  if (step.ref === CSV_DATA) return step.csv?.name || 'Your CSV'
  if (step.ref === CUSTOM_DATA) return step.label?.trim() || 'Your data'
  return stepTool(step)?.name ?? (step.label?.trim() || 'Source')
}

/** What the kind of step is called. */
export function kindLabel(step: Pick<WorkflowStep, 'kind' | 'ref'>): string {
  if (step.kind === 'workflow') return 'Workflow'
  if (step.kind === 'tool') return 'Calculation'
  if (step.kind === 'task') return 'Task'
  if (step.kind === 'judgment') return 'Judgment'
  return isDocument(step) ? 'Source' : 'Data'
}

const stepById = (wf: Workflow, id: string) => wf.steps.find(s => s.id === id)

// ─── What a step uses ────────────────────────────────────────────────────────

/** The step of this workflow a link comes from, whatever it reads inside a sub-workflow. */
export const linkStep = (link: Pick<Link, 'from'>) => link.from.split('/')[0]

/** The steps a step takes a value from, each once, in the order its inputs name them; for a task or judgment, the steps it may use. */
export function uses(step: Pick<WorkflowStep, 'links' | 'sees' | 'judgment'>): string[] {
  return [...new Set([...Object.values(step.links ?? {}).map(linkStep), ...askUses(step)])]
}

/** The steps that take a value from this one, in the reader's order. */
export function usedBy(wf: Workflow, id: string): string[] {
  return wf.steps.filter(s => uses(s).includes(id)).map(s => s.id)
}

/** The steps with an input this one fills: what deleting it would leave without a number. */
export function filledFrom(wf: Workflow, id: string): string[] {
  return wf.steps.filter(s => Object.values(s.links ?? {}).some(l => linkStep(l) === id)).map(s => s.id)
}

/** The step and everything behind it: the steps it uses, the steps those use, and so on. */
export function upstream(wf: Workflow, id: string): Set<string> {
  const seen = new Set<string>()
  const stack = [id]
  while (stack.length) {
    const at = stack.pop()!
    const step = stepById(wf, at)
    if (!step || seen.has(at)) continue
    seen.add(at)
    stack.push(...uses(step))
  }
  return seen
}

/**
 * The order the steps run in, which is the order they are numbered in: every
 * step after all the steps it uses, and otherwise where the reader put it.
 */
export function runOrder(wf: Workflow): WorkflowStep[] {
  const rest = [...wf.steps]
  const out: WorkflowStep[] = []
  while (rest.length) {
    const waiting = new Set(rest.map(s => s.id))
    // A loop is never made (`parseWorkflow` drops the link that would close one), so
    // something is always ready; were one to get in, its steps would run as they are listed.
    const i = rest.findIndex(s => !uses(s).some(id => waiting.has(id)))
    out.push(...rest.splice(Math.max(0, i), 1))
  }
  return out
}

// ─── Sub-workflows ───────────────────────────────────────────────────────────

/** Finds the workflow a sub-workflow step names: one in the reader's library, or a template. */
export type WorkflowResolver = (ref: string) => Workflow | undefined

/** How deep sub-workflows may nest before evaluation stops — far past anything useful. */
const MAX_DEPTH = 6

const templateCache = new Map<string, Workflow>()
/** A template as a workflow, under its sub-workflow ref (`template:<id>`). */
export function templateWorkflow(ref: string): Workflow | undefined {
  if (!ref.startsWith(TEMPLATE_PREFIX)) return undefined
  if (!templateCache.has(ref)) {
    const t = TEMPLATES.find(x => TEMPLATE_PREFIX + x.id === ref)
    if (!t) return undefined
    templateCache.set(ref, fromTemplate(t, ref, 0))
  }
  return templateCache.get(ref)
}

/** A resolver over the reader's workflows, falling back to the templates. */
export function resolverFor(workflows: readonly Workflow[]): WorkflowResolver {
  const byId = new Map(workflows.map(w => [w.id, w]))
  return ref => byId.get(ref) ?? templateWorkflow(ref)
}

/** Does the workflow `ref` hold `target` as a step, at any depth? */
export function contains(resolve: WorkflowResolver, ref: string, target: string, depth = 0): boolean {
  const wf = resolve(ref)
  if (!wf || depth > MAX_DEPTH) return false
  return wf.steps.some(s => s.kind === 'workflow' && (s.ref === target || contains(resolve, s.ref, target, depth + 1)))
}

/** May workflow `ref` be a step of `host`? Not itself, and nothing that already holds it. */
export function canNest(resolve: WorkflowResolver, hostId: string, ref: string): boolean {
  return ref !== hostId && !contains(resolve, ref, hostId)
}

/**
 * The steps a workflow ends in: those nothing uses. A step that neither uses
 * nor is used is no chain's end, so it counts only when there is no chain. A
 * task or judgment has no result to hand on: a calculation only it uses is
 * still an end.
 */
export function lastSteps(wf: Workflow): WorkflowStep[] {
  const engine = wf.steps.filter(s => !isAsk(s))
  const used = new Set(engine.flatMap(uses))
  const ends = engine.filter(s => !used.has(s.id))
  const chained = ends.filter(s => uses(s).length > 0)
  return chained.length ? chained : ends
}

/** A calculation a link can start from or arrive at: its path from this workflow, and its tool. */
export interface Place {
  path: string
  spec: ToolSpec
}

/** The calculations a step's results can be taken from: itself, or a sub-workflow's last ones, at any depth. */
export function outputs(step: WorkflowStep, resolve?: WorkflowResolver, depth = 0): Place[] {
  if (step.kind === 'workflow') {
    const inner = resolve?.(step.ref)
    if (!inner || depth > MAX_DEPTH) return []
    return lastSteps(inner).flatMap(s => outputs(s, resolve, depth + 1)).map(p => ({ ...p, path: `${step.id}/${p.path}` }))
  }
  const spec = stepTool(step)
  return spec ? [{ path: step.id, spec }] : []
}

/** A document from Data Sources, as a step: its title, and its table cell for cell, blanks and all, for the reader to fill in. */
export function documentStep(resource: Pick<SourceResource, 'id' | 'title' | 'table'>): NewStep | null {
  if (!resource.table) return null
  return {
    kind: 'data',
    ref: resource.id,
    label: resource.title,
    csv: { name: resource.title, columns: [...resource.table.columns], rows: resource.table.rows.map(r => [...r]) },
  }
}

/** The kind a tool makes a step of: a Data Sources tool is data, every other a calculation. */
export function kindOfTool(spec: ToolSpec): StepKind {
  return spec.area === 'data' ? 'data' : 'tool'
}

// ─── Editing ─────────────────────────────────────────────────────────────────

const touched = (wf: Workflow, steps: WorkflowStep[], now: number): Workflow => ({ ...wf, steps, updatedAt: now })

/** The next free id: `n1`, `n2`… */
export function nextStepId(wf: Workflow): string {
  let max = 0
  for (const s of wf.steps) {
    const m = /^n(\d+)$/.exec(s.id)
    if (m) max = Math.max(max, Number(m[1]))
  }
  return `n${max + 1}`
}

export interface NewStep {
  kind: StepKind
  ref: string
  label?: string
  csv?: CsvTable
}

/**
 * Add a step: at the end, or straight after `after`. One added after another
 * is filled in from the steps above it (`autoFill`); `linked` is which inputs were.
 * A task or judgment starts out using the step it was added after.
 */
export function addStep(wf: Workflow, step: NewStep, now: number, after?: string | null, resolve?: WorkflowResolver): { workflow: Workflow; id: string; linked: string[] } {
  const id = nextStepId(wf)
  const added: WorkflowStep = { id, kind: step.kind, ref: step.ref }
  if (step.label) added.label = step.label
  if (step.csv) added.csv = step.csv
  if (step.kind === 'task' || step.kind === 'judgment') Object.assign(added, newAsk(step.kind), after && stepById(wf, after) ? { sees: [after] } : {})
  const at = after ? wf.steps.findIndex(s => s.id === after) : -1
  const steps = [...wf.steps]
  steps.splice(at < 0 ? steps.length : at + 1, 0, added)
  const next = touched(wf, steps, now)
  const { workflow, linked } = at < 0 ? { workflow: next, linked: [] } : autoFill(next, id, now, { resolve })
  return { workflow, id, linked }
}

export function updateStep(wf: Workflow, id: string, patch: Partial<Omit<WorkflowStep, 'id' | 'kind' | 'ref'>>, now: number): Workflow {
  return touched(wf, wf.steps.map(s => (s.id === id ? { ...s, ...patch } : s)), now)
}

/** Drop a key that holds nothing, so a step stores only what it has. */
function tidy(step: WorkflowStep): WorkflowStep {
  const out = { ...step }
  for (const key of ['input', 'links', 'changed'] as const) if (out[key] && !Object.keys(out[key]!).length) delete out[key]
  for (const key of ['concepts', 'documents', 'sees'] as const) if (out[key] && !out[key]!.length) delete out[key]
  return out
}

/**
 * A step without some of its links, and without what was typed over the values
 * they brought. What was typed over a column still linked stays.
 */
export function withoutLinks(step: WorkflowStep, keys: readonly string[]): WorkflowStep {
  if (!keys.length) return step
  const links = Object.fromEntries(Object.entries(step.links ?? {}).filter(([key]) => !keys.includes(key)))
  const kept = new Set(Object.keys(links).map(key => inputKey(key).field))
  const changed = Object.fromEntries(Object.entries(step.changed ?? {}).filter(([key]) => {
    const at = changedKey(key)
    const gone = keys.map(inputKey).filter(k => k.field === at.field)
    if (!gone.length) return true
    if (!kept.has(at.field)) return false
    return at.column === undefined || !gone.some(k => k.column === undefined || k.column === at.column)
  }))
  return tidy({ ...step, links, changed })
}

/** Take links off a step: the inputs named go back to the reader's own values, or the tool's. */
export function unlink(wf: Workflow, id: string, keys: readonly string[], now: number): Workflow {
  return touched(wf, wf.steps.map(s => (s.id === id ? withoutLinks(s, keys) : s)), now)
}

/**
 * Remove a step. The steps that used it lose those links, and the inputs fall
 * back to Default or Missing; or, given the last run (`keep`), each keeps the
 * values it had as the reader's own.
 */
export function removeStep(wf: Workflow, id: string, now: number, keep?: ReadonlyMap<string, StepRun>): Workflow {
  return touched(wf, wf.steps.filter(s => s.id !== id).map(was => {
    const step = forgetStep(was, id)
    const keys = Object.entries(step.links ?? {}).filter(([, link]) => linkStep(link) === id).map(([key]) => key)
    if (!keys.length) return step
    const run = keep?.get(step.id)
    const kept: ToolInput = {}
    if (run?.input) {
      for (const key of keys) {
        const { field } = inputKey(key)
        // What the input held, with anything typed over it: a table whole, since its rows go together.
        if (run.linked && field in run.linked && run.input[field] !== undefined) kept[field] = run.input[field]
      }
    }
    const next = withoutLinks(step, keys)
    return Object.keys(kept).length ? { ...next, input: { ...(next.input ?? {}), ...kept } } : next
  }), now)
}

/** Which of a table step's columns fill a step's inputs, by field. */
export function tableMap(step: Pick<WorkflowStep, 'links'>, tableStep: string): CsvMapping {
  return Object.fromEntries(Object.entries(step.links ?? {}).flatMap(([key, link]) => (link.via === 'csv' && link.from === tableStep ? [[key, link.map] as const] : [])))
}

/**
 * Set which of a table step's columns fill a step's inputs, in place of what
 * they filled before, and of any other step's link to a column they now fill.
 */
export function linkTable(wf: Workflow, id: string, tableStep: string, map: CsvMapping, now: number): Workflow {
  return touched(wf, wf.steps.map(s => {
    if (s.id !== id) return s
    const next = withoutLinks(s, Object.keys(s.links ?? {}).filter(key => {
      const { field, column } = inputKey(key)
      const m = map[field]
      return column === undefined ? !m && key in tableMap(s, tableStep) : m?.kind === 'columns' && m.columns[column] !== undefined
    }))
    return tidy({ ...next, links: { ...next.links, ...Object.fromEntries(Object.entries(map).map(([key, m]) => [key, { from: tableStep, via: 'csv' as const, map: m }])) } })
  }), now)
}

/** Put a concept page or a document with no table on a step; the workflow unchanged when it is there already. */
export function attach(wf: Workflow, id: string, key: 'concepts' | 'documents', ref: string, now: number): Workflow {
  const step = stepById(wf, id)
  if (!step || step[key]?.includes(ref)) return wf
  return updateStep(wf, id, { [key]: [...(step[key] ?? []), ref] }, now)
}

/** Take a concept page or a document off every step that has it. */
export function detach(wf: Workflow, key: 'concepts' | 'documents', ref: string, now: number): Workflow {
  return touched(wf, wf.steps.map(s => (s[key]?.includes(ref) ? tidy({ ...s, [key]: s[key]!.filter(r => r !== ref) }) : s)), now)
}

// ─── A step that fills itself in ─────────────────────────────────────────────

/** One way to fill an input from a step above. */
export interface Candidate {
  /** The step it comes from. */
  step: string
  link: Link
  /** How the value is found, for a source of the registry. */
  how?: string
}

export interface AutoFill {
  workflow: Workflow
  /** The inputs it linked: `unlink` with these undoes exactly what it did. */
  linked: string[]
  /** The other ways each input could be filled, nearest first. */
  choices: Record<string, Candidate[]>
}

/**
 * Fill a step in from the steps above it (docs/workflows-redesign.md §5.2).
 * Each input with no link, and no value of the reader's, is linked to the
 * nearest step above that can give it: by a source of the registry, or by
 * guessing a table's columns (`guessMapping`). The rest are returned as
 * `choices`. A figure that could go in more than one input (`shared`) is only
 * ever a choice. Never replaces a link or a value the reader set.
 */
export function autoFill(
  wf: Workflow,
  id: string,
  now: number,
  { resolve }: { resolve?: WorkflowResolver } = {},
): AutoFill {
  const step = stepById(wf, id)
  if (!step) return { workflow: wf, linked: [], choices: {} }
  const order = runOrder(wf)
  const above = order.slice(0, order.findIndex(s => s.id === id)).reverse()
  const spec = stepTool(step)
  const inner = step.kind === 'workflow' ? resolve?.(step.ref) : undefined
  const targets = spec
    ? [{ prefix: '', spec, own: step.input }]
    // A sub-workflow is entered by the calculations inside it that take nothing from its other steps.
    : (inner?.steps ?? []).flatMap(s => (stepTool(s) && !uses(s).length ? [{ prefix: `${s.id}/`, spec: stepTool(s)!, own: s.input }] : []))

  const links: Record<string, Link> = { ...(step.links ?? {}) }
  const linked: string[] = []
  const choices: Record<string, Candidate[]> = {}
  const fieldOf = (key: string) => inputKey(key).field
  for (const target of targets) {
    const sources = sourcesFor(target.spec.id)
    for (const from of above) {
      const found: { input: string; shared?: boolean; candidate: Candidate }[] = []
      const table = stepTable(from)
      if (table) {
        for (const [input, map] of Object.entries(guessMapping(table, target.spec))) found.push({ input, candidate: { step: from.id, link: { from: from.id, via: 'csv', map } } })
      }
      for (const place of outputs(from, resolve)) {
        for (const s of sources) {
          if (s.tool !== place.spec.id) continue
          found.push({ input: s.input, shared: s.shared, candidate: { step: from.id, link: { from: place.path, via: 'source', source: s.id }, how: s.how } })
        }
      }
      for (const { input, shared, candidate } of found) {
        const key = target.prefix + input
        const { field, column } = inputKey(input)
        // A table is filled whole or column by column, whichever its nearest source does.
        const held = Object.keys(links).some(k => k === key || k === target.prefix + field || (column === undefined && fieldOf(k) === target.prefix + field))
        if (held || shared || target.own?.[field] !== undefined) (choices[key] ??= []).push(candidate)
        else {
          links[key] = candidate.link
          linked.push(key)
        }
      }
    }
  }
  if (!linked.length) return { workflow: wf, linked, choices }
  // Said in the order the tool lists its inputs, not the order their sources were met.
  const place = targets.flatMap(t => t.spec.fields.flatMap(f => [f.key, ...(f.kind === 'table' ? f.columns.map(c => `${f.key}.${c.key}`) : [])].map(key => t.prefix + key)))
  const byPlace = (a: string, b: string) => place.indexOf(a) - place.indexOf(b)
  const inOrder = Object.fromEntries(Object.keys(links).sort(byPlace).map(key => [key, links[key]]))
  return { workflow: updateStep(wf, id, { links: inOrder }, now), linked: linked.sort(byPlace), choices }
}

// ─── Running it ──────────────────────────────────────────────────────────────

export interface StepRun {
  /** The input it ran on: its own, with what its links brought laid over it. */
  input: ToolInput | null
  result: ToolResult | null
  error: string | null
  /**
   * The inputs a link filled, by the step it came from: a field's key, or
   * `field.column`. For a sub-workflow, each named with the step inside it that
   * took it in (`Trend Fit: points`).
   */
  piped: { from: string; fields: string[] }[]
  /** What the links brought, by field, before anything the reader typed over it (`changed`). */
  linked?: Partial<ToolInput>
  /** What the step hands on: its own result, or a sub-workflow's last calculations' results. */
  exits: ToolResult[]
  /** A sub-workflow's own steps, run. */
  inner?: { workflow: Workflow; runs: Map<string, StepRun> }
}

/** The result a step's card shows: its own, or the last a sub-workflow ends on. */
export const headline = (run: StepRun | undefined): ToolResult | undefined => run?.exits[run.exits.length - 1]

/** The result at a path: a step's own, or one inside a sub-workflow. */
function resultAt(runs: ReadonlyMap<string, StepRun>, path: string): ToolResult | null {
  const [id, ...rest] = path.split('/')
  const run = runs.get(id)
  if (!rest.length) return run?.result ?? null
  return run?.inner ? resultAt(run.inner.runs, rest.join('/')) : null
}

/** What a source reads from a result; nothing when it can't read it. */
function attempt<T>(read: () => T): T | undefined {
  try {
    return read()
  } catch {
    return undefined
  }
}

/**
 * What a set of links brings into one calculation, by field, and which step
 * each input came from. A column is laid over the step's own rows, else over
 * the triangle's (a method whose latest values are linked to Age-to-Age
 * Factors takes that triangle's origins with them), else over the example's.
 * A row a source has no value for is left blank unless the reader gave it one:
 * the example's figure there would be a number nobody chose.
 */
function bring(
  wf: Workflow,
  runs: ReadonlyMap<string, StepRun>,
  spec: ToolSpec,
  links: readonly (readonly [string, Link])[],
  own: Partial<ToolInput>,
  already: Partial<ToolInput> = {},
): { linked: Partial<ToolInput>; from: { step: string; input: string }[] } {
  const linked: Partial<ToolInput> = { ...already }
  const from: { step: string; input: string }[] = []
  const columns = new Map<string, { input: string; column: string; link: Link }[]>()
  for (const [input, link] of links) {
    const { field, column } = inputKey(input)
    if (column !== undefined) {
      columns.set(field, [...(columns.get(field) ?? []), { input, column, link }])
      continue
    }
    let value: FieldValue | undefined
    if (link.via === 'csv') {
      const step = stepById(wf, link.from)
      const table = step && stepTable(step)
      value = table ? csvInput(table, spec, { [field]: link.map })[field] : undefined
    } else if (link.via === 'answer') {
      const step = stepById(wf, link.from)
      const to = spec.fields.find(f => f.key === field)
      value = step && to?.kind === 'number' ? answerNumber(step, runs, to.unit) : undefined
    } else {
      const source = sourceById(spec.id, link.source)
      const result = resultAt(runs, link.from)
      if (source?.fills === 'field' && result) value = attempt(() => source.take(result))
    }
    if (value === undefined) continue
    linked[field] = value
    from.push({ step: linkStep(link), input })
  }
  for (const [key, list] of columns) {
    const field = spec.fields.find(f => f.key === key)
    if (field?.kind !== 'table') continue
    const reads = list.flatMap(({ input, column, link }) => {
      const source = link.via === 'source' ? sourceById(spec.id, link.source) : undefined
      const result = resultAt(runs, link.from)
      return source?.fills === 'column' && result ? [{ input, column, link, source, result }] : []
    })
    if (!reads.length) continue
    const given = (linked[key] ?? own[key]) as TableRow[] | undefined
    const triangle = given ? undefined : reads.find(r => r.column === 'latest' && r.result.tool === TRIANGLE_TOOL && TRIANGLE_METHODS.includes(spec.id))
    let rows: TableRow[] = given ?? (triangle ? triangleRows(spec, triangle.result) : field.default)
    for (const r of reads) {
      const values = attempt(() => r.source.take(r.result, rows))
      if (!values) continue
      rows = rows.map((row, i) => ({ ...row, [r.column]: values[i] ?? (given ? row[r.column] ?? null : null) }))
      if (r === triangle) from.push({ step: linkStep(r.link), input: `${key}.${field.columns[0].key}` })
      from.push({ step: linkStep(r.link), input: r.input })
    }
    linked[key] = rows
  }
  return { linked, from }
}

/** The choice of paid or reported claims a tool has, if it has one. */
const claimsChoice = (spec: ToolSpec) => spec.fields.find(f => f.kind === 'choice' && f.options.length === 2 && ['paid', 'reported'].every(v => f.options.some(o => o.value === v)))

/**
 * Paid or reported, as the triangles a step rests on were said to be
 * (`CsvTable.claims`): one answer, given once beside the file, for every step
 * with the choice. It isn't a link, since no input of the file's holds it. Two
 * files that differ give nothing, and what the reader chose on the step stands.
 */
function claimsOf(wf: Workflow, step: WorkflowStep, spec: ToolSpec, linked: Partial<ToolInput>): { step: string; input: string; value: string } | null {
  const field = claimsChoice(spec)
  if (!field || step.input?.[field.key] !== undefined || field.key in linked) return null
  const above = upstream(wf, step.id)
  const files = filesIn(wf).filter(f => above.has(f.id) && triangleShaped(f.csv!) && (f.csv!.claims === 'paid' || f.csv!.claims === 'reported'))
  if (!files.length || new Set(files.map(f => f.csv!.claims)).size > 1) return null
  return { step: files[files.length - 1].id, input: field.key, value: files[0].csv!.claims! }
}

/** The inputs a step's links filled, gathered by the step they came from. */
function byStep(from: readonly { step: string; input: string }[], name: (input: string) => string = i => i): StepRun['piped'] {
  const out: StepRun['piped'] = []
  for (const { step, input } of from) {
    const at = out.find(p => p.from === step)
    if (at) at.fields.push(name(input))
    else out.push({ from: step, fields: [name(input)] })
  }
  return out
}

// ─── A value typed over a linked one ─────────────────────────────────────────

const blank = (v: unknown) => v == null || v === ''

const isTriangle = (v: unknown): v is Triangle => v !== null && typeof v === 'object' && ['origins', 'ages', 'values'].every(k => Array.isArray((v as Record<string, unknown>)[k]))

/**
 * Two triangles, cell by cell. A file's cells are its own text ("1,050") and
 * the card hands back numbers, so compared whole they always differed, and a
 * triangle nobody touched stopped following its file.
 */
function sameTriangle(a: Triangle, b: Triangle): boolean {
  const same = (x: readonly unknown[] = [], y: readonly unknown[] = []) => Array.from({ length: Math.max(x.length, y.length) }).every((_, i) => sameValue(x[i], y[i]))
  return same(a.origins, b.origins) && same(a.ages, b.ages) && a.values.length === b.values.length && a.values.every((row, i) => same(row, b.values[i]))
}

/** Whether two cells hold the same thing: both blank, the same number however it was typed, or the same words. */
function sameValue(a: unknown, b: unknown, unit?: NumberUnit): boolean {
  if (blank(a) || blank(b)) return blank(a) && blank(b)
  if (isTriangle(a) && isTriangle(b)) return sameTriangle(a, b)
  if (typeof a === 'object' || typeof b === 'object') return JSON.stringify(a) === JSON.stringify(b)
  // A document's cell arrives as it was written, "5%", and the card hands back 0.05.
  const x = readNumber(a, unit === 'percent')
  const y = readNumber(b, unit === 'percent')
  return x !== null && y !== null ? x === y : String(a).trim() === String(b).trim()
}

type Row = Record<string, unknown>

/**
 * What each row of a table is called in `changed`: its first column's value
 * (an origin, an age), or its place (`#3`) where that is blank or two rows share it.
 */
export function rowLabels(field: TableField, rows: readonly Row[]): string[] {
  const key = field.columns[0]?.key
  const names = rows.map(r => String(r[key] ?? '').trim())
  return names.map((name, i) => (name && names.indexOf(name) === names.lastIndexOf(name) ? name : `#${i + 1}`))
}

const isRows = (v: unknown): v is Row[] => Array.isArray(v) && v.every(r => r !== null && typeof r === 'object' && !Array.isArray(r))

/**
 * What the reader changed on a step's card, against what its links
 * brought (`linked`): each scalar that differs under its field's key, each
 * cell of a table that differs under `field.column.rowLabel`. A table whose
 * rows were added, removed or renamed is the reader's whole, under its field's
 * key, since its cells no longer line up with the linked ones.
 */
export function changedFrom(spec: ToolSpec, linked: Partial<ToolInput>, input: ToolInput): Record<string, ChangedValue> {
  const out: Record<string, ChangedValue> = {}
  for (const field of spec.fields) {
    if (!(field.key in linked) || !(field.key in input)) continue
    const was = linked[field.key]
    const now = input[field.key]
    if (field.kind === 'table' && isRows(was) && isRows(now)) {
      const labels = rowLabels(field, now)
      if (JSON.stringify(labels) !== JSON.stringify(rowLabels(field, was))) {
        out[field.key] = now as FieldValue
        continue
      }
      now.forEach((row, i) => {
        for (const c of field.columns) {
          if (!sameValue(row[c.key], was[i][c.key], c.unit)) out[`${field.key}.${c.key}.${labels[i]}`] = (row[c.key] ?? null) as ChangedValue
        }
      })
    } else if (!sameValue(now, was, field.kind === 'number' ? field.unit : undefined)) {
      out[field.key] = now
    }
  }
  return out
}

/** A `changed` key read: the field, and for one cell its column and row label. */
export function changedKey(key: string): { field: string; column?: string; row?: string } {
  const a = key.indexOf('.')
  if (a < 0) return { field: key }
  const b = key.indexOf('.', a + 1)
  return b < 0 ? { field: key } : { field: key.slice(0, a), column: key.slice(a + 1, b), row: key.slice(b + 1) }
}

/**
 * What the links brought with the reader's changes laid over it. Only a
 * field a link fills is touched: a change typed over a link that has
 * since gone is not the step's own input. A cell whose row the link no longer
 * brings (another triangle, without that origin) is left out, and kept.
 */
export function withChanged(spec: ToolSpec, linked: Partial<ToolInput>, changed: Record<string, ChangedValue> | undefined): Partial<ToolInput> {
  if (!changed) return linked
  const out: Record<string, unknown> = { ...linked }
  for (const [key, value] of Object.entries(changed)) {
    const at = changedKey(key)
    if (!(at.field in linked)) continue
    if (at.column === undefined) {
      out[at.field] = value
      continue
    }
    const field = spec.fields.find(f => f.key === at.field)
    const rows = out[at.field]
    if (field?.kind !== 'table' || !isRows(rows)) continue
    const i = rowLabels(field, rows).indexOf(at.row!)
    if (i < 0) continue
    out[at.field] = rows.map((r, k) => (k === i ? { ...r, [at.column!]: value } : r))
  }
  return out as Partial<ToolInput>
}

/** One thing the reader changed, for the step to say: what it is, their value, and the linked one it stands over. */
export interface ChangedEntry {
  key: string
  field: ToolField
  /** For one cell: its column, and its row's label. */
  column?: TableColumn
  row?: string
  value: ChangedValue
  /** What the link has there now; undefined for a whole table, or a cell whose row it no longer brings. */
  linked?: unknown
  /** The step the linked value comes from. */
  from?: string
}

/** A step's changes that stand over a value a link fills on this run, in the order they were made. */
export function changedEntries(spec: ToolSpec, step: Pick<WorkflowStep, 'changed'>, run: Pick<StepRun, 'linked' | 'piped'> | undefined): ChangedEntry[] {
  const linked = run?.linked ?? {}
  const out: ChangedEntry[] = []
  for (const [key, value] of Object.entries(step.changed ?? {})) {
    const at = changedKey(key)
    const field = spec.fields.find(f => f.key === at.field)
    if (!field || !(at.field in linked)) continue
    const by = (name: string) => [...(run?.piped ?? [])].reverse().find(p => p.fields.includes(name))?.from
    const entry: ChangedEntry = { key, field, value }
    if (at.column !== undefined && field.kind === 'table') {
      const column = field.columns.find(c => c.key === at.column)
      const rows = linked[at.field]
      if (!column || !isRows(rows)) continue
      const i = rowLabels(field, rows).indexOf(at.row!)
      // A cell the link leaves blank was filled in, not changed: there is nothing to change it back to.
      if (i < 0 || blank(rows[i][column.key])) continue
      const from = by(`${at.field}.${at.column}`) ?? by(at.field)
      // A column no step supplies is the reader's to type in, on rows a link brought.
      if (!from) continue
      Object.assign(entry, { column, row: at.row, linked: rows[i][column.key], from })
    } else {
      entry.from = by(at.field) ?? run?.piped.find(p => p.fields.some(f => f.startsWith(`${at.field}.`)))?.from
      if (field.kind !== 'table' && field.kind !== 'triangle') entry.linked = linked[at.field]
    }
    out.push(entry)
  }
  return out
}

/** A changed value as its field prints it. */
export function changedText(entry: ChangedEntry, value: unknown): string {
  if (value == null || value === '') return 'blank'
  if (entry.column) return entry.column.kind === 'number' ? formatCell(value, entry.column.unit) : String(value)
  if (entry.field.kind === 'number') return formatValue(readNumber(value, entry.field.unit === 'percent') ?? Number(value), entry.field.unit)
  if (entry.field.kind === 'choice') return entry.field.options.find(o => o.value === value)?.label ?? String(value)
  return String(value)
}

/**
 * What the reader typed over a linked value (docs/workflows-redesign.md §5.5):
 * "You changed 2023's CDF to 1.8000. Development to Ultimate has 1.6995.",
 * with the way back. The link is kept, so every other value still follows it.
 * Past a few, they are counted in one line. Beside the sentences, the cells
 * themselves, for the table to underline.
 */
export function stepChanges(spec: ToolSpec, step: WorkflowStep, run: StepRun | undefined, nameOf: (id: string) => string): { changes: { keys: string[]; text: string }[]; cells: Set<string> } {
  const entries = changedEntries(spec, step, run)
  const cells = new Set(entries.map(e => {
    if (!e.column || e.field.kind !== 'table') return e.key
    const rows = (run?.linked?.[e.field.key] ?? []) as Record<string, unknown>[]
    return `${e.field.key}.${e.column.key}.${rowLabels(e.field, rows).indexOf(e.row!)}`
  }))
  if (entries.length > 4) return { cells, changes: [{ keys: entries.map(e => e.key), text: `You changed ${entries.length} of the values this step takes from others.` }] }
  return {
    cells,
    changes: entries.map(e => {
      const from = e.from ? nameOf(e.from) : null
      const what = e.column ? `${e.row}’s ${e.column.label}` : e.field.label
      if (!e.column && (e.field.kind === 'table' || e.field.kind === 'triangle')) {
        return { keys: [e.key], text: `You changed the rows of ${e.field.label}${from ? `, so it no longer follows ${from}` : ''}.` }
      }
      // A published figure is kept as the reference it was chosen by; the run holds its number.
      const mine = !e.column && e.value !== null && typeof e.value === 'object' ? run?.input?.[e.field.key] : e.value
      return { keys: [e.key], text: `You changed ${what} to ${changedText(e, mine)}.${from ? ` ${from} has ${changedText(e, e.linked)}.` : ''}` }
    }),
  }
}

const errorText = (err: unknown) => (err instanceof ToolInputError ? `${err.field}: ${err.message}` : err instanceof Error ? err.message : String(err))

/**
 * Run every calculation in order, each on its own input with what its links
 * bring laid over the top — so a workflow reads live, the way one card does.
 *
 * A sub-workflow is run whole, on its own steps' inputs, with what is linked
 * into it laid over the steps it names (`overrides`, by the inner step's id);
 * it hands on its last calculations' results. A step whose input can't be read
 * says why and hands nothing on; a sub-workflow that is no longer in the
 * library says so.
 */
export function evaluateWorkflow(
  wf: Workflow,
  resolve?: WorkflowResolver,
  overrides?: ReadonlyMap<string, Partial<ToolInput>>,
  depth = 0,
): Map<string, StepRun> {
  const runs = new Map<string, StepRun>()
  for (const step of runOrder(wf)) {
    const links = Object.entries(step.links ?? {})
    if (step.kind === 'workflow') {
      const inner = resolve?.(step.ref)
      if (!inner || depth >= MAX_DEPTH) {
        runs.set(step.id, { input: null, result: null, error: inner ? 'Sub-workflows nest too deep here.' : 'This workflow is no longer in your library.', piped: [], exits: [] })
        continue
      }
      const into = new Map<string, Partial<ToolInput>>()
      const piped: StepRun['piped'] = []
      for (const target of inner.steps) {
        const spec = stepTool(target)
        const mine = links.flatMap(([key, link]) => (key.startsWith(`${target.id}/`) ? [[key.slice(target.id.length + 1), link] as const] : []))
        if (!spec || !mine.length) continue
        const { linked, from } = bring(wf, runs, spec, mine, target.input ?? {})
        if (!from.length) continue
        into.set(target.id, linked)
        for (const p of byStep(from, input => `${stepName(target)}: ${input}`)) {
          const at = piped.find(x => x.from === p.from)
          if (at) at.fields.push(...p.fields)
          else piped.push(p)
        }
      }
      const innerRuns = evaluateWorkflow(inner, resolve, into, depth + 1)
      const exits = lastSteps(inner).flatMap(s => innerRuns.get(s.id)?.exits ?? [])
      runs.set(step.id, { input: null, result: null, error: null, piped, exits, inner: { workflow: inner, runs: innerRuns } })
      continue
    }
    const spec = stepTool(step)
    if (!spec) continue
    const { linked, from } = bring(wf, runs, spec, links, step.input ?? {}, overrides?.get(step.id))
    const claims = claimsOf(wf, step, spec, linked)
    if (claims) {
      linked[claims.input] = claims.value
      from.push({ step: claims.step, input: claims.input })
    }
    const piped = byStep(from)
    const input = { ...(step.input ?? {}), ...withChanged(spec, linked, step.changed) } as ToolInput
    try {
      const result = runTool(spec, input)
      runs.set(step.id, { input: result.input, result, error: null, piped, linked, exits: [result] })
    } catch (err) {
      runs.set(step.id, { input, result: null, error: errorText(err), piped, linked, exits: [] })
    }
  }
  return runs
}

/**
 * What every link carried on this run: each linked input's value, keyed by the
 * step it reached, the step it came from and the input.
 */
export function pipedValues(runs: Map<string, StepRun>): Map<string, string> {
  const out = new Map<string, string>()
  for (const [id, run] of runs) {
    for (const p of run.piped) {
      for (const input of p.fields) {
        const { field, column } = inputKey(input)
        const value = (run.input as Record<string, unknown> | null)?.[field] ?? null
        out.set(`${id}|${p.from}|${input}`, JSON.stringify(column !== undefined && isRows(value) ? value.map(r => r[column] ?? null) : value))
      }
    }
  }
  return out
}

/**
 * Did a figure arrive down a link — the same links carrying a value
 * they didn't before? A link added or removed changes what is carried
 * too, but that is the connection's own moment, not a figure arriving.
 */
export function figureArrived(before: Map<string, string>, after: Map<string, string>): boolean {
  if (before.size !== after.size) return false
  let changed = false
  for (const [key, value] of after) {
    const was = before.get(key)
    if (was === undefined) return false
    if (was !== value) changed = true
  }
  return changed
}

/** How many of a sub-workflow's calculations can't run on what they have — said on its card. */
export function innerErrors(run: StepRun | undefined): number {
  if (!run?.inner) return 0
  let n = 0
  for (const r of run.inner.runs.values()) n += r.error ? 1 : innerErrors(r)
  return n
}

// ─── Where each input stands ─────────────────────────────────────────────────

const empty = (v: unknown) => v === null || v === ''

/** Is the input on the card for the choices made? */
const shown = (field: ToolField, input: Record<string, unknown>, spec: ToolSpec) => {
  if (!field.showWhen) return true
  const on = spec.fields.find(f => f.key === field.showWhen!.field)
  return field.showWhen.in.includes(String(input[field.showWhen.field] ?? (on as { default?: unknown } | undefined)?.default))
}

/**
 * Where each of a step's inputs stands, by field, or `field.column` for each
 * column of a table. Read by the rules a tool's page uses for its source tags
 * (`scalarSource`, `columnSource`), so the two can't disagree. Never stored. A
 * link that brought nothing on this run doesn't count as one: the input is
 * what the step ran on instead.
 */
export function stepStatus(step: WorkflowStep, run: StepRun | undefined): Record<string, InputStatus> {
  const spec = stepTool(step)
  if (!spec) return {}
  const out: Record<string, InputStatus> = {}
  const input = (run?.input ?? step.input ?? {}) as Record<string, unknown>
  const own = (step.input ?? {}) as Record<string, unknown>
  const linked = (run?.linked ?? {}) as Record<string, unknown>
  const filled = new Set(run?.piped.flatMap(p => p.fields) ?? [])
  const changed = step.changed ?? {}
  const defaults = defaultInput(spec)
  for (const field of spec.fields) {
    if (!shown(field, input, spec)) continue
    const value = input[field.key] === undefined ? defaults[field.key] : input[field.key]
    const isLinked = field.key in linked
    if (isLinked && field.key in changed) {
      if (field.kind === 'table') for (const c of field.columns) out[`${field.key}.${c.key}`] = columnMissing(c, value) ? 'missing' : 'yours'
      else out[field.key] = empty(value) ? 'missing' : 'yours'
      continue
    }
    if (field.kind === 'table') {
      const rows = isRows(value) ? value : undefined
      for (const c of field.columns) {
        const key = `${field.key}.${c.key}`
        out[key] = columnMissing(c, value)
          ? 'missing'
          : filled.has(key) ? 'linked'
            // A file's table fills only the columns mapped to it.
            : filled.has(field.key) ? (rows?.some(r => !blank(r[c.key])) ? 'linked' : 'yours')
              : columnSource(rows, field.default, c.key).kind
      }
      continue
    }
    if (field.kind === 'triangle') {
      out[field.key] = isLinked ? 'linked' : JSON.stringify(value) === JSON.stringify(field.default) ? 'default' : 'yours'
      continue
    }
    const given = isLinked ? linked[field.key] : own[field.key]
    out[field.key] = empty(value) ? 'missing' : scalarSource({
      touched: field.key in own,
      published: assumptionRef(given) ? { label: '', checked: true } : null,
      filed: filedRef(given) ? { label: '', title: '' } : null,
      linkedBy: isLinked ? 'step' : null,
    }).kind
  }
  return out
}

/** One input the reader still has to see to, by step. */
export interface ToDo {
  step: string
  /** The input, or `<inner step>/<input>` on a sub-workflow. */
  input: string
  status: 'missing' | 'default'
}

/**
 * What is still to do: every input that is Missing, and every number, date or
 * triangle that is still the tool's own, in run order. A choice left as the
 * tool set it isn't one (W5), and neither is a table's first column, which
 * names its rows, a column of words, or an optional column nobody filled. A
 * task with no answer, and a judgment nobody has approved, are Missing it.
 */
export function stillToDo(wf: Workflow, runs: ReadonlyMap<string, StepRun>): ToDo[] {
  return runOrder(wf).flatMap((step): ToDo[] => {
    const run = runs.get(step.id)
    if (run?.inner) return stillToDo(run.inner.workflow, run.inner.runs).map(t => ({ ...t, step: step.id, input: `${t.step}/${t.input}` }))
    if (isAsk(step)) return askToDo(wf, step, runs).map(input => ({ step: step.id, input, status: 'missing' }))
    const spec = stepTool(step)
    return Object.entries(stepStatus(step, run)).flatMap(([input, status]): ToDo[] => {
      if (status === 'missing') return [{ step: step.id, input, status }]
      if (status !== 'default') return []
      const { field: key, column } = inputKey(input)
      return marksDefault(spec!.fields.find(f => f.key === key)!, column) ? [{ step: step.id, input, status }] : []
    })
  })
}

/**
 * The steps whose result rests on a number that isn't the reader's: one with
 * an input still to do, and every step that uses one, at any distance. Their
 * results are drawn grey.
 */
export function restsOnDefault(wf: Workflow, todo: readonly ToDo[]): Set<string> {
  const out = new Set(todo.map(t => t.step))
  for (const s of runOrder(wf)) if (uses(s).some(id => out.has(id))) out.add(s.id)
  return out
}

/**
 * **A strict run** stops where the plain one only greys: every step in
 * `restsOnDefault`, with the steps it is waiting on. A step with an input of
 * its own still to do waits on itself; any other waits on the nearest such
 * steps above it. In run order, so the first key is where the run stopped.
 * Whether a workflow asks for it is `wf.strict`; this is what it would hold.
 */
export function heldBack(wf: Workflow, todo: readonly ToDo[]): Map<string, string[]> {
  const own = new Set(todo.map(t => t.step))
  const out = new Map<string, string[]>()
  for (const s of runOrder(wf)) {
    if (own.has(s.id)) out.set(s.id, [s.id])
    else {
      const on = [...new Set(uses(s).flatMap(id => out.get(id) ?? []))]
      if (on.length) out.set(s.id, on)
    }
  }
  return out
}

/** Turn a workflow's strict run on or off. */
export function setStrict(wf: Workflow, on: boolean, now: number): Workflow {
  const { strict: _strict, ...rest } = wf
  return on ? { ...rest, strict: true, updatedAt: now } : { ...rest, updatedAt: now }
}

/** The files the reader has put in a workflow, in run order. */
const filesIn = (wf: Workflow) => runOrder(wf).filter(s => s.ref === CSV_DATA && s.csv)

/**
 * With a file of the reader's in the workflow, the inputs that leave a
 * calculation running on the tool's example: a whole table or triangle still
 * the tool's own, or every number it has. Its answer would be the example's,
 * beside the reader's data. A setting left as it was (a tail, how many years)
 * isn't one. Published data tools have no example.
 */
export function onExample(wf: Workflow, todo: readonly ToDo[]): ToDo[] {
  if (!filesIn(wf).length) return []
  return runOrder(wf).flatMap(step => {
    const spec = step.kind === 'tool' ? stepTool(step) : undefined
    if (!spec) return []
    const own = todo.filter(t => t.step === step.id && t.status === 'default')
    const given = (key: string) => step.input?.[key] !== undefined
    const grids = own.filter(t => {
      const field = spec.fields.find(f => f.key === inputKey(t.input).field)
      if (!field || given(field.key)) return false
      return field.kind === 'triangle' || (field.kind === 'table' && field.columns.every(c => !marksDefault(field, c.key) || own.some(o => o.input === `${field.key}.${c.key}`)))
    })
    if (grids.length) return grids
    const touched = Object.keys(step.links ?? {}).length > 0 || spec.fields.some(f => f.kind !== 'choice' && given(f.key))
    return touched ? [] : own
  })
}

/**
 * What this workflow's run holds back: `heldBack` over everything still to do
 * when it is strict, and otherwise only what runs on an example beside the
 * reader's own file (`onExample`).
 */
export function heldIn(wf: Workflow, todo: readonly ToDo[]): ReadonlyMap<string, string[]> {
  return heldBack(wf, wf.strict ? todo : onExample(wf, todo))
}

/**
 * What a calculation that took nothing from the reader's file needs from one,
 * in a sentence or two. Null when it did take something, or has no file above it.
 */
function tookNothing(wf: Workflow, todo: readonly ToDo[], id: string): string | null {
  const step = stepById(wf, id)
  const spec = step && stepTool(step)
  const example = onExample(wf, todo).filter(t => t.step === id)
  const order = runOrder(wf)
  const file = filesIn(wf).filter(f => order.indexOf(f) < order.findIndex(s => s.id === id)).pop()
  if (!step || !spec || !file?.csv || !example.length || uses(step).includes(file.id)) return null
  const name = stepName(file)
  const field = spec.fields.find(f => f.key === inputKey(example[0].input).field)
  const start = `This step uses nothing from ${name} yet.`
  if (field?.kind === 'triangle' && !triangleShaped(file.csv)) {
    return `${start} It needs a triangle: a row for each year, and ages such as 12, 24 and 36 as the column headers.`
  }
  if (field?.kind === 'table') {
    const needs = triangleShaped(file.csv) ? field.columns.filter(c => c.kind === 'number' && !c.optional) : matchColumns(file.csv, field).unmatched
    if (needs.length) return `${start} It needs ${listed(needs.map(c => c.label))}, and no column there has ${needs.length === 1 ? 'that name' : 'those names'}.`
  }
  return start
}

/**
 * Why a held step has no result, in a sentence: the input of its own still to
 * do, or the steps it is waiting on.
 */
export function heldReason(wf: Workflow, runs: ReadonlyMap<string, StepRun>, todo: readonly ToDo[], held: ReadonlyMap<string, string[]>, id: string): string | null {
  const on = held.get(id)
  if (!on) return null
  const nothing = tookNothing(wf, todo, id)
  if (nothing) return nothing
  // Held by a step above, whatever settings of its own are still to do.
  const own = on.includes(id) ? todo.filter(t => t.step === id) : []
  if (own.length === 1) return `${toDoLabel(wf, runs, own[0])} is ${own[0].status === 'missing' ? 'missing' : 'still the tool’s default'}.`
  if (own.length) {
    const missing = own.filter(t => t.status === 'missing').length
    return missing === own.length ? `${own.length} inputs are missing.`
      : missing ? `${own.length} inputs are missing or still the tool’s defaults.`
        : `${own.length} numbers are still the tool’s defaults.`
  }
  return `${waitingOn(wf, on)}.`
}

/** "Waiting on Chain Ladder", for a held step with nothing of its own to do. */
export function waitingOn(wf: Workflow, on: readonly string[]): string {
  const names = on.flatMap(id => { const s = stepById(wf, id); return s ? [stepName(s)] : [] })
  return `Waiting on ${names.length > 2 ? `${names[0]} and ${names.length - 1} more` : names.join(' and ')}`
}

/** A workflow run strictly, for a caller with no screen: where it stopped, and the results that stand. */
export interface StrictRun {
  status: 'finished' | 'stopped'
  /** The first step, in run order, with an input still to do. */
  at?: string
  /** Every input still to do. */
  todo: ToDo[]
  /** What each step that isn't held hands on, by step. */
  results: Map<string, ToolResult[]>
}

export function strictRun(wf: Workflow, resolve?: WorkflowResolver): StrictRun {
  const runs = evaluateWorkflow(wf, resolve)
  const todo = stillToDo(wf, runs)
  const held = heldBack(wf, todo)
  const results = new Map<string, ToolResult[]>()
  for (const s of runOrder(wf)) {
    const run = runs.get(s.id)
    if (run && !held.has(s.id) && !run.error) results.set(s.id, run.exits)
  }
  const at = held.keys().next().value
  return at === undefined ? { status: 'finished', todo, results } : { status: 'stopped', at, todo, results }
}

/** An input still to do, named: "Expected", or "Trend Fit: Points" for one inside a sub-workflow. */
export function toDoLabel(wf: Workflow, runs: ReadonlyMap<string, StepRun>, todo: Pick<ToDo, 'step' | 'input'>): string {
  const step = stepById(wf, todo.step)
  if (!step) return todo.input
  if (isAsk(step)) return ASK_LABEL[todo.input as AskToDo] ?? todo.input
  const spec = stepTool(step)
  if (spec) return inputLabel(spec, todo.input)
  const inner = runs.get(step.id)?.inner
  const cut = todo.input.indexOf('/')
  const target = inner && inner.workflow.steps.find(s => s.id === todo.input.slice(0, cut))
  if (!inner || !target) return todo.input
  const rest = toDoLabel(inner.workflow, inner.runs, { step: target.id, input: todo.input.slice(cut + 1) })
  return `${stepName(target)}: ${rest}`
}

/** The figure a step is known by in the list: its result's lead, with its own label. */
export function leadTile(run: StepRun | undefined): Tile | undefined {
  const result = headline(run)
  return result && tilesInOrder(result.tool, result.tiles)[0]
}

/** A step's result as one line, a series whole (`answerLine`). */
export const answerOf = (run: StepRun | undefined) => { const result = headline(run); return result && answerLine(result) }

export interface RowValue { label?: string; text: string }

/** What a step shows in a list: a result under its own label, or what a task or judgment answered. */
export function valueOf(step: WorkflowStep, runs: ReadonlyMap<string, StepRun>): RowValue | null {
  const result = headline(runs.get(step.id))
  return (result && answerLine(result)) ?? askAnswer(step, runs)
}

/**
 * What a step's card opens on: the input it ran on, with each published
 * figure or filed value kept as the reference the reader chose rather than the
 * number it was read as, so the card still says where it was published.
 */
export function cardInput(step: Pick<WorkflowStep, 'input' | 'changed'>, run: Pick<StepRun, 'input' | 'linked'> | undefined): ToolInput {
  const out: ToolInput = { ...(run?.input ?? step.input ?? {}) }
  const isRef = (v: unknown) => !!(assumptionRef(v) ?? filedRef(v))
  for (const [key, v] of Object.entries(step.input ?? {})) if (isRef(v) && !(key in (run?.linked ?? {}))) out[key] = v
  for (const [key, v] of Object.entries(step.changed ?? {})) if (isRef(v) && key in (run?.linked ?? {})) out[key] = v as FieldValue
  return out
}

/**
 * A workflow with every sub-workflow step named by what it resolves to now —
 * a library workflow renamed since it was added reads under its new name.
 */
export function withResolvedLabels(wf: Workflow, resolve: WorkflowResolver): Workflow {
  let changed = false
  const steps = wf.steps.map(s => {
    if (s.kind !== 'workflow') return s
    const title = resolve(s.ref)?.title
    if (!title || title === s.label) return s
    changed = true
    return { ...s, label: title }
  })
  return changed ? { ...wf, steps } : wf
}

/**
 * What of a tool card's input is the step's *own*: the fields the reader moved
 * off their defaults. Only these are stored, so a judgment the reader never
 * touched still reads as left at its default (`ToolResult.judgments`).
 */
export function stepOwnInput(spec: ToolSpec, input: ToolInput): ToolInput {
  const defaults = defaultInput(spec)
  return Object.fromEntries(Object.entries(input).filter(([key, value]) => JSON.stringify(value) !== JSON.stringify(defaults[key])))
}

/**
 * What a step stores after its card was edited: a value typed into an input
 * nothing fills is the reader's own; one typed over a linked value is kept in
 * `changed`, beside the link. The reader's own value under a link, and a
 * change made to a link that is quiet for the moment, are left as they were.
 */
export function stepEdits(spec: ToolSpec, step: WorkflowStep, run: Pick<StepRun, 'linked'> | undefined, input: ToolInput): Pick<WorkflowStep, 'input' | 'changed'> {
  const linked = run?.linked ?? {}
  const under = <T>(values: Record<string, T> | undefined, keep: (field: string) => boolean) =>
    Object.fromEntries(Object.entries(values ?? {}).filter(([key]) => keep(changedKey(key).field)))
  const own = { ...under(stepOwnInput(spec, input), f => !(f in linked)), ...under(step.input, f => f in linked) }
  const changed = { ...under(step.changed, f => !(f in linked)), ...changedFrom(spec, linked, input) }
  return { input: own, changed: Object.keys(changed).length ? changed : undefined }
}

// ─── Reading it back ─────────────────────────────────────────────────────────

const isObject = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === 'object' && !Array.isArray(v)
const KINDS: readonly StepKind[] = ['data', 'tool', 'workflow', 'task', 'judgment']

/**
 * What was typed over linked values, read back: a number, a word or a blank
 * under any key, a whole table only under a field's own key. Anything else is dropped.
 */
function parseChanged(raw: unknown): Record<string, ChangedValue> | null {
  if (!isObject(raw)) return null
  const out: Record<string, ChangedValue> = {}
  for (const [key, value] of Object.entries(raw)) {
    if (value === null || typeof value === 'string' || (typeof value === 'number' && Number.isFinite(value))) out[key] = value
    else if (!key.includes('.') && (isRows(value) || isObject(value))) out[key] = value as FieldValue
  }
  return Object.keys(out).length ? out : null
}

/** A stored link, or null for anything that isn't one. */
function parseLink(raw: unknown): Link | null {
  if (!isObject(raw) || typeof raw.from !== 'string') return null
  if (raw.via === 'answer') return { from: raw.from, via: 'answer' }
  if (raw.via === 'source' && typeof raw.source === 'string') return { from: raw.from, via: 'source', source: raw.source }
  const map = raw.via === 'csv' ? parseMapping({ map: raw.map })?.map : undefined
  return map ? { from: raw.from, via: 'csv', map } : null
}

/**
 * A stored workflow, read field by field: localStorage is the reader's own,
 * but a page must open whatever an older version or a hand edit left there. A
 * link from nowhere is dropped, and so is one that would close a loop. A
 * workflow saved before version 3 is put in the new shape first
 * (`lib/workflowOld.ts`); `lookup` finds the other stored workflows, as they
 * were stored, for the lines it drew into and out of sub-workflows.
 */
export function parseWorkflow(stored: unknown, lookup?: RawLookup): Workflow | null {
  if (!isObject(stored) || typeof stored.id !== 'string') return null
  const raw = stored.version === WORKFLOW_VERSION ? stored : fromOldShape(stored, lookup)
  const list: { step: WorkflowStep; links: [string, Link][]; sees: string[]; judgment?: Judgment }[] = []
  for (const s of Array.isArray(raw.steps) ? raw.steps : []) {
    if (!isObject(s) || typeof s.id !== 'string' || typeof s.ref !== 'string') continue
    if (!KINDS.includes(s.kind as StepKind) || list.some(x => x.step.id === s.id)) continue
    const step: WorkflowStep = { id: s.id, kind: s.kind as StepKind, ref: s.kind === 'task' ? TASK : s.kind === 'judgment' ? JUDGMENT : s.ref }
    if (step.kind === 'task') step.task = parseTask(s.task)
    if (typeof s.label === 'string') step.label = s.label
    if (typeof s.note === 'string') step.note = s.note
    if (typeof s.data === 'string') step.data = s.data
    const csv = s.ref === CSV_DATA || isDocument(step) || step.kind === 'task' ? parseCsvTable(s.csv) : null
    if (csv) step.csv = csv
    if (isObject(s.input)) step.input = s.input as ToolInput
    const changed = parseChanged(s.changed)
    if (changed) step.changed = changed
    for (const key of ['concepts', 'documents'] as const) {
      const names = Array.isArray(s[key]) ? [...new Set((s[key] as unknown[]).filter((v): v is string => typeof v === 'string' && !!v.trim()))] : []
      if (names.length) step[key] = names
    }
    list.push({
      step,
      sees: isAsk(step) && Array.isArray(s.sees) ? [...new Set(s.sees.filter((v): v is string => typeof v === 'string'))] : [],
      judgment: step.kind === 'judgment' ? parseJudgment(s.judgment) : undefined,
      links: Object.entries(isObject(s.links) ? s.links : {}).flatMap(([key, l]) => {
        const link = parseLink(l)
        return link ? [[key, link] as [string, Link]] : []
      }),
    })
  }
  const wf: Workflow = {
    id: stored.id,
    title: typeof raw.title === 'string' && raw.title.trim() ? raw.title : EMPTY_TITLE,
    goal: typeof raw.goal === 'string' ? raw.goal : '',
    updatedAt: typeof raw.updatedAt === 'number' ? raw.updatedAt : 0,
    version: WORKFLOW_VERSION,
    steps: list.map(x => x.step),
  }
  if (raw.strict === true) wf.strict = true
  for (const { step, links, sees, judgment } of list) {
    // The same two rules as a link's: from a step that is here, and never round in a loop.
    const usable = (id: string) => !!stepById(wf, id) && !upstream(wf, id).has(step.id)
    const seen = sees.filter(usable)
    if (seen.length) step.sees = seen
    if (judgment) step.judgment = { ...judgment, options: judgment.options.map(({ from, ...o }) => (from && usable(from) ? { ...o, from } : o)) }
    for (const [key, link] of links) {
      const from = linkStep(link)
      if (!stepById(wf, from) || upstream(wf, from).has(step.id)) continue
      step.links = { ...(step.links ?? {}), [key]: link }
    }
  }
  return wf
}

// ─── Templates ───────────────────────────────────────────────────────────────

export interface WorkflowTemplate {
  id: string
  title: string
  goal: string
  /** The steps, n1, n2… in order. `from` names the step above that fills each input. */
  steps: { kind: 'data' | 'tool'; ref: string; note?: string; concepts?: string[]; from?: Record<string, string> }[]
}

/**
 * A few workflows to start from, each one the chain a syllabus reading walks
 * through — built from the tools and concept pages the vault already has
 * (`workflow.test.ts` holds every ref to the engine and the vault). An input
 * no step above can fill has no link, so it reads as the tool's own default.
 */
export const TEMPLATES: WorkflowTemplate[] = [
  {
    id: 'reserve-review',
    title: 'Reserve review',
    goal: 'Estimate ultimate claims and the unpaid amount for each accident year by the development method, then by Bornhuetter-Ferguson, and compare the two.',
    steps: [
      { kind: 'tool', ref: 'reserving.age_to_age_factors', note: 'Select the averages from the triangle.', concepts: ['Chain Ladder Method'] },
      { kind: 'tool', ref: 'reserving.development_to_ultimate', from: { factors: 'n1' } },
      { kind: 'tool', ref: 'reserving.chain_ladder', from: { 'rows.latest': 'n1', 'rows.cdf': 'n2' } },
      { kind: 'tool', ref: 'reserving.bornhuetter_ferguson', from: { 'rows.latest': 'n1', 'rows.cdf': 'n2' } },
    ],
  },
  {
    id: 'rate-indication',
    title: 'Rate indication',
    goal: 'Find the indicated rate change by the loss ratio method: premium at current rates, trended losses and the permissible loss ratio.',
    steps: [
      { kind: 'tool', ref: 'ratemaking.on_level_factors', note: 'Bring each year’s premium to current rates.' },
      { kind: 'tool', ref: 'ratemaking.trend_fit' },
      { kind: 'tool', ref: 'ratemaking.trend_factor', from: { trend: 'n2' } },
      { kind: 'tool', ref: 'ratemaking.expense_ratios' },
      { kind: 'tool', ref: 'ratemaking.permissible_loss_ratio', from: { fixed: 'n4', variable: 'n4' } },
      { kind: 'tool', ref: 'ratemaking.loss_ratio_method', from: { fixed: 'n5', variable: 'n5', profit: 'n5' } },
    ],
  },
  {
    id: 'bond-risk',
    title: 'Bond pricing and risk',
    goal: 'Price a bond from its yield, then measure how sensitive that price is to a change in rates.',
    steps: [
      { kind: 'data', ref: 'data.yield_curve' },
      { kind: 'tool', ref: 'finance.bond_yield' },
      { kind: 'tool', ref: 'finance.bond_price', from: { face: 'n2', coupon: 'n2', redemption: 'n2', years: 'n2', m: 'n2', yield: 'n2' } },
      { kind: 'tool', ref: 'finance.duration_convexity', from: { i: 'n3', flows: 'n3' }, concepts: ['Duration'] },
    ],
  },
]

/** A template as a fresh workflow. */
export function fromTemplate(t: WorkflowTemplate, id: string, now: number): Workflow {
  const refs = new Map(t.steps.map((s, i) => [`n${i + 1}`, s.ref]))
  return {
    ...newWorkflow(id, now, t.title),
    goal: t.goal,
    steps: t.steps.map((s, i) => tidy({
      id: `n${i + 1}`,
      kind: s.kind,
      ref: s.ref,
      ...(s.note ? { note: s.note } : {}),
      links: Object.fromEntries(Object.entries(s.from ?? {}).map(([input, from]) => [input, { from, via: 'source' as const, source: sourceId(s.ref, input, refs.get(from)!) }])),
      ...(s.concepts ? { concepts: [...s.concepts] } : {}),
    })),
  }
}
