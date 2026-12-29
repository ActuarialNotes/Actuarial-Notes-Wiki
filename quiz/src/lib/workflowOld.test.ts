import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import saved from './fixtures/workflowsV2.json'
import { installFilings, type FilingsFile } from './tools/filings'
import { evaluateWorkflow, parseWorkflow, resolverFor, runOrder, uses, type StepRun, type Workflow } from './workflow'

// The old shape, read into the new one (docs/workflows-redesign.md §4.1). The
// fixture was written by the last version that stored it (7a76168e): each
// workflow as it was saved, and what every step of it ran on and gave.

// The fixture's runs left Insurer Return's quarter at its default, the newest on file, which was Q2 2026 then:
// the filings are installed as they stood, so a quarter added since doesn't move what an old run read.
const NEWEST_THEN = '2026Q2'
beforeAll(() => {
  const file = JSON.parse(readFileSync(resolve(__dirname, 'tools/data/filings/osfi-pc4-summary.json'), 'utf8')) as FilingsFile
  installFilings({ ...file, periods: file.periods.filter(p => p.period <= NEWEST_THEN) })
})
afterAll(() => installFilings(null))

interface OldRun { error: string | null; input?: Record<string, unknown>; tiles?: [string, number][] | null; inner?: Record<string, OldRun> }
interface Case { name: string; workflow: { id: string; title: string; goal: string }; library?: { id: string }[]; order: string[]; runs: Record<string, OldRun> }
const cases = saved as unknown as Case[]
const named = (name: string) => cases.find(c => c.name.includes(name))!

function open(c: Case): { workflow: Workflow; library: Workflow[] } {
  const raws: { id: string }[] = [c.workflow, ...(c.library ?? [])]
  const lookup = (ref: string) => raws.find(r => r.id === ref)
  const library = raws.map(r => parseWorkflow(r, lookup)!)
  return { workflow: library[0], library }
}

function same(runs: Map<string, StepRun>, old: Record<string, OldRun>, at = '') {
  for (const [id, was] of Object.entries(old)) {
    const run = runs.get(id)!
    expect(run, `${at}${id}`).toBeDefined()
    expect(run.error, `${at}${id}`).toBe(was.error)
    if (was.inner) same(run.inner!.runs, was.inner, `${at}${id}/`)
    else {
      // A field a tool has gained since (Insurer Return's page) runs on its default: the old run never held it.
      const then = was.input ? Object.fromEntries(Object.entries(run.input ?? {}).filter(([k]) => k in was.input!)) : run.input
      expect(then, `${at}${id}`).toEqual(was.input)
      const tiles = run.result?.tiles.map(t => [t.symbol, t.value]) ?? null
      // A tool that answers with a series now (every factor, not the first of them) still gives each
      // term the old run led with. What it showed beside them (a tail, the current level) isn't a term.
      if (run.result?.series) {
        const terms = new Set(run.result.tiles.map(t => t.symbol))
        for (const old of (was.tiles ?? []).filter(([symbol]) => terms.has(symbol) || symbol === 'f')) expect(tiles, `${at}${id}`).toContainEqual(old)
      } else expect(tiles, `${at}${id}`).toEqual(was.tiles)
    }
  }
}

describe('a workflow saved in the old shape', () => {
  it.each(cases)('$name: opens with the same results, step for step', c => {
    const { workflow, library } = open(c)
    expect(workflow).toMatchObject({ id: c.workflow.id, title: c.workflow.title, goal: c.workflow.goal, version: 3 })
    same(evaluateWorkflow(workflow, resolverFor(library)), c.runs)
    // The steps run in the order they did, less the cards that aren't steps now.
    const ids = workflow.steps.map(s => s.id)
    if (c.name !== 'concepts alone') expect(runOrder(workflow).map(s => s.id)).toEqual(c.order.filter(id => ids.includes(id)))
  })

  it.each(cases)('$name: once stored again, reads back as it is', c => {
    const { workflow } = open(c)
    expect(parseWorkflow(JSON.parse(JSON.stringify(workflow)))).toEqual(workflow)
    expect(Object.keys(workflow).sort()).toEqual(['goal', 'id', 'steps', 'title', 'updatedAt', 'version'])
    for (const s of workflow.steps) expect(s).not.toMatchObject({ col: expect.anything() })
  })
})

