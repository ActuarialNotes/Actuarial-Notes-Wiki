/**
 * **The reader's own data, as a CSV** (docs/workflows.md) — a file
 * uploaded into a workflow, and the mapping that connects its
 * columns to a calculation's inputs.
 *
 * A CSV step holds the table as it was read (`parseCsv`: the header row, then
 * the rows, every cell as the text the file had). A connection from it to a
 * tool carries a **mapping** per input field (`CsvMapping`):
 *
 * - a **table** field takes one CSV column per table column — the dates or
 *   periods into its text column, the values into its number columns — and
 *   every CSV row becomes a row of the table;
 * - a **triangle** field takes the whole CSV as the triangle: origins down the
 *   first column, ages across the header;
 * - a **date** or **number** field takes one cell: a column, and its first,
 *   last or n-th row.
 *
 * `csvInput` turns the mapping into the values the connection carries, and the
 * engine reads them as it reads anything typed (`normalizeInput`: "1,200",
 * "5%", "2023-07-01"), so a cell it can't read is named by the tool's own
 * error rather than guessed at here. Nothing is computed from the file — no
 * sums, no averages: a mapping only moves cells. What a file was read *as*, and
 * the questions it leaves, are `workflowRead.ts`. Pure and tested.
 */

import type { TableColumn, TableField, ToolInput, ToolSpec } from './tools'
import { readAges } from './triangleAges'

/** What a triangle's claims are; `other` for counts and anything else that is neither. */
export type ClaimsBasis = 'paid' | 'reported' | 'other'

/** A list a triangle is made from: its rows, and the columns read as year, age and amount. */
export interface CsvList {
  columns: string[]
  rows: string[][]
  origin: number
  age: number
  /** The columns the amount could be. */
  amounts: number[]
  /** The one it is. Unset until the reader says, when there is more than one. */
  amount?: number
}

export interface CsvTable {
  /** The file's name, as uploaded. */
  name: string
  columns: string[]
  /** Every row as the file's own text, one cell per column. */
  rows: string[][]
  /** Rows the file adds up to a total in, left out of `rows` (or of the `list`) so none is read as one more origin (`isTotal`). */
  left?: string[][]
  /** The title rows over the header, left out. */
  above?: string[][]
  /** Months in one period, for headers that only count them ("Dev 1"). The reader's answer. */
  period?: number
  /** Whether a triangle's claims are paid or reported: as the file says, or the reader's answer. */
  claims?: ClaimsBasis
  /** The list the table was made from, or will be once its amount is chosen. */
  list?: CsvList
  /** How the amounts run along a row, once the reader has said; `each` keeps them here as the file has them, and `rows` holds them added up. */
  amounts?: 'running' | { each: string[][] }
}

/** One field's mapping. Columns are indexes into `CsvTable.columns`. */
export type FieldMap =
  | { kind: 'columns'; columns: Record<string, number> }
  | { kind: 'triangle' }
  /** One cell. `row` counts from 0; -1 is the last row. */
  | { kind: 'cell'; column: number; row: number }

/** Field key → how the CSV fills it. */
export type CsvMapping = Record<string, FieldMap>

export const CSV_LIMITS = { rows: 2000, columns: 60, bytes: 300_000 } as const

export type CsvParse = { ok: true; table: CsvTable } | { ok: false; error: string }

/**
 * The delimiter a file uses: the one found in the most of its first lines, then
 * the one that splits them most. A title's comma isn't one the rows share.
 */
function delimiterOf(text: string): string {
  const lines = text.slice(0, 20_000).split(/\r?\n|\r/).filter(l => l.trim()).slice(0, 12)
  const score = [',', ';', '\t'].map(d => {
    const cuts = lines.map(l => l.split(d).length - 1)
    return { d, lines: cuts.filter(n => n > 0).length, cuts: cuts.reduce((a, n) => a + n, 0) }
  })
  score.sort((a, b) => b.lines - a.lines || b.cuts - a.cuts)
  return score[0].lines ? score[0].d : ','
}

