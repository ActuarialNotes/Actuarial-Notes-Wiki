/**
 * **Connecting an input** (docs/workflows-redesign.md, Phase 3): what one
 * input of a step can be filled from, the few ways offered under it on the
 * step, and the edits each choice makes. What a source *is* stays in
 * `workflowSources.ts`; this reads it against one workflow. Pure and tested.
 *
 * An input is named by the key a link is held under: a field (`trend`,
 * `triangle`) or a column of a table (`rows.cdf`). A column no tool can fill
 * alone is chosen with the rest of its table, under the table's own key.
 */

import { TOOLS, defaultInput, toolById, type TableField, type TableRow, type ToolField, type ToolInput, type ToolSpec } from './tools'
import { inputLabel, marksDefault } from './toolTemplate'
import { guessMapping, triangleShaped, type CsvTable, type FieldMap } from './workflowCsv'
import { givesNumber } from './workflowAsk'
import { inputKey, sourcesFor, type WorkflowSource } from './workflowSources'
import {
  CSV_DATA,
  addStep,
  autoFill,
  kindOfTool,
  linkStep,
  outputs,
  runOrder,
  stepTable,
  stepTool,
  unlink,
  upstream,
  uses,
  withoutLinks,
  type Link,
  type NewStep,
  type StepRun,
  type Workflow,
  type WorkflowResolver,
  type WorkflowStep,
} from './workflow'

const stepOf = (wf: Workflow, id: string) => wf.steps.find(s => s.id === id)
const fieldOf = (spec: ToolSpec, key: string): ToolField | undefined => spec.fields.find(f => f.key === inputKey(key).field)

/** The input a line of the card stands for: its own column where a tool can fill it, else its whole table. */
export function connectKey(step: Pick<WorkflowStep, 'kind' | 'ref' | 'links'>, key: string): string {
  const { field, column } = inputKey(key)
  if (column === undefined || step.links?.[key]) return key
  return sourcesFor(step.ref).some(s => s.input === key) ? key : field
}

/** The link that fills an input: its own, or its whole table's. */
function linkKey(step: Pick<WorkflowStep, 'links'>, key: string): string | undefined {
  const { field } = inputKey(key)
  return step.links?.[key] ? key : step.links?.[field] ? field : undefined
}

/** The step an input's value comes from, if a link fills it. */
export function filledBy(step: Pick<WorkflowStep, 'links'>, key: string): string | undefined {
  const at = linkKey(step, key)
  return at && linkStep(step.links![at])
}

/** What an input is called: "CDF"; for a whole table, the columns it is filled by: "Period", "Value". */
export function inputNames(spec: ToolSpec, key: string, link?: Link): string[] {
  const field = fieldOf(spec, key)
  if (field?.kind !== 'table' || inputKey(key).column !== undefined) return [inputLabel(spec, key)]
  const map = link?.via === 'csv' && link.map.kind === 'columns' ? link.map.columns : null
  return field.columns.filter(c => (map ? map[c.key] !== undefined : !c.optional)).map(c => c.label)
}

/** The sources that fill an input, in the registry's order. */
const sourcesOf = (spec: ToolSpec, key: string) => sourcesFor(spec.id).filter(s => s.input === key)

const TABLED: readonly ToolField['kind'][] = ['table', 'triangle', 'number', 'date']

/**
 * Which of a table's columns fill one input, guessed by name or kind. Where
 * the rest of the input's table is already filled or typed, only the asked
 * column and the one that names the rows are taken, so nothing else moves.
 */
export function guessFor(table: CsvTable, spec: ToolSpec, step: Pick<WorkflowStep, 'links' | 'input'>, key: string): FieldMap | null {
  const { field: name, column } = inputKey(key)
  const map = guessMapping(table, spec)[name]
  const field = fieldOf(spec, key)
  if (!map || column === undefined || field?.kind !== 'table' || map.kind !== 'columns') return map ?? null
  if (map.columns[column] === undefined) return null
  const others = step.input?.[name] !== undefined || Object.keys(step.links ?? {}).some(k => k !== key && inputKey(k).field === name)
  if (!others) return map
  return { kind: 'columns', columns: Object.fromEntries(Object.entries(map.columns).filter(([k]) => k === column || k === field.columns[0].key)) }
}

