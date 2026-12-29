import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import {
  MCT_LINES,
  SUMMARY_PAGE,
  choiceOptions,
  describeTool,
  filedRefOf,
  filedValue,
  filingPages,
  filingPagesNeeded,
  installFilingPage,
  installFilings,
  runTool,
  toolById,
  type ChoiceField,
  type FilingsFile,
  type ToolSpec,
} from './index'
import { TOTAL_COLUMN, columnFileKey, filedCell, filingLine, filingPageFile, filingPeriod, filingPeriods, type FilingPage } from './filings'
import index from './data/filings/osfi-pc-pages.json'

// Every page of PC1 and PC4 other than the summary: a file each, installed
// when a run names it. Figures are never typed here: a test holds one filed
// figure to another the same filing carries, or to the file itself.

const DIR = resolve(__dirname, 'data/filings')
const SUMMARY = JSON.parse(readFileSync(resolve(DIR, 'osfi-pc4-summary.json'), 'utf8')) as FilingsFile
const PAGES = readdirSync(resolve(DIR, 'pages')).map(name => JSON.parse(readFileSync(resolve(DIR, 'pages', name), 'utf8')) as FilingsFile)
const tool = (id: string) => toolById(id) as ToolSpec
const insurerReturn = tool('data.insurer_return')
const comparison = tool('data.insurer_comparison')
const INTACT = '27906'
const TOTAL_ASSETS = 'P20108901'
const TOTAL_LIABILITIES_AND_EQUITY = 'P201179901'

const installAll = () => {
  installFilings(SUMMARY)
  for (const page of PAGES) installFilingPage(page)
}

beforeAll(installAll)
afterAll(() => {
  installFilings(null)
  installFilings(SUMMARY)
})

