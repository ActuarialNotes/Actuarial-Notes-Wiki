import { formatValue } from '../format'
import { ToolInputError, type NumberUnit, type TableRow, type ToolSpec } from '../types'

const LABEL = { key: 'label', label: 'Row', kind: 'text' as const }
const A = { key: 'a', label: 'A', kind: 'number' as const, unit: 'plain' as const }
const B = { key: 'b', label: 'B', kind: 'number' as const, unit: 'plain' as const }

type Operation = 'add' | 'subtract' | 'multiply' | 'divide' | 'change'

/** Each operation: the column's name, its formula in the table's columns, and what all rows together are. */
const OPERATIONS: Record<Operation, { label: string; column: string; formula: string; total: string; sign: string }> = {
  add: { label: 'Add: A + B', column: 'A + B', formula: '{a} + {b}', total: 'Sum of A + B', sign: '+' },
  subtract: { label: 'Subtract: A − B', column: 'A − B', formula: '{a} − {b}', total: 'Sum of A − B', sign: '−' },
  multiply: { label: 'Multiply: A × B', column: 'A × B', formula: '{a} × {b}', total: 'Sum of A × B', sign: '×' },
  divide: { label: 'Divide: A ÷ B', column: 'A ÷ B', formula: '{a} / {b}', total: 'Sum of A ÷ sum of B', sign: '÷' },
  change: { label: 'Change: A ÷ B − 1', column: 'A ÷ B − 1', formula: '{a} / {b} − 1', total: 'Sum of A ÷ sum of B − 1', sign: '÷' },
}

function work(operation: Operation, a: number, b: number): number {
  switch (operation) {
    case 'add': return a + b
    case 'subtract': return a - b
    case 'multiply': return a * b
    case 'divide': return a / b
    case 'change': return a / b - 1
  }
}

/**
 * Arithmetic down a table: one column added to, taken from, times or divided
 * by another, row by row. Dividing gives a ratio (a margin, a loss ratio);
 * *change* is a ratio less one (growth on last year).
 *
 * All rows together is the same arithmetic on the columns' sums, so a ratio is
 * the ratio of the totals and never an average of the rows' ratios. A product
 * has no such sum, so its total is the sum of the rows' products.
 */
export const columnArithmetic: ToolSpec = {
  id: 'general.column_arithmetic',
  version: '1.0.0',
  name: 'Column Arithmetic',
  area: 'general',
  answers: 'What is one column added to, taken from, times or divided by another, row by row?',
  aka: ['arithmetic', 'ratio', 'margin', 'growth', 'difference', 'sum', 'add columns', 'divide columns', 'table arithmetic'],
  fields: [
    {
      kind: 'choice', key: 'operation', label: 'Work out',
      description: 'What to work out for each row: A + B, A − B, A × B, A ÷ B, or the change A ÷ B − 1.',
      options: (Object.keys(OPERATIONS) as Operation[]).map(value => ({ value, label: OPERATIONS[value].label })),
      default: 'divide',
    },
    {
      kind: 'choice', key: 'show', label: 'Show the answer as',
      description: 'How the answers are printed: a plain number, or a percent (0.064 as 6.40%). Automatic prints a percent when dividing and a number otherwise. It changes no value.',
      options: [{ value: 'auto', label: 'Automatic' }, { value: 'plain', label: 'A number' }, { value: 'percent', label: 'A percent' }],
      default: 'auto',
    },
    {
      kind: 'table', key: 'rows', label: 'Rows', minRows: 1, maxRows: 2000,
      description: 'Each row with its name and its two numbers, A and B. A percent is given as a decimal (0.05), since the columns take any kind of number.',
      columns: [LABEL, A, B],
      // Expense Ratios' own example: each expense over the premium it is measured against.
      default: [
        { label: 'General expenses', a: 900000, b: 14000000 },
        { label: 'Other acquisition', a: 1200000, b: 14500000 },
        { label: 'Commission and brokerage', a: 1600000, b: 14500000 },
        { label: 'Taxes, licenses and fees', a: 340000, b: 14500000 },
      ],
    },
  ],
  notation: input => `${OPERATIONS[input.operation as Operation]?.column ?? 'A ÷ B'}, for each row`,
  view: 'table',
  grid: 'rows',
  compute: input => {
    const operation = input.operation as Operation
    const op = OPERATIONS[operation]
    const rows = input.rows as TableRow[]
    const ratio = operation === 'divide' || operation === 'change'
    const unit: NumberUnit = input.show === 'percent' || (input.show !== 'plain' && ratio) ? 'percent' : 'plain'
    const out = rows.map((r, i) => {
      const a = Number(r.a)
      const b = Number(r.b)
      if (ratio && b === 0) throw new ToolInputError('rows', `"${r.label || `Row ${i + 1}`}": B is zero, so A ÷ B has no answer. Give B a value, or take the row out.`)
      return Object.assign({}, r, { result: work(operation, a, b) })
    })
    const sumA = out.reduce((s, r) => s + Number(r.a), 0)
    const sumB = out.reduce((s, r) => s + Number(r.b), 0)
    const warnings: string[] = []
    let total: number | null
    if (operation === 'multiply') total = out.reduce((s, r) => s + r.result, 0)
    else if (ratio && sumB === 0) {
      total = null
      warnings.push('B adds up to zero, so there is no answer for all rows together.')
    } else total = work(operation, sumA, sumB)
    const plain = (n: number) => formatValue(n, 'plain')
    return {
      tiles: total === null ? [] : [{ symbol: 'Σ', label: op.total, value: total, unit }],
      table: {
        columns: [LABEL, A, B, { key: 'result', label: op.column, kind: 'number', unit, computed: true, formula: op.formula }],
        rows: out,
        footer: { label: 'All rows', a: sumA, b: sumB, result: total },
      },
      trace: out.map((r, i) => ({
        label: String(r.label || `Row ${i + 1}`),
        formula: `${plain(Number(r.a))} ${op.sign} ${plain(Number(r.b))}${operation === 'change' ? ' − 1' : ''}`,
        result: r.result,
        unit,
      })),
      warnings,
      values: { operation, labels: out.map(r => String(r.label ?? '')), result: out.map(r => r.result), sum_a: sumA, sum_b: sumB, total },
      summary: `${op.column} for ${out.length} ${out.length === 1 ? 'row' : 'rows'}${total === null ? '' : `; ${op.total.toLowerCase()} is ${formatValue(total, unit)}`}.`,
    }
  },
  method: {
    concepts: ['Basic Insurance Ratios'],
    readings: [{ resource: 'Basic Ratemaking (Werner - 2016)', locator: 'Ch. 1' }],
  },
}
