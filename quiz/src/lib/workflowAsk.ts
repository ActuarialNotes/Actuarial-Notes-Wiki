/**
 * **Task and judgment steps** (docs/workflows.md, "Tasks and judgments"): the
 * two kinds of step a person, or their assistant, answers rather than the engine.
 *
 * - A **task** says what to do, which earlier steps may be used for it
 *   (`step.sees`) and the form the answer takes: words, one number, or a table
 *   with named columns (held as the step's `csv`, so a later calculation maps
 *   its columns the way it maps an uploaded file's).
 * - A **judgment** is a question with options, the one chosen, why, and who
 *   approved it. An option's number is typed, or is a step's own result, read live.
 *
 * Both are only as good as what they were based on. An answer and an approval
 * keep a fingerprint of it (`basis`): what was asked, and what every step they
 * use held then. When that no longer matches, the step is still to do again.
 * Nothing is cleared, so putting the figures back brings the approval back.
 *
 * Pure and tested. Imports only types from `workflow.ts`, which reads this.
 */

import { readNumber, type NumberUnit } from './tools'
import { canonicalJson, sha256Hex } from './tools/hash'
import { readTyped, shownValue, tilesInOrder } from './toolTemplate'
import type { StepRun, Workflow, WorkflowStep } from './workflow'

/** The `ref`s of the two kinds: neither names anything outside the workflow. */
export const TASK = 'task'
export const JUDGMENT = 'judgment'

export type TaskForm = 'words' | 'number' | 'table'
export const TASK_FORMS: readonly TaskForm[] = ['words', 'number', 'table']

export interface Task {
  instructions: string
  form: TaskForm
  /** The answer in words, or the number as it was typed. A table is the step's `csv`. */
  answer?: string
  /** What it was answered on (`basis`). */
  on?: string
}

export interface JudgmentOption {
  id: string
  label: string
  /** The number it stands for, as typed. */
  value?: string
  /** The step whose result it stands for, in place of a typed number. */
  from?: string
}

export interface Approval {
  by: string
  at: number
  /** What was approved (`basis`). */
  on: string
}

export interface Judgment {
  question: string
  options: JudgmentOption[]
  /** The chosen option's id. */
  choice?: string
  reason?: string
  approved?: Approval
}

/** The columns a table answer starts with. */
export const TASK_COLUMNS: readonly string[] = ['Finding', 'Source']

type Runs = ReadonlyMap<string, StepRun>

/** Is the step answered by a person or their assistant? */
export const isAsk = (step: Pick<WorkflowStep, 'kind'>): boolean => step.kind === 'task' || step.kind === 'judgment'

/** The steps a task or judgment may use: those picked for it, and those its options stand for. */
export function askUses(step: Pick<WorkflowStep, 'sees' | 'judgment'>): string[] {
  return [...(step.sees ?? []), ...(step.judgment?.options ?? []).flatMap(o => o.from ?? [])]
}

/** What a new task or judgment holds. */
export function newAsk(kind: 'task' | 'judgment'): Pick<WorkflowStep, 'task' | 'judgment'> {
  return kind === 'task'
    ? { task: { instructions: '', form: 'words' } }
    : { judgment: { question: '', options: [{ id: 'o1', label: '' }, { id: 'o2', label: '' }] } }
}

/** The next free option id. */
export function nextOptionId(options: readonly JudgmentOption[]): string {
  return `o${Math.max(0, ...options.map(o => Number(/^o(\d+)$/.exec(o.id)?.[1] ?? 0))) + 1}`
}

// ─── Editing ─────────────────────────────────────────────────────────────────

/** Take options off a judgment, and the choice with them if it was one of them. */
export function withoutOptions(judgment: Judgment, gone: (o: JudgmentOption) => boolean): Judgment {
  const options = judgment.options.filter(o => !gone(o))
  const { choice, ...rest } = judgment
  return { ...rest, options, ...(choice && options.some(o => o.id === choice) ? { choice } : {}) }
}

/** Let a step use another, or stop it. An option that stood for the other goes with it. */
export function toggleSeen(step: WorkflowStep, id: string): Pick<WorkflowStep, 'sees' | 'judgment'> {
  const sees = step.sees ?? []
  if (!sees.includes(id)) return { sees: [...sees, id] }
  return {
    sees: sees.filter(s => s !== id),
    ...(step.judgment ? { judgment: withoutOptions(step.judgment, o => o.from === id) } : {}),
  }
}