/** One step an input can be filled from. */
export type FromStep =
  | { step: string; via: 'source'; link: Link; how: string }
  /** A task's number, or the one a judgment chose. */
  | { step: string; via: 'answer'; link: Link; how: string }
  /** A CSV, a document's table or a task's: which column it is has still to be chosen. */
  | { step: string; via: 'table'; guessed: boolean }

/** A source's `how`, or the tool's own line where it only says the tool's name. */
const howOf = (s: WorkflowSource) => (s.how === `From ${toolById(s.tool)?.name}` ? toolById(s.tool)!.answers : s.how)

export interface InputChoices {
  /** Steps already here that can fill it, in run order. */
  here: FromStep[]
  /** Tools that could fill it, not here yet. */
  add: { tool: ToolSpec; source: WorkflowSource; how: string }[]
  /** Whether a CSV can. */
  csv: boolean
}

/** Everything one input can be filled from. A step that rests on this one is left out: it would close a loop. */
export function inputChoices(wf: Workflow, id: string, key: string, resolve?: WorkflowResolver): InputChoices {
  const step = stepOf(wf, id)
  const spec = step && stepTool(step)
  const field = spec && fieldOf(spec, key)
  if (!step || !spec || !field) return { here: [], add: [], csv: false }
  const sources = sourcesOf(spec, key)
  const tabled = TABLED.includes(field.kind)
  const here = runOrder(wf).flatMap((from): FromStep[] => {
    if (from.id === id || upstream(wf, from.id).has(id)) return []
    const table = stepTable(from)
    if (table) return tabled ? [{ step: from.id, via: 'table', guessed: !!guessFor(table, spec, step, key) }] : []
    if (field.kind === 'number' && givesNumber(from)) return [{ step: from.id, via: 'answer', link: { from: from.id, via: 'answer' }, how: from.task ? 'Its answer' : 'The option chosen' }]
    for (const place of outputs(from, resolve)) {
      const source = sources.find(s => s.tool === place.spec.id)
      if (source) return [{ step: from.id, via: 'source', link: { from: place.path, via: 'source', source: source.id }, how: howOf(source) }]
    }
    return []
  })
  const have = new Set(here.map(h => stepOf(wf, h.step)!.ref))
  return {
    here,
    // A tool isn't offered as a new step to fill its own input: that is a second copy of the step being filled.
    add: sources.filter(s => !have.has(s.tool) && s.tool !== spec.id).map(source => ({ tool: toolById(source.tool)!, source, how: howOf(source) })),
    csv: tabled,
  }
}

/** One of the ways offered under an input that is still a default or missing. */
export type Filler =
  | { kind: 'use'; from: FromStep }
  /** The reader's file, none of whose columns is named for this input: which one it is has to be chosen. */
  | { kind: 'columns'; from: FromStep }
  | { kind: 'add'; tool: ToolSpec; source: WorkflowSource }
  | { kind: 'csv' }

/**
 * The ways to fill an input nothing fills yet, the one to draw first. For a
 * whole table or triangle that is the reader's own data: a file here that fits,
 * else uploading one, with a tool that could make it after. For any other
 * input it is the nearest step above that can fill it, else a tool that could.
 * A file of the reader's that no column could be matched in is offered first,
 * to choose from. Typing is not offered: the box is there to type in. Every
 * other way is behind the input's own popup.
 */
