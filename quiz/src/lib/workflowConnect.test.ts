import { describe, expect, it } from 'vitest'
import {
  CSV_DATA,
  TEMPLATES,
  addStep,
  evaluateWorkflow,
  fromTemplate,
  leadTile,
  newWorkflow,
  runOrder,
  stepStatus,
  unlink,
  type Workflow,
} from './workflow'
import { addStepFor, canMove, canUseHere, connectKey, defaultInputOf, fillers, guessFor, inputChoices, inputNames, linkInput, moveStep, typeInput } from './workflowConnect'
import { toolById } from './tools'
import { sourcesFor } from './workflowSources'

const A2A = 'reserving.age_to_age_factors'
const DTU = 'reserving.development_to_ultimate'
const CL = 'reserving.chain_ladder'
const BF = 'reserving.bornhuetter_ferguson'
const EC = 'reserving.expected_claims'

const tool = (ref: string) => ({ kind: 'tool' as const, ref })
const triangle = { name: 'claims.csv', columns: ['Year', '12', '24', '36', '48'], rows: [['2020', '2140', '3310', '3690', '3810'], ['2021', '2310', '3540', '3985', ''], ['2022', '2475', '3890', '', ''], ['2023', '2690', '', '', '']] }
const csv = { kind: 'data' as const, ref: CSV_DATA, csv: triangle }
const at = (wf: Workflow, id: string) => wf.steps.find(s => s.id === id)!
const links = (wf: Workflow, id: string) => Object.fromEntries(Object.entries(at(wf, id).links ?? {}).map(([key, l]) => [key, l.from]))
const review = () => fromTemplate(TEMPLATES.find(t => t.id === 'reserve-review')!, 'wf', 0)
const names = (wf: Workflow) => runOrder(wf).map(s => s.id)

describe('building from a triangle, with no connection drawn', () => {
  /** Each step added at the foot of the list, as Add a step does. */
  const built = [csv, ...[A2A, DTU, CL, BF].map(tool)].reduce((wf, step, i) => addStep(wf, step, 1, i ? `n${i}` : null).workflow, newWorkflow('wf', 0))

  it('makes the Reserve review', () => {
    expect(links(built, 'n2')).toEqual({ triangle: 'n1' })
    for (const [mine, theirs] of [['n3', 'n2'], ['n4', 'n3'], ['n5', 'n4']]) {
      expect(Object.keys(links(built, mine)).sort()).toEqual(Object.keys(links(review(), theirs)).sort())
    }
    const run = evaluateWorkflow(built).get('n4')!
    expect(run.error).toBeNull()
    expect((run.input!.rows as { latest: number }[]).map(r => Number(r.latest))).toEqual([3810, 3985, 3890, 2690])
  })

  it('Undo takes off exactly what was linked', () => {
    const before = [csv, ...[A2A, DTU].map(tool)].reduce((wf, step, i) => addStep(wf, step, 1, i ? `n${i}` : null).workflow, newWorkflow('wf', 0))
    const { workflow, id, linked } = addStep(before, tool(CL), 2, 'n3')
    expect(linked.sort()).toEqual(['rows.cdf', 'rows.latest'])
    expect(unlink(workflow, id, linked, 2).steps).toEqual([...before.steps, { id, ...tool(CL) }])
  })

  it('offers the reader’s own file first where no column could be matched', () => {
    const file = { kind: 'data' as const, ref: CSV_DATA, csv: { name: 'long.csv', columns: ['Year', 'Age', 'Paid'], rows: [['2021', '12', '300']] } }
    const wf = addStep(addStep(newWorkflow('wf', 0), file, 1).workflow, tool(CL), 1, 'n1').workflow
    expect(fillers(wf, 'n2', 'rows.latest').map(f => f.kind)).toEqual(['columns', 'add'])
    // Its columns are chosen together, so the next input keeps the step that could fill it.
    expect(fillers(wf, 'n2', 'rows.cdf').map(f => f.kind)).toEqual(['add'])
    // A triangle's columns are ages: there is nothing in it to choose.
    const tri = addStep(addStep(newWorkflow('wf', 0), csv, 1).workflow, tool(CL), 1, 'n1').workflow
    expect(fillers(tri, 'n2', 'rows.latest').map(f => f.kind)).toEqual(['add'])
  })

  it('never takes a triangle’s ages for the columns of a table', () => {
    const wf = addStep(addStep(newWorkflow('wf', 0), csv, 1).workflow, tool(EC), 1, 'n1')
    expect(wf.linked).toEqual([])
  })

  it('offers the tools that can use what is here, most inputs first', () => {
    const offered = canUseHere(review(), 'n3')
    expect(offered.map(o => o.tool.id)).toContain('reserving.benktander')
    expect(offered.map(o => o.tool.id)).not.toContain(CL)
    expect(offered.map(o => o.inputs)).toEqual(offered.map(o => o.inputs).sort((a, b) => b - a))
    expect(canUseHere(newWorkflow('wf', 0), null)).toEqual([])
  })
})

