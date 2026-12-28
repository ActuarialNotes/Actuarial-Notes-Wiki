// The tool template's rules, as data (docs/actuarial-tools.md §19): which tools
// are drawn by it, where a slider lives, how inputs are grouped, where each
// value came from, how a grid numbers its columns, and the keypad the edit
// sheet types with. Pure. `components/tools/StepCard.tsx` draws a tool since 2026-12-28.

import { TOOLS, formatValue, readNumber, runTool, toolById, type ChoiceField, type DateField, type NumberField, type NumberUnit, type TableColumn, type ToolField, type ToolHandoff, type ToolInput, type ToolResult, type ToolSpec } from './tools'
import { fromDisplay } from './tools/format'

/**
 * The tile a template tool leads its answer card with, where it isn't the
 * first: Expense Ratios answers with the total, F + V, and prints F and V
 * beside it (the engine's tile order is public API, so it stays).
 */
export const LEAD_TILE: Readonly<Record<string, string>> = {
  'ratemaking.expense_ratios': 'F + V',
}

/** The run's tiles in the order the answer card draws them: the lead first. */
export function tilesInOrder<T extends { symbol: string }>(toolId: string, tiles: readonly T[]): T[] {
  const lead = LEAD_TILE[toolId]
  const k = lead ? tiles.findIndex(t => t.symbol === lead) : -1
  return k <= 0 ? [...tiles] : [tiles[k], ...tiles.slice(0, k), ...tiles.slice(k + 1)]
}

/**
 * What a tool can solve for, read off its spec (docs/tool-template-v4.md): the
 * choice named by `solveFor`, and for each input the option that makes it the
 * answer (the option under which the input is no longer drawn). The page
 * offers "Solve for this instead" on that input's row. An option no input
 * stands for (a loan's balance) is `loose`, and is offered as a row of its own.
 */
export interface SolveChoices {
  key: string
  fallback: string
  /** Input key → the option that solves for it. */
  byField: Record<string, string>
  loose: { value: string; label: string }[]
}

export function solveChoices(spec: ToolSpec): SolveChoices | null {
  const field = spec.solveFor ? spec.fields.find(f => f.key === spec.solveFor) : undefined
  if (!field || field.kind !== 'choice') return null
  const byField: Record<string, string> = {}
  const loose: SolveChoices['loose'] = []
  for (const o of field.options) {
    const hidden = spec.fields.find(f => f.showWhen?.field === field.key && !f.showWhen.in.includes(o.value))
    if (hidden) byField[hidden.key] = o.value
    else loose.push({ value: o.value, label: o.label })
  }
  return { key: field.key, fallback: field.default, byField, loose }
}

export type ScalarField = NumberField | ChoiceField | DateField

export const isScalar = (f: ToolField): f is ScalarField => f.kind === 'number' || f.kind === 'choice' || f.kind === 'date'

/**
 * The scalar inputs on screen, in one group whatever their number (the Ledger
 * template, docs/tool-template-v3.md §2.3): the **choices** first, since a
 * choice can change which other inputs exist, then the numbers and dates in
 * the order the formula takes them (the spec's). Judgments stay among them,
 * so the card doesn't re-lay itself when a choice adds an input.
 */
export function inputGroups(fields: readonly ScalarField[]): { choices: ScalarField[]; inputs: ScalarField[] } {
  return {
    choices: fields.filter(f => f.kind === 'choice'),
    inputs: fields.filter(f => f.kind !== 'choice'),
  }
}

/**
 * A triangle's name as its grid shows it: a "Cumulative triangle" reads
 * "Incremental triangle" while the switch beside it shows the increments.
 */
export function triangleLabel(label: string, mode: 'cumulative' | 'incremental' = 'cumulative'): string {
  if (mode === 'cumulative') return label
  return /^cumulative\b/i.test(label) ? label.replace(/^cumulative/i, m => (m[0] === 'C' ? 'Incremental' : 'incremental')) : `${label}, incremental`
}

/**
 * A number as an input shows it: as it was typed, not at a result's fixed
 * precision — an amount without the cents it doesn't have, a percent without
 * zeros it doesn't have (5%, 3.125%), a year without a separator.
 */
export function fieldText(value: number, f: Pick<NumberField, 'unit' | 'integer' | 'min'>): string {
  if (f.unit === 'money') return value.toLocaleString('en-US', { maximumFractionDigits: 2 })
  if (f.unit === 'percent') return `${Number((value * 100).toFixed(6))}%`
  if (f.integer && f.min >= 1000) return String(value)
  return formatValue(value, f.unit)
}


