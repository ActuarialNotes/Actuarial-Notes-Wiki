// The tool template's rules, as data (docs/actuarial-tools.md §19): which tools
// are drawn by it, where a slider lives, how inputs are grouped, where each
// value came from, how a grid numbers its columns, and the keypad the edit
// sheet types with. Pure. `components/tools/StepCard.tsx` draws a tool since 2026-12-28.

import { formatValue, readNumber, toolById, type ChoiceField, type DateField, type NumberField, type NumberUnit, type TableColumn, type ToolField, type ToolHandoff, type ToolSpec } from './tools'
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

const SERIES_ON_A_LINE = 4

/**
 * A run's answer as one line: its lead figure under its own label, or, where
 * the answer is a series, every term in order under the series' name.
 */
export function answerLine(result: { tool: string; series?: string; tiles: readonly { symbol: string; label: string; value: number; unit: NumberUnit }[] }): { label: string; text: string } | undefined {
  const tiles = tilesInOrder(result.tool, result.tiles)
  if (!tiles.length) return undefined
  if (result.series) {
    // A line holds four terms; a longer series gives its first three and counts the rest.
    const said = tiles.length > SERIES_ON_A_LINE ? tiles.slice(0, SERIES_ON_A_LINE - 1) : tiles
    const text = said.map(t => shownValue(t.value, t.unit)).join(' · ')
    return { label: result.series, text: said.length < tiles.length ? `${text} and ${tiles.length - said.length} more` : text }
  }
  return { label: tiles[0].label, text: shownValue(tiles[0].value, tiles[0].unit) }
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

/** A scalar input's source, most specific first. */
export function scalarSource({
  touched,
  published,
  linkedBy,
  filed,
}: {
  /** The draft holds a value of its own for the field. */
  touched: boolean
  /** The published figure it is, when it is one. */
  published?: { label: string; checked: boolean; figure?: string } | null
  /** Filled by a workflow's link. */
  linkedBy?: string | null
  /** The filed cell it is, when it is one. */
  filed?: { label: string; title: string } | null
}): ValueSource {
  if (published) return { kind: 'published', ...published }
  if (filed) return { kind: 'filed', ...filed }
  if (linkedBy) return { kind: 'linked', label: linkedBy }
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
): ValueSource {
  if (!rows) return { kind: 'default' }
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
// Use in (docs/workflows.md, "A tool's page"): the tools after this one, read
// off its hand-offs (`spec.next`).

export interface Neighbour {
  /** The tool on the other side. */
  tool: ToolSpec
  /** The hand-off between the two: the sender's `next` entry. */
  handoff: ToolHandoff
}

/** The tools after this one: its own `next`, each target a real tool. */
export function givesTo(spec: ToolSpec): Neighbour[] {
  return (spec.next ?? []).flatMap(handoff => {
    const tool = toolById(handoff.tool)
    return tool ? [{ tool, handoff }] : []
  })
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