/** A step without its use of one that has been deleted. */
export function forgetStep(step: WorkflowStep, id: string): WorkflowStep {
  return askUses(step).includes(id) ? { ...step, ...toggleSeen({ ...step, sees: [...new Set([...(step.sees ?? []), id])] }, id) } : step
}

// ─── What it answers ─────────────────────────────────────────────────────────

const chosenOption = (step: Pick<WorkflowStep, 'judgment'>) => step.judgment?.options.find(o => o.id === step.judgment!.choice)

/** The result a step is known by, which an option can stand for. */
function lead(run: StepRun | undefined): { value: number; unit: NumberUnit } | undefined {
  const result = run?.exits[run.exits.length - 1]
  const tile = result && tilesInOrder(result.tool, result.tiles)[0]
  return tile && { value: tile.value, unit: tile.unit }
}

/** The number an option stands for: a step's result now, or what was typed. */
export function optionNumber(option: JudgmentOption, runs: Runs): { value: number; unit: NumberUnit } | { text: string } | undefined {
  if (option.from) return lead(runs.get(option.from))
  return option.value?.trim() ? { text: option.value.trim() } : undefined
}

/** Could this step's answer fill a number input? */
export function givesNumber(step: WorkflowStep): boolean {
  return step.task?.form === 'number' || !!step.judgment?.options.some(o => o.from || o.value?.trim())
}

/**
 * The number a step hands on: a task's, or the chosen option's. A typed one is
 * read the way the input it fills is typed in, so "5" is 5% where a rate goes.
 */
export function answerNumber(step: WorkflowStep, runs: Runs, unit: NumberUnit): number | undefined {
  if (step.task) return step.task.form === 'number' ? readTyped(step.task.answer ?? '', unit) ?? undefined : undefined
  const option = chosenOption(step)
  const held = option && optionNumber(option, runs)
  if (!held) return undefined
  return 'text' in held ? readTyped(held.text, unit) ?? undefined : held.value
}

/** What a step's row shows of its answer; nothing for one in words, or not given yet. */
export function askAnswer(step: WorkflowStep, runs: Runs): { label?: string; text: string } | null {
  if (step.task) {
    const rows = step.csv?.rows.filter(r => r.some(c => c.trim())).length ?? 0
    if (step.task.form === 'number') return step.task.answer?.trim() ? { label: 'Answer', text: step.task.answer.trim() } : null
    return step.task.form === 'table' && rows ? { text: `${rows} ${rows === 1 ? 'row' : 'rows'}` } : null
  }
  const option = chosenOption(step)
  if (!option?.label.trim()) return null
  const held = optionNumber(option, runs)
  return held ? { label: option.label.trim(), text: 'text' in held ? held.text : shownValue(held.value, held.unit) } : { text: option.label.trim() }
}

/** Has the task been answered in the form it asks for? Every cell of a table counts. */
function answered(step: WorkflowStep): boolean {
  const { form, answer } = step.task!
  if (form === 'table') return !!step.csv?.rows.length && step.csv.rows.every(r => r.every(c => c.trim() !== ''))
  return form === 'number' ? readNumber(answer, false) !== null : !!answer?.trim()
}

// ─── What it rests on ────────────────────────────────────────────────────────

/** What a step held for one that uses it: its results, its table, or its own answer. */
function holds(step: WorkflowStep, runs: Runs): unknown {
  if (step.task) return [step.task.answer ?? null, step.csv ?? null]
  if (step.judgment) {
    const option = chosenOption(step)
    return [option?.label ?? null, (option && optionNumber(option, runs)) ?? null, step.judgment.reason ?? null]
  }
  const run = runs.get(step.id)
  return [
    step.data ?? null,
    step.csv ? [step.csv.columns, step.csv.rows] : null,
    run?.error ?? null,
    (run?.exits ?? []).map(r => [r.tool, r.input, r.tiles.map(t => [t.label, t.value]), r.table ?? null, r.warnings]),
  ]
}

/**
 * A fingerprint of what an answer or an approval rests on: what was asked (and,
 * for a judgment, what was chosen and why), and what each step it uses holds.
 */
