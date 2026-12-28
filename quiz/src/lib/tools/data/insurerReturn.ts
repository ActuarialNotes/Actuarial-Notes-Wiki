import { ToolInputError, type ChoiceField, type TableRow, type ToolSpec } from '../types'
import {
  MCT_LINES,
  NOT_LOADED,
  SUMMARY_PAGE,
  filedRefOf,
  filedSomething,
  filedValue,
  filersIn,
  filingLine,
  filingLines,
  filingPageFile,
  filingPages,
  filingPeriod,
  filingPeriods,
  filingsInstalled,
  institutionName,
  isBranch,
  isRatioLine,
  pageKeyOf,
  pageName,
  periodLabel,
  type FilingLine,
  type FilingPage,
} from '../filings'

/**
 * Insurer Return (docs/osfi-tools-design.md, design C): what one insurer filed
 * with OSFI on one line of one page of PC1 (the financial statements) or PC4
 * (the Minimum Capital Test), for one quarter. It opens on PC4 page 10.00, the
 * test's summary; any other page is a file of its own, loaded when it is
 * chosen (`filingPagesNeeded`). It computes nothing (docs/actuarial-tools.md §4.11): the
 * value is the filing's, labelled by OSFI, and it hands its lines on as filed
 * references, so the next tool records which filing each came from.
 *
 * Its choices are read off the installed filings (`../filings.ts`), so they are
 * getters: the insurers and quarters on file, whatever edition is installed.
 */

/** "140 · Ratio (Line 10 or line 25 as a % of line 130)"; a page with columns names the column too, "89.01 · …". */
export const lineLabel = (l: FilingLine) => (pageKeyOf(l.address) === SUMMARY_PAGE ? `${l.line} · ${l.en}` : `${l.line}.${l.column} · ${l.en}`)

/** "PC1 page 20.10 · ASSETS:Cash and Cash Equivalents, Current Period, Total": a page is named by its first line, in OSFI's words. */
const pageLabel = (p: FilingPage) => `${pageName(p)} · ${p.first.en.replace(new RegExp(`^${p.return}:\\s*`), '')}`

const insurer: ChoiceField = {
  kind: 'choice',
  key: 'insurer',
  label: 'Insurer',
  description: "The insurer, by OSFI's institution id (or its name as OSFI files it). Every federally regulated P&C insurer that filed PC4 in a quarter on file is an option.",
  get options() {
    const file = filingsInstalled()
    if (!file) return []
    return Object.entries(file.institutions)
      .map(([id, i]) => ({ value: id, label: i.en }))
      .sort((a, b) => a.label.localeCompare(b.label))
  },
  // A neutral first pick: the first insurer by name in the newest quarter (no ranking — docs/osfi-pc-data.md §2 rule 7).
  get default() {
    return filersIn(filingPeriods()[0] ?? '')[0] ?? ''
  },
}

export const quarter: ChoiceField = {
  kind: 'choice',
  key: 'quarter',
  label: 'Quarter',
  description: 'The quarter filed, as YYYYQn (2026Q2). The IFRS 17 quarters from 2023Q1 are on file. PC1 pages 20.12 to 20.18 are filed at year-end only, so they take a fourth quarter.',
  get options() {
    return filingPeriods().map(p => ({ value: p, label: periodLabel(p) }))
  },
  get default() {
    return filingPeriods()[0] ?? ''
  },
}

export const page: ChoiceField = {
  kind: 'choice',
  key: 'page',
  label: 'Page',
  description: "The page of the return, by P and its four digits: P1000 is PC4 page 10.00 (the MCT's summary), P2010 is PC1 page 20.10 (assets), P2011 its liabilities and equity, P2022 its income statement. Each option's label quotes the page's first line as OSFI labels it.",
  get options() {
    return filingPages().map(p => ({ value: p.key, label: pageLabel(p) }))
  },
  default: SUMMARY_PAGE,
}

