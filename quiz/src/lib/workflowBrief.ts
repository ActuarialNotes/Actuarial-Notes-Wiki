/**
 * **A workflow, for Claude** (docs/workflows.md) — the brief *Copy for
 * Claude* puts on the clipboard, to paste into Claude or ChatGPT with the
 * Actuarial Notes connector added (docs/ai-connector.md).
 *
 * The app never calls a model and never holds a key: the reader's assistant
 * runs the workflow through the connector's own tools — `run_tool` and
 * `describe_tool` on the same engine as the cards, `get_concept` for the
 * notes. The brief carries the workflow as it stands — every step in run
 * order, what it is for, and for a calculation where each input comes from
 * (a step by name, a file's column, a published figure, a value the reader
 * typed over a linked one, or still the tool's own), the whole input to run and
 * what it gave — and the connector's contract as instructions: every figure
 * from `run_tool`, defaults named as not the reader's yet, nothing invented,
 * warnings quoted. The published figures are listed once more at the foot,
 * each with its document.
 *
 * The input is given whole, defaults included, and never cut: a calculator
 * given no value for a field runs on its worked example's.
 */

import {
  CSV_DATA,
  CUSTOM_DATA,
  cardInput,
  changedEntries,
  changedText,
  heldIn,
  heldReason,
  isDocument,
  kindLabel,
  linkStep,
  runOrder,
  stepName,
  stepStatus,
  stepTable,
  stepTool,
  stillToDo,
  tableMap,
  type Link,
  type StepRun,
  type Workflow,
  type WorkflowStep,
} from './workflow'
import { askToDo, askUses, isAsk, optionNumber } from './workflowAsk'
import type { ToolSpec } from './tools'
import { periodLabel } from './tools/filings'
import { inputLabel, marksDefault, shownValue } from './toolTemplate'
import { csvText, mappingSentences } from './workflowCsv'
import { answersText } from './workflowRead'
import { inputKey } from './workflowSources'
import { formatPublished, type SourceResource } from './coworkSources'

/** What the brief says about a source step's document: the catalogue's entry, and who published it. */
export type SourceLookup = (ref: string) => { resource: SourceResource; publisher?: string } | undefined

/** What a strict run adds to the brief: stop where the workflow would. */
export const STRICT_RUN = [
  'This is a strict run:',
  '- A step with an input marked missing, or still the tool\'s own number, doesn\'t run. Neither does a step that takes anything from it, or a task or judgment that isn\'t answered and approved.',
  '- Stop at the first step like that. Tell me which input it needs, give the results of the steps that did run, and wait for me. Don\'t run it on the tool\'s numbers to show me what it would give.',
  '- A step below that has no result written here for the same reason.',
].join('\n')

export const HOW_TO_RUN = [
  'Work through the steps in order, with the Actuarial Notes connector:',
  '- Every figure comes from `run_tool`. Never do the arithmetic yourself, not even a sum.',
  '- Run a step on the whole input shown for it. The values it takes from earlier steps are already in it. If you change an earlier step, pass its new result into the steps that take from it, but keep any value I changed. Call `describe_tool` first.',
  '- Where a step names a concept it rests on, `get_concept` and use what the page says (a method\'s steps, a definition, a judgment) in that step.',
  '- A sub-workflow step is a workflow of its own: run its steps in the order listed under it. What it takes from the steps above goes into the steps inside it that are named; its last steps hand on to what follows.',
  '- For data I uploaded, the columns mapped into a tool are already in that tool\'s input. Use the rest of the file only as the steps say.',
  '- A source step is a published document I work from. Its figures are the ones I read off it into the table shown; a blank cell is a figure I have not read yet. Ask me for it, never fill it in.',
  '- Some inputs are still the tool\'s own: its example\'s numbers, or the choices it starts with. Each step names them. I haven\'t chosen those yet, so never present a result that rests on them as final.',
  '- An input written `{"assumption": …}` or `{"filed": …}` is a published figure. Pass it as it is written, so the run records its source.',
  '- Invent no data. If a step needs figures the workflow does not hold, say exactly what is missing rather than assuming a value.',
  '- Quote every warning a tool returns.',
  '',
  'Finish with a short report: the answer to the goal, a line per step with its headline result, the inputs that are still the tool\'s own, the warnings, and what I should check before relying on it.',
].join('\n')

