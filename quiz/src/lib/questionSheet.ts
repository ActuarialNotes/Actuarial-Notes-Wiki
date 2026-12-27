/**
 * A question's spreadsheet — **Open in Spreadsheet** (docs/question-spreadsheet.md).
 *
 * Three jobs, all pure:
 *
 *  1. **Lay the question's tables into a sheet.** Every markdown table in the
 *     stem and the parts goes in, stacked down column A under its caption (the
 *     bold line the bank writes above it), with numbers made numbers —
 *     `\$1,709,000` becomes 1709000 shown as `$1,709,000`. The cells are read
 *     off the question mechanically: nothing is retyped, the vault's rule for
 *     anything a paper prints. A cell can't typeset math, so TeX is read out
 *     as the symbols it draws: `${}_{10}p_x^{00}$` is ₁₀pₓ⁰⁰ (`mathToText`).
 *  2. **Check formulas against the exam day's function list.** Which functions
 *     a formula calls, and which of those the exam's spreadsheet doesn't offer
 *     (`offListFunctions`, `offListCells`). The list itself is data —
 *     `data/pearsonVueFunctions.json`, read off the test vendor's own file.
 *  3. **Insert a cell into an answer.** The selected cell's address and the
 *     value it shows (`cellAddress`, `shownValue`), and the text an answer box
 *     holds once that value is dropped in at the caret (`insertAtCaret`).
 *
 * The workbook shape is the Projects workspace's (`lib/project/sheetFile.ts`),
 * so the same Fortune-sheet editor opens it.
 */

import { latexToText } from './latexText'
import type { RichCell, SheetFile, StoredCell } from './project/sheetFile'

export { insertAtCaret, partWantsSheet } from './questionSheetPart'

// ── Tables → sheet ──────────────────────────────────────────────────────────

export interface MarkdownTable {
  /** The line written above the table — usually bold — or null. */
  caption: string | null
  header: string[]
  rows: string[][]
}

const TABLE_LINE = /^\s*\|.*\|\s*$/
const SEPARATOR = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/

function splitRow(line: string): string[] {
  let body = line.trim()
  if (body.startsWith('|')) body = body.slice(1)
  if (body.endsWith('|') && !body.endsWith('\\|')) body = body.slice(0, -1)
  // Split on pipes that aren't escaped.
  const cells: string[] = []
  let cur = ''
  for (let i = 0; i < body.length; i++) {
    const ch = body[i]
    if (ch === '\\' && body[i + 1] === '|') { cur += '|'; i++; continue }
    // The bar closing a term, `\overline{10}|`, is the angle of an annuity symbol.
    if (ch === '|' && /\\overline\{[^{}]*\}$/.test(cur)) { cur += '|'; continue }
    if (ch === '|') { cells.push(cur.trim()); cur = ''; continue }
    cur += ch
  }
  cells.push(cur.trim())
  return cells
}

const MATH = /^\$\$((?:\\[\s\S]|[^$\\])+)\$\$|^\$((?:\\[\s\S]|[^$\\])+)\$/

/**
 * Whether what sits between two dollar signs is math rather than the words
 * between two amounts: `Reported ($000) Capped at $1,000` has a pair too.
 */
function isMath(tex: string): boolean {
  if (/^[\s),.]|\s$/.test(tex)) return false
  return !/^\d/.test(tex) || /[\\^_]/.test(tex)
}

/** Hand each stretch of math in a line to `read`, leaving amounts of money alone. */
function replaceMath(text: string, read: (tex: string) => string): string {
  let out = ''
  for (let i = 0; i < text.length;) {
    if (text[i] === '\\') { out += text.slice(i, i + 2); i += 2; continue }
    const m = text[i] === '$' ? MATH.exec(text.slice(i)) : null
    const tex = m?.[1] ?? m?.[2]
    if (m && tex !== undefined && isMath(tex)) { out += read(tex); i += m[0].length } else out += text[i++]
  }
  return out
}

/** Math as a cell can show it: `\bar{A}_x^{01}` is Āₓ⁰¹, each accented letter one character where there is one. */
export function mathToText(tex: string): string {
  return latexToText(tex).normalize('NFC')
}

