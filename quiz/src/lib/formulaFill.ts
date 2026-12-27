/**
 * **Copy a formula over the highlighted cells** (docs/question-spreadsheet.md).
 *
 * With a range highlighted whose first cell, top row or left column holds
 * formulas, the sheet offers to copy them over the rest of it
 * (components/quiz/CopyFormulaButton.tsx). This is what is offered and the
 * formulas it enters: relative references move with the copy and `$` holds
 * one still, as in any spreadsheet.
 *
 * The rest of the range must be empty or hold formulas. A range with a typed
 * figure in it gets no offer, so a copy never replaces the question's numbers.
 */
import type { SheetRange } from './sheetSelection'
import { cellAddress } from './questionSheet'

export interface FormulaFill {
  /** Where the copy goes: down the rows, across the columns, or both. */
  direction: 'down' | 'across' | 'all'
  /** The whole highlighted range. */
  range: SheetRange
}

export const FILL_LABEL: Record<FormulaFill['direction'], string> = {
  down: 'Copy formula down',
  across: 'Copy formula across',
  all: 'Copy formula to all',
}

/** A range larger than this gets no offer. */
export const MAX_FILL_CELLS = 2000

const MAX_ROW = 1048576
const MAX_COLUMN = 16384

function columnNumber(letters: string): number {
  let n = 0
  for (const ch of letters.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64)
  return n
}

const columnName = (n: number) => cellAddress(0, n - 1).slice(0, -1)

// A cell (B3, $B$3), whole columns (B:C) or whole rows (3:4).
const REF = /(?<![A-Za-z0-9_.$])(?:(\$?)([A-Za-z]{1,3})(\$?)(\d{1,7})|(\$?)([A-Za-z]{1,3}):(\$?)([A-Za-z]{1,3})|(\$?)(\d{1,7}):(\$?)(\d{1,7}))(?![A-Za-z0-9_(.!])/g

/** A formula as it reads copied `rows` down and `columns` across. */
export function shiftFormula(formula: string, rows: number, columns: number): string {
  const column = (lock: string, letters: string): string | null => {
    if (lock) return `$${letters}`
    const n = columnNumber(letters) + columns
    return n >= 1 && n <= MAX_COLUMN ? columnName(n) : null
  }
  const row = (lock: string, digits: string): string | null => {
    if (lock) return `$${digits}`
    const n = Number(digits) + rows
    return n >= 1 && n <= MAX_ROW ? String(n) : null
  }
  const join = (a: string | null, b: string | null, between: string) => (a === null || b === null ? '#REF!' : a + between + b)
  // Quoted text, and a quoted sheet name, are left as they are.
  return formula.split(/("(?:[^"]|"")*"?|'(?:[^']|'')*'?)/).map((part, i) => (i % 2 ? part : part.replace(
    REF,
    (whole, cl, c, rl, r, c1l, c1, c2l, c2, r1l, r1, r2l, r2) => {
      if (c !== undefined) return columnNumber(c) > MAX_COLUMN ? whole : join(column(cl, c), row(rl, r), '')
      if (c1 !== undefined) return join(column(c1l, c1), column(c2l, c2), ':')
      return join(row(r1l, r1), row(r2l, r2), ':')
    },
  ))).join('')
}

/** What each cell of the range holds once the formulas are copied, row by row. */
export function filledFormulas(content: readonly (readonly string[])[], direction: FormulaFill['direction']): string[][] {
  return content.map((cells, r) => cells.map((_, c) => {
    const fromRow = direction === 'across' ? r : 0
    const fromColumn = direction === 'down' ? c : 0
    return shiftFormula(content[fromRow][fromColumn], r - fromRow, c - fromColumn)
  }))
}

const isFormula = (text: string) => text.startsWith('=')
const same = (a: string, b: string) => a.replace(/\s/g, '').toUpperCase() === b.replace(/\s/g, '').toUpperCase()

/**
 * Which copy a highlighted range offers, or null for none. `content` is each
 * cell's formula, else its value as text, '' for an empty one.
 */
export function fillDirection(content: readonly (readonly string[])[]): FormulaFill['direction'] | null {
  const rows = content.length
  const columns = content[0]?.length ?? 0
  if (rows * columns < 2 || !isFormula(content[0][0])) return null
  if (content.some(cells => cells.some(text => text !== '' && !isFormula(text)))) return null
  const direction = rows > 1 && content[0].every(isFormula) ? 'down'
    : columns > 1 && content.every(cells => isFormula(cells[0])) ? 'across'
      : 'all'
  // Copied already: nothing to offer.
  const filled = filledFormulas(content, direction)
  return content.every((cells, r) => cells.every((text, c) => same(text, filled[r][c]))) ? null : direction
}