/**
 * Where a value came from — the **source tag** every input carries. Colour
 * belongs to the exam, so a tag is told by its mark and its words.
 */
export type ValueSource =
  | { kind: 'default' }
  | { kind: 'yours' }
  | { kind: 'published'; label: string; checked: boolean; figure?: string }
  | { kind: 'linked'; label: string; tool?: string }
  /** A value as filed with OSFI: where it was filed, and OSFI's label for the line. */
  | { kind: 'filed'; label: string; title: string }

/**
 * A value taken from another tool, remembered with the value it brought: the
 * tag says "linked" for as long as the input still holds that value, and
 * "yours" once the reader changes it — no bookkeeping on every edit.
 */
export interface Origin {
  label: string
  value: string
  /** The tool it came from, when it is one: what "Open" opens. */
  tool?: string
}

export const originOf = (label: string, value: unknown, tool?: string): Origin =>
  tool ? { label, value: JSON.stringify(value), tool } : { label, value: JSON.stringify(value) }
export const originHolds = (origin: Origin | undefined, value: unknown): origin is Origin =>
  !!origin && origin.value === JSON.stringify(value)

/** A scalar input's source, most specific first. */
export function scalarSource({
  touched,
  published,
  origin,
  value,
  linkedBy,
  filed,
}: {
  /** The draft holds a value of its own for the field. */
  touched: boolean
  /** The published figure it is, when it is one. */
  published?: { label: string; checked: boolean; figure?: string } | null
  origin?: Origin
  value: unknown
  /** Filled by a workflow's link. */
  linkedBy?: string | null
  /** The filed cell it is, when it is one. */
  filed?: { label: string; title: string } | null
}): ValueSource {
  if (published) return { kind: 'published', ...published }
  if (filed) return { kind: 'filed', ...filed }
  if (linkedBy) return { kind: 'linked', label: linkedBy }
  if (originHolds(origin, value)) return origin.tool ? { kind: 'linked', label: origin.label, tool: origin.tool } : { kind: 'linked', label: origin.label }
  return touched ? { kind: 'yours' } : { kind: 'default' }
}

/**
 * A grid column's source. A column is the example's while every cell still
 * matches the example's — a reader who typed one triangle cell hasn't made
 * the CDF column theirs.
 */
export function columnSource(
  rows: readonly Record<string, unknown>[] | undefined,
  defaults: readonly Record<string, unknown>[],
  key: string,
  origin?: Origin,
): ValueSource {
  const column = (rs: readonly Record<string, unknown>[]) => rs.map(r => r[key])
  if (!rows) return { kind: 'default' }
  if (originHolds(origin, column(rows))) return { kind: 'linked', label: origin.label }
  const same = rows.length === defaults.length && rows.every((r, i) => Number(r[key]) === Number(defaults[i][key]) || String(r[key] ?? '') === String(defaults[i][key] ?? ''))
  return same ? { kind: 'default' } : { kind: 'yours' }
}

/**
 * Whether a row says where its value came from (provenance by exception,
 * docs/tool-template-v3.md §2.4): only a value that isn't the example's —
 * yours, a published figure, a filed cell or a link. A default needs no ink;
 * a judgment keeps its ◆ whatever its source.
 */
export const ownChip = (source: ValueSource) => source.kind !== 'default'

/** What an input holds, as a step marks it: where its value came from, or `missing` when there is none. */
export type InputStatus = ValueSource['kind'] | 'missing'

/** Is a cell the tool needs in this column blank? */
export function columnMissing(column: TableColumn, rows: unknown): boolean {
  return column.kind === 'number' && !column.optional && Array.isArray(rows) && rows.some(r => r?.[column.key] == null || r[column.key] === '')
}

/** Whether a card's draft has a blank where the tool needs a number: emptied, rather than half typed. */
export function hasBlank(spec: ToolSpec, draft: Readonly<Record<string, unknown>>): boolean {
  return spec.fields.some(f => {
    const value = draft[f.key]
    if (f.kind === 'table') return f.columns.some(c => columnMissing(c, value))
    return (f.kind === 'number' || f.kind === 'date') && f.key in draft && (value == null || value === '')
  })
}

/**
 * A figure as a step prints it: to two decimals, and with none when it is a
 * whole number (the maintainer, 2026-12-28): 1.52, 7,854, 65%. One too small
 * to show in two decimals keeps its first two digits (0.0013), so it never
 * reads as nothing. Only what is printed is rounded: the run carries every
 * digit, a field shows them when it is typed in, and the working and the whole
 * table print them at the engine's precision (`formatValue`).
 */
