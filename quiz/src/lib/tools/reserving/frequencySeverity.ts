import { formatValue } from '../format'
import type { TableColumn, TableRow, ToolSpec } from '../types'
import { ORIGIN_COLUMN } from './chainLadder'

/**
 * Frequency-Severity (docs/actuarial-tools.md §4.2): ultimate claims as the
 * ultimate number of claims times the ultimate severity, origin by origin, as
 * the last step of each of Friedland's Chapter 11 approaches. Projecting the
 * counts and the severities (development, trend, a frequency on an exposure)
 * is the work of the tools before this one; both arrive here as selections.
 */

const COLUMNS: TableColumn[] = [
  ORIGIN_COLUMN,
  { key: 'counts', label: 'Ultimate counts', kind: 'number', unit: 'count', judgment: true },
  { key: 'severity', label: 'Ultimate severity', kind: 'number', unit: 'money', judgment: true },
  { key: 'reported', label: 'Reported claims', kind: 'number', unit: 'money', optional: true },
]

export const frequencySeverity: ToolSpec = {
  id: 'reserving.frequency_severity',
  version: '1.0.0',
  name: 'Frequency-Severity',
  area: 'reserving',
  answers: "What's the ultimate from claim counts and severities?",
  aka: ['FS', 'freq-sev', 'counts and averages', 'average claim', 'severity method'],
  fields: [
    {
      kind: 'table', key: 'rows', label: 'Origins', minRows: 1, maxRows: 100,
      description: 'Each origin with its selected ultimate number of claims and ultimate severity (the average claim, in the same currency as the reported claims), and optionally its reported claims to date, which give the IBNR.',
      columns: COLUMNS,
      default: [
        { origin: '2021', counts: 410, severity: 5200, reported: 2100000 },
        { origin: '2022', counts: 395, severity: 5500, reported: 1950000 },
        { origin: '2023', counts: 420, severity: 5800, reported: 1400000 },
      ],
    },
  ],
  notation: () => 'U = N · S',
  view: 'table',
  grid: 'rows',
  compute: input => {
    const warnings: string[] = []
    const rows = (input.rows as TableRow[]).map(r => {
      const counts = Number(r.counts)
      const severity = Number(r.severity)
      if (counts < 0) warnings.push(`Origin ${r.origin} has a negative number of claims.`)
      if (severity < 0) warnings.push(`Origin ${r.origin} has a negative severity.`)
      const ultimate = counts * severity
      const ibnr = r.reported == null ? null : ultimate - Number(r.reported)
      if (ibnr !== null && ibnr < 0) warnings.push(`Origin ${r.origin}: the ultimate is ${formatValue(-ibnr, 'money')} below its reported claims, so its IBNR is negative.`)
      return Object.assign({}, r, { ultimate, ibnr })
    })
    const sum = (xs: number[]) => xs.reduce((s, v) => s + v, 0)
    const ultimate = rows.map(r => r.ultimate)
    const totalUltimate = sum(ultimate)
    const complete = rows.every(r => r.ibnr !== null)
    const totalIbnr = complete ? sum(rows.map(r => r.ibnr as number)) : null
    const blank = rows.filter(r => r.ibnr === null).length
    if (blank && blank < rows.length) warnings.push(`${blank} ${blank === 1 ? 'origin has' : 'origins have'} no reported claims, so the IBNR is not totalled.`)
    return {
      tiles: [
        { symbol: 'U', label: 'Ultimate', value: totalUltimate, unit: 'money' },
        ...(totalIbnr === null ? [] : [{ symbol: 'IBNR', label: 'IBNR', value: totalIbnr, unit: 'money' as const }]),
      ],
      table: {
        columns: [
          ...COLUMNS.map(c => ({ ...c, optional: undefined })),
          { key: 'ultimate', label: 'Ultimate', kind: 'number', unit: 'money', computed: true, formula: '{counts} × {severity}' },
          { key: 'ibnr', label: 'IBNR', kind: 'number', unit: 'money', computed: true, formula: '{ultimate} − {reported}' },
        ],
        rows,
        footer: {
          origin: 'Total',
          counts: sum(rows.map(r => Number(r.counts))),
          severity: null,
          reported: complete ? sum(rows.map(r => Number(r.reported))) : null,
          ultimate: totalUltimate,
          ibnr: totalIbnr,
        },
      },
      trace: rows.map(r => ({
        label: `Ultimate, ${r.origin}`,
        formula: `${formatValue(Number(r.counts), 'count')} × ${formatValue(Number(r.severity), 'money')}`,
        result: r.ultimate,
        unit: 'money' as const,
      })),
      warnings,
      values: {
        ultimate,
        ibnr: rows.map(r => r.ibnr),
        total_ultimate: totalUltimate,
        total_ibnr: totalIbnr,
        total_counts: sum(rows.map(r => Number(r.counts))),
      },
      summary: totalIbnr === null
        ? `Ultimate claims of ${formatValue(totalUltimate, 'money')} over ${rows.length} ${rows.length === 1 ? 'origin' : 'origins'}, from counts times severities.`
        : `Ultimate claims of ${formatValue(totalUltimate, 'money')} from counts times severities, leaving IBNR of ${formatValue(totalIbnr, 'money')}.`,
    }
  },
  method: {
    concepts: ['Frequency-Severity Method', 'IBNR'],
    readings: [{ resource: 'Estimating Unpaid Claims Using Basic Techniques (Friedland - 2010)', locator: 'Ch. 11' }],
  },
}
