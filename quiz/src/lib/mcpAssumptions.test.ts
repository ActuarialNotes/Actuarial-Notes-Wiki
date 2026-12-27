import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
// The Assumptions Bank over MCP (docs/assumptions-bank.md §4.6): the real
// sets through the real exporter, searched, read and passed to a calculator.
import { createActuarialNotesServer } from '../../api/_mcp/server.js'
import { indexKnowledgeBase } from '../../api/_mcp/knowledgeBase.js'
import { ASSUMPTION_KINDS as MCP_KINDS, inForce as mcpInForce, jurisdictionCode } from '../../api/_mcp/assumptions.js'
import { ASSUMPTION_KINDS, inForce, parseAssumptionSet } from './assumptionBank'
import { buildKnowledgeBase, type KnowledgeBaseSources } from './knowledgeBase'
import { decodeRunInput } from './tools'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const DIR = path.join(ROOT, 'Assumptions')
const files = Object.fromEntries(readdirSync(DIR).filter(f => f.endsWith('.md')).map(f => [`Assumptions/${f}`, readFileSync(path.join(DIR, f), 'utf8')]))
const AIRB = 'Assumptions/AIRB Expense and Profit Benchmarks (2026).md'
const PROFIT = 'AIRB Expense and Profit Benchmarks (2026)#profit-provision-pre-tax-maximum'
const AS_OF = '2026-12-27'

const sourcesWith = (assumptions: Record<string, string>): KnowledgeBaseSources => ({
  pages: { 'Resources/Reports/AIRB Annual Review Report (2026).md': '---\nTitle: "2026 Annual Review Report"\nType: "Report"\n---\nThe review.' },
  questions: {},
  assumptions,
  catalog: [],
  aliases: {},
  site: { url: 'https://quiz.actuarialnotes.com', repo: 'o/r', branch: 'main', commit: null, builtAt: '2026-12-27T00:00:00.000Z' },
})

function connect(assumptions: Record<string, string> = files) {
  const kb = buildKnowledgeBase(sourcesWith(assumptions))
  const server = createActuarialNotesServer({ loadIndex: async () => indexKnowledgeBase(kb) })
  const call = async (name: string, args: Record<string, unknown>) => {
    const out = (await server.methods['tools/call']({ name, arguments: args }, { era: 'modern' })) as { content: { text: string }[]; isError?: boolean }
    const text = out.content[0].text
    return { isError: !!out.isError, text, body: out.isError ? null : JSON.parse(text) }
  }
  return { kb, call }
}
const { kb, call } = connect()
type Row = { id: string; label: string; kind: string; publisher: string; value?: number | null; printed: string | null; not_entered?: string }

/** The AIRB set replaced by a made-up later edition, for the edition rules only. */
const twoEditions = {
  [AIRB]: files[AIRB].replace('Jurisdiction:', 'Superseded by: "[[AIRB Next]]"\nJurisdiction:'),
  'Assumptions/AIRB Next.md': files[AIRB].replace('Effective: "2026-10-01"', 'Effective: "2027-10-01"'),
}

describe('what the connector mirrors', () => {
  it('knows the same kinds', () => {
    expect(MCP_KINDS).toEqual(Object.keys(ASSUMPTION_KINDS))
  })

  it('reads "in force" as the app does', () => {
    const sets = Object.entries(twoEditions).map(([p, t]) => parseAssumptionSet(p, t))
    for (const date of ['2026-09-30', '2026-10-01', '2027-09-30', '2027-10-01']) {
      for (const s of sets) expect(mcpInForce(s, date, sets), `${s.id} on ${date}`).toBe(inForce(s, date, sets))
    }
  })
})

describe('the export', () => {
  it('carries every set, with each figure as a calculator takes it', () => {
    expect(kb.counts.assumptions).toBe(Object.keys(files).length)
    const rows = kb.assumptions.flatMap(s => s.rows)
    expect(kb.bankFigures.map(f => f.id).sort()).toEqual(rows.filter(r => r.value != null).map(r => r.id).sort())
    expect(rows.find(r => r.id === PROFIT)).toMatchObject({ value: 0.06, printed: '6.0%', locator: 'Profit (p. 7)', basis: 'cap' })
  })
})

