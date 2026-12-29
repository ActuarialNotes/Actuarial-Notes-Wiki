/**
 * Lenient in, strict out (docs/actuarial-tools.md §5): whatever shape a person
 * pastes or an agent sends is normalised to the one canonical input before a
 * tool computes, and anything that can't be read is an error naming the field.
 */

import { isoDate, parseDate } from './dates'
import { assumptionRef, bankFigure, bankFigures, unitFits, type BankFigure } from './bank'
import { filedCell, filedRef, filingLine, isRatioLine, type FiledCell } from './filings'
import {
  ToolInputError,
  type ChoiceField,
  type DateField,
  type FieldValue,
  type NumberField,
  type TableField,
  type TableRow,
  type ToolField,
  type ToolInput,
  type ToolSpec,
  type Triangle,
  type TriangleField,
} from './types'

export interface NormalizedInput {
  input: ToolInput
  /** Fields the caller didn't supply, filled from their defaults. */
  defaulted: string[]
  /** What was coerced or ignored on the way in. */
  notes: string[]
  /** Fields given as a reference to an Assumptions Bank figure, with the figure read in. */
  sources: Record<string, BankFigure>
  /** Fields given as a reference to a filed cell, with the cell read in. */
  filed: Record<string, FiledCell>
}

/**
 * A number field given as `{ "assumption": "<id>" }`: the bank's figure,
 * checked against what the field takes (its kinds, its unit, its bounds).
 */
function bankField(f: NumberField, id: string): { value: number; figure: BankFigure } {
  const figure = bankFigure(id)
  if (!figure) {
    const why = bankFigures().length ? 'Search the bank for its id' : 'The Assumptions Bank is not loaded here'
    throw new ToolInputError(f.key, `"${f.key}" names "${id}", which is no figure in the Assumptions Bank. ${why}, or give a number.`)
  }
  if (!f.bank?.includes(figure.kind)) {
    const takes = f.bank?.length ? `takes ${f.bank.join(' or ')} figures` : 'takes no figure from the bank'
    throw new ToolInputError(f.key, `"${f.key}" ${takes}; "${figure.label}" is ${figure.kind}.`)
  }
  if (!unitFits(figure.unit, f.unit)) {
    throw new ToolInputError(f.key, `"${f.key}" is a ${f.unit}; "${figure.label}" is in ${figure.unit}.`)
  }
  return { value: numberField(f, figure.value), figure }
}

/**
 * A number field given as `{ "filed": "osfi-pc:<quarter>:<id>:<address>" }`:
 * the filed value, checked against the lines the field takes.
 */
function filedField(f: NumberField, ref: string): FiledCell {
  let cell: FiledCell
  try {
    cell = filedCell(ref)
  } catch (err) {
    throw new ToolInputError(f.key, `"${f.key}": ${(err as Error).message}`)
  }
  if (!f.filed?.includes(cell.source.address)) {
    const takes = f.filed?.length
      ? `takes ${f.filed.map(a => `line ${filingLine(a)?.line ?? a} (${a})`).join(' or ')}`
      : 'takes no filed value'
    throw new ToolInputError(f.key, `"${f.key}" ${takes}; ${cell.source.address} is line ${cell.source.line}, "${cell.source.label}".`)
  }
  // A ratio is filed in %; a percent field holds a decimal.
  const value = isRatioLine(cell.source.address) && f.unit === 'percent' ? cell.value / 100 : cell.value
  return { value: numberField(f, value), source: cell.source }
}

const isObject = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === 'object' && !Array.isArray(v)

/**
 * Read a number from 1200, "1,200", "$1,200" or "5%" (which, for a percent
 * field, is 0.05) — or from arithmetic, as a spreadsheet cell takes it:
 * "1700*1.05", "=1850/1.1", "(1+5%)^2" (docs/actuarial-tools.md §6.6).
 */
export function readNumber(raw: unknown, percent: boolean): number | null {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : null
  if (typeof raw !== 'string') return null
  const text = raw.trim().replace(/[$€£,\s]/g, '')
  if (!text) return null
  const isPct = text.endsWith('%')
  const n = Number(isPct ? text.slice(0, -1) : text)
  if (Number.isFinite(n)) return isPct && percent ? n / 100 : n
  return evaluateArithmetic(text)
}

/**
 * A cell's arithmetic, or null when it isn't any: numbers (a trailing % is a
 * hundredth), + − × ÷ (also * x / ), ^ for a power, and brackets, with an
 * optional leading "=". A small recursive-descent reader — never `eval`.
 */