const filled = (row: readonly string[]) => row.filter(c => c !== '').length

/**
 * Where the headers are, in rows with no blank ones. The first row, unless
 * those over it can only be a title: rows of one filled cell over a wider
 * table, or rows with less in them than one that reads as ages.
 */
function headerRow(rows: readonly string[][]): number {
  const most = rows.length - 2
  for (let i = 1; i <= Math.min(most, 9); i++) {
    const cells = rows[i].slice(0, rows[i].reduce((last, c, j) => (c !== '' ? j + 1 : last), 0))
    if (cells.length < 3 || /^[-\d.,$]+$/.test(cells[0]) || !readAges(cells.slice(1))) continue
    if (rows.slice(0, i).every(r => filled(r) < filled(cells))) return i
  }
  let i = 0
  while (i < most && filled(rows[i]) === 1) i++
  return i > 0 && filled(rows[i]) > 1 ? i : 0
}

/**
 * Is a row the file's own total? By its first filled cell, whole: "Total",
 * "Grand total", "Sum". "Total loss" is a name. "All" is one too, except down
 * the side of a triangle, where every other row is a year.
 */
function isTotal(row: readonly string[], triangle: boolean): boolean {
  const label = (row.find(c => c !== '') ?? '').toLowerCase().replace(/:$/, '').trim()
  return /^((grand|sub)[\s-]*)?totals?$|^sum$/.test(label) || (triangle && /^all( years)?$/.test(label))
}

/** The table with the rows that were left out back at its foot. */
export function putBack(table: CsvTable): CsvTable {
  const { left = [], ...rest } = table
  return { ...rest, rows: [...table.rows, ...left] }
}

/** A header for every column: its own, or its place. */
const named = (header: readonly string[], width: number) => Array.from({ length: width }, (_, j) => header[j] || `Column ${j + 1}`)

/**
 * Read a CSV: quoted cells (with `""` for a quote and line breaks inside),
 * CRLF or LF, a comma, semicolon or tab between cells, a byte-order mark
 * dropped. The first row is the header, under any title rows (`above`). Blank
 * rows and columns are skipped, short rows padded, a total row is left out (`left`), and a file too large says so rather than being cut.
 */
export function parseCsv(text: string, name = 'data.csv'): CsvParse {
  if (text.length > CSV_LIMITS.bytes) return { ok: false, error: `That file is ${Math.round(text.length / 1000)} KB; a workflow takes CSVs up to ${CSV_LIMITS.bytes / 1000} KB.` }
  const src = text.replace(/^\uFEFF/, '')
  const delim = delimiterOf(src)
  const records: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < src.length; i++) {
    const ch = src[i]
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') {
        cell += '"'
        i++
      } else if (ch === '"') quoted = false
      else cell += ch
      continue
    }
    if (ch === '"' && cell.trim() === '') {
      quoted = true
      cell = ''
    } else if (ch === delim) {
      row.push(cell)
      cell = ''
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++
      row.push(cell)
      records.push(row)
      row = []
      cell = ''
    } else cell += ch
  }
  if (cell !== '' || row.length) {
    row.push(cell)
    records.push(row)
  }
  const rows = records.map(r => r.map(c => c.trim())).filter(r => r.some(c => c !== ''))
  if (rows.length < 2) return { ok: false, error: 'A CSV needs a header row and at least one row of data.' }
  const at = headerRow(rows)
  const wide = Math.max(...rows.slice(at).map(r => r.length))
  // A column with nothing in it is a spreadsheet's margin.
  const used = Array.from({ length: wide }, (_, j) => j).filter(j => rows.slice(at).some(r => (r[j] ?? '') !== ''))
  if (used.length > CSV_LIMITS.columns) return { ok: false, error: `That file has ${used.length} columns; a workflow takes up to ${CSV_LIMITS.columns}.` }
  const [header, ...every] = rows.slice(at).map(r => used.map(j => r[j] ?? ''))
  if (every.length > CSV_LIMITS.rows) return { ok: false, error: `That file has ${every.length} rows; a workflow takes up to ${CSV_LIMITS.rows}.` }
  const columns = named(header, used.length)
  const above = at ? { above: rows.slice(0, at) } : {}
  const triangle = triangleShaped({ name, columns, rows: every })
  const kept = every.filter(r => !isTotal(r, triangle))
  // A file of nothing but totals is one whose totals are its data.
  if (!kept.length || kept.length === every.length) return { ok: true, table: { name, columns, rows: every, ...above } }
  return { ok: true, table: { name, columns, rows: kept, left: every.filter(r => isTotal(r, triangle)), ...above } }
}