export function shownValue(value: number, unit: NumberUnit): string {
  if (!Number.isFinite(value)) return '—'
  if (unit === 'count') return formatValue(value, unit)
  const n = unit === 'percent' ? value * 100 : value
  const small = n !== 0 && Math.abs(n) < 0.005
  const places = small ? Math.min(12, 1 - Math.floor(Math.log10(Math.abs(n)))) : 2
  const rounded = Number(n.toFixed(places))
  const whole = Number.isInteger(rounded)
  const grouped = unit === 'money'
  const text = (whole ? Math.abs(rounded) : rounded).toLocaleString('en-US', {
    minimumFractionDigits: whole ? 0 : small ? 0 : 2,
    maximumFractionDigits: whole ? 0 : places,
    useGrouping: grouped,
  })
  // A whole number that rounds to nothing is zero, whichever side it came from.
  const signed = whole && rounded < 0 ? `-${text}` : text
  return unit === 'percent' ? `${signed}%` : signed
}

/** Names as a sentence lists them: "a", "a and b", "a, b and c". */
export function listed(names: readonly string[]): string {
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

/** An input's name on screen: its field's, or for `field.column` that column's (a method's Latest). */
export function inputLabel(spec: Pick<ToolSpec, 'fields'>, key: string): string {
  const [field, column] = key.split('.')
  const f = spec.fields.find(x => x.key === field)
  if (column && f?.kind === 'table') return f.columns.find(c => c.key === column)?.label ?? key
  return f?.label ?? key
}

/**
 * Whether an input still at the tool's own value is worth saying so of: a
 * number, a date or a triangle is. A choice left as the tool set it isn't
 * (docs/workflows-redesign.md, W5), and neither is a table's first column,
 * which names its rows, a column of words, or an optional column nobody filled.
 */
export function marksDefault(field: ToolField, column?: string): boolean {
  if (field.kind === 'choice') return false
  if (field.kind !== 'table') return true
  const k = field.columns.findIndex(c => c.key === column)
  const c = field.columns[k]
  return k > 0 && c.kind === 'number' && !(c.optional && field.default.every(r => r[c.key] == null))
}

/**
 * A number field's text read as it is typed into its box: `5` and `5%` are
 * both five percent in a percent field, and arithmetic is worked out. Null
 * while it isn't a number.
 */
export function readTyped(text: string, unit: NumberUnit): number | null {
  if (unit !== 'percent') return readNumber(text, false)
  const bare = text.trim().replace(/%$/, '')
  if (bare.includes('%')) return readNumber(text, true)
  const n = readNumber(bare, false)
  return n === null ? null : fromDisplay(n, unit)
}

/** A column's values, as the origin a fill records. */
export const columnValues = (rows: readonly Record<string, unknown>[], key: string) => rows.map(r => r[key])

/**
 * A grid's column numbers, the way a published exhibit numbers them: every
 * column but the first (the origin, which names the row) in the order drawn —
 * the inputs, then the computed columns.
 */
export function columnNumbers(inputs: readonly TableColumn[], computed: readonly TableColumn[]): Map<string, number> {
  const out = new Map<string, number>()
  ;[...inputs.slice(1), ...computed].forEach((c, i) => out.set(c.key, i + 1))
  return out
}

/** A computed column's formula, `{key}` references written as the exhibit's column numbers. */
export function formulaText(formula: string, numbers: ReadonlyMap<string, number>): string {
  return formula.replace(/\{(\w+)\}/g, (whole, key: string) => {
    const n = numbers.get(key)
    return n === undefined ? whole : `(${n})`
  })
}

/**
 * A computed column's formula as the line under the grid prints it, every
 * column named as well as numbered: "(4) Ultimate = (1) Latest + (5) IBNR".
 */
export function formulaLine(key: string, formula: string, numbers: ReadonlyMap<string, number>, labels: ReadonlyMap<string, string>): string {
  const name = (k: string) => {
    const n = numbers.get(k)
    const label = labels.get(k)
    return n === undefined ? `{${k}}` : label ? `(${n}) ${label}` : `(${n})`
  }
  return `${name(key)} = ${formula.replace(/\{(\w+)\}/g, (_whole, k: string) => name(k))}`
}

/** The reading a method is taught from, short: "Friedland, Ch. 9". */
export function readingLabel(readings: readonly { resource: string; locator?: string }[]): string | null {
  const first = readings[0]
  if (!first) return null
  const author = first.resource.match(/\(([^()–-]+?)\s*[-–]\s*\d{4}\)\s*$/)?.[1]?.trim()
  const name = author ?? first.resource.replace(/\s*\([^)]*\)\s*$/, '')
  return first.locator ? `${name}, ${first.locator}` : name
}

