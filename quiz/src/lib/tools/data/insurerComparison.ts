import { ToolInputError, type ChoiceField, type TableRow, type ToolSpec } from '../types'
import {
  NOT_LOADED,
  SUMMARY_PAGE,
  filedRefOf,
  filedValue,
  filersIn,
  filingLine,
  filingPageFile,
  filingsInstalled,
  institutionName,
  isRatioLine,
  periodLabel,
} from '../filings'
import { cellUnit, line, page, placeAsked, province, quarter, quarterAsked } from './insurerReturn'

/**
 * Insurer Comparison: what every insurer filed with OSFI on one line, for one
 * quarter, as one table (roadmap A18, A19). It computes nothing: each figure
 * is that insurer's filing, and the order is a choice, by name unless the
 * reader asks for the figures ranked (docs/osfi-pc-data.md §2 rule 7: a
 * ranking names its measure, its quarter and who is in it). OSFI's industry
 * total rows are never in the files, and no total is worked out here: the
 * dataset's own note is that a parent's consolidated data include its
 * subsidiaries', so the companies listed don't add up to the industry.
 */

const order: ChoiceField = {
  kind: 'choice',
  key: 'order',
  label: 'Order',
  description: 'How the insurers are listed: by name, or by the figure filed, highest or lowest first.',
  options: [
    { value: 'name', label: 'By name' },
    { value: 'high', label: 'Highest first' },
    { value: 'low', label: 'Lowest first' },
  ],
  default: 'name',
}

export const insurerComparison: ToolSpec = {
  id: 'data.insurer_comparison',
  version: '1.1.0',
  name: 'Insurer Comparison',
  area: 'data',
  answers: 'What did every insurer file with OSFI on this line?',
  aka: ['OSFI', 'peers', 'peer comparison', 'every insurer', 'all insurers', 'industry', 'ranking', 'PC1', 'PC2', 'PC4', 'premiums written', 'insurance revenue', 'by province'],
  fields: [quarter, page, line, province, order],
  notation: () => 'OSFI PC1, PC2 and PC4: one line, every insurer, as filed',
  view: 'table',
  resultLabel: 'Insurers with a figure on this line',
  compute: input => {
    if (!filingsInstalled()) throw new ToolInputError('quarter', NOT_LOADED)
    const period = String(input.quarter)
    const { key, known, address, file: fileKey, whole } = placeAsked(input)
    const file = filingPageFile(fileKey)!
    quarterAsked(period, whole, known)
    const l = filingLine(address, period)!
    const onSummary = key === SUMMARY_PAGE
    const filers = filersIn(period, whole)
    // Only what was published: an insurer that filed the page and nothing on this line reads as zero, and is counted apart.
    const listed = filers
      .map(id => ({ id, name: institutionName(id) ?? id, value: filedValue(period, id, address) ?? 0 }))
      .filter(x => x.value !== 0)
    const by = String(input.order)
    if (by !== 'name') listed.sort((a, b) => (by === 'high' ? b.value - a.value : a.value - b.value) || a.name.localeCompare(b.name))
    const unit = cellUnit(address, file.return)
    const rows: TableRow[] = listed.map(x => ({ insurer: x.name, value: x.value, unit, id: x.id }))
    const place = `${file.return} page ${l.page} line ${l.line}${onSummary ? '' : ` column ${l.column}`}`
    const ranked = by === 'name' ? '' : `, ${by === 'high' ? 'highest' : 'lowest'} figure first`
    return {
      tiles: [
        { symbol: 'n', label: 'Insurers with a figure on this line', value: listed.length, unit: 'plain' },
        { symbol: 'N', label: `Insurers that filed ${file.return} page ${l.page}`, value: filers.length, unit: 'plain' },
      ],
      table: {
        columns: [
          { key: 'insurer', label: 'Insurer', kind: 'text' },
          { key: 'value', label: 'As filed', kind: 'number', unit: isRatioLine(address) ? 'plain' : 'money', computed: true },
          { key: 'unit', label: 'Unit', kind: 'text' },
          { key: 'id', label: 'OSFI id', kind: 'text' },
        ],
        rows,
      },
      trace: [
        { label: `Read off: ${file.return_title}, page ${l.page}, line ${l.line} (${address})`, formula: `${periodLabel(period)}: "${l.en}", each insurer as filed`, result: listed.length, unit: 'plain' },
      ],
      warnings: filers.length > listed.length
        ? [`${filers.length - listed.length} of the ${filers.length} insurers that filed this page published nothing on this line. OSFI publishes only non-zero cells, so they read as zero and are left out of the table.`]
        : [],
      values: {
        period,
        page: key,
        address,
        line: l.line,
        label: l.en,
        label_fr: l.fr,
        order: by,
        institutions: listed.map(x => x.id),
        names: listed.map(x => x.name),
        figures: listed.map(x => x.value),
        filed: listed.map(x => filedRefOf(period, x.id, address)),
        filers: filers.length,
      },
      summary: `${listed.length} insurers filed a figure on ${place} ("${l.en}") for ${periodLabel(period)}${ranked}. Each is as filed with OSFI; ${filers.length} insurers filed the page. A parent's figures include its subsidiaries', which are listed too, so the figures don't add up to an industry total. ${file.licence.attribution}`,
    }
  },
  method: {
    concepts: ['Canadian Regulatory Return'],
    readings: [{ resource: 'OSFI Annual Return', locator: '' }],
  },
}
