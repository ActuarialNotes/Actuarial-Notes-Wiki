/**
 * OSFI's insurer filings, as the engine sees them (docs/osfi-tools-design.md,
 * design C): what each federally regulated P&C insurer filed on PC4 page 10.00,
 * the Minimum Capital Test's summary, every IFRS 17 quarter.
 *
 * The file is `data/filings/osfi-pc4-summary.json`, written by
 * `scripts/osfi_extract.py export-summary` from OSFI's open-data API and never
 * edited by hand. It is too big to ride in the engine (the connector's engine
 * is a committed bundle), so it is **installed**, the way the Assumptions Bank
 * is (`bank.ts`): the app fetches it when a tool that reads it opens
 * (`lib/toolFilings.ts`), and the connector loads it from its own deployment.
 * Nothing installed, and a tool that needs it answers with an input error that
 * says so.
 *
 * A **filed cell** is a source an input can take, as a published figure is:
 * a number field that names the addresses it takes (`filed` on the field) may
 * be given `{ "filed": "osfi-pc:2026Q2:27906:P100005001" }` instead of a
 * number. `normalizeInput` reads the value in, and the run records where it
 * came from: the judgment's `filed`, a working step quoting OSFI's label, and
 * the reference with its period's hash in the input hash.
 *
 * The rules are the plan's (docs/osfi-pc-data.md §2): as filed, labelled only
 * by OSFI, the licence's attribution with every figure, no correction, and no
 * total row. Only non-zero cells are published, so a line an insurer filed
 * nothing on reads as zero.
 *
 * The summary is one page. Every other page of PC1 and PC4 is a file of its
 * own (`data/filings/pages/`, written by `osfi_extract.py export-pages`),
 * installed beside it when a run names it (`filingPagesNeeded`). The engine
 * carries only their list, `data/filings/osfi-pc-pages.json`.
 *
 * Imports are relative only — the engine is bundled outside the app's alias.
 */

import type { DatasetBase } from './data/datasets'
import pagesIndex from './data/filings/osfi-pc-pages.json'

export interface FilingLine {
  address: string
  page: string
  line: string
  column: string
  en: string
  fr: string
  /** What OSFI called the line before it reworded it: each wording, with the last quarter that carried it. */
  earlier?: { until: string; en: string; fr: string }[]
}

export interface FilingPeriod {
  period: string
  resource_last_modified: string | null
  read_at: string
  /** The sha256 of the whole return that quarter: the manifest's, in `.osfi/pc/<period>/`. The summary names it `pc4_sha256`. */
  pc4_sha256?: string
  return_sha256?: string
  /** The sha256 of this quarter's slice, as `osfi_extract.summary_hash` (or `page_hash`) computes it. */
  sha256: string
  /**
   * Institution id → what it filed. The summary holds one value per line, in
   * `lines` order, null where nothing was published; any other page holds only
   * the lines filed, keyed by the line's place in `lines`.
   */
  values: Record<string, (number | null)[] | Record<string, number>>
}

export interface FilingsFile {
  id: string
  /** The page's key, `P` and its four digits. The summary file has none: it is `SUMMARY_PAGE`. */
  key?: string
  title: string
  publisher: string
  return: string
  return_title: string
  page: string
  portal: string
  vault_page: string
  units: string
  licence: { name: string; url: string; attribution: string }
  note: string
  lines: FilingLine[]
  institutions: Record<string, { en: string; fr: string; group: string; group_fr: string }>
  periods: FilingPeriod[]
}

/** The dataset's name in a reference: `osfi-pc:<period>:<institution>:<address>`. */
export const FILINGS_DATASET = 'osfi-pc'

/** The page 10.00 lines the tools read (OSFI's line numbers, column 01). */
export const MCT_LINES = {
  capital: 'P100001001', // 10 Total capital available
  netAssets: 'P100002501', // 25 Total net assets available (a branch)
  insurance: 'P100005001', // 50 Insurance risk margin
  market: 'P100008001', // 80 Market risk margin
  credit: 'P100010001', // 100 Credit risk margin
  operational: 'P100010501', // 105 Operational risk margin
  diversification: 'P100011001', // 110 Less: diversification credit
  target: 'P100011501', // 115 Total capital required at target
  minimum: 'P100013001', // 130 Total minimum capital required
  ratio: 'P100014001', // 140 Ratio (line 10 or line 25 as a % of line 130)
} as const

/** The line that is a ratio, in %; every other line is in $000. */
export const isRatioLine = (address: string) => address === MCT_LINES.ratio

/** PC4 page 10.00, the summary every tool here started from: its file is installed first, and alone. */
export const SUMMARY_PAGE = pagesIndex.summary

/** A page of a return, as the engine knows it before its file is loaded. */
export interface FilingPage {
  key: string
  return: string
  page: string
  /** How many lines OSFI has published on it. */
  lines: number
  /** The quarters it was filed for: a year-end page has the fourth quarters only. */
  periods: string[]
  /** OSFI's label for its first line, which is all that names a page. */
  first: { en: string; fr: string }
}

let installed: FilingsFile | null = null
const pages = new Map<string, { file: FilingsFile; lineAt: Map<string, number> }>()

