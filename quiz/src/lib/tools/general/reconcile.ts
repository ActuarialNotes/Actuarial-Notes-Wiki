import { formatValue } from '../format'
import type { TableColumn, TableRow, ToolSpec } from '../types'

/**
 * Reconcile: each figure against its control total, less what is already
 * explained. The tool only subtracts. Whether a difference is small enough to
 * leave is the reader's judgment, which is the tolerance.
 */

const COLUMNS: TableColumn[] = [
  { key: 'item', label: 'Item', kind: 'text' },
  { key: 'figure', label: 'Your figure', kind: 'number', unit: 'money' },
  { key: 'control', label: 'Control', kind: 'number', unit: 'money' },
  { key: 'known', label: 'Explained', kind: 'number', unit: 'money', optional: true },
]

export const reconcile: ToolSpec = {
  id: 'general.reconcile',
  version: '1.0.0',
  name: 'Reconcile',
  area: 'general',
  answers: 'Do these figures tie to their control totals?',
  aka: ['reconciliation', 'tie out', 'control total', 'tie to the ledger', 'data check'],
  fields: [
    {
      kind: 'number', key: 'tolerance', label: 'Tolerance', symbol: 'ε', unit: 'percent', judgment: true,
      min: 0, max: 1, step: 0.001, sliderMax: 0.05, default: 0,
      description: 'How far a figure may be from its control, as a share of the control, and still count as tied. At 0 only an exact match ties.',
    },
    {
      kind: 'table', key: 'rows', label: 'Figures', minRows: 1, maxRows: 500,
      description: 'Each figure with the control it should tie to (the ledger, the source system, the last review), and optionally the part of the difference already explained, signed as figure less control.',
      columns: COLUMNS,
      default: [
        { item: 'Policies in the file', figure: 12285, control: 12400, known: -40 },
        { item: 'Paid claims', figure: 1820, control: 1820, known: null },
      ],
    },
  ],
  notation: () => 'Unexplained = (Figure − Control) − Explained',
  view: 'table',
  grid: 'rows',
  compute: input => {
    const tolerance = Number(input.tolerance)
    const rows = (input.rows as TableRow[]).map(r => {
      const figure = Number(r.figure)
      const control = Number(r.control)
      const difference = figure - control
      const unexplained = difference - (r.known == null ? 0 : Number(r.known))
      // A hair of slack, so 0.1 + 0.2 ties to 0.3.
      const slack = 1e-9 * Math.max(1, Math.abs(figure), Math.abs(control))
      const tied = Math.abs(unexplained) <= tolerance * Math.abs(control) + slack
      return Object.assign({}, r, { difference, unexplained, share: control === 0 ? null : unexplained / Math.abs(control), tied })
    })
    const open = rows.filter(r => !r.tied)
    const total = rows.reduce((s, r) => s + r.unexplained, 0)
    const sum = (key: 'figure' | 'control' | 'difference') => rows.reduce((s, r) => s + Number(r[key]), 0)
    return {
      tiles: [
        { symbol: 'n', label: open.length === 1 ? 'Item that does not tie' : 'Items that do not tie', value: open.length, unit: 'count' },
        { symbol: 'Δ', label: 'Unexplained difference', value: total, unit: 'money' },
      ],
      table: {
        columns: [
          ...COLUMNS.map(c => ({ ...c, optional: undefined })),
          { key: 'difference', label: 'Difference', kind: 'number', unit: 'money', computed: true, formula: '{figure} − {control}' },
          { key: 'unexplained', label: 'Unexplained', kind: 'number', unit: 'money', computed: true, formula: '{difference} − {known}' },
          { key: 'share', label: '% of control', kind: 'number', unit: 'percent', computed: true },
        ],
        rows: rows.map(({ tied: _tied, ...r }) => r),
        footer: { item: 'Total', figure: sum('figure'), control: sum('control'), known: null, difference: sum('difference'), unexplained: total, share: null },
      },
      trace: rows.map(r => ({
        label: `Unexplained, ${r.item || 'item'}`,
        formula: `(${formatValue(Number(r.figure), 'money')} − ${formatValue(Number(r.control), 'money')}) − ${formatValue(r.known == null ? 0 : Number(r.known), 'money')}`,
        result: r.unexplained,
        unit: 'money' as const,
      })),
      warnings: open.map(r => `${r.item || 'An item'}: ${formatValue(r.unexplained, 'money')} is unexplained${r.share === null ? '' : `, ${formatValue(r.share, 'percent')} of the control`}.`),
      values: {
        difference: rows.map(r => r.difference),
        unexplained: rows.map(r => r.unexplained),
        tied: rows.map(r => r.tied),
        open: open.length,
        total_unexplained: total,
        all_tied: open.length === 0,
      },
      summary: open.length === 0
        ? `All ${rows.length} ${rows.length === 1 ? 'figure ties' : 'figures tie'} to ${rows.length === 1 ? 'its control' : 'their controls'}.`
        : `${open.length} of ${rows.length} ${rows.length === 1 ? 'figure does' : 'figures do'} not tie; ${formatValue(total, 'money')} is unexplained in all.`,
    }
  },
  method: {
    concepts: ['Data Reconciliation', 'Data Validation'],
    readings: [{ resource: 'Estimating Unpaid Claims Using Basic Techniques (Friedland - 2010)', locator: 'Ch. 3' }],
  },
}