/** The names of a step's inputs, each with the key `run_tool` takes it under. */
const named = (spec: ToolSpec, inputs: readonly string[]) => inputs.map(i => `${inputLabel(spec, i)} (\`${i}\`)`).join(', ')

/**
 * Where one calculation's linked inputs come from: a line for each step, a
 * sentence for each column of a file, and the links that bring nothing yet.
 * `arrived` is the inputs each step filled on this run.
 */
function linkLines(
  wf: Workflow,
  spec: ToolSpec,
  links: readonly (readonly [string, Link])[],
  arrived: readonly { from: string; fields: readonly string[] }[],
  label: (id: string) => string,
): string[] {
  const lines: string[] = []
  const filled = new Set(arrived.flatMap(a => a.fields))
  const tables = new Set(links.flatMap(([, l]) => (l.via === 'csv' ? [l.from] : [])))
  for (const { from, fields } of arrived) {
    const mapped = fields.filter(f => links.some(([input, l]) => input === f && l.via === 'csv' && l.from === from))
    const table = tables.has(from) && mapped.length === fields.length ? wf.steps.find(s => s.id === from) : undefined
    if (table) lines.push(`From ${label(from)}: ${mappingSentences(stepTable(table)!, spec, tableMap({ links: Object.fromEntries(links.filter(([input]) => fields.includes(input))) }, from)).join(' ')}`)
    else lines.push(`From ${label(from)}: ${named(spec, fields)}`)
  }
  const waiting = new Map<string, string[]>()
  for (const [input, link] of links) {
    if (filled.has(input)) continue
    const from = linkStep(link)
    waiting.set(from, [...(waiting.get(from) ?? []), input])
  }
  for (const [from, inputs] of waiting) lines.push(`Waiting on ${label(from)}, which has nothing to give yet: ${named(spec, inputs)}`)
  return lines
}

/**
 * One calculation: where each input comes from, whose the rest are, the input
 * to run and what it gave — or why it can't run.
 */
function calculationLines(wf: Workflow, step: WorkflowStep, spec: ToolSpec, run: StepRun | undefined, label: (id: string) => string, held?: string | null): string[] {
  const lines = linkLines(wf, spec, Object.entries(step.links ?? {}), run?.piped ?? [], label)
  for (const e of changedEntries(spec, step, run)) {
    const whole = !e.column && (e.field.kind === 'table' || e.field.kind === 'triangle')
    if (whole) lines.push(`I changed the rows of ${e.field.label}${e.from ? `, so they no longer follow ${label(e.from)}` : ''}. Keep mine.`)
    else {
      // A published figure is kept as the reference it was chosen by; the run holds its number.
      const mine = e.value !== null && typeof e.value === 'object' ? run?.input?.[e.field.key] : e.value
      const what = e.column ? `${e.row}’s ${e.column.label}` : e.field.label
      lines.push(`I changed ${what} to ${changedText(e, mine)}${e.from ? `, over ${changedText(e, e.linked)} from ${label(e.from)}` : ''}. Keep mine.`)
    }
  }
  const status = Object.entries(stepStatus(step, run))
  const missing = status.flatMap(([input, s]) => (s === 'missing' ? [input] : []))
  const numbers = status.flatMap(([input, s]) => {
    const { field, column } = inputKey(input)
    return s === 'default' && marksDefault(spec.fields.find(f => f.key === field)!, column) ? [input] : []
  })
  const choices = status.flatMap(([input, s]) => {
    const field = spec.fields.find(f => f.key === input)
    return s === 'default' && field?.kind === 'choice' ? [input] : []
  })
  if (missing.length) lines.push(`Missing, so ask me: ${named(spec, missing)}`)
  if (numbers.length) lines.push(`Still the tool’s own numbers, not mine: ${named(spec, numbers)}`)
  if (choices.length) lines.push(`Still the tool’s own choices, not mine: ${named(spec, choices)}`)
  if (run?.input) lines.push(`Input: ${JSON.stringify(cardInput(step, run))}`)
  if (held) lines.push(`No result: ${held}`)
  else if (run?.result) {
    lines.push(`Result: ${run.result.summary}`)
    if (run.result.warnings.length) lines.push(`Warnings: ${run.result.warnings.join(' ')}`)
  } else if (run?.error) {
    lines.push(`It can’t run on that input: ${run.error}`)
  }
  return lines
}