export const line: ChoiceField = {
  kind: 'choice',
  key: 'line',
  label: 'Line',
  description: "The line, by its address: P, the page's four digits, the line and the column (P100014001 is PC4 page 10.00 line 140, the ratio; P20108901 is PC1 page 20.10 line 89 column 01, total assets). Leave it out on a page other than 10.00 to read the page's first line; the result's table lists every line the insurer filed, with its address.",
  within: 'page',
  open: true,
  get options() {
    return filingPages().flatMap(p => filingLines(p.key).map(l => ({ value: l.address, label: lineLabel(l), group: p.key })))
  },
  default: MCT_LINES.ratio,
}

/**
 * The page and line a run reads, checked. A line left at the field's default
 * on another page reads as that page's first line; a line of a third page is
 * an error that says which page it is on.
 */
export function placeAsked(input: Record<string, unknown>): { key: string; known: FilingPage; address: string } {
  const key = String(input.page)
  const known = filingPages().find(p => p.key === key)
  if (!known) throw new ToolInputError('page', `"${key}" isn't a page held here.`)
  if (!filingPageFile(key)) throw new ToolInputError('page', NOT_LOADED)
  let address = String(input.line)
  if (pageKeyOf(address) !== key) {
    if (address !== line.default) {
      const other = filingPages().find(p => p.key === pageKeyOf(address))
      throw new ToolInputError('line', `${address} is ${other ? `a line of ${pageName(other)}` : "on a page that isn't held here"}. Choose a line of ${pageName(known)}.`)
    }
    address = filingLines(key)[0].address
  }
  if (!filingLine(address)) throw new ToolInputError('line', `${address} isn't a line of ${pageName(known)}.`)
  return { key, known, address }
}

/** The quarters a page was filed for, said for an error: "Q4 2023, Q4 2024 and Q4 2025". */
export function quarterAsked(period: string, key: string, known: FilingPage): void {
  if (filingPeriod(period, key)) return
  const on = filingPeriods(key).slice().reverse().map(periodLabel)
  throw new ToolInputError('quarter', on.length <= 4
    ? `${pageName(known)} is filed at year-end only. It is on file for ${on.join(', ')}.`
    : `${pageName(known)} is on file from ${on[0]} to ${on[on.length - 1]}.`)
}

/** The unit a cell is in: the ratio line in %, the summary and the financial statements in $000, and the rest as OSFI's label says. */
export const cellUnit = (address: string, ret: string) => (isRatioLine(address) ? '%' : pageKeyOf(address) === SUMMARY_PAGE || ret === 'PC1' ? '$000' : '')

