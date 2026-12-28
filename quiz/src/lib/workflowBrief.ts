/**
 * **A workflow, for Claude** (docs/workflows.md) — the brief *Copy for
 * Claude* puts on the clipboard, to paste into Claude or ChatGPT with the
 * Actuarial Notes connector added (docs/ai-connector.md).
 *
 * The app never calls a model and never holds a key: the reader's assistant
 * runs the workflow through the connector's own tools — `run_tool` and
 * `describe_tool` on the same engine as the cards, `get_concept` for the
 * notes. The brief carries the workflow as it stands — every step in run
 * order, what it is for, what leads into it and out of it, and for a tool the
 * input it runs on now and what that gave — and the connector's contract as
 * instructions: every figure from `run_tool`, judgments left at their defaults
 * named as the reader's call, nothing invented, warnings quoted.
 */

import {
  CSV_DATA,
  CUSTOM_DATA,
  isDocument,
  kindLabel,
  runOrder,
  stepName,
  stepTool,
  tableMap,
  type StepRun,
  type Workflow,
  type WorkflowStep,
} from './workflow'
import { askToDo, askUses, isAsk, optionNumber } from './workflowAsk'
import { shownValue } from './toolTemplate'
import { csvText, type CsvTable } from './workflowCsv'
import { formatPublished, type SourceResource } from './coworkSources'

/** What the brief says about a source step's document: the catalogue's entry, and who published it. */
export type SourceLookup = (ref: string) => { resource: SourceResource; publisher?: string } | undefined

const INPUT_LIMIT = 3000

const json = (v: unknown) => {
  const s = JSON.stringify(v)
  return s.length > INPUT_LIMIT ? `${s.slice(0, INPUT_LIMIT)}… [cut at ${INPUT_LIMIT} characters]` : s
}

export const HOW_TO_RUN = [
  'Work through the steps in order, with the Actuarial Notes connector:',
  '- Every figure comes from `run_tool`. Never do the arithmetic yourself, not even a sum.',
  '- Run a step on its current input. The values it takes from earlier steps are already in the input shown. If you change an earlier step, pass its new result into the steps that take from it. Call `describe_tool` first.',
  '- Where a step names a concept it rests on, `get_concept` and use what the page says (a method\'s steps, a definition, a judgment) in that step.',
  '- A sub-workflow step is a workflow of its own: run its steps in the order listed under it. What it takes from the steps above goes into the steps inside it that are named; its last steps hand on to what follows.',
  '- For data I uploaded, the columns mapped into a tool are already in that tool\'s input; use the rest of the file only as the steps say.',
  '- A source step is a published document I work from. Its figures are the ones I read off it into the table shown; a blank cell is a figure I have not read yet. Ask me for it, never fill it in.',
  '- A judgment left at its default is one I haven\'t made yet. List the ones you ran at their defaults.',
  '- Invent no data. If a step needs figures the workflow does not hold, say exactly what is missing rather than assuming a value.',
  '- Quote every warning a tool returns.',
  '',
  'Finish with a short report: the answer to the goal, a line per step with its headline result, the judgments left at their defaults, the warnings, and what I should check before relying on it.',
].join('\n')

/** One tool step's current input, result, defaults and warnings — or why it can't run. */
function runLines(run: StepRun | undefined, indent = ''): string[] {
  const lines: string[] = []
  if (run?.result) {
    lines.push(`${indent}Current input: ${json(run.result.input)}`)
    lines.push(`${indent}Current result: ${run.result.summary}`)
    const defaults = run.result.judgments.filter(j => j.default)
    if (defaults.length) lines.push(`${indent}Judgments left at their default: ${defaults.map(j => j.label).join(', ')}`)
    if (run.result.warnings.length) lines.push(`${indent}Warnings: ${run.result.warnings.join(' ')}`)
  } else if (run?.error) {
    lines.push(`${indent}Its current input can't be read: ${run.error}`)
  }
  return lines
}

/**
 * A task or a judgment, as the assistant is to treat it: do the one, in the
 * form asked for, and only advise on the other. The approver's name stays here.
 */