/** What the workflow brings into a sub-workflow, by the step inside it that takes it. */
function intoLines(wf: Workflow, step: WorkflowStep, run: StepRun, label: (id: string) => string): string[] {
  return run.inner!.workflow.steps.flatMap(target => {
    const spec = stepTool(target)
    const links = Object.entries(step.links ?? {}).flatMap(([key, link]) => (key.startsWith(`${target.id}/`) ? [[key.slice(target.id.length + 1), link] as const] : []))
    if (!spec || !links.length) return []
    const lead = `${stepName(target)}: `
    const arrived = run.piped
      .map(p => ({ from: p.from, fields: p.fields.flatMap(f => (f.startsWith(lead) ? [f.slice(lead.length)] : [])) }))
      .filter(p => p.fields.length)
    return linkLines(wf, spec, links, arrived, label).map(l => `Into its ${stepName(target)}. ${l}`)
  })
}

/**
 * A task or a judgment, as the assistant is to treat it: do the one, in the
 * form asked for, and only advise on the other. The approver's name stays here.
 */
function askLines(wf: Workflow, step: WorkflowStep, runs: ReadonlyMap<string, StepRun>, label: (id: string) => string, held?: ReadonlyMap<string, string[]>): string[] {
  const todo = askToDo(wf, step, runs)
  const may = [...new Set(askUses(step))].map(label)
  const lines: string[] = []
  if (step.task) {
    const { instructions, form, answer } = step.task
    lines.push(`What to do: ${instructions.trim() || 'not written yet, so ask me.'}`)
    lines.push(may.length ? `Use only these steps for it: ${may.join(', ')}.` : 'It uses no other step.')
    const columns = step.csv?.columns.join(', ')
    lines.push(`Answer as: ${form === 'words' ? 'words.' : form === 'number' ? 'one number, with where it comes from.' : `a table with the columns ${columns}. Fill every cell, and tell me which you could not.`}`)
    if (todo.includes('answer') || todo.includes('instructions')) lines.push('Not answered yet. Answer it for me to check.')
    else {
      lines.push(form === 'table' ? 'My answer so far:' : `My answer so far: ${answer?.trim()}`)
      if (form === 'table') lines.push('', '```csv', csvText(step.csv!), '```')
      if (todo.includes('recheck')) lines.push('A step it uses, or what it asks, has changed since then. Answer it again.')
    }
    return lines
  }
  const j = step.judgment!
  lines.push(`Question: ${j.question.trim() || 'not written yet, so ask me.'}`)
  if (may.length) lines.push(`Weigh: ${may.join(', ')}.`)
  lines.push('Options:')
  for (const o of j.options.filter(x => x.label.trim())) {
    // A strict run gives no figure from a step it holds.
    const n = o.from && held?.has(o.from) ? undefined : optionNumber(o, runs)
    lines.push(`- ${o.label.trim()}${n ? `: ${'text' in n ? n.text : shownValue(n.value, n.unit)}` : ''}`)
  }
  const choice = j.options.find(o => o.id === j.choice)
  if (choice && !todo.length) lines.push(`I approved: ${choice.label.trim()}. Why: ${j.reason!.trim()}`)
  else {
    if (choice) lines.push(`I am leaning towards: ${choice.label.trim()}${j.reason?.trim() ? `. Why: ${j.reason.trim()}` : ''}`)
    lines.push('Not approved. Say which option you would choose and why, then stop and wait for my decision before any step that uses it. Never decide it for me.')
  }
  return lines
}