/** The file with its first row as the headers after all: the title rows put back. */
export function putTitleBack(table: CsvTable): CsvTable {
  if (!table.above) return table
  const rows = [...table.above, table.columns, ...table.rows, ...(table.left ?? [])]
  const width = Math.max(...rows.map(r => r.length))
  const [header, ...body] = rows.map(r => Array.from({ length: width }, (_, j) => r[j] ?? ''))
  return { name: table.name, columns: named(header, width), rows: body }
}

/** Why a file isn't text a CSV could be, or null: a spreadsheet file is a zip, and text has no control characters. */
function notText(text: string, name: string): string | null {
  let binary = text.startsWith('PK\u0003\u0004')
  for (let i = 0; i < Math.min(text.length, 4000) && !binary; i++) {
    const code = text.charCodeAt(i)
    binary = code < 9 || (code > 13 && code < 32)
  }
  if (!binary) return null
  return /\.(xls[xmb]?|ods|numbers)$/i.test(name)
    ? `${name} is a spreadsheet file, which can’t be read here yet. Save the sheet as a CSV and choose that, or copy its cells and paste them.`
    : `${name} can’t be read as a CSV. Choose a .csv, .tsv or .txt file.`
}

/** Read a chosen file as a CSV table, or say why it can't be. */
export async function readCsvFile(file: Pick<File, 'name' | 'text'>): Promise<CsvParse> {
  try {
    const text = await file.text()
    const error = notText(text, file.name)
    return error ? { ok: false, error } : parseCsv(text, file.name)
  } catch {
    return { ok: false, error: `Couldn’t read ${file.name}.` }
  }
}

export type ColumnKind = 'date' | 'number' | 'text'

const DATE_RE = /^(\d{4}-\d{1,2}(-\d{1,2})?|\d{1,2}\/\d{1,2}\/\d{2,4}|\d{4}(\s?[QqHh]\d|-\d{2}))$/
const NUMBER_RE = /^[-+(]?[$€£]?\s*[\d,]*\.?\d+(e[-+]?\d+)?\s*%?\)?$/i

/** What a column holds, by its cells: dates (and periods: 2023Q1, 2023-04), numbers, or text. */
export function columnKind(table: CsvTable, column: number): ColumnKind {
  const cells = table.rows.map(r => r[column]).filter(c => c !== '')
  if (!cells.length) return 'text'
  if (cells.every(c => DATE_RE.test(c))) return 'date'
  if (cells.every(c => NUMBER_RE.test(c))) {
    // Whole years read as dates: a period, not a value.
    if (cells.every(c => /^(19|20)\d{2}$/.test(c))) return 'date'
    return 'number'
  }
  return 'text'
}

/** Which of a tool's inputs a CSV can fill. Choices can't: a CSV holds data, not judgments. */
export function mappableFields(spec: ToolSpec) {
  return spec.fields.filter(f => f.kind === 'table' || f.kind === 'triangle' || f.kind === 'number' || f.kind === 'date')
}

/** Do the rows get shorter going down, as a triangle's do? */
export function staircase(rows: readonly (readonly string[])[]): boolean {
  const ends = rows.map(r => r.reduce((last, c, j) => (c !== '' ? j : last), 0))
  return ends.every((e, i) => i === 0 || e <= ends[i - 1]) && ends[ends.length - 1] < ends[0]
}