describe('where an input can come from', () => {
  it('lists the steps here, then the tools that could be added', () => {
    const wf = review()
    const cdf = inputChoices(wf, 'n4', 'rows.cdf')
    expect(cdf.here.map(h => h.step)).toEqual(['n2'])
    expect(cdf.add).toEqual([])
    const expected = inputChoices(wf, 'n4', 'rows.expected')
    expect(expected.here).toEqual([])
    expect(expected.add.map(a => a.tool.id)).toContain(EC)
    for (const a of expected.add) expect(a.how).not.toBe(`From ${a.tool.name}`)
  })

  it('leaves out a step that rests on this one', () => {
    const wf = addStep(review(), csv, 1).workflow
    expect(inputChoices(wf, 'n1', 'triangle').here.map(h => h.step)).toEqual(['n5'])
    const fed = linkInput(wf, 'n1', 'triangle', { from: 'n5', via: 'csv', map: { kind: 'triangle' } }, 1)
    expect(inputChoices(fed, 'n5', 'triangle').here).toEqual([])
    expect(inputChoices(wf, 'n2', connectKey(at(wf, 'n2'), 'factors.factor')).here.map(h => h.step)).not.toContain('n3')
  })

  it('names a column, or the columns a whole table is filled by', () => {
    const cl = toolById(CL)!
    expect(inputNames(cl, 'rows.cdf')).toEqual(['CDF'])
    expect(inputNames(toolById('ratemaking.trend_fit')!, 'points', { from: 'n1', via: 'csv', map: { kind: 'columns', columns: { value: 1 } } })).toEqual(['Value'])
  })

  it('offers two ways at most under an input nothing fills', () => {
    const wf = review()
    expect(fillers(wf, 'n4', 'rows.expected')).toMatchObject([{ kind: 'add', tool: { id: EC } }])
    // A tool that builds a triangle comes before a CSV, which stays in the input's popup.
    expect(fillers(wf, 'n1', 'triangle')).toMatchObject([{ kind: 'add', tool: { id: 'reserving.claim_triangle' } }])
    const withCsv = addStep(wf, csv, 1).workflow
    expect(fillers(withCsv, 'n1', 'triangle')[0]).toMatchObject({ kind: 'use', from: { step: 'n5' } })
    expect(fillers(unlink(wf, 'n4', ['rows.cdf'], 1), 'n4', 'rows.cdf')[0]).toMatchObject({ kind: 'use', from: { step: 'n2' } })
  })
})