export const insurerReturn: ToolSpec = {
  id: 'data.insurer_return',
  version: '1.1.0',
  name: 'Insurer Return',
  area: 'data',
  answers: 'What did this insurer file with OSFI?',
  aka: ['OSFI', 'PC4', 'PC1', 'balance sheet', 'income statement', 'financial statements', 'regulatory return', 'filed MCT', 'BAAT', 'Minimum Capital Test', 'insurer filing', 'capital available'],
  fields: [insurer, quarter, page, line],
  notation: () => 'OSFI PC1 and PC4: the line as filed',
  view: 'table',
  resultLabel: 'This return, as filed',
  compute: input => {
    const summary = filingsInstalled()
    if (!summary) throw new ToolInputError('insurer', NOT_LOADED)
    const id = String(input.insurer)
    const period = String(input.quarter)
    const { key, known, address } = placeAsked(input)
    const file = filingPageFile(key)!
    const name = institutionName(id) ?? id
    quarterAsked(period, key, known)
    if (!filingPeriod(period, key)!.values[id]) {
      const filed = filingPeriods(key).filter(p => filingPeriod(p, key)!.values[id])
      throw new ToolInputError('quarter', filed.length
        ? `${name} filed no ${key === SUMMARY_PAGE ? file.return : pageName(known)} for ${periodLabel(period)}. It filed for ${filed.map(periodLabel).reverse().join(', ')}.`
        : `${name} filed no ${key === SUMMARY_PAGE ? file.return : pageName(known)} in the quarters on file.`)
    }
    const read = (a: string) => filedValue(period, id, a) ?? 0
    const onSummary = key === SUMMARY_PAGE
    const branch = isBranch(id)
    const test = branch ? 'BAAT' : 'MCT'
    const asTile = (a: string) => (isRatioLine(a) ? read(a) / 100 : read(a))
    const l = filingLine(address, period)!
    const unit = cellUnit(address, file.return)
    const blank = !filedSomething(period, id, address)
    const rows: TableRow[] = file.lines
      .filter(x => read(x.address) !== 0)
      .map(x => {
        const then = filingLine(x.address, period)!
        return { line: onSummary ? x.line : `${x.line}.${x.column}`, label: then.en, value: read(x.address), unit: cellUnit(x.address, file.return), address: x.address }
      })
    // The same line in every quarter this insurer filed: the figure's history, read, never joined across a gap.
    const history = filingPeriods(key).slice().reverse()
      .map(p => ({ period: p, value: filingPeriod(p, key)!.values[id] ? filedValue(p, id, address) : null }))
      .filter((p): p is { period: string; value: number } => p.value !== null)
    const tiles = [
      { symbol: l.line, label: l.en, value: asTile(address), unit: isRatioLine(address) ? 'percent' as const : unit === '$000' ? 'money' as const : 'plain' as const },
      ...(onSummary && address !== MCT_LINES.ratio ? [{ symbol: test, label: `${test} ratio`, value: asTile(MCT_LINES.ratio), unit: 'percent' as const }] : []),
    ]
    const ref = (a: string) => ({ filed: filedRefOf(period, id, a) })
    const shown = isRatioLine(address) ? `${read(address)}%` : unit === '$000' ? `$${read(address).toLocaleString('en-US')}k` : read(address).toLocaleString('en-US')
    const place = `${file.return} page ${l.page} line ${l.line}${onSummary ? '' : ` column ${l.column}`}`
    return {
      tiles,
      table: {
        columns: [
          { key: 'line', label: 'Line', kind: 'text' },
          { key: 'label', label: "OSFI's label", kind: 'text' },
          { key: 'value', label: 'As filed', kind: 'number', unit: 'money', computed: true },
          { key: 'unit', label: 'Unit', kind: 'text' },
          ...(onSummary ? [] : [{ key: 'address', label: 'Address', kind: 'text' as const }]),
        ],
        rows,
        // The line asked about, marked in the table.
        highlight: rows.findIndex(r => r.address === address),
      },
      trace: [
        { label: `Read off: ${file.return_title}, page ${l.page}, line ${l.line} (${address})`, formula: `${name}, ${periodLabel(period)}: "${l.en}"`, result: read(address), unit: 'plain' },
      ],
      warnings: blank ? [`${name} published nothing on line ${l.line} for ${periodLabel(period)}; OSFI publishes only non-zero cells, so it reads as zero.`] : [],
      values: {
        value: read(address),
        filed: filedRefOf(period, id, address),
        institution: id,
        name,
        period,
        page: key,
        address,
        line: l.line,
        label: l.en,
        label_fr: l.fr,
        history_periods: history.map(h => h.period),
        history: history.map(h => h.value),
        // The MCT's lines for the same insurer and quarter, whichever page is open, when it filed PC4 then.
        ...(filingPeriod(period)?.values[id] ? {
          test,
          // What line 140 is made of, for the card that sets one against the other.
          capital_available: read(branch ? MCT_LINES.netAssets : MCT_LINES.capital),
          capital_line: branch ? '25' : '10',
          minimum_required: read(MCT_LINES.minimum),
          handoff: {
            test: branch ? 'baat' : 'mct',
            capital: ref(branch ? MCT_LINES.netAssets : MCT_LINES.capital),
            insurance: ref(MCT_LINES.insurance),
            market: ref(MCT_LINES.market),
            credit: ref(MCT_LINES.credit),
            operational: ref(MCT_LINES.operational),
          },
        } : {}),
      },
      summary: `${name} filed ${shown} on ${place} ("${l.en}") for ${periodLabel(period)}, as filed with OSFI. ${file.licence.attribution}`,
    }
  },
  method: {
    concepts: ['MCT', 'Capital Available'],
    readings: [{ resource: 'OSFI MCT', locator: 'Ch. 1' }],
  },
  next: [
    {
      tool: 'capital.mct_ratio',
      label: 'MCT Ratio',
      build: (_input, output) => (output.values.handoff ?? {}) as Record<string, never>,
    },
  ],
}