export function fillers(wf: Workflow, id: string, key: string, resolve?: WorkflowResolver): Filler[] {
  const step = stepOf(wf, id)
  const field = step && stepTool(step) && fieldOf(stepTool(step)!, key)
  if (!step || !field) return []
  const { here, add } = inputChoices(wf, id, key, resolve)
  const order = runOrder(wf)
  const at = order.findIndex(s => s.id === id)
  // Nearest above first, then any below that doesn't rest on it.
  const far = (h: FromStep) => {
    const i = order.findIndex(s => s.id === h.step)
    return i < at ? at - i : order.length + i
  }
  const near = [...here].sort((a, b) => far(a) - far(b))
  const grid = field.kind === 'table' || field.kind === 'triangle'
  const fits = grid ? near.find(h => h.via === 'table' && h.guessed) : undefined
  const made = near.find(h => h.via !== 'table')
  // A column is one step's to fill; a whole table or triangle is data, and the reader's comes before any tool's.
  const whole = grid && inputKey(key).column === undefined
  const use = whole ? fits ?? made : made ?? fits
  const tool: Filler[] = add.length ? [{ kind: 'add', tool: add[0].tool, source: add[0].source }] : []
  const ways: Filler[] = use ? [{ kind: 'use', from: use }]
    : whole ? [{ kind: 'csv' }, ...tool]
      : tool.length ? tool : grid ? [{ kind: 'csv' }] : []
  // A choice is already a row that opens its options, and left as it is it isn't still to do.
  if (field.kind === 'choice') return use ? ways : []
  // Its columns are chosen together, so it is offered once, under the first number the table needs.
  const { column } = inputKey(key)
  const lead = field.kind === 'table' && (column === undefined || column === field.columns.find(c => marksDefault(field, c.key))?.key)
  const file = lead && use === undefined ? near.find(h => {
    const from = stepOf(wf, h.step)
    return h.via === 'table' && from?.ref === CSV_DATA && !!from.csv && !triangleShaped(from.csv)
  }) : undefined
  return file ? [{ kind: 'columns', from: file }, ...ways.filter(w => w.kind !== 'csv')] : ways
}

/** Is there anything to choose between for an input, past typing it? */
export function hasSources(spec: ToolSpec, key: string): boolean {
  return sourcesOf(spec, key).length > 0 || fieldOf(spec, key)?.kind === 'triangle'
}

// ─── The edits ───────────────────────────────────────────────────────────────

const put = (wf: Workflow, id: string, now: number, edit: (step: WorkflowStep) => WorkflowStep): Workflow =>
  ({ ...wf, steps: wf.steps.map(s => (s.id === id ? edit(s) : s)), updatedAt: now })

/** What was typed over an input's linked value, dropped with the link it stood over. */
function withoutChanged(step: WorkflowStep, key: string): WorkflowStep {
  const { field, column } = inputKey(key)
  const kept = Object.entries(step.changed ?? {}).filter(([k]) => !(k === field || (k.startsWith(`${field}.`) && (column === undefined || k.startsWith(`${key}.`)))))
  const { changed: _changed, ...rest } = step
  return kept.length ? { ...rest, changed: Object.fromEntries(kept) } : rest
}

/** Fill an input from a step, in place of whatever filled it. A value of the reader's own is kept under the link. */
export function linkInput(wf: Workflow, id: string, key: string, link: Link, now: number): Workflow {
  const { field, column } = inputKey(key)
  return put(wf, id, now, step => {
    const gone = Object.keys(step.links ?? {}).filter(k => k === key || (column === undefined && inputKey(k).field === field))
    const next = withoutChanged(withoutLinks(step, gone), key)
    return { ...next, links: { ...next.links, [key]: link } }
  })
}

/** Stop filling an input from a step, and keep the numbers it holds as the reader's own. */
export function typeInput(wf: Workflow, id: string, key: string, run: Pick<StepRun, 'input'> | undefined, now: number): Workflow {
  const step = stepOf(wf, id)
  const at = step && linkKey(step, key)
  if (!step || !at) return wf
  const { field } = inputKey(key)
  const held = run?.input?.[field]
  return put(unlink(wf, id, [at], now), id, now, s => (held === undefined ? s : { ...s, input: { ...(s.input ?? {}), [field]: held } }))
}