describe('the pages of a return', () => {
  it('lists the summary first, then a file for every page in the index', () => {
    expect(filingPages()[0].key).toBe(SUMMARY_PAGE)
    expect(filingPages().slice(1).map(p => p.key)).toEqual(index.pages.map(p => p.key))
    // A provincial page is one file a column; any other page is one file.
    const files = (index.pages as FilingPage[]).flatMap(p => (p.columns ? p.columns.map(c => columnFileKey(p.key, c.column)) : [p.key]))
    expect(PAGES.map(p => p.key).sort()).toEqual(files.sort())
    for (const page of PAGES) {
      const entry = index.pages.find(p => p.key === (page.page_key ?? page.key))!
      if (!page.page_key || page.column === TOTAL_COLUMN) {
        expect(page.lines).toHaveLength(entry.lines)
        expect(page.periods.map(p => p.period)).toEqual(entry.periods)
      }
      expect(page.lines.every(l => l.address.startsWith(entry.key) && (!page.column || l.column === page.column))).toBe(true)
    }
  })

  it('says which pages a run needs loaded, and none once they are', () => {
    installFilings(null)
    installFilings(SUMMARY)
    expect(filingPagesNeeded({ page: 'P2010' })).toEqual(['P2010'])
    expect(filingPagesNeeded({ line: TOTAL_ASSETS, x: { filed: filedRefOf('2026Q2', INTACT, 'P201179901') } })).toEqual(['P2010', 'P2011'])
    expect(filingPagesNeeded({ page: SUMMARY_PAGE, line: MCT_LINES.ratio })).toEqual([])
    expect(filingPagesNeeded({ page: 'P9999' })).toEqual([])
    expect(() => runTool(insurerReturn, { insurer: INTACT, quarter: '2026Q2', page: 'P2010' })).toThrow(/aren't loaded here/)
    installAll()
    expect(filingPagesNeeded({ page: 'P2010' })).toEqual([])
  })

  it('reads a line with the label its quarter was filed under', () => {
    const reworded = filingPageFile('P2010')!.lines.find(l => l.earlier?.length)!
    const before = reworded.earlier![0]
    expect(filingLine(reworded.address)!.en).toBe(reworded.en)
    expect(filingLine(reworded.address, before.until)!.en).toBe(before.en)
    expect(filingLine(reworded.address, filingPeriods('P2010')[0])!.en).toBe(reworded.en)
    expect(before.en).not.toBe(reworded.en)
  })

  it('holds the year-end pages for the fourth quarters only', () => {
    for (const key of ['P2012', 'P2014', 'P2016', 'P2018']) {
      expect(filingPeriods(key).every(p => p.endsWith('Q4')), key).toBe(true)
      expect(filingPeriods(key).length, key).toBeGreaterThan(0)
    }
  })
})

describe('Insurer Return, on a page of PC1', () => {
  it('reads the balance sheet as filed: total assets equal liabilities and equity', () => {
    const assets = runTool(insurerReturn, { insurer: INTACT, quarter: '2026Q2', page: 'P2010', line: TOTAL_ASSETS })
    const other = runTool(insurerReturn, { insurer: INTACT, quarter: '2026Q2', page: 'P2011', line: TOTAL_LIABILITIES_AND_EQUITY })
    expect(assets.values.value).toBe(filedValue('2026Q2', INTACT, TOTAL_ASSETS))
    expect(assets.values.value).toBeGreaterThan(0)
    expect(other.values.value).toBe(assets.values.value)
    expect(assets.tiles).toHaveLength(1)
    expect(assets.tiles[0].unit).toBe('money')
    expect(assets.summary).toMatch(/^Intact Insurance Company filed \$[\d,]+k on PC1 page 20\.10 line 89 column 01 \("PC1: ASSETS:.*"\) for Q2 2026, as filed with OSFI\. Contains information licensed under the Open Government Licence – Canada\.$/)
    // The capital lines of the same insurer and quarter still go on to MCT Ratio.
    expect(assets.values.handoff).toEqual(runTool(insurerReturn, { insurer: INTACT, quarter: '2026Q2' }).values.handoff)
    expect((assets.values.history_periods as string[]).length).toBeGreaterThan(8)
  })

  it('takes a page with no line as the page’s first line, and refuses a line of another page', () => {
    const r = runTool(insurerReturn, { insurer: INTACT, quarter: '2026Q2', page: 'P2010' })
    expect(r.values.address).toBe(filingPageFile('P2010')!.lines[0].address)
    expect(() => runTool(insurerReturn, { insurer: INTACT, quarter: '2026Q2', page: 'P2011', line: TOTAL_ASSETS }))
      .toThrow('P20108901 is a line of PC1 page 20.10. Choose a line of PC1 page 20.11.')
    expect(() => runTool(insurerReturn, { insurer: INTACT, quarter: '2026Q2', page: 'P2010', line: 'P20109999' })).toThrow(/isn't a line of PC1 page 20\.10/)
  })

  it('says a year-end page is filed at year-end only', () => {
    expect(() => runTool(insurerReturn, { insurer: INTACT, quarter: '2026Q2', page: 'P2014' }))
      .toThrow(/^PC1 page 20\.14 is filed at year-end only\. It is on file for Q4 2023, Q4 2024, Q4 2025\.$/)
    expect(runTool(insurerReturn, { insurer: INTACT, quarter: '2025Q4', page: 'P2014' }).values.period).toBe('2025Q4')
  })

  it('lists a page’s own lines for the card, and names no enum for the connector', () => {
    const line = insurerReturn.fields.find(f => f.key === 'line') as ChoiceField
    const onAssets = choiceOptions(insurerReturn, line, { page: 'P2010' })
    expect(onAssets).toHaveLength(filingPageFile('P2010')!.lines.length)
    expect(onAssets.every(o => o.value.startsWith('P2010'))).toBe(true)
    expect(choiceOptions(insurerReturn, line, {}).map(o => o.value)).toEqual(SUMMARY.lines.map(l => l.address))
    const schema = describeTool(insurerReturn).input_schema.properties as Record<string, { enum?: string[] }>
    expect(schema.line.enum).toBeUndefined()
    expect(schema.page.enum).toEqual(filingPages().map(p => p.key))
  })

  it('hands a cell of any page on as a filed reference', () => {
    const cell = filedCell(filedRefOf('2026Q2', INTACT, TOTAL_ASSETS))
    expect(cell.value).toBe(filedValue('2026Q2', INTACT, TOTAL_ASSETS))
    expect(cell.source).toMatchObject({ return: 'PC1', page: '20.10', line: '89', units: '$000', name: 'Intact Insurance Company' })
    expect(() => filedCell(filedRefOf('2026Q2', INTACT, 'P999900101'))).toThrow(/isn't on a page of OSFI's filings held here/)
  })
})

describe('Insurer Comparison', () => {
  it('opens on the MCT ratio, every insurer that filed one, by name', () => {
    const r = runTool(comparison, {})
    const names = r.values.names as string[]
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)))
    expect(r.tiles[0].value).toBe(names.length)
    const period = String(r.values.period)
    for (const [k, id] of (r.values.institutions as string[]).entries()) {
      expect((r.values.figures as number[])[k]).toBe(filedValue(period, id, MCT_LINES.ratio))
    }
    expect(r.summary).toContain('PC4 page 10.00 line 140')
    expect(r.summary).toContain('Open Government Licence – Canada')
  })

  it('ranks by the figure when asked, and says so', () => {
    const high = runTool(comparison, { quarter: '2026Q2', page: 'P2010', line: TOTAL_ASSETS, order: 'high' })
    const low = runTool(comparison, { quarter: '2026Q2', page: 'P2010', line: TOTAL_ASSETS, order: 'low' })
    const figures = high.values.figures as number[]
    expect(figures).toEqual([...figures].sort((a, b) => b - a))
    expect(low.values.figures).toEqual([...figures].reverse())
    expect(high.summary).toMatch(/for Q2 2026, highest figure first\./)
    expect(figures.length).toBe(high.values.filers)
  })

  it('leaves out an insurer that published nothing on the line, and counts it', () => {
    const page = filingPageFile('P2010')!
    const sparse = page.lines.find(l => {
      const r = runTool(comparison, { quarter: '2026Q2', page: 'P2010', line: l.address })
      return (r.values.figures as number[]).length < Number(r.values.filers)
    })!
    const r = runTool(comparison, { quarter: '2026Q2', page: 'P2010', line: sparse.address })
    expect(r.warnings[0]).toMatch(/^\d+ of the \d+ insurers that filed this page published nothing on this line\./)
    expect((r.values.figures as number[]).every(v => v !== 0)).toBe(true)
  })
})