/** The ages across a table's header, when it is a triangle's: `readAges`, held to a triangle's cells where the words alone don't settle it. */
export function agesOf(table: CsvTable) {
  if (table.columns.length < 3 || table.rows.length < 2 || (table.list && table.list.amount === undefined)) return null
  const ages = readAges(table.columns.slice(1), table.period)
  return !ages?.loose || staircase(table.rows) ? ages : null
}

/** Can a CSV be read as a triangle: origins down its first column, ages across its header? */
export const triangleShaped = (table: CsvTable): boolean => agesOf(table) !== null

const cellAt = (table: CsvTable, column: number, row: number) => {
  const r = row < 0 ? table.rows.length + row : row
  return table.rows[r]?.[column]
}

/**
 * The values a connection from a CSV carries into a tool: each mapped field
 * filled from the file's cells, exactly as they read. A mapping that names a
 * column the file no longer has is skipped.
 */
export function csvInput(table: CsvTable, spec: ToolSpec, mapping: CsvMapping | undefined): Partial<ToolInput> {
  const out: Partial<ToolInput> = {}
  if (!mapping) return out
  for (const field of mappableFields(spec)) {
    const map = mapping[field.key]
    if (!map) continue
    if (field.kind === 'table' && map.kind === 'columns') {
      const pairs = field.columns.map(c => [c.key, map.columns[c.key]] as const).filter(([, j]) => j !== undefined && j >= 0 && j < table.columns.length)
      if (!pairs.length) continue
      out[field.key] = table.rows.map(r => Object.fromEntries(pairs.map(([key, j]) => [key, r[j]])))
    } else if (field.kind === 'triangle' && map.kind === 'triangle' && triangleShaped(table)) {
      out[field.key] = {
        origins: table.rows.map(r => r[0]),
        ages: agesOf(table)!.ages,
        values: table.rows.map(r => r.slice(1).map(c => (c === '' ? null : c))),
      } as never
    } else if ((field.kind === 'number' || field.kind === 'date') && map.kind === 'cell') {
      const value = cellAt(table, map.column, map.row)
      if (value !== undefined && value !== '') out[field.key] = value
    }
  }
  return out
}

const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

/** Does one name hold the other, whole words at a time? "Paid claims" holds "paid"; "Average" doesn't hold "age". */
const holds = (name: string, part: string) => part.length > 1 && ` ${name} `.includes(` ${part} `)

/** Tool columns whose name says nothing of what goes in them, so a file's can't be expected to match it. */
const ANY_NUMBER = new Set(['value', 'a', 'b'])

/**
 * Which of a file's columns fill a table field, and the columns it needs that
 * nothing in the file is named for. A number is taken by **name**: the same
 * one, then a header that holds it ("Latest paid" for Latest), then a header
 * it alone holds ("Premium" for Earned premium). An age taken for a claim, or
 * a claim for a factor, gives an answer that looks like one, so a number
 * column with no name to go by is asked for. Two exceptions read nothing into
 * the file: the column naming the rows takes the file's first dates or text,
 * and a tool that takes any numbers (`ANY_NUMBER`) takes the file's when there
 * are exactly as many as it needs.
 */
