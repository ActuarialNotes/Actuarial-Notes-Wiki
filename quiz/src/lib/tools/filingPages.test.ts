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
import { filedCell, filingLine, filingPageFile, filingPeriods } from './filings'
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
    expect(PAGES.map(p => p.key).sort()).toEqual(index.pages.map(p => p.key).sort())
    for (const page of PAGES) {
      const entry = index.pages.find(p => p.key === page.key)!
      expect(page.lines).toHaveLength(entry.lines)
      expect(page.periods.map(p => p.period)).toEqual(entry.periods)
      expect(page.lines.every(l => l.address.startsWith(page.key!))).toBe(true)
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