function askLines(wf: Workflow, step: WorkflowStep, runs: ReadonlyMap<string, StepRun>, label: (id: string) => string): string[] {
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
    const n = optionNumber(o, runs)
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
function innerLines(run: StepRun | undefined, depth: number): string[] {
  if (!run?.inner) return []
  const { workflow: inner, runs } = run.inner
  const indent = '  '.repeat(depth)
  const lines: string[] = []
  runOrder(inner).forEach((n, i) => {
    const spec = stepTool(n)
    lines.push(`${indent}${i + 1}. ${stepName(n)} — ${kindLabel(n)}${spec ? ` (\`${spec.id}\`)` : ''}`)
    if (n.note?.trim()) lines.push(`${indent}   Note: ${n.note.trim()}`)
    const r = runs.get(n.id)
    if (n.kind === 'workflow') lines.push(...innerLines(r, depth + 1))
    else if (isAsk(n)) lines.push(...askLines(inner, n, runs, id => inner.steps.filter(s => s.id === id).map(stepName)[0] ?? id).map(l => `${indent}   ${l}`))
    else lines.push(...runLines(r, `${indent}   `))
  })
  return lines
}

/** Which cells of a table step fill a later calculation, said in one line for each. */
function mappingLines(wf: Workflow, id: string, table: CsvTable, label: (id: string) => string): string[] {
  const lines: string[] = []
  for (const to of wf.steps) {
    const spec = stepTool(to)
    if (!spec) continue
    const said = Object.entries(tableMap(to, id)).map(([key, m]) => {
      const field = spec.fields.find(f => f.key === key)?.label ?? key
      if (m.kind === 'triangle') return `${field} ← the whole table, as a triangle`
      if (m.kind === 'cell') return `${field} ← ${table.columns[m.column] ?? '?'}, ${m.row < 0 ? 'last row' : `row ${m.row + 1}`}`
      return `${field} ← ${Object.entries(m.columns).map(([c, j]) => `${c}: ${table.columns[j] ?? '?'}`).join(', ')}`
    })
    if (said.length) lines.push(`Mapped into ${label(to.id)}: ${said.join('; ')}`)
  }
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

/** The workflow as a brief for an assistant with the Actuarial Notes connector. */
export function describeWorkflow(wf: Workflow, runs: Map<string, StepRun>, sources?: SourceLookup): string {
  const order = runOrder(wf)
  const number = new Map(order.map((s, i) => [s.id, i + 1]))
  const label = (id: string) => {
    const s = wf.steps.find(m => m.id === id)
    return s ? `step ${number.get(id)} (${stepName(s)})` : id
  }
  const lines: string[] = []
  lines.push(`# Workflow: ${wf.title}`)
  lines.push('')
  lines.push(wf.goal.trim() ? `Goal: ${wf.goal.trim()}` : 'Goal: none given. Work out what the workflow computes and report that.')
  lines.push('')
  lines.push(HOW_TO_RUN)
  lines.push('')
  lines.push(`## Steps, in run order (${order.length})`)
  for (const step of order) {
    lines.push('')
    const spec = stepTool(step)
    const run = runs.get(step.id)
    lines.push(`### ${number.get(step.id)}. ${stepName(step)} — ${kindLabel(step)}${spec ? ` (\`${spec.id}\`)` : ''}`)
    if (spec) lines.push(`Answers: ${spec.answers}`)
    if (step.note?.trim()) lines.push(`Note: ${step.note.trim()}`)
    if (step.concepts?.length) lines.push(`Rests on: ${step.concepts.join(', ')} (read with \`get_concept\`)`)
    if (run?.piped.length) lines.push(`Takes: ${run.piped.map(p => `${p.fields.join(', ')} from ${label(p.from)}`).join('; ')}`)
    for (const ref of step.documents ?? []) {
      const found = sources?.(ref)
      if (found) lines.push(...documentLines(found))
    }
    if (step.kind === 'workflow') {
      if (!run?.inner) {
        lines.push(run?.error ?? 'A sub-workflow that is no longer in my library.')
      } else {
        if (run.inner.workflow.goal.trim()) lines.push(`Its goal: ${run.inner.workflow.goal.trim()}`)
        lines.push(`A sub-workflow of ${run.inner.workflow.steps.length} steps, in run order:`)
        lines.push(...innerLines(run, 1))
      }
    } else if (isAsk(step)) {
      lines.push(...askLines(wf, step, runs, label))
      if (step.task?.form === 'table' && step.csv) lines.push(...mappingLines(wf, step.id, step.csv, label))
    } else if (step.ref === CSV_DATA) {
      if (step.csv) {
        lines.push(`My data, uploaded as ${step.csv.name} (${step.csv.rows.length} rows):`)
        lines.push('', '```csv', csvText(step.csv), '```')
        lines.push(...mappingLines(wf, step.id, step.csv, label))
      } else lines.push('My uploaded data. The file was lost, so ask me for it.')
    } else if (isDocument(step)) {
      const found = sources?.(step.ref)
      lines.push(...(found ? documentLines(found) : [`A document I work from: ${stepName(step)}.`]))
      if (step.csv) {
        lines.push(`Its table, as I have read it off the document (${step.csv.rows.length} rows; a blank cell is a figure not read yet):`)
        lines.push('', '```csv', csvText(step.csv), '```')
        lines.push(...mappingLines(wf, step.id, step.csv, label))
      }
    } else if (step.ref === CUSTOM_DATA) {
      lines.push(step.data?.trim() ? `My data:\n\n${step.data.trim()}` : 'My own data. I described none, so say what this step needs and ask me for it.')
    } else {
      lines.push(...runLines(run))
    }
  }
  return lines.join('\n')
}