export function matchColumns(table: CsvTable, field: TableField): { columns: Record<string, number>; unmatched: TableColumn[] } {
  const headers = table.columns.map(words)
  const used = new Set<number>()
  const columns: Record<string, number> = {}
  const namesOf = (c: TableColumn) => [words(c.key), words(c.label)].filter(Boolean)
  const take = (c: TableColumn, j: number) => {
    if (j < 0) return
    used.add(j)
    columns[c.key] = j
  }
  const passes: ((header: string, c: TableColumn) => boolean)[] = [
    (h, c) => namesOf(c).includes(h),
    (h, c) => namesOf(c).some(n => holds(h, n)),
    (h, c) => field.columns.filter(o => namesOf(o).some(n => holds(n, h))).every(o => o === c) && namesOf(c).some(n => holds(n, h)),
  ]
  for (const pass of passes) {
    for (const c of field.columns) if (columns[c.key] === undefined) take(c, headers.findIndex((h, j) => !used.has(j) && pass(h, c)))
  }
  const left = (kinds: readonly ColumnKind[]) => table.columns.flatMap((_, j) => (!used.has(j) && kinds.includes(columnKind(table, j)) ? [j] : []))
  // An optional column is filled by name only.
  const needs = (kind: TableColumn['kind']) => field.columns.filter(c => c.kind === kind && !c.optional && columns[c.key] === undefined)
  for (const c of needs('text')) {
    const found = left(['date', 'text'])
    if (c === field.columns[0] || (found.length === 1 && needs('text').length === 1)) take(c, found[0] ?? -1)
  }
  const numbers = needs('number')
  const found = left(['number'])
  if (numbers.length === found.length && numbers.every(c => ANY_NUMBER.has(words(c.label)))) numbers.forEach((c, i) => take(c, found[i]))
  return { columns, unmatched: field.columns.filter(c => !c.optional && columns[c.key] === undefined) }
}

/**
 * A first guess at a mapping when a CSV is connected to a tool, for the reader
 * to check: a table field is mapped when every column it needs finds one of
 * the file's (`matchColumns`), a triangle field when the file is
 * triangle-shaped. Single cells are never guessed: which row is a judgment.
 */
export function guessMapping(table: CsvTable, spec: ToolSpec): CsvMapping {
  const out: CsvMapping = {}
  const triangle = triangleShaped(table)
  for (const field of spec.fields) {
    if (field.kind === 'triangle' && triangle) out[field.key] = { kind: 'triangle' }
    // A triangle's columns are ages, which are no table's columns, whatever their kind.
    if (field.kind !== 'table' || triangle) continue
    const { columns, unmatched } = matchColumns(table, field)
    if (!unmatched.length && Object.keys(columns).length) out[field.key] = { kind: 'columns', columns }
  }
  return out
}

/**
 * Which columns fill which inputs, a sentence for each: "Period uses the
 * Quarter column." A column the file no longer has fills nothing, and isn't said.
 */
export function mappingSentences(table: CsvTable, spec: ToolSpec, mapping: CsvMapping | undefined): string[] {
  return mappableFields(spec).flatMap(field => {
    const map = mapping?.[field.key]
    if (!map) return []
    if (map.kind === 'triangle') return [`${field.label} uses the whole table.`]
    if (map.kind === 'cell') {
      const column = table.columns[map.column]
      return column === undefined ? [] : [`${field.label} uses the ${column} column, ${map.row < 0 ? 'last row' : `row ${map.row + 1}`}.`]
    }
    return field.kind !== 'table' ? [] : field.columns.flatMap(c => {
      const column = table.columns[map.columns[c.key] ?? -1]
      return column === undefined ? [] : [`${c.label} uses the ${column} column.`]
    })
  })
}

/** The fields a mapping fills — what the connection carries, for the link note. */
export function mappedFields(spec: ToolSpec, table: CsvTable, mapping: CsvMapping | undefined): string[] {
  return Object.keys(csvInput(table, spec, mapping))
}

const isObject = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === 'object' && !Array.isArray(v)