// ---------------------------------------------------------------------------
// Takes from / Gives to (docs/tool-template-v2.md §3.3): a tool's neighbours,
// read off every tool's hand-offs (`spec.next`) in both directions.

export interface Neighbour {
  /** The tool on the other side. */
  tool: ToolSpec
  /** The hand-off between the two: the sender's `next` entry. */
  handoff: ToolHandoff
}

let senders: Map<string, Neighbour[]> | null = null

/** The reverse index: for each tool, the tools whose `next` names it. Built once from the registry. */
export function buildSenders(tools: readonly ToolSpec[]): Map<string, Neighbour[]> {
  const out = new Map<string, Neighbour[]>()
  for (const tool of tools) {
    for (const handoff of tool.next ?? []) {
      if (!toolById(handoff.tool)) continue
      const list = out.get(handoff.tool) ?? []
      list.push({ tool, handoff })
      out.set(handoff.tool, list)
    }
  }
  return out
}

/** The tools in front of this one: every tool whose `next` names it. */
export function takesFrom(toolId: string): Neighbour[] {
  senders ??= buildSenders(TOOLS)
  return senders.get(toolId) ?? []
}

/** The tools after this one: its own `next`, each target a real tool. */
export function givesTo(spec: ToolSpec): Neighbour[] {
  return (spec.next ?? []).flatMap(handoff => {
    const tool = toolById(handoff.tool)
    return tool ? [{ tool, handoff }] : []
  })
}

/** One value a hand-off carries: the field it fills on the arriving tool, and the value. */
export interface Carried {
  field: ToolField
  value: unknown
}

/** What a hand-off would carry from a result, field by field, in the arriving tool's order. */
export function carried(target: ToolSpec, built: Partial<ToolInput>): Carried[] {
  return target.fields.flatMap(field => (field.key in built && built[field.key] !== undefined ? [{ field, value: built[field.key] }] : []))
}

/**
 * The value a sender's hand-off would put in one of this tool's fields, from
 * a run of the sender — its last this session, or null when it hasn't run.
 * A hand-off that doesn't fill the field gives undefined.
 */
export function handoffValue(neighbour: Neighbour, key: string, input: ToolInput | undefined): number | null | undefined {
  if (!fills(neighbour, key)) return undefined
  if (!input) return null
  try {
    const result: ToolResult = runTool(neighbour.tool, input)
    const v = neighbour.handoff.build(result.input, result)[key]
    return typeof v === 'number' && Number.isFinite(v) ? v : null
  } catch {
    return null
  }
}

const FILLS = new Map<string, Set<string>>()

/** Whether a hand-off fills a field at all: read once from the sender's example run. */
export function fills(neighbour: Neighbour, key: string): boolean {
  const id = `${neighbour.tool.id}>${neighbour.handoff.tool}`
  if (!FILLS.has(id)) {
    let keys: string[] = []
    try {
      const r = runTool(neighbour.tool, {})
      keys = Object.keys(neighbour.handoff.build(r.input, r))
    } catch {
      keys = []
    }
    FILLS.set(id, new Set(keys))
  }
  return FILLS.get(id)!.has(key)
}

/** The query a run's URL carries to name the tool that sent it, so its values arrive linked. */
export const FROM_PARAM = 'from'

/** The path that opens a hand-off's run on the arriving tool, naming the sender. */
export function handoffPath(runPath: string, senderSlug: string): string {
  const hash = runPath.indexOf('#')
  const path = hash < 0 ? runPath : runPath.slice(0, hash)
  const rest = hash < 0 ? '' : runPath.slice(hash)
  return `${path}?${FROM_PARAM}=${encodeURIComponent(senderSlug)}${rest}`
}

/**
 * The origins a run arriving from another tool records: each value it
 * carried, as linked to the sender, for as long as the field still holds it.
 */
export function arrivalOrigins(spec: ToolSpec, sender: ToolSpec | undefined, input: unknown): Record<string, Origin> {
  if (!sender || !input || typeof input !== 'object') return {}
  const out: Record<string, Origin> = {}
  for (const f of spec.fields) {
    const v = (input as Record<string, unknown>)[f.key]
    if (v !== undefined) out[f.key] = originOf(sender.name, v, sender.id)
  }
  return out
}

// ---------------------------------------------------------------------------
// A published figure's context (§3.5): where it applies and on what basis.

