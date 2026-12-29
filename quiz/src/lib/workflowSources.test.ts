import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeAll, afterAll, describe, expect, it } from 'vitest'
import { TOOLS, defaultInput, runTool, toolById, type TableRow, type ToolInput, type ToolSpec } from './tools'
import { installFilings, type FilingsFile } from './tools/filings'
import { COLUMN_SOURCES, SCALAR_SOURCES } from './toolColumns'
import { handoffInputs, inputKey, sourceById, sourcesFor } from './workflowSources'

const filings = JSON.parse(readFileSync(resolve(__dirname, 'tools/data/filings/osfi-pc4-summary.json'), 'utf8')) as FilingsFile
beforeAll(() => installFilings(filings))
afterAll(() => installFilings(null))

/** A tool's example, and the example under every other choice it offers, where it still runs. */
function inputsOf(spec: ToolSpec): ToolInput[] {
  const base = defaultInput(spec)
  const out = [base]
  for (const f of spec.fields) {
    if (f.kind !== 'choice') continue
    for (const o of f.options.slice(0, 12)) if (o.value !== f.default) out.push({ ...base, [f.key]: o.value })
  }
  return out.filter(input => {
    try {
      runTool(spec, input)
      return true
    } catch {
      return false
    }
  })
}

const handoffs = TOOLS.flatMap(giver => (giver.next ?? []).map(h => ({ name: `${giver.id} → ${h.tool}`, giver, h })))

describe('the registry of sources', () => {
  it.each(handoffs)('$name: has a source for everything the hand-off carries, on every choice', ({ giver, h }) => {
    const target = toolById(h.tool)!
    const sources = sourcesFor(h.tool).filter(s => s.tool === giver.id)
    expect(sources.length).toBeGreaterThan(0)
    const inputs = inputsOf(giver)
    expect(inputs.length).toBeGreaterThan(0)
    const rows = (field: string) => defaultInput(target)[field] as TableRow[]
    for (const input of inputs) {
      const result = runTool(giver, input)
      const built = h.build(result.input, result)
      for (const key of handoffInputs(giver, h, input)) {
        const source = sources.find(s => s.input === key)
        expect(source, `${key} on ${JSON.stringify(input).slice(0, 80)}`).toBeDefined()
        // …and the source brings what the hand-off brings.
        if (source!.fills === 'field') expect(source!.take(result), key).toEqual(built[key])
        else {
          const { field, column } = inputKey(key)
          expect(source!.take(result, rows(field)), key).toEqual((built[field] as TableRow[]).map(r => r[column!]))
        }
      }
      // A source with nothing to bring on this input says so, rather than bringing something else.
      const filled = new Set(handoffInputs(giver, h, input))
      const listed = [...Object.keys(SCALAR_SOURCES), ...Object.keys(COLUMN_SOURCES)]
      for (const s of sources) {
        if (filled.has(s.input) || s.fills !== 'field' || listed.includes(`${h.tool}:${s.input}`)) continue
        expect(s.take(result), s.input).toBeUndefined()
      }
    }
  })

  it('holds every source the tool pages offer, less a column of a table the same tool fills whole', () => {
    for (const [key, list] of Object.entries(SCALAR_SOURCES)) {
      const [tool, field] = key.split(':')
      expect(toolById(tool)!.fields.some(f => f.key === field), key).toBe(true)
      for (const s of list) expect(sourcesFor(tool).some(x => x.tool === s.tool && x.input === field), `${key} ${s.tool}`).toBe(true)
    }
    for (const [key, list] of Object.entries(COLUMN_SOURCES)) {
      const [tool, column] = key.split(':')
      for (const s of list) expect(sourcesFor(tool).some(x => x.tool === s.tool && (x.input.endsWith(`.${column}`) || x.fills === 'field')), `${key} ${s.tool}`).toBe(true)
    }
  })

  it('names each source once, on an input the tool has, from another tool', () => {
    for (const spec of TOOLS) {
      const sources = sourcesFor(spec.id)
      expect(new Set(sources.map(s => s.id)).size, spec.id).toBe(sources.length)
      for (const s of sources) {
        const { field, column } = inputKey(s.input)
        const f = spec.fields.find(x => x.key === field)
        expect(f, s.id).toBeDefined()
        if (column) expect(f!.kind === 'table' && f!.columns.some(c => c.key === column), s.id).toBe(true)
        expect(toolById(s.tool), s.id).toBeDefined()
        // A tool fills its own input only where the reader chooses which: Column Arithmetic's answers, into its A or its B.
        if (!s.shared) expect(s.tool).not.toBe(spec.id)
        expect(s.how).not.toBe('')
        expect(sourceById(spec.id, s.id)).toBe(s)
      }
    }
    expect(sourcesFor('no.such_tool')).toEqual([])
    expect(sourceById('reserving.chain_ladder', 'gone')).toBeUndefined()
  })

  it('says how the values are matched where the tool pages do, and names the tool where only a hand-off does', () => {
    const how = (tool: string, input: string) => sourcesFor(tool).filter(s => s.input === input).map(s => [s.tool, s.how])
    expect(how('reserving.chain_ladder', 'rows.latest')).toEqual([['reserving.age_to_age_factors', 'Each origin’s latest value in the triangle, matched by origin.']])
    expect(how('reserving.chain_ladder', 'rows.cdf')[0][1]).toMatch(/^Matched by position/)
    expect(how('finance.bond_price', 'yield')).toEqual([['finance.bond_yield', 'From Bond Yield']])
    // A whole table from Age-to-Age Factors, not its factor column beside it.
    expect(sourcesFor('reserving.development_to_ultimate').map(s => s.input)).toEqual(['factors'])
  })

  it('marks a figure that could go in more than one input as the reader’s choice', () => {
    const shared = (tool: string) => sourcesFor(tool).filter(s => s.shared).map(s => `${s.input}<${s.tool}`)
    expect(shared('ratemaking.combined_trend')).toEqual(['frequency', 'severity', 'direct'].map(f => `${f}<ratemaking.trend_fit`).filter(id => shared('ratemaking.combined_trend').includes(id)))
    expect(shared('ratemaking.combined_trend').length).toBe(3)
    // A Trend Factor hands its trend to both of Two-Step Trend's on purpose.
    expect(sourcesFor('ratemaking.two_step_trend').filter(s => s.tool === 'ratemaking.trend_factor').every(s => !s.shared)).toBe(true)
    expect(shared('ratemaking.loss_ratio_method')).toEqual([])
    // One column's answers fit both of the next one's columns, so neither is filled without being asked.
    expect(shared('general.column_arithmetic')).toEqual(['rows.a<general.column_arithmetic', 'rows.b<general.column_arithmetic'])
  })

  it('knows what Insurer Return fills before OSFI’s filings have arrived', () => {
    const giver = toolById('data.insurer_return')!
    expect(handoffInputs(giver, giver.next![0])).toEqual(handoffInputs(giver, giver.next![0], defaultInput(giver)))
  })
})