/** A stored CSV, read back field by field. */
export function parseCsvTable(raw: unknown): CsvTable | null {
  if (!isObject(raw) || !Array.isArray(raw.columns) || !Array.isArray(raw.rows)) return null
  const columns = raw.columns.map(c => String(c ?? ''))
  if (!columns.length || columns.length > CSV_LIMITS.columns || raw.rows.length > CSV_LIMITS.rows) return null
  const rows = raw.rows.filter(Array.isArray).map(r => columns.map((_, j) => String((r as unknown[])[j] ?? '')))
  const left = (Array.isArray(raw.left) ? raw.left : []).filter(Array.isArray).map(r => columns.map((_, j) => String((r as unknown[])[j] ?? '')))
  const above = grid(raw.above)
  const list = parseList(raw.list)
  const each = isObject(raw.amounts) ? grid(raw.amounts.each) : []
  return {
    name: typeof raw.name === 'string' ? raw.name : 'data.csv', columns, rows,
    ...(left.length ? { left } : {}),
    ...(above.length ? { above } : {}),
    ...(typeof raw.period === 'number' && raw.period > 0 && raw.period <= 12 ? { period: raw.period } : {}),
    ...(raw.claims === 'paid' || raw.claims === 'reported' || raw.claims === 'other' ? { claims: raw.claims } : {}),
    ...(list ? { list } : {}),
    ...(raw.amounts === 'running' ? { amounts: 'running' as const } : each.length === rows.length ? { amounts: { each } } : {}),
  }
}

const grid = (raw: unknown): string[][] => (Array.isArray(raw) ? raw.slice(0, CSV_LIMITS.rows).filter(Array.isArray).map(r => r.slice(0, CSV_LIMITS.columns).map(c => String(c ?? ''))) : [])

function parseList(raw: unknown): CsvList | null {
  if (!isObject(raw) || !Array.isArray(raw.columns)) return null
  const columns = raw.columns.map(c => String(c ?? ''))
  const { origin, age, amount } = raw
  const isColumn = (j: unknown): j is number => Number.isInteger(j) && (j as number) >= 0 && (j as number) < columns.length
  const amounts = (Array.isArray(raw.amounts) ? raw.amounts : []).filter(isColumn)
  if (!isColumn(origin) || !isColumn(age) || !amounts.length) return null
  return { columns, rows: grid(raw.rows).map(r => columns.map((_, j) => r[j] ?? '')), origin, age, amounts, ...(isColumn(amount) ? { amount } : {}) }
}

/** A pasted block (tabs between cells) laid over a table from one cell on, with the rows it needs added. */
export function pasteCells(table: CsvTable, row: number, column: number, text: string): CsvTable {
  const rows = table.rows.map(r => [...r])
  text.split('\n').slice(0, Math.max(0, CSV_LIMITS.rows - row)).forEach((line, i) => {
    const at = (rows[row + i] ??= table.columns.map(() => ''))
    line.split('\t').forEach((cell, j) => { if (column + j < table.columns.length) at[column + j] = cell.trim() })
  })
  return { ...table, rows }
}

/** A stored mapping, read back field by field: anything that isn't one is dropped. */
export function parseMapping(raw: unknown): CsvMapping | undefined {
  if (!isObject(raw)) return undefined
  const out: CsvMapping = {}
  for (const [key, m] of Object.entries(raw)) {
    if (!isObject(m)) continue
    if (m.kind === 'triangle') out[key] = { kind: 'triangle' }
    else if (m.kind === 'cell' && Number.isInteger(m.column) && Number.isInteger(m.row)) out[key] = { kind: 'cell', column: m.column as number, row: m.row as number }
    else if (m.kind === 'columns' && isObject(m.columns)) {
      const columns = Object.fromEntries(Object.entries(m.columns).filter(([, j]) => Number.isInteger(j))) as Record<string, number>
      out[key] = { kind: 'columns', columns }
    }
  }
  return Object.keys(out).length ? out : undefined
}

/** The CSV as a few lines of text, for the brief Claude is given — the whole file if it is small. */
export function csvText(table: CsvTable, maxRows = 200): string {
  const quote = (c: string) => (/[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c)
  const lines = [table.columns, ...table.rows.slice(0, maxRows)].map(r => r.map(quote).join(','))
  if (table.rows.length > maxRows) lines.push(`… ${table.rows.length - maxRows} more rows`)
  return lines.join('\n')
}