export function basis(wf: Workflow, step: WorkflowStep, runs: Runs): string {
  const { task, judgment } = step
  const asked = task
    ? [task.instructions.trim(), task.form, task.form === 'table' ? step.csv?.columns ?? [] : []]
    : [judgment?.question.trim(), judgment?.options.map(o => [o.id, o.label, o.value ?? null, o.from ?? null]), judgment?.choice ?? null, judgment?.reason?.trim() ?? null]
  const seen = [...new Set(askUses(step))].sort().map(id => {
    const s = wf.steps.find(x => x.id === id)
    return [id, s ? holds(s, runs) : null]
  })
  // Through JSON first, so nothing undefined reaches the hash.
  return sha256Hex(canonicalJson(JSON.parse(JSON.stringify([asked, seen]))))
}

/** A task's edit, kept with what it was answered on. */
export function answerTask(wf: Workflow, step: WorkflowStep, edit: { answer?: string; csv?: WorkflowStep['csv'] }, runs: Runs): Pick<WorkflowStep, 'task' | 'csv'> {
  const next: WorkflowStep = { ...step, ...(edit.csv ? { csv: edit.csv } : {}), task: { ...step.task!, ...(edit.answer !== undefined ? { answer: edit.answer } : {}) } }
  return { task: { ...next.task!, on: basis(wf, next, runs) }, ...(edit.csv ? { csv: edit.csv } : {}) }
}

/** A judgment approved as it stands. Unchanged while anything before the approval is still to do, or with no name. */
export function approve(wf: Workflow, step: WorkflowStep, by: string, runs: Runs, now: number): Judgment {
  const judgment = step.judgment!
  if (!by.trim() || askToDo(wf, step, runs).some(t => t !== 'approval')) return judgment
  return { ...judgment, approved: { by: by.trim(), at: now, on: basis(wf, step, runs) } }
}

/** What a task or judgment still needs. */
export type AskToDo = 'instructions' | 'answer' | 'recheck' | 'question' | 'options' | 'choice' | 'reason' | 'approval'

export const ASK_LABEL: Record<AskToDo, string> = {
  instructions: 'What to do',
  answer: 'Answer',
  recheck: 'Answer to check again',
  question: 'Question',
  options: 'Options',
  choice: 'Choice',
  reason: 'Reason',
  approval: 'Approval',
}

/** The next thing a task or judgment needs: what is asked, then the answer, then the approval. */
export function askToDo(wf: Workflow, step: WorkflowStep, runs: Runs): AskToDo[] {
  if (step.task) {
    if (!step.task.instructions.trim()) return ['instructions']
    if (!answered(step)) return ['answer']
    return step.task.on === basis(wf, step, runs) ? [] : ['recheck']
  }
  const j = step.judgment
  if (!j) return []
  const asked: AskToDo[] = []
  if (!j.question.trim()) asked.push('question')
  if (j.options.filter(o => o.label.trim()).length < 2) asked.push('options')
  if (asked.length) return asked
  if (!chosenOption(step)?.label.trim()) asked.push('choice')
  if (!j.reason?.trim()) asked.push('reason')
  if (asked.length) return asked
  return j.approved?.on === basis(wf, step, runs) ? [] : ['approval']
}

// ─── Reading it back ─────────────────────────────────────────────────────────

const isObject = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === 'object' && !Array.isArray(v)
const text = (v: unknown) => (typeof v === 'string' ? v : '')

export function parseTask(raw: unknown): Task {
  const t = isObject(raw) ? raw : {}
  return {
    instructions: text(t.instructions),
    form: TASK_FORMS.includes(t.form as TaskForm) ? t.form as TaskForm : 'words',
    ...(typeof t.answer === 'string' ? { answer: t.answer } : {}),
    ...(typeof t.on === 'string' ? { on: t.on } : {}),
  }
}

export function parseJudgment(raw: unknown): Judgment {
  const j = isObject(raw) ? raw : {}
  const options: JudgmentOption[] = []
  for (const o of Array.isArray(j.options) ? j.options : []) {
    if (!isObject(o) || typeof o.id !== 'string' || options.some(x => x.id === o.id)) continue
    options.push({ id: o.id, label: text(o.label), ...(typeof o.value === 'string' ? { value: o.value } : {}), ...(typeof o.from === 'string' ? { from: o.from } : {}) })
  }
  const a = j.approved
  return {
    question: text(j.question),
    options,
    ...(options.some(o => o.id === j.choice) ? { choice: j.choice as string } : {}),
    ...(typeof j.reason === 'string' ? { reason: j.reason } : {}),
    ...(isObject(a) && typeof a.by === 'string' && typeof a.at === 'number' && Number.isFinite(a.at) && typeof a.on === 'string' ? { approved: { by: a.by, at: a.at, on: a.on } } : {}),
  }
}