/** A sub-workflow's own steps, in their run order, each with what it runs on now. */
function innerLines(run: StepRun | undefined, depth: number, held?: string | null): string[] {
  if (!run?.inner) return []
  const { workflow: inner, runs } = run.inner
  const indent = '  '.repeat(depth)
  const lines: string[] = []
  // Its steps are numbered from 1 again, so inside it a step goes by its name.
  const label = (id: string) => inner.steps.filter(s => s.id === id).map(stepName)[0] ?? id
  runOrder(inner).forEach((n, i) => {
    const spec = stepTool(n)
    lines.push(`${indent}${i + 1}. ${stepName(n)} — ${kindLabel(n)}${spec ? ` (\`${spec.id}\`)` : ''}`)
    if (n.note?.trim()) lines.push(`${indent}   Note: ${n.note.trim()}`)
    const r = runs.get(n.id)
    if (n.kind === 'workflow') lines.push(...innerLines(r, depth + 1, held))
    else if (isAsk(n)) lines.push(...askLines(inner, n, runs, label).map(l => `${indent}   ${l}`))
    else if (spec) lines.push(...calculationLines(inner, n, spec, r, label, held).map(l => `${indent}   ${l}`))
  })
  return lines
}

/** A document the work rests on, as the brief names it. */
function documentLines(found: { resource: SourceResource; publisher?: string }): string[] {
  const { resource, publisher } = found
  const lines = [`A document I work from: ${[publisher, resource.title].filter(Boolean).join(', ')} (${formatPublished(resource.published)}).`]
  if (resource.url) lines.push(`Published at: ${resource.url}`)
  if (resource.sample) lines.push('A sample entry: it stands for this kind of document, not a particular one. Do not cite it as a document.')
  lines.push(`What it is: ${resource.summary}`)
  return lines
}

interface PublishedUse {
  /** The document, once: its publisher, title and edition, or an insurer's filing. */
  document: string
  /** The figure, where the document prints it, and the input that uses it. */
  uses: string[]
}

/** Every published figure the workflow runs on, sub-workflows included, under the document it is from. */
export function publishedIn(wf: Workflow, runs: ReadonlyMap<string, StepRun>, label: (step: WorkflowStep) => string = stepName): PublishedUse[] {
  const out = new Map<string, string[]>()
  const add = (document: string, use: string) => out.set(document, [...(out.get(document) ?? []), use])
  for (const step of runOrder(wf)) {
    const run = runs.get(step.id)
    if (run?.inner) for (const p of publishedIn(run.inner.workflow, run.inner.runs)) for (const use of p.uses) add(p.document, `${use}, inside ${label(step)}`)
    const spec = stepTool(step)
    for (const j of run?.result?.judgments ?? []) {
      const field = spec?.fields.find(f => f.key === j.field)
      const value = field?.kind === 'number' ? shownValue(Number(j.value), field.unit) : String(j.value)
      const used = `used as ${j.label} in ${label(step)}`
      if (j.source) {
        const s = j.source
        add(
          `${s.publisher}, ${s.title} (${s.edition})${s.document ? `, ${s.document}` : ''}`,
          `${s.label}: ${value}, ${s.locator}${s.verdict === 'verified' ? '' : ' (not fact checked)'}, ${used}`,
        )
      }
      if (j.filed) add(`${j.filed.publisher}, ${j.filed.name}, ${periodLabel(j.filed.period)}, ${j.filed.return}`, `${j.filed.label}: ${value}, page ${j.filed.page} line ${j.filed.line}, ${used}`)
    }
  }
  return [...out].map(([document, uses]) => ({ document, uses }))
}

/** The workflow as a brief for an assistant with the Actuarial Notes connector. */
export function describeWorkflow(wf: Workflow, runs: Map<string, StepRun>, sources?: SourceLookup): string {
  const order = runOrder(wf)
  const number = new Map(order.map((s, i) => [s.id, i + 1]))
  const label = (id: string) => {
    const s = wf.steps.find(m => m.id === id)
    return s ? `step ${number.get(id)} (${stepName(s)})` : id
  }
  const todo = stillToDo(wf, runs)
  const held = heldIn(wf, todo)
  const lines: string[] = []
  lines.push(`# Workflow: ${wf.title}`)
  lines.push('')
  lines.push(wf.goal.trim() ? `Goal: ${wf.goal.trim()}` : 'Goal: none given. Work out what the workflow computes and report that.')
  lines.push('')
  lines.push(HOW_TO_RUN)
  lines.push('')
  if (wf.strict) lines.push(STRICT_RUN, '')
  lines.push(`## Steps, in run order (${order.length})`)
  for (const step of order) {
    lines.push('')
    const spec = stepTool(step)
    const run = runs.get(step.id)
    lines.push(`### ${number.get(step.id)}. ${stepName(step)} — ${kindLabel(step)}${spec ? ` (\`${spec.id}\`)` : ''}`)
    if (spec) lines.push(`Answers: ${spec.answers}`)
    if (step.note?.trim()) lines.push(`Note: ${step.note.trim()}`)
    if (step.concepts?.length) lines.push(`Rests on: ${step.concepts.join(', ')} (read with \`get_concept\`)`)
    for (const ref of step.documents ?? []) {
      const found = sources?.(ref)
      if (found) lines.push(...documentLines(found))
    }
    if (step.kind === 'workflow') {
      if (!run?.inner) {
        lines.push(run?.error ?? 'A sub-workflow that is no longer in my library.')
      } else {
        if (run.inner.workflow.goal.trim()) lines.push(`Its goal: ${run.inner.workflow.goal.trim()}`)
        lines.push(...intoLines(wf, step, run, label))
        lines.push(`A sub-workflow of ${run.inner.workflow.steps.length} steps, in run order:`)
        const why = heldReason(wf, runs, todo, held, step.id)
        if (why) lines.push(`No result: ${why}`)
        lines.push(...innerLines(run, 1, why))
      }
    } else if (isAsk(step)) {
      lines.push(...askLines(wf, step, runs, label, held))
    } else if (step.ref === CSV_DATA) {
      if (step.csv) {
        lines.push(`My data, uploaded as ${step.csv.name} (${step.csv.rows.length} rows):`)
        lines.push('', '```csv', csvText(step.csv), '```')
        const said = answersText(step.csv)
        if (said) lines.push(said)
      } else lines.push('My uploaded data. The file was lost, so ask me for it.')
    } else if (isDocument(step)) {
      const found = sources?.(step.ref)
      lines.push(...(found ? documentLines(found) : [`A document I work from: ${stepName(step)}.`]))
      if (step.csv) {
        lines.push(`Its table, as I have read it off the document (${step.csv.rows.length} rows; a blank cell is a figure not read yet):`)
        lines.push('', '```csv', csvText(step.csv), '```')
      }
    } else if (step.ref === CUSTOM_DATA) {
      lines.push(step.data?.trim() ? `My data:\n\n${step.data.trim()}` : 'My own data. I described none, so say what this step needs and ask me for it.')
    } else if (spec) {
      lines.push(...calculationLines(wf, step, spec, run, label, heldReason(wf, runs, todo, held, step.id)))
    }
  }
  const published = publishedIn(wf, runs, s => label(s.id))
  if (published.length) {
    lines.push('', '## Published figures')
    for (const p of published) lines.push('', p.document, ...p.uses.map(u => `- ${u}`))
  }
  return lines.join('\n')
}