export function evaluateArithmetic(raw: string): number | null {
  const src = raw.replace(/\s+/g, '').replace(/^=/, '').replace(/[×x]/g, '*').replace(/÷/g, '/').replace(/−/g, '-')
  if (!src || !/^[-+*/^().%\d eE]+$/.test(src)) return null
  let i = 0
  const peek = () => src[i]
  const expr = (): number => {
    let v = term()
    while (peek() === '+' || peek() === '-') v = src[i++] === '+' ? v + term() : v - term()
    return v
  }
  const term = (): number => {
    let v = unary()
    while (peek() === '*' || peek() === '/') v = src[i++] === '*' ? v * unary() : v / unary()
    return v
  }
  // A power binds tighter than a sign, as in algebra: -2^2 is -4.
  const unary = (): number => {
    if (peek() === '-') { i++; return -unary() }
    if (peek() === '+') { i++; return unary() }
    return power()
  }
  const power = (): number => {
    const base = atom()
    if (peek() !== '^') return base
    i++
    return base ** unary()
  }
  const atom = (): number => {
    let v: number
    if (peek() === '(') {
      i++
      v = expr()
      if (src[i++] !== ')') throw new Error('bracket')
    } else {
      const m = /^(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?/.exec(src.slice(i))
      if (!m) throw new Error('number')
      i += m[0].length
      v = Number(m[0])
    }
    if (peek() === '%') { i++; v /= 100 }
    return v
  }
  try {
    const v = expr()
    return i === src.length && Number.isFinite(v) ? v : null
  } catch {
    return null
  }
}

function numberField(f: NumberField, raw: unknown): number {
  const n = readNumber(raw, f.unit === 'percent')
  if (n === null) throw new ToolInputError(f.key, `"${f.key}" must be a number${f.unit === 'percent' ? ' (a decimal such as 0.05, or "5%")' : ''}.`)
  if (f.integer && !Number.isInteger(n)) throw new ToolInputError(f.key, `"${f.key}" must be a whole number.`)
  if (n < f.min || n > f.max) {
    const hint = f.unit === 'percent' && n / 100 >= f.min && n / 100 <= f.max ? ` Rates are decimals: write ${n / 100} or "${n}%".` : ''
    throw new ToolInputError(f.key, `"${f.key}" must be between ${f.min} and ${f.max}; got ${n}.${hint}`)
  }
  return n
}

/**
 * The options a card lists for a choice: all of them, or, for a field that
 * sits `within` another, those grouped under that field's value.
 */
export function choiceOptions(spec: ToolSpec, f: ChoiceField, input: Record<string, unknown>): ChoiceField['options'] {
  if (!f.within) return f.options
  const outer = spec.fields.find(x => x.key === f.within) as { default?: unknown } | undefined
  const group = String(input[f.within] ?? outer?.default ?? '')
  return f.options.filter(o => o.group === group)
}

function choiceField(f: ChoiceField, raw: unknown): string {
  const text = String(raw ?? '').trim().toLowerCase()
  const hit = f.options.find(o => o.value.toLowerCase() === text || o.label.toLowerCase() === text)
  if (!hit && f.open && text) return String(raw).trim()
  if (!hit) throw new ToolInputError(f.key, `"${f.key}" must be one of: ${f.options.map(o => o.value).join(', ')}.`)
  return hit.value
}

function dateField(f: DateField, raw: unknown): string {
  const parts = parseDate(raw)
  if (!parts) throw new ToolInputError(f.key, `"${f.key}" must be a date: "2017-01-01" or "01/01/2017".`)
  return isoDate(parts)
}

function tableField(f: TableField, raw: unknown): TableRow[] {
  if (!Array.isArray(raw)) throw new ToolInputError(f.key, `"${f.key}" must be an array of rows, each with ${f.columns.map(c => c.key).join(', ')}.`)
  if (raw.length < f.minRows || raw.length > f.maxRows) {
    throw new ToolInputError(f.key, `"${f.key}" needs between ${f.minRows} and ${f.maxRows} rows; got ${raw.length}.`)
  }
  return raw.map((row, i) => {
    // A row may be an object keyed by column, or an array in column order.
    const cells = Array.isArray(row) ? Object.fromEntries(f.columns.map((c, j) => [c.key, row[j]])) : row
    if (!isObject(cells)) throw new ToolInputError(f.key, `Row ${i + 1} of "${f.key}" must be an object with ${f.columns.map(c => c.key).join(', ')}.`)
    const out: TableRow = {}
    for (const c of f.columns) {
      const value = cells[c.key]
      if (c.kind === 'text') {
        out[c.key] = value == null ? '' : String(value).trim()
        continue
      }
      if (value == null || value === '') {
        if (c.optional) {
          out[c.key] = null
          continue
        }
        throw new ToolInputError(f.key, `Row ${i + 1} of "${f.key}" is missing "${c.key}".`)
      }
      const n = readNumber(value, c.unit === 'percent')
      if (n === null) throw new ToolInputError(f.key, `Row ${i + 1} of "${f.key}": "${c.key}" must be a number; got ${JSON.stringify(value)}.`)
      out[c.key] = n
    }
    return out
  })
}

/**
 * A triangle from `{origins, ages, values}` or a bare matrix of values. Blanks
 * (null, "") end each origin's row; a value after a blank is an error, since
 * a triangle has no holes.
 */
export function triangleField(f: Pick<TriangleField, 'key'>, raw: unknown): Triangle {
  const shape = Array.isArray(raw) ? { values: raw } : raw
  if (!isObject(shape) || !Array.isArray(shape.values)) {
    throw new ToolInputError(f.key, `"${f.key}" must be {origins, ages, values} with values as rows of numbers (null below the diagonal), or just the rows.`)
  }
  const rows = shape.values as unknown[]
  if (rows.length < 2) throw new ToolInputError(f.key, `"${f.key}" needs at least two origins.`)
  const width = Math.max(...rows.map(r => (Array.isArray(r) ? r.length : 0)))
  if (width < 2) throw new ToolInputError(f.key, `"${f.key}" needs at least two ages.`)
  const values = rows.map((row, i) => {
    if (!Array.isArray(row)) throw new ToolInputError(f.key, `Row ${i + 1} of "${f.key}" must be an array of numbers.`)
    const out: (number | null)[] = []
    let ended = false
    for (let j = 0; j < width; j++) {
      const cell = row[j]
      if (cell == null || cell === '') {
        ended = true
        out.push(null)
        continue
      }
      const n = readNumber(cell, false)
      if (n === null) throw new ToolInputError(f.key, `"${f.key}" row ${i + 1}, column ${j + 1}: ${JSON.stringify(cell)} is not a number.`)
      if (ended) throw new ToolInputError(f.key, `"${f.key}" row ${i + 1} has a value after a blank; a triangle's rows run without gaps.`)
      out.push(n)
    }
    if (out[0] === null) throw new ToolInputError(f.key, `"${f.key}" row ${i + 1} is empty.`)
    return out
  })
  const origins = Array.isArray(shape.origins) && shape.origins.length === values.length
    ? shape.origins.map(o => String(o))
    : values.map((_, i) => String(i + 1))
  const ages = Array.isArray(shape.ages) && shape.ages.length === width
    ? shape.ages.map((a, j) => {
        const n = readNumber(a, false)
        if (n === null) throw new ToolInputError(f.key, `"${f.key}" age ${j + 1} is not a number.`)
        return n
      })
    : Array.from({ length: width }, (_, j) => (j + 1) * 12)
  return { origins, ages, values }
}

function readField(field: ToolField, raw: unknown): FieldValue {
  switch (field.kind) {
    case 'number': return numberField(field, raw)
    case 'choice': return choiceField(field, raw)
    case 'date': return dateField(field, raw)
    case 'table': return tableField(field, raw)
    case 'triangle': return triangleField(field, raw)
  }
}

export function defaultValue(field: ToolField): FieldValue {
  if (field.kind === 'table') return field.default.map(row => ({ ...row }))
  if (field.kind === 'triangle') return { ...field.default, values: field.default.values.map(r => [...r]) }
  return field.default
}

export function defaultInput(spec: ToolSpec): ToolInput {
  return Object.fromEntries(spec.fields.map(f => [f.key, defaultValue(f)]))
}

/** Normalise a caller's input against a tool's fields. Throws `ToolInputError` on the first bad field. */
export function normalizeInput(spec: ToolSpec, raw: unknown): NormalizedInput {
  const given = isObject(raw) ? raw : {}
  if (raw != null && !isObject(raw)) throw new ToolInputError('input', 'The input must be an object keyed by field name.')
  const input: ToolInput = {}
  const defaulted: string[] = []
  const notes: string[] = []
  const sources: Record<string, BankFigure> = {}
  const filed: Record<string, FiledCell> = {}
  for (const field of spec.fields) {
    const ref = field.kind === 'number' ? assumptionRef(given[field.key]) : null
    const cellRef = field.kind === 'number' ? filedRef(given[field.key]) : null
    if (cellRef && field.kind === 'number') {
      const cell = filedField(field, cellRef)
      input[field.key] = cell.value
      filed[field.key] = cell
    } else if (ref && field.kind === 'number') {
      const { value, figure } = bankField(field, ref)
      input[field.key] = value
      sources[field.key] = figure
    } else if (given[field.key] === undefined || given[field.key] === null) {
      input[field.key] = defaultValue(field)
      defaulted.push(field.key)
    } else {
      input[field.key] = readField(field, given[field.key])
    }
  }
  const known = new Set(spec.fields.map(f => f.key))
  for (const key of Object.keys(given)) {
    if (!known.has(key)) notes.push(`Ignored "${key}": ${spec.id} takes ${[...known].join(', ')}.`)
  }
  return { input, defaulted, notes, sources, filed }
}

/**
 * An input error as the card says it: the field and column keys an agent
 * sends (`"per_year"`, `Row 3 of "points" is missing "value"`) swapped for
 * the labels the reader sees beside the field (`Points a year`, `Row 3 of
 * Points is missing Value`). Only keys of the field the error names are
 * swapped, so a quoted value the reader typed is left as it is. The engine's
 * own message, which the MCP connector returns, is unchanged.
 */
export function readerMessage(spec: ToolSpec, err: ToolInputError): string {
  const field = spec.fields.find(f => f.key === err.field)
  if (!field) return err.message
  const labels = new Map<string, string>([[field.key, field.label]])
  if (field.kind === 'table') for (const c of field.columns) labels.set(c.key, c.label)
  const swapped = err.message.replace(/"([^"]+)"/g, (whole, key: string) => labels.get(key) ?? whole)
  return swapped.charAt(0).toUpperCase() + swapped.slice(1)
}