const PLACES: Record<string, string> = {
  CA: 'Canada', US: 'United States',
  'CA-AB': 'Alberta', 'CA-BC': 'British Columbia', 'CA-MB': 'Manitoba', 'CA-NB': 'New Brunswick',
  'CA-NL': 'Newfoundland and Labrador', 'CA-NS': 'Nova Scotia', 'CA-NT': 'Northwest Territories',
  'CA-NU': 'Nunavut', 'CA-ON': 'Ontario', 'CA-PE': 'Prince Edward Island', 'CA-QC': 'Quebec',
  'CA-SK': 'Saskatchewan', 'CA-YT': 'Yukon',
}

/** A jurisdiction code as a place: `CA-AB` → "Alberta". An unknown code is printed as it is. */
export const placeName = (jurisdiction: string) => PLACES[jurisdiction] ?? jurisdiction

/** The chip's words for a published figure: "AIRB, Alberta". */
export function publishedLabel(f: { shortName?: string; publisher: string; jurisdiction: string }): string {
  return `${f.shortName || f.publisher}, ${placeName(f.jurisdiction)}`
}

/** What a basis means, said as the level-1 line says it. */
export const BASIS_LABELS: Readonly<Record<string, string>> = {
  cap: 'cap',
  selected: 'selection',
  benchmark: 'benchmark',
  observed: 'observed',
  minimum: 'minimum',
  target: 'target',
}

/** Level 1: one line of context — "Alberta, private passenger auto · cap". */
export function contextLine(f: { jurisdiction: string; line?: string; basis?: string }): string {
  const where = [placeName(f.jurisdiction), f.line ? f.line.toLowerCase() : ''].filter(Boolean).join(', ')
  const basis = f.basis ? BASIS_LABELS[f.basis] ?? f.basis : ''
  return [where, basis].filter(Boolean).join(' · ')
}

/** The page a locator cites ("Profit (p. 7)" → 7), for the PDF reader to open at. */
export function locatorPage(locator: string): number | null {
  const m = /\bpp?\.\s*(\d+)/.exec(locator)
  return m ? Number(m[1]) : null
}

/**
 * How the reader's value stands against a published figure, said only when
 * they differ: "Your 20% is above this cap." Within half a percent of the
 * figure, nothing is said.
 */
export function comparison(yours: number, figure: number, basis: string | undefined, shown: string): string | null {
  if (Math.abs(yours - figure) <= Math.max(1e-9, Math.abs(figure) * 0.005)) return null
  const word = basis === 'cap' || basis === 'minimum' || basis === 'target' ? `this ${basis}` : 'this figure'
  return `Your ${shown} is ${yours > figure ? 'above' : 'below'} ${word}.`
}

// ---------------------------------------------------------------------------
// The keypad (the edit sheet's own, so typing a value never brings up the
// phone's keyboard over the sheet).

export type KeypadKey = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '.' | '±' | '⌫'

/** The longest entry the keypad takes: no field needs more digits than this. */
const MAX_LENGTH = 14

/**
 * The entry after one key. A leading zero gives way to the next digit, a
 * second point is ignored (as is any point for a whole number), ± flips the
 * sign where the field takes negatives, and ⌫ deletes back to an empty entry.
 */
export function pressKey(text: string, key: KeypadKey, opts: { negative?: boolean; integer?: boolean } = {}): string {
  const negative = text.startsWith('-')
  const body = negative ? text.slice(1) : text
  const signed = (b: string) => (negative ? `-${b}` : b)
  switch (key) {
    case '⌫':
      return negative && body.length <= 1 ? '' : text.slice(0, -1)
    case '±':
      if (!opts.negative) return text
      return negative ? body : `-${body}`
    case '.':
      if (opts.integer || body.includes('.')) return text
      return signed(body === '' ? '0.' : `${body}.`)
    default:
      if (text.length >= MAX_LENGTH) return text
      return signed(body === '0' ? key : body + key)
  }
}

/** The number an entry reads as ("0." reads as 0), or null while it is empty or a bare "-". */
export function keypadValue(text: string): number | null {
  if (!/^-?\d+(\.\d*)?$/.test(text)) return null
  const n = Number(text)
  return Number.isFinite(n) ? n : null
}

/**
 * Whether a breadcrumb step leads to the page the reader just left, so the
 * step can be the browser's Back (scroll and history intact) rather than a new
 * entry. Same path, and the same practice area: `/tools?area=finance` is not
 * the whole catalogue, nor the whole catalogue an area of it.
 */
export function isCrumbPage(left: string, to: string): boolean {
  const a = new URL(left, 'https://x.invalid')
  const b = new URL(to, 'https://x.invalid')
  const path = (u: URL) => u.pathname.replace(/\/+$/, '') || '/'
  return path(a) === path(b) && a.searchParams.get('area') === b.searchParams.get('area')
}