describe('search_assumptions', () => {
  it('finds a figure by words, with its source, verdict and where it goes', async () => {
    const { body } = await call('search_assumptions', { query: 'Alberta profit provision', as_of: AS_OF })
    expect(body).toMatchObject({ as_of: AS_OF, match: 'all' })
    expect(body.assumptions[0]).toMatchObject({
      id: PROFIT, value: 0.06, printed: '6.0%', publisher: 'Automobile Insurance Rate Board', edition: '2026 Annual Review',
      effective: '2026-10-01', locator: 'Profit (p. 7)', fact_check: expect.any(String),
    })
    expect(body.assumptions[0].document).toMatch(/^https:\/\/www\.airbfordrivers\.ca\//)
    expect(body.assumptions[0].use_in).toContainEqual({ tool: 'ratemaking.permissible_loss_ratio', field: 'profit' })
  })

  it('narrows by kind, publisher and place, a province keeping its country', async () => {
    const ulae = (await call('search_assumptions', { kind: 'ulae-factor', publisher: 'gisa', as_of: AS_OF })).body.assumptions as Row[]
    expect(ulae).toHaveLength(5)
    const publishers = async (jurisdiction: string) =>
      [...new Set(((await call('search_assumptions', { jurisdiction, limit: 50, as_of: AS_OF })).body.assumptions as Row[]).map(r => r.publisher))].sort()
    expect(await publishers('Alberta')).toEqual(['Automobile Insurance Rate Board', 'Office of the Superintendent of Financial Institutions'])
    expect(await publishers('CA')).toEqual(['Office of the Superintendent of Financial Institutions'])
    expect(jurisdictionCode('Québec')).toBe('CA-QC')
  })

  it('shows a blank row as not entered, never with a figure', async () => {
    const rows = (await call('search_assumptions', { kind: 'trend', as_of: AS_OF })).body.assumptions as Row[]
    expect(rows).toHaveLength(1)
    expect(rows[0]).toMatchObject({ value: null, printed: null, not_entered: expect.stringMatching(/do not supply a figure from memory/) })
    expect(rows[0]).not.toHaveProperty('use_in')
  })

  it('says when nothing matched every word, and returns nothing for what the bank lacks', async () => {
    expect((await call('search_assumptions', { query: 'Alberta profit provision motorcycles', as_of: AS_OF })).body.match).toBe('closest')
    expect((await call('search_assumptions', { query: 'zebra', as_of: AS_OF })).body).toMatchObject({ total: 0, assumptions: [] })
    expect((await call('search_assumptions', { query: 'what is the', as_of: AS_OF })).body.total).toBe(0)
  })

  it("takes a province named in the query as the place, never offering another province's figure", async () => {
    const ask = async (query: string) => (await call('search_assumptions', { query, as_of: AS_OF, limit: 50 })).body
    expect((await ask('Quebec trend')).total).toBe(0)
    expect(((await ask('Alberta trend')).assumptions as Row[]).map(r => r.kind)).toEqual(['trend'])
    // OSFI's ratios apply in Alberta too.
    expect((await ask('Alberta minimum MCT ratio')).assumptions[0]).toMatchObject({ label: 'Minimum MCT ratio', printed: '100%' })
    expect(new Set(((await ask('Ontario')).assumptions as (Row & { jurisdiction: string })[]).map(r => r.jurisdiction))).toEqual(new Set(['CA', 'CA-ON']))
  })

  it('offers the edition in force on the date', async () => {
    const two = connect(twoEditions)
    const on = async (as_of: string) => ((await two.call('search_assumptions', { kind: 'profit-provision', as_of })).body.assumptions as Row[]).map(r => r.id.split('#')[0])
    expect(await on('2026-09-30')).toEqual([])
    expect(await on('2026-12-27')).toEqual(['AIRB Expense and Profit Benchmarks (2026)'])
    expect(await on('2027-10-01')).toEqual(['AIRB Next'])
    expect((await two.call('get_assumption', { assumption: 'AIRB Next' })).body.supersedes).toEqual(['AIRB Expense and Profit Benchmarks (2026)'])
  })

  it('refuses an argument it cannot read', async () => {
    for (const args of [{ kind: 'vibes' }, { as_of: '2026-02-30' }, { as_of: 'today' }, { jurisdiction: 'Atlantis' }]) {
      expect((await call('search_assumptions', args)).isError, JSON.stringify(args)).toBe(true)
    }
  })
})

describe('get_assumption', () => {
  it('reads a set whole and a row alone', async () => {
    const { body } = await call('get_assumption', { assumption: PROFIT.split('#')[0] })
    expect(body.rows).toHaveLength(7)
    expect(body.source_page).toBe('resource/AIRB Annual Review Report (2026)')
    expect(body.fact_check).toMatch(/^Fact check: /)
    expect((await call('get_assumption', { assumption: PROFIT })).body.rows.map((r: Row) => r.id)).toEqual([PROFIT])
    expect((await call('get_assumption', { assumption: `${PROFIT}x` })).text).toMatch(/search_assumptions/)
  })

  it('is named on the page of the document it was read from', async () => {
    expect((await call('fetch', { id: 'resource/AIRB Annual Review Report (2026)' })).body.text).toContain('get_assumption {"assumption": "AIRB Expense and Profit Benchmarks (2026)"}')
  })
})

describe('run_tool with a figure by reference', () => {
  const linked = (url: string) => decodeRunInput(url.split('#')[1]) as Record<string, unknown>

  it('reads the figure in, says where it came from, and links to the run with its source', async () => {
    const { body } = await call('run_tool', { tool: 'ratemaking.permissible_loss_ratio', input: { variable: 0.2, profit: { assumption: PROFIT } } })
    expect(body.input.profit).toBe(0.06)
    expect(body.judgments.find((j: { field: string }) => j.field === 'profit')).toMatchObject({
      default: false, source: { assumption: PROFIT, publisher: 'Automobile Insurance Rate Board', locator: 'Profit (p. 7)' },
    })
    expect(linked(body.app_url)).toMatchObject({ variable: 0.2, profit: { assumption: PROFIT } })
  })

  it('keeps each run\'s source in a batch, over the shared input', async () => {
    const { body } = await call('run_tool', {
      tool: 'ratemaking.permissible_loss_ratio',
      input: { variable: 0.2, profit: { assumption: PROFIT } },
      runs: [{ label: 'AIRB' }, { label: 'Own', input: { profit: 0.04 } }],
    })
    expect(linked(body.runs[0].app_url).profit).toEqual({ assumption: PROFIT })
    expect(linked(body.runs[1].app_url).profit).toBe(0.04)
  })

  it('refuses a figure of the wrong kind, and one it does not have', async () => {
    const wrong = await call('run_tool', { tool: 'ratemaking.permissible_loss_ratio', input: { profit: { assumption: 'OSFI MCT Capital Ratios (2024)#minimum-mct-ratio' } } })
    expect(wrong.isError).toBe(true)
    expect(wrong.text).toMatch(/takes profit-provision figures/)
    expect((await call('run_tool', { tool: 'ratemaking.permissible_loss_ratio', input: { profit: { assumption: 'nope#nope' } } })).isError).toBe(true)
  })
})

describe('a set with an open critical finding', () => {
  it('is withheld from search, from reading and from the calculators', async () => {
    const flagged = connect({ ...files, [AIRB]: files[AIRB].replace('open_critical: 0', 'open_critical: 1') })
    expect((await flagged.call('search_assumptions', { publisher: 'AIRB', as_of: AS_OF })).body.total).toBe(0)
    expect((await flagged.call('get_assumption', { assumption: PROFIT })).text).toMatch(/withheld/)
    expect((await flagged.call('run_tool', { tool: 'ratemaking.permissible_loss_ratio', input: { profit: { assumption: PROFIT } } })).isError).toBe(true)
    expect(JSON.stringify(flagged.kb)).not.toContain('Profit (p. 7)')
  })
})