const held = (file: FilingsFile) => ({ file, lineAt: new Map(file.lines.map((l, k) => [l.address, k])) })

/** Install the summary (the app does when a tool that reads the filings opens; the connector from its deployment). */
export function installFilings(file: FilingsFile | null): void {
  installed = file
  if (file) pages.set(SUMMARY_PAGE, held(file))
  else pages.clear()
}

/** Install one more page of a return, beside the summary. */
export function installFilingPage(file: FilingsFile): void {
  if (file.key) pages.set(file.key, held(file))
}

export function filingsInstalled(): FilingsFile | null {
  return installed
}

/** The page an address is on: `P20100101` is on `P2010`. */
export const pageKeyOf = (address: string) => address.slice(0, 5)

/** Every page there is a file for, the summary first, whether or not it is loaded. */
export function filingPages(): FilingPage[] {
  const summary: FilingPage[] = installed
    ? [{ key: SUMMARY_PAGE, return: installed.return, page: installed.page, lines: installed.lines.length, periods: installed.periods.map(p => p.period), first: installed.lines[0] }]
    : []
  return [...summary, ...(pagesIndex.pages as FilingPage[])]
}

/** A page's file, once it is loaded. */
export const filingPageFile = (key: string): FilingsFile | undefined => pages.get(key)?.file

/** "PC1 page 20.10". */
export const pageName = (p: Pick<FilingPage, 'return' | 'page'>) => `${p.return} page ${p.page}`

/**
 * The pages a run needs beyond the summary: the one it names, and the page of
 * every filed cell it is given. Whoever runs the engine loads these first.
 */
export function filingPagesNeeded(input: unknown): string[] {
  const known = new Set((pagesIndex.pages as FilingPage[]).map(p => p.key))
  const need = new Set<string>()
  if (input && typeof input === 'object' && !Array.isArray(input)) {
    for (const [key, v] of Object.entries(input as Record<string, unknown>)) {
      if ((key === 'page' || key === 'line') && typeof v === 'string' && known.has(pageKeyOf(v.trim()))) need.add(pageKeyOf(v.trim()))
      const ref = filedRef(v)
      const address = ref?.split(':')[3]
      if (address && known.has(pageKeyOf(address))) need.add(pageKeyOf(address))
    }
  }
  return [...need].filter(k => !pages.has(k)).sort()
}

/** The error a tool gives when the filings aren't loaded where it runs. */
export const NOT_LOADED = "OSFI's filings aren't loaded here. Open the tool in the app, or try again in a moment."

/** `2026Q2` → `Q2 2026`. */
export function periodLabel(period: string): string {
  const m = /^(\d{4})Q([1-4])$/.exec(period)
  return m ? `Q${m[2]} ${m[1]}` : period
}

/** Every quarter on file for a page (the summary's when none is named), newest first. */
export function filingPeriods(key: string = SUMMARY_PAGE): string[] {
  return (pages.get(key)?.file.periods ?? []).map(p => p.period).sort().reverse()
}

export function filingPeriod(period: string, key: string = SUMMARY_PAGE): FilingPeriod | undefined {
  return pages.get(key)?.file.periods.find(p => p.period === period)
}

/**
 * A line with OSFI's label for it. A line reworded since carries each older
 * wording; name the quarter to read the label that quarter's filing came with.
 */
export function filingLine(address: string, period?: string): FilingLine | undefined {
  const page = pages.get(pageKeyOf(address))
  const k = page?.lineAt.get(address)
  if (!page || k === undefined) return undefined
  const line = page.file.lines[k]
  const then = period ? line.earlier?.find(e => period <= e.until) : undefined
  return then ? { ...line, en: then.en, fr: then.fr } : line
}

/** Every line of a page that is loaded, in OSFI's order. */
export const filingLines = (key: string): FilingLine[] => pages.get(key)?.file.lines ?? []

export function institutionName(id: string): string | undefined {
  if (installed?.institutions[id]) return installed.institutions[id].en
  for (const { file } of pages.values()) if (file.institutions[id]) return file.institutions[id].en
  return undefined
}

/** Whether an insurer is a foreign company's Canadian branch, tested on the BAAT rather than the MCT. */
export function isBranch(id: string): boolean {
  return installed?.institutions[id]?.group.startsWith('Foreign') ?? false
}

/** Every insurer that filed a page in a quarter, by name. */
export function filersIn(period: string, key: string = SUMMARY_PAGE): string[] {
  const p = filingPeriod(period, key)
  if (!p) return []
  return Object.keys(p.values).sort((a, b) => (institutionName(a) ?? a).localeCompare(institutionName(b) ?? b))
}

/** What an insurer published in one cell, or null where it published nothing there. */
function published(row: FilingPeriod['values'][string], k: number): number | null {
  return (Array.isArray(row) ? row[k] : row[String(k)]) ?? null
}

/** One filed value: null when the insurer didn't file that page that quarter, 0 for a line it filed nothing on. */
export function filedValue(period: string, institution: string, address: string): number | null {
  const page = pages.get(pageKeyOf(address))
  const row = page?.file.periods.find(p => p.period === period)?.values[institution]
  const k = page?.lineAt.get(address)
  if (!row || k === undefined) return null
  return published(row, k) ?? 0
}