/** Put an input back to the tool's own numbers. The other columns of its table stay as they are. */
export function defaultInputOf(wf: Workflow, id: string, key: string, run: Pick<StepRun, 'input'> | undefined, now: number): Workflow {
  const step = stepOf(wf, id)
  const spec = step && stepTool(step)
  if (!step || !spec) return wf
  const { field, column } = inputKey(key)
  const at = linkKey(step, key)
  // A whole table's link goes with one of its columns, so what the rest hold is kept as the reader's.
  const held = column !== undefined && at === field ? run?.input?.[field] : step.input?.[field]
  return put(at ? unlink(wf, id, [at], now) : wf, id, now, linked => {
    // A column typed in beside linked ones is kept as a change over them.
    const s = withoutChanged(linked, key)
    const { [field]: _own, ...input } = (s.input ?? {}) as ToolInput
    if (column !== undefined && Array.isArray(held)) {
      const own = (fieldOf(spec, key) as TableField).default
      const rows = (held as TableRow[]).map((r, i) => ({ ...r, [column]: own[i]?.[column] ?? null }))
      if (JSON.stringify(rows) !== JSON.stringify(defaultInput(spec)[field])) input[field] = rows
    }
    const { input: _input, ...rest } = s
    return Object.keys(input).length ? { ...rest, input } : rest
  })
}

/**
 * Add a step to fill one input of another: straight above it, itself filled in
 * from the steps above, and the input linked to it. With no source (a CSV),
 * the columns are for the reader to choose.
 */
export function addStepFor(wf: Workflow, step: NewStep, into: string, key: string, source: WorkflowSource | null, now: number, resolve?: WorkflowResolver): { workflow: Workflow; id: string; linked: string[] } {
  // In run order, so every step drawn above the input's is above the new one too.
  const ordered = { ...wf, steps: runOrder(wf) }
  const at = ordered.steps.findIndex(s => s.id === into)
  const added = addStep(ordered, step, now)
  const mine = added.workflow.steps[added.workflow.steps.length - 1]
  const steps = [...ordered.steps]
  steps.splice(Math.max(0, at), 0, mine)
  const filled = autoFill({ ...added.workflow, steps }, added.id, now, { resolve })
  const workflow = source ? linkInput(filled.workflow, into, key, { from: added.id, via: 'source', source: source.id }, now) : filled.workflow
  return { workflow, id: added.id, linked: filled.linked }
}

// ─── The order ───────────────────────────────────────────────────────────────

/** Can a step trade places with the one above (-1) or below (1)? Not past one it uses, or one that uses it. */
export function canMove(wf: Workflow, id: string, by: -1 | 1): boolean {
  const order = runOrder(wf)
  const i = order.findIndex(s => s.id === id)
  const other = order[i + by]
  if (i < 0 || !other) return false
  return by < 0 ? !uses(order[i]).includes(other.id) : !uses(other).includes(id)
}

export function moveStep(wf: Workflow, id: string, by: -1 | 1, now: number): Workflow {
  if (!canMove(wf, id, by)) return wf
  const steps = runOrder(wf)
  const i = steps.findIndex(s => s.id === id)
  ;[steps[i], steps[i + by]] = [steps[i + by], steps[i]]
  return { ...wf, steps, updatedAt: now }
}

// ─── What to add next ────────────────────────────────────────────────────────

/** The tools not here yet that a step here can fill something of, most inputs first. */
export function canUseHere(wf: Workflow, after: string | null, resolve?: WorkflowResolver): { tool: ToolSpec; inputs: number }[] {
  if (!after) return []
  const have = new Set(wf.steps.map(s => s.ref))
  return TOOLS.filter(t => !have.has(t.id))
    .map(tool => ({ tool, inputs: addStep(wf, { kind: kindOfTool(tool), ref: tool.id }, wf.updatedAt, after, resolve).linked.length }))
    .filter(o => o.inputs > 0)
    .sort((a, b) => b.inputs - a.inputs)
}