/** Markdown emphasis, escapes and math off a short line of text. */
export function plainText(text: string): string {
  // Math is set aside first, so a `*` or `_` in it isn't read as emphasis.
  const math: string[] = []
  return replaceMath(text, tex => `\u0001${math.push(mathToText(tex)) - 1}\u0001`)
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/__(.+?)__/g, '$1')
    .replace(/(^|[^\w*])\*(?!\s)(.+?)\*(?!\w)/g, '$1$2')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\\([$%&_#|*])/g, '$1')
    // eslint-disable-next-line no-control-regex
    .replace(/\u0001(\d+)\u0001/g, (_m, i: string) => math[Number(i)])
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * A lead-in that introduces the data without naming it ("Given the following
 * information:"). It says nothing a column heading doesn't, so it isn't laid
 * into the sheet.
 */
const LEAD_IN = /^(?:you are )?given the following(?: (?:information|data))?$|^the following (?:information|data) (?:is|are) (?:given|provided|available)$/i

function captionFrom(line: string | undefined): string | null {
  if (!line) return null
  const text = plainText(line.replace(/^(?:#+|[-*])\s+/, '')).replace(/:$/, '').trim()
  // A caption is a label, not a paragraph of the question.
  if (!text || text.length > 90 || TABLE_LINE.test(line) || LEAD_IN.test(text)) return null
  return text
}

/** Every GFM table in a block of markdown, in order, with its caption. */
export function markdownTables(markdown: string): MarkdownTable[] {
  const lines = markdown.split(/\r?\n/)
  const tables: MarkdownTable[] = []
  for (let i = 0; i < lines.length - 1; i++) {
    if (!TABLE_LINE.test(lines[i]) || !lines[i + 1].includes('|') || !SEPARATOR.test(lines[i + 1])) continue
    let prev = i - 1
    while (prev >= 0 && lines[prev].trim() === '') prev--
    const header = splitRow(lines[i])
    const rows: string[][] = []
    let j = i + 2
    while (j < lines.length && TABLE_LINE.test(lines[j])) {
      rows.push(splitRow(lines[j]))
      j++
    }
    tables.push({ caption: captionFrom(lines[prev]), header, rows })
    i = j - 1
  }
  return tables
}

export interface ParsedCell {
  value: string | number
  /** The text as the question prints it (the cell's display). */
  shown: string
  /** A number format for Fortune-sheet, when the text carried one. */
  format: string | null
}

const NUMBER = /^(\()?\s*(-)?\s*(\$)?\s*(-)?\s*(\d{1,3}(?:,\d{3})+|\d+)?(\.\d+)?\s*(%)?\s*(\))?$/

function decimalsOf(fraction: string | undefined): string {
  return fraction && fraction.length > 1 ? '.' + '0'.repeat(fraction.length - 1) : ''
}

/**
 * A table cell's text as a spreadsheet value. A plain number, a dollar amount,
 * a thousands-separated figure, a percentage or a bracketed negative becomes a
 * number with the format it was printed in; anything else stays text.
 */
export function parseCell(raw: string): ParsedCell {
  let text = raw.trim()
  // Inline math wrapping a bare figure: `$0.05$`, `$\$400$`.
  const math = /^\$(.+)\$$/.exec(text)
  if (math && !/[a-zA-Z{}^_]/.test(math[1].replace(/\\[$%,]/g, ''))) text = math[1]
  const shown = plainText(text.replace(/\\,/g, ','))
  const m = NUMBER.exec(shown)
  if (!m || (!m[5] && !m[6])) return { value: shown, shown, format: null }
  const [, open, minus1, dollar, minus2, whole, fraction, percent, close] = m
  if (Boolean(open) !== Boolean(close)) return { value: shown, shown, format: null }
  let n = Number(`${whole ?? '0'}${fraction ?? ''}`.replace(/,/g, ''))
  if (open || minus1 || minus2) n = -n
  const decimals = decimalsOf(fraction)
  if (percent) {
    return { value: n / 100, shown, format: `0${decimals}%` }
  }
  const grouped = Boolean(whole && whole.includes(','))
  if (dollar) return { value: n, shown, format: `"$"#,##0${decimals}` }
  if (grouped) return { value: n, shown, format: `#,##0${decimals}` }
  // A trailing zero is part of the figure as printed: 6.5690, not 6.569.
  return { value: n, shown, format: fraction?.endsWith('0') ? `0${decimals}` : null }
}

/** A heading longer than this wraps onto more lines rather than widening its column. */
export const WRAP_HEADING_AT = 16

function storedCell(parsed: ParsedCell, bold = false): StoredCell {
  if (parsed.value === '' && !bold) return null
  if (!parsed.format && !bold) return parsed.value
  const cell: RichCell = { v: parsed.value }
  if (parsed.format) {
    cell.ct = { fa: parsed.format, t: 'n' }
    cell.m = parsed.shown
  }
  if (bold) cell.bl = 1
  if (bold && typeof parsed.value === 'string' && parsed.value.length > WRAP_HEADING_AT) cell.tb = '2'
  return cell
}

/** The sheet's one tab — the test driver gives one worksheet per question. */
export const QUESTION_SHEET_NAME = 'Sheet1'

/**
 * A question's opening workbook: its tables, stacked under their captions with
 * a blank row between, in the order the question prints them. A question with
 * no table opens a blank sheet.
 */
export function questionWorkbook(markdown: readonly string[]): SheetFile {
  const rows: StoredCell[][] = []
  for (const block of markdown) {
    for (const table of markdownTables(block)) {
      if (rows.length) rows.push([])
      if (table.caption) rows.push([{ v: table.caption, bl: 1, tb: '1' }])
      rows.push(table.header.map(h => storedCell(parseCell(h), true)))
      for (const row of table.rows) rows.push(row.map(cell => storedCell(parseCell(cell))))
    }
  }
  return { version: 1, sheets: [{ name: QUESTION_SHEET_NAME, rows }] }
}

const CHAR_PX = 7.5
const CELL_PAD_PX = 18
const MIN_COLUMN_PX = 73
/** The widest a wrapped heading makes its column. */
const WRAPPED_COLUMN_PX = 130
const LINE_PX = 17

function wraps(cell: StoredCell): boolean {
  return typeof cell === 'object' && cell !== null && cell.tb === '2'
}

function textPx(text: string): number {
  return text.length * CHAR_PX + CELL_PAD_PX
}

/**
 * Column widths (px) wide enough for what each column holds, so a header like
 * "Accident Year" or a figure like "$1,709,000" isn't cut off. A caption — a
 * row's lone label — runs over its neighbours instead, so it doesn't count. A
 * long heading wraps (`WRAP_HEADING_AT`), so it asks for no more than
 * `WRAPPED_COLUMN_PX`, or its longest word.
 */
export function columnWidths(file: SheetFile, sheetIndex = 0): Record<string, number> {
  const widths: Record<string, number> = {}
  for (const row of file.sheets[sheetIndex]?.rows ?? []) {
    // A caption is a row's one label, in its first cell.
    const filled = row.filter(cell => shownValue(cell) !== '')
    if (filled.length === 1 && shownValue(row[0]) !== '' && typeof (typeof row[0] === 'object' && row[0] !== null ? row[0].v : row[0]) === 'string') continue
    row.forEach((cell, c) => {
      const text = shownValue(cell)
      if (!text) return
      const wanted = wraps(cell)
        ? Math.max(Math.min(textPx(text), WRAPPED_COLUMN_PX), ...text.split(/\s+/).map(textPx))
        : textPx(text)
      const px = Math.round(Math.min(240, Math.max(MIN_COLUMN_PX, wanted)))
      if (px > (widths[c] ?? 0)) widths[c] = px
    })
  }
  return widths
}

/** How many lines a text takes in a column `px` wide, breaking between words. */
export function wrappedLines(text: string, px: number): number {
  const room = Math.max(1, px - CELL_PAD_PX)
  let lines = 1
  let used = 0
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const w = word.length * CHAR_PX
    const next = used === 0 ? w : used + CHAR_PX + w
    if (next > room && used > 0) { lines++; used = w } else used = next
  }
  return lines
}

/** Row heights (px) for the rows whose wrapped headings need more than one line. */
export function rowHeights(file: SheetFile, widths: Record<string, number>, sheetIndex = 0): Record<string, number> {
  const heights: Record<string, number> = {}
  ;(file.sheets[sheetIndex]?.rows ?? []).forEach((row, r) => {
    let lines = 1
    row.forEach((cell, c) => {
      if (wraps(cell)) lines = Math.max(lines, wrappedLines(shownValue(cell), widths[c] ?? MIN_COLUMN_PX))
    })
    if (lines > 1) heights[r] = lines * LINE_PX + 6
  })
  return heights
}

/** Blank rows a phone's sheet keeps under the question's data; more are a tap away. */
export const PHONE_SPARE_ROWS = 4
/** The fewest rows a phone's sheet opens with. */
export const PHONE_MIN_ROWS = 8

/** How many rows a phone's sheet opens with: what it holds and a few spare, not a hundred. */
export function phoneRowCount(file: SheetFile, sheetIndex = 0): number {
  const rows = file.sheets[sheetIndex]?.rows ?? []
  let used = 0
  rows.forEach((row, r) => { if (row.some(cell => shownValue(cell) !== '' || (typeof cell === 'object' && cell?.f))) used = r + 1 })
  return Math.max(PHONE_MIN_ROWS, used + PHONE_SPARE_ROWS)
}

// ── Where a cell is on the grid ─────────────────────────────────────────────

/**
 * Where each row (or column) starts, from their sizes: Fortune-sheet places
 * one after another, each plus one pixel of grid line. One more entry than
 * there are sizes, so `starts[i + 1]` is where the last one ends.
 */
export function gridStarts(sizes: Record<number, number>, last: number): number[] {
  const at = [0]
  for (let i = 0; i <= last; i++) at.push(at[i] + (sizes[i] ?? 0) + 1)
  return at
}

/** The cell at a point of the grid's content (scroll included), held to the grid's last row and column. */
export function cellAt(xStarts: readonly number[], yStarts: readonly number[], x: number, y: number): { row: number; column: number } | null {
  const index = (starts: readonly number[], p: number) => {
    if (starts.length < 2) return -1
    let i = 0
    while (i < starts.length - 2 && p >= starts[i + 1]) i++
    return i
  }
  const row = index(yStarts, Math.max(0, y))
  const column = index(xStarts, Math.max(0, x))
  return row < 0 || column < 0 ? null : { row, column }
}

// ── What a selection adds up to ─────────────────────────────────────────────

export interface SelectionStats {
  /** Cells holding anything. */
  count: number
  /** Cells holding a number. */
  numbers: number
  sum: number
  average: number
}

/**
 * Sum, Average and Count of a selection's values, as a desktop spreadsheet's
 * status bar shows them. Null for a single cell, or a range with no numbers
 * and nothing to count.
 */
export function selectionStats(values: readonly unknown[]): SelectionStats | null {
  if (values.length < 2) return null
  let count = 0
  let numbers = 0
  let sum = 0
  for (const v of values) {
    if (v === null || v === undefined || v === '') continue
    count++
    if (typeof v === 'number' && Number.isFinite(v)) { numbers++; sum += v }
  }
  if (!count) return null
  return { count, numbers, sum, average: numbers ? sum / numbers : 0 }
}

/** A status-bar figure: grouped, at most four decimals, no float noise. */
export function formatStat(n: number): string {
  const clean = Number(n.toPrecision(12))
  return clean.toLocaleString('en-US', { maximumFractionDigits: 4 })
}

/** The markdown a question's tables are read from: the stem, then each part's. */
export function questionMarkdown(question: { stem: string; parts?: readonly { stem: string }[] }): string[] {
  return [question.stem, ...(question.parts ?? []).map(p => p.stem)]
}

// ── Formulas against the exam day's list ────────────────────────────────────

/**
 * The functions a formula calls, upper-cased, each once, in order. Text in
 * quotes is skipped (`=IF(A1="SUM(",…)` calls IF only), and Excel's `_xlfn.`
 * prefix is dropped.
 */
export function formulaFunctions(formula: string): string[] {
  const code = formula.replace(/"(?:[^"]|"")*"/g, '""')
  const names: string[] = []
  const re = /(^|[^A-Za-z0-9_.$!:])([A-Za-z_][A-Za-z0-9_.]*)\s*\(/g
  let m: RegExpExecArray | null
  while ((m = re.exec(code))) {
    const name = m[2].toUpperCase().replace(/^_XLFN\./, '').replace(/^_XLWS\./, '')
    if (!names.includes(name)) names.push(name)
  }
  return names
}

/** The functions a formula calls that aren't on `allowed`. */
export function offListFunctions(formula: string, allowed: ReadonlySet<string>): string[] {
  if (!formula.trim().startsWith('=')) return []
  return formulaFunctions(formula).filter(name => !allowed.has(name))
}

export interface OffListCell {
  row: number
  column: number
  address: string
  functions: string[]
}

/** Every cell of a sheet whose formula calls a function that isn't on `allowed`. */
export function offListCells(file: SheetFile, allowed: ReadonlySet<string>, sheetIndex = 0): OffListCell[] {
  const sheet = file.sheets[sheetIndex]
  if (!sheet) return []
  const out: OffListCell[] = []
  sheet.rows.forEach((row, r) => {
    row.forEach((cell, c) => {
      if (!cell || typeof cell !== 'object' || !cell.f) return
      const functions = offListFunctions(cell.f, allowed)
      if (functions.length) out.push({ row: r, column: c, address: cellAddress(r, c), functions })
    })
  })
  return out
}

// ── Inserting a cell into an answer ─────────────────────────────────────────

/** `(0, 0) → A1`, `(2, 7) → H3`. */
export function cellAddress(row: number, column: number): string {
  let n = Math.max(0, Math.floor(column))
  let name = ''
  for (;;) {
    name = String.fromCharCode(65 + (n % 26)) + name
    n = Math.floor(n / 26) - 1
    if (n < 0) break
  }
  return `${name}${Math.max(0, Math.floor(row)) + 1}`
}

/** What a cell shows: its formatted display, else its value; '' for an empty or errored cell. */
export function shownValue(cell: { v?: unknown; m?: unknown } | string | number | boolean | null | undefined): string {
  if (cell === null || cell === undefined) return ''
  if (typeof cell !== 'object') return typeof cell === 'boolean' ? (cell ? 'TRUE' : 'FALSE') : String(cell)
  const m = cell.m
  if (typeof m === 'string' && m !== '') return m
  if (typeof m === 'number') return String(m)
  const v = cell.v
  if (v === null || v === undefined) return ''
  if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE'
  return String(v)
}

// ── Where the pane sits ─────────────────────────────────────────────────────

export interface Viewport { width: number; height: number }
export interface WindowRect { x: number; y: number; width: number; height: number }

/** The docked pane's width on a wide screen: at least 360 px, leaving the question 420 px. */
export function clampDockWidth(px: number, viewport: Viewport): number {
  const max = Math.max(360, viewport.width - 420)
  return Math.round(Math.min(max, Math.max(360, px)))
}

/** The docked pane's opening width: a little under half the screen, at most 820 px. */
export function defaultDockWidth(viewport: Viewport): number {
  return clampDockWidth(Math.min(820, viewport.width * 0.46), viewport)
}

/** The docked sheet's height on a narrow screen: between 180 px and 85% of it. */
export function clampDockHeight(px: number, viewport: Viewport): number {
  const max = Math.max(180, viewport.height * 0.85)
  return Math.round(Math.min(max, Math.max(180, px)))
}

const MIN_WINDOW = { width: 380, height: 260 }

/**
 * The popped-out window kept on screen: no smaller than it can be used at, no
 * bigger than the screen, and its title bar always within reach.
 */
export function clampWindowRect(rect: WindowRect, viewport: Viewport): WindowRect {
  const width = Math.round(Math.min(viewport.width - 16, Math.max(MIN_WINDOW.width, rect.width)))
  const height = Math.round(Math.min(viewport.height - 16, Math.max(MIN_WINDOW.height, rect.height)))
  const x = Math.round(Math.min(viewport.width - width - 8, Math.max(8, rect.x)))
  const y = Math.round(Math.min(viewport.height - height - 8, Math.max(8, rect.y)))
  return { x, y, width, height }
}

/** Where the window first opens: the lower right, over the answer, 760 × 520. */
export function defaultWindowRect(viewport: Viewport): WindowRect {
  const width = 760
  const height = 520
  return clampWindowRect({ x: viewport.width - width - 32, y: viewport.height - height - 32, width, height }, viewport)
}