// PC2's provincial pages: a class of insurance on each line, a province on each
// column, one file a column. Every figure here is held to the files.
describe('a provincial page of PC2', () => {
  const Q = '2026Q3'
  const WRITTEN = 'P9330'
  const ONTARIO = '06'
  const PPA = 'P93301419' // line 14, private passenger automobile, in the Total column
  const pages = index.pages as FilingPage[]
  const split = pages.filter(p => p.columns)

  it('is three pages, each titled by OSFI, with Total the first of its fifteen columns', () => {
    expect(split.map(p => p.key)).toEqual(['P6740', 'P6750', 'P9330'])
    for (const p of split) {
      expect(p.columns).toHaveLength(15)
      expect(p.columns![0]).toMatchObject({ column: TOTAL_COLUMN, en: 'Total' })
      expect(p.title).toMatch(/^Provincial and territorial exhibit/)
    }
    const labels = Object.fromEntries((insurerReturn.fields.find(f => f.key === 'page') as ChoiceField).options.map(o => [o.value, o.label]))
    expect(labels.P9330).toBe('PC2 page 93.30 · Provincial and territorial exhibit of premiums written')
    expect(labels.P6740).toBe('PC2 page 67.40 · Provincial and territorial exhibits of insurance revenue')
    // Page 67.50 shares its title with its neighbours, so it also says which PC1 line its total equals.
    expect(labels.P6750).toBe('PC2 page 67.50 · Provincial and territorial exhibits: Insurance service expenses, Current Period')
  })

  it('names the files a run needs: the column asked for and the Total column', () => {
    installFilings(null)
    installFilings(SUMMARY)
    expect(filingPagesNeeded({ page: WRITTEN })).toEqual(['P933019'])
    expect(filingPagesNeeded({ page: WRITTEN, province: ONTARIO })).toEqual(['P933006', 'P933019'])
    expect(filingPagesNeeded({ page: WRITTEN, line: 'P93301406' })).toEqual(['P933006', 'P933019'])
    expect(filingPagesNeeded({ x: { filed: filedRefOf(Q, INTACT, 'P93301406') } })).toEqual(['P933006', 'P933019'])
    expect(() => runTool(insurerReturn, { insurer: INTACT, quarter: Q, page: WRITTEN })).toThrow(/aren't loaded here/)
    installAll()
    expect(filingPagesNeeded({ page: WRITTEN, province: ONTARIO })).toEqual([])
  })

  it("lists a page's classes once and its provinces apart", () => {
    const line = insurerReturn.fields.find(f => f.key === 'line') as ChoiceField
    const province = insurerReturn.fields.find(f => f.key === 'province') as ChoiceField
    const classes = choiceOptions(insurerReturn, line, { page: WRITTEN })
    expect(classes).toHaveLength(pages.find(p => p.key === WRITTEN)!.lines)
    expect(classes.find(o => o.value === PPA)!.label).toBe('14 · Automobile: Subtotal - Private Passenger')
    expect(choiceOptions(insurerReturn, province, { page: WRITTEN }).map(o => o.label).slice(0, 2)).toEqual(['Total', 'Newfoundland & Labrador'])
    expect(choiceOptions(insurerReturn, province, { page: 'P2010' })).toEqual([])
    expect(province.showWhen).toEqual({ field: 'page', in: ['P6740', 'P6750', 'P9330'] })
  })

  it('reads a class in a province, by the province chosen or by the address alone', () => {
    const chosen = runTool(insurerReturn, { insurer: INTACT, quarter: Q, page: WRITTEN, line: PPA, province: ONTARIO })
    const addressed = runTool(insurerReturn, { insurer: INTACT, quarter: Q, page: WRITTEN, line: 'P93301406' })
    expect(chosen.values.value).toBe(filedValue(Q, INTACT, 'P93301406'))
    expect(chosen.values.value).not.toBe(0)
    expect(addressed.values).toEqual(chosen.values)
    expect(chosen.values).toMatchObject({ address: 'P93301406', province: ONTARIO, province_name: 'Ontario', class: 'Automobile: Subtotal - Private Passenger' })
    expect(chosen.summary).toMatch(/^Intact Insurance Company filed \$[\d,]+k on PC2 page 93\.30 line 14 column 06 \("PC2: Automobile: Subtotal - Private Passenger, Ontario"\) for Q3 2026, as filed with OSFI\. Contains information licensed under the Open Government Licence – Canada\.$/)
    // The table is the insurer's page for the province, each class beside its total for every province.
    expect(chosen.table!.columns.map(c => c.label)).toEqual(['Line', 'Class', 'Ontario', 'Total', 'Unit', 'Address'])
    for (const row of chosen.table!.rows) {
      expect(row.value).toBe(filedValue(Q, INTACT, String(row.address)))
      expect(row.total).toBe(filedValue(Q, INTACT, String(row.address).slice(0, -2) + TOTAL_COLUMN))
    }
    expect(chosen.table!.rows[chosen.table!.highlight!].address).toBe('P93301406')
    const total = runTool(insurerReturn, { insurer: INTACT, quarter: Q, page: WRITTEN, line: PPA })
    expect(total.values.address).toBe(PPA)
    expect(total.table!.columns.map(c => c.label)).toEqual(['Line', 'Class', 'Total', 'Unit', 'Address'])
    // The line's history is every quarter the insurer filed the page, oldest first.
    expect(chosen.values.history_periods).toEqual(filingPeriods('P933019').filter(p => filingPeriod(p, 'P933019')!.values[INTACT]).reverse())
  })

  it('refuses a line in one province with another province chosen, and a line of another page', () => {
    expect(() => runTool(insurerReturn, { insurer: INTACT, quarter: Q, page: WRITTEN, line: 'P93301406', province: '05' }))
      .toThrow(/^P93301406 is in the Ontario column, and the province asked for is Quebec\. Give one of them\.$/)
    expect(() => runTool(insurerReturn, { insurer: INTACT, quarter: Q, page: WRITTEN, line: 'P674089919' })).toThrow(/is a line of PC2 page 67\.40/)
    expect(() => runTool(insurerReturn, { insurer: INTACT, quarter: Q, page: WRITTEN, line: 'P93301477' })).toThrow(/isn't a line of PC2 page 93\.30/)
  })

  it('reads as zero where an insurer filed the page and nothing in a province', () => {
    const everyone = Object.keys(filingPeriod(Q, 'P933019')!.values)
    const nunavut = filingPeriod(Q, 'P933014')!.values
    const absent = everyone.find(id => !nunavut[id])!
    const r = runTool(insurerReturn, { insurer: absent, quarter: Q, page: WRITTEN, line: PPA, province: '14' })
    expect(r.values.value).toBe(0)
    expect(r.table!.rows).toEqual([])
    expect(r.warnings[0]).toMatch(/published nothing on line 14 for Q3 2026/)
    const cell = filedCell(String(r.values.filed))
    expect(cell).toMatchObject({ value: 0, source: { blank: true, units: '$000', page: '93.30', line: '14' } })
  })

  it("adds up: every insurer's provinces sum to its Total column, on each page's total line", () => {
    // What the filing itself carries, never a typed figure: the columns of a line against its Total.
    for (const [key, total] of [['P9330', 'P93307919'], ['P6740', 'P674089919'], ['P6750', 'P675089919']] as const) {
      const columns = pages.find(p => p.key === key)!.columns!.map(c => c.column).filter(c => c !== TOTAL_COLUMN)
      const filers = Object.keys(filingPeriod(Q, columnFileKey(key, TOTAL_COLUMN))!.values)
      let n = 0
      for (const id of filers) {
        const whole = filedValue(Q, id, total) ?? 0
        if (whole === 0) continue
        const parts = columns.reduce((sum, c) => sum + (filedValue(Q, id, total.slice(0, -2) + c) ?? 0), 0)
        expect(Math.abs(parts - whole), `${key} ${id}`).toBeLessThanOrEqual(1)
        n++
      }
      expect(n).toBeGreaterThan(100)
    }
  })

  it("finds page 67.50's total on PC1 as the index says", () => {
    const found = pages.find(p => p.key === 'P6750')!.total_equals!
    expect(found.en).toBe('PC1: Insurance service expenses, Current Period')
    const filers = Object.keys(filingPeriod(found.period, 'P675019')!.values).filter(id => filingPeriod(found.period, 'P2022')!.values[id] && (filedValue(found.period, id, found.line) ?? 0) !== 0)
    const equal = filers.filter(id => Math.abs(filedValue(found.period, id, found.line)! - filedValue(found.period, id, found.address)!) <= 1)
    expect([equal.length, filers.length]).toEqual([found.insurers, found.of])
  })

  it('compares every insurer on a class in a province', () => {
    const r = runTool(comparison, { quarter: Q, page: WRITTEN, line: PPA, province: ONTARIO, order: 'high' })
    const figures = r.values.figures as number[]
    expect(figures).toEqual([...figures].sort((a, b) => b - a))
    for (const [k, id] of (r.values.institutions as string[]).entries()) expect(figures[k]).toBe(filedValue(Q, id, 'P93301406'))
    expect(r.values.filers).toBe(Object.keys(filingPeriod(Q, 'P933019')!.values).length)
    expect(figures.length).toBeLessThan(Number(r.values.filers))
    expect(r.summary).toMatch(/^\d+ insurers filed a figure on PC2 page 93\.30 line 14 column 06 \("PC2: Automobile: Subtotal - Private Passenger, Ontario"\) for Q3 2026, highest figure first\./)
  })

  it('says which quarters a page is on file for', () => {
    expect(() => runTool(comparison, { quarter: '2023Q1', page: WRITTEN, line: PPA })).toThrow(/^PC2 page 93\.30 is on file from Q2 2024 to Q3 2026\.$/)
  })

  it('carries a filed cell of a provincial page into a run as any other', () => {
    const cell = filedCell(filedRefOf(Q, INTACT, 'P93301406'))
    expect(cell.value).toBe(filedValue(Q, INTACT, 'P93301406'))
    expect(cell.source).toMatchObject({ return: 'PC2', page: '93.30', line: '14', units: '$000', label: 'PC2: Automobile: Subtotal - Private Passenger, Ontario' })
  })
})