describe('choosing one', () => {
  it('adds a step for an input above it, filled in itself', () => {
    const source = sourcesFor(BF).find(s => s.input === 'rows.expected' && s.tool === EC)!
    const { workflow, id } = addStepFor(review(), tool(EC), 'n4', 'rows.expected', source, 1)
    expect(names(workflow)).toEqual(['n1', 'n2', 'n3', id, 'n4'])
    expect(links(workflow, 'n4')).toEqual({ 'rows.latest': 'n1', 'rows.cdf': 'n2', 'rows.expected': id })
    expect(evaluateWorkflow(workflow).get('n4')!.error).toBeNull()
  })

  it('keeps the numbers an input holds when it is typed in instead, and the answer with them', () => {
    const wf = review()
    const runs = evaluateWorkflow(wf)
    const typed = typeInput(wf, 'n3', 'rows.cdf', runs.get('n3'), 1)
    expect(links(typed, 'n3')).toEqual({ 'rows.latest': 'n1' })
    const run = evaluateWorkflow(typed).get('n3')
    expect(leadTile(run)!.value).toBeCloseTo(leadTile(runs.get('n3'))!.value as number, 8)
    // One nothing fills has nothing to keep.
    expect(typeInput(wf, 'n4', 'rows.expected', runs.get('n4'), 1)).toBe(wf)
  })

  it('puts one column back to the tool’s own, and leaves the rest', () => {
    const wf = { ...review() }
    const rows = toolById(BF)!.fields.find(f => f.key === 'rows')!.default as { expected: number }[]
    const mine = { ...wf, steps: wf.steps.map(s => (s.id === 'n4' ? { ...s, input: { rows: rows.map(r => ({ ...r, expected: 9 })) } } : s)) } as Workflow
    expect(stepStatus(at(mine, 'n4'), evaluateWorkflow(mine).get('n4'))['rows.expected']).toBe('yours')
    const back = defaultInputOf(mine, 'n4', 'rows.expected', evaluateWorkflow(mine).get('n4'), 1)
    expect(at(back, 'n4').input).toBeUndefined()
    expect(links(back, 'n4')).toEqual(links(wf, 'n4'))
    expect(stepStatus(at(back, 'n4'), evaluateWorkflow(back).get('n4'))['rows.expected']).toBe('default')
    expect(links(defaultInputOf(wf, 'n4', 'rows.cdf', undefined, 1), 'n4')).toEqual({ 'rows.latest': 'n1' })
  })

  it('puts a column typed in beside linked ones back too', () => {
    const wf = review()
    const typed = { ...wf, steps: wf.steps.map(s => (s.id === 'n4' ? { ...s, changed: { 'rows.expected.2020': 1800, 'rows.cdf.2023': 1.8 } } : s)) }
    const back = defaultInputOf(typed, 'n4', 'rows.expected', evaluateWorkflow(typed).get('n4'), 1)
    expect(at(back, 'n4').changed).toEqual({ 'rows.cdf.2023': 1.8 })
    expect(stepStatus(at(back, 'n4'), evaluateWorkflow(back).get('n4'))['rows.expected']).toBe('default')
  })

  it('drops what was typed over a linked value with the link', () => {
    const wf = review()
    const typed = { ...wf, steps: wf.steps.map(s => (s.id === 'n3' ? { ...s, changed: { 'rows.cdf.2023': 1.8, 'rows.latest.2023': 5 } } : s)) }
    const next = linkInput(typed, 'n3', 'rows.cdf', at(typed, 'n3').links!['rows.cdf'], 1)
    expect(at(next, 'n3').changed).toEqual({ 'rows.latest.2023': 5 })
  })

  it('takes only the asked column from a file when others are filled already', () => {
    const table = { name: 'e.csv', columns: ['Origin', 'Latest', 'CDF', 'Expected'], rows: [['2020', '1', '2', '3']] }
    const step = at(review(), 'n4')
    expect(guessFor(table, toolById(BF)!, step, 'rows.expected')).toEqual({ kind: 'columns', columns: { origin: 0, expected: 3 } })
    expect(guessFor(table, toolById(BF)!, {}, 'rows.expected')).toEqual({ kind: 'columns', columns: { origin: 0, latest: 1, cdf: 2, expected: 3 } })
  })
})

describe('moving a step', () => {
  it('trades places with its neighbour, never past a step it uses or one that uses it', () => {
    const wf = review()
    expect(canMove(wf, 'n1', -1)).toBe(false)
    expect(canMove(wf, 'n2', -1)).toBe(false)
    expect(canMove(wf, 'n2', 1)).toBe(false)
    expect(moveStep(wf, 'n2', 1, 1)).toBe(wf)
    expect(names(moveStep(wf, 'n4', -1, 1))).toEqual(['n1', 'n2', 'n4', 'n3'])
    expect(names(moveStep(wf, 'n3', 1, 1))).toEqual(['n1', 'n2', 'n4', 'n3'])
  })
})