/** Whether an insurer published a figure in a cell, rather than leaving it to read as zero. */
export function filedSomething(period: string, institution: string, address: string): boolean {
  const page = pages.get(pageKeyOf(address))
  const row = page?.file.periods.find(p => p.period === period)?.values[institution]
  const k = page?.lineAt.get(address)
  return !!row && k !== undefined && published(row, k) !== null
}

/** A filed cell's reference, as an input gives it. */
export const filedRefOf = (period: string, institution: string, address: string) =>
  `${FILINGS_DATASET}:${period}:${institution}:${address}`

/** A field's input that names a filed cell rather than giving a number. */
export function filedRef(raw: unknown): string | null {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const ref = (raw as Record<string, unknown>).filed
    if (typeof ref === 'string' && ref.trim()) return ref.trim()
  }
  return null
}

/** Where a filed value came from — on its judgment, and in the working. */
export interface FiledSource {
  filed: string
  dataset: string
  publisher: string
  institution: string
  name: string
  period: string
  return: string
  page: string
  line: string
  address: string
  label: string
  label_fr: string
  units: string
  /** The quarter's slice hash: a refiling changes it, and so the run's input hash. */
  sha256: string
  /** Published as zero: OSFI publishes only non-zero cells. */
  blank: boolean
  attribution: string
}

export interface FiledCell {
  value: number
  source: FiledSource
}

/** Read a reference, or say exactly what's wrong with it. Throws `Error` with a message for the field's error. */
export function filedCell(ref: string): FiledCell {
  if (!installed) throw new Error(NOT_LOADED)
  const m = /^([a-z-]+):(\d{4}Q[1-4]):(\d+):(P\d{8,9})$/.exec(ref)
  if (!m || m[1] !== FILINGS_DATASET) {
    throw new Error(`"${ref}" isn't a filed cell: write it "${FILINGS_DATASET}:<quarter>:<OSFI id>:<address>", e.g. "${filedRefOf('2026Q2', '27906', MCT_LINES.insurance)}".`)
  }
  const [, , period, institution, address] = m
  const key = pageKeyOf(address)
  const known = filingPages().find(x => x.key === key)
  if (!known) throw new Error(`${address} isn't on a page of OSFI's filings held here.`)
  const page = pages.get(key)
  if (!page) throw new Error(NOT_LOADED)
  const file = page.file
  const p = filingPeriod(period, key)
  if (!p) {
    const on = filingPeriods(key)
    throw new Error(key === SUMMARY_PAGE || on.length > 3
      ? `OSFI's filings here run ${on.at(-1)} to ${on[0]}; ${period} isn't one of them.`
      : `${pageName(known)} is filed at year-end only: ${on.slice().reverse().join(', ')}. ${period} isn't one of them.`)
  }
  const line = filingLine(address, period)
  if (!line) throw new Error(`${address} isn't a line of ${pageName(known)}.`)
  const row = p.values[institution]
  if (!row) throw new Error(`OSFI has no ${pageName(known)} from institution ${institution} for ${periodLabel(period)}.`)
  const raw = published(row, page.lineAt.get(address)!)
  return {
    value: raw ?? 0,
    source: {
      filed: ref,
      dataset: FILINGS_DATASET,
      publisher: file.publisher,
      institution,
      name: institutionName(institution) ?? institution,
      period,
      return: file.return,
      page: line.page,
      line: line.line,
      address,
      label: line.en,
      label_fr: line.fr,
      units: isRatioLine(address) ? '%' : key === SUMMARY_PAGE || file.return === 'PC1' ? '$000' : 'as filed',
      sha256: p.sha256,
      blank: raw == null,
      attribution: file.licence.attribution,
    },
  }
}

/** A filed cell in a run's words: "Intact Insurance Company, Q2 2026, PC4 page 10.00 line 50". */
export const filedPlace = (s: Pick<FiledSource, 'name' | 'period' | 'return' | 'page' | 'line'>) =>
  `${s.name}, ${periodLabel(s.period)}, ${s.return} page ${s.page} line ${s.line}`

/** The installed filings as a dataset, for the card's menu (what it reads, when, under which licence). */
export function filingsDataset(): (DatasetBase & { kind: 'filings' }) | null {
  if (!installed) return null
  const periods = installed.periods.map(p => p.period).sort()
  return {
    kind: 'filings',
    id: installed.id,
    title: `${installed.title}: ${installed.return_title}, page ${installed.page}`,
    publisher: installed.publisher,
    edition: `${periodLabel(periods[0])} to ${periodLabel(periods[periods.length - 1])}`,
    report: installed.portal,
    licence: { name: installed.licence.name, url: installed.licence.url },
    page: installed.vault_page,
    sources: installed.periods.map(p => ({
      url: installed!.portal,
      sha256: (p.pc4_sha256 ?? '').replace(/^sha256:/, ''),
      read: p.read_at.slice(0, 10),
      title: `${installed!.return}, ${periodLabel(p.period)}`,
    })),
  }
}