describe('what each piece becomes', () => {
  const step = (wf: Workflow, id: string) => wf.steps.find(s => s.id === id)!

  it('a concept goes onto the step it was joined to, and its line’s note with it', () => {
    const { workflow } = open(named('changed values'))
    expect(workflow.steps.map(s => s.id)).toEqual(['n2', 'n3', 'n4', 'n5'])
    expect(step(workflow, 'n2').concepts).toEqual(['Chain Ladder Method'])
    expect(step(workflow, 'n2').note).toBe('Select the averages from the triangle.\nthe method')
    expect(step(workflow, 'n3').note).toBe('selected averages')
    expect(step(workflow, 'n4').changed).toEqual({ 'rows.latest.2023': 5000, 'rows.cdf.2022': 1.8 })
  })

  it('a line that carried values becomes a link on each input it filled, the triangle’s among them', () => {
    const { workflow } = open(named('changed values'))
    expect(step(workflow, 'n4').links).toEqual({
      'rows.cdf': { from: 'n3', via: 'source', source: 'reserving.chain_ladder:rows.cdf<reserving.development_to_ultimate' },
      'rows.latest': { from: 'n2', via: 'source', source: 'reserving.chain_ladder:rows.latest<reserving.age_to_age_factors' },
    })
    // Two triangles upstream, or rows of the reader's own: neither took the triangle's before.
    expect(Object.keys(step(open(named('two triangles')).workflow, 'n4').links!)).toEqual(['rows.cdf'])
    expect(Object.keys(step(open(named('rows of its own')).workflow, 'n3').links!)).toEqual(['rows.cdf'])
  })

  it('a line that carried nothing is dropped, and what was written on it kept', () => {
    const { workflow } = open(named('coarse grid'))
    expect(uses(step(workflow, 'n6'))).toEqual(['n5'])
    expect(step(workflow, 'n6').note).toBe('premium at current rates')
  })

  it('a document’s table is a data step; one without a table sits on the step it was joined to, or the first', () => {
    const c = named('documents')
    const { workflow } = open(c)
    const old = (c.workflow as unknown as { nodes: { id: string; ref: string }[] }).nodes
    expect(workflow.steps.map(s => [s.id, s.kind])).toEqual([['n1', 'data'], ['n5', 'data'], ['n2', 'tool']])
    expect(step(workflow, 'n1').csv!.rows[1][1]).toBe('5%')
    expect(step(workflow, 'n2').documents).toEqual([old[2].ref])
    expect(step(workflow, 'n1').documents).toEqual([old[3].ref])
    expect(step(workflow, 'n2').links).toEqual({ trend: { from: 'n1', via: 'csv', map: { kind: 'cell', column: 1, row: 1 } } })
    expect(step(workflow, 'n2').note).toBe('losses by year')
    expect(step(workflow, 'n5')).toMatchObject({ label: 'Claims', data: 'AY 2020: 100', note: 'From the ledger' })
  })

  it('a line into or out of a sub-workflow names the step inside it', () => {
    const { workflow } = open(named('sub-workflows'))
    expect(Object.keys(step(workflow, 'n2').links!)).toEqual(['n1/model', 'n1/per_year', 'n1/points'])
    expect(step(workflow, 'n3').links).toEqual({ trend: { from: 'n2/n1', via: 'source', source: 'ratemaking.trend_factor:trend<ratemaking.trend_fit' } })
    expect(step(open(named('two deep')).workflow, 'n3').links!.past_trend.from).toBe('n1/n3')
  })

  it('concepts alone are kept on a step of notes', () => {
    expect(open(named('concepts alone')).workflow.steps).toEqual([{ id: 'n1', kind: 'data', ref: 'custom', label: 'Notes', concepts: ['Duration', 'Convexity'] }])
  })

  it('drops an unjoined concept a step’s tool already names, and puts any other on the first step', () => {
    const wf = (concept: string) => parseWorkflow({
      id: 'x', title: '', grid: 2, edges: [],
      nodes: [{ id: 'a', kind: 'tool', ref: 'reserving.chain_ladder', col: 0, row: 0 }, { id: 'b', kind: 'concept', ref: concept, col: 0, row: 6, note: 'why' }],
    })!
    expect(wf('IBNR').steps[0]).toEqual({ id: 'a', kind: 'tool', ref: 'reserving.chain_ladder', note: 'IBNR: why' })
    expect(wf('Duration').steps[0].concepts).toEqual(['Duration'])
  })

  it('reads what it can of a damaged one: no loops, no lines to nowhere, no unknown kinds', () => {
    const wf = parseWorkflow({
      id: 'x',
      title: '  ',
      nodes: [
        { id: 'a', kind: 'tool', ref: 'reserving.age_to_age_factors', col: 0, row: 0 },
        { id: 'b', kind: 'tool', ref: 'reserving.development_to_ultimate', col: 'left', row: 0 },
        { id: 'a', kind: 'tool', ref: 'finance.annuity', col: 1, row: 0 },
        { id: 'c', kind: 'robot', ref: 'C', col: 30, row: 0 },
        'nonsense',
      ],
      edges: [{ from: 'a', to: 'b' }, { from: 'b', to: 'a' }, { from: 'a', to: 'zz' }, { from: 'a', to: 'a' }, 7],
    })!
    expect(wf.title).toBe('Untitled workflow')
    expect(wf.steps.map(s => [s.id, s.ref, uses(s)])).toEqual([['a', 'reserving.age_to_age_factors', []], ['b', 'reserving.development_to_ultimate', ['a']]])
    expect(parseWorkflow('nope')).toBeNull()
    expect(parseWorkflow({ id: 'y' })!.steps).toEqual([])
  })
})
