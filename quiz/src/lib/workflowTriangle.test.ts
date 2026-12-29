import { describe, expect, it } from 'vitest'
import { defaultInput, formatValue, runTool, toolById, type TableRow, type ToolInput, type ToolResult, type ToolSpec, type Triangle } from './tools'
import { readerRows, triangleOrigins, triangleRows, TRIANGLE_METHODS, TRIANGLE_TOOL } from './toolColumns'
import {
  TEMPLATES,
  addStep,
  changedEntries,
  changedFrom,
  evaluateWorkflow,
  fromTemplate,
  newWorkflow,
  parseWorkflow,
  removeStep,
  rowLabels,
  autoFill,
  stepEdits,
  unlink,
  updateStep,
  withChanged,
  type Workflow,
} from './workflow'

// Phase 0 of docs/workflows-redesign.md: the reader's triangle reaches the
// method (0.1), and a value typed over a linked one is kept (0.2).

const a2a = toolById(TRIANGLE_TOOL)!
const dtu = toolById('reserving.development_to_ultimate')!
const tool = (id: string) => toolById(id)!
const example = defaultInput(a2a).triangle as Triangle

/** The example triangle with its last origin's one value changed. */
const lastOrigin = (value: number): Triangle => ({
  ...example,
  values: example.values.map((row, i) => (i === example.values.length - 1 ? [value, ...row.slice(1)] : row)),
})

/** A triangle of `n` origins, each a little larger than the last. */
function longTriangle(n: number): Triangle {
  const ages = Array.from({ length: n }, (_, j) => 12 * (j + 1))
  return {
    origins: Array.from({ length: n }, (_, i) => String(2010 + i)),
    ages,
    values: Array.from({ length: n }, (_, i) => ages.map((_, j) => (j < n - i ? Math.round(1000 * (1 + i / 10) * (2 - 1 / (j + 1))) : null))),
  }
}

/** The tool pages' chain, as the pages run it: triangle → factors → CDFs laid over the method's rows. */
function pageChain(method: ToolSpec, triangle: Triangle, into?: Partial<ToolInput>): ToolResult {
  const factors = runTool(a2a, { triangle })
  const cdfs = runTool(dtu, a2a.next![0].build(factors.input, factors) as ToolInput)
  const handoff = dtu.next!.find(h => h.tool === method.id)!
  return runTool(method, handoff.build(cdfs.input, cdfs, into ?? { rows: triangleRows(method, factors) }) as ToolInput)
}

const reserveReview = (): Workflow => fromTemplate(TEMPLATES.find(t => t.id === 'reserve-review')!, 'wf', 0)
const stepOf = (wf: Workflow, ref: string) => wf.steps.find(n => n.ref === ref)!
const withTriangle = (wf: Workflow, triangle: Triangle) => updateStep(wf, stepOf(wf, TRIANGLE_TOOL).id, { input: { triangle } }, 1)
const money = (v: unknown) => formatValue(Number(v), 'money')

describe('the reader’s triangle reaches the method', () => {
  const cl = tool('reserving.chain_ladder')

  it('gives the plan’s figures on the tool pages', () => {
    const base = pageChain(cl, example)
    expect([money(base.values.total_ultimate), money(base.values.total_reserve)]).toEqual(['7,854.11', '1,204.11'])
    const moved = pageChain(cl, lastOrigin(13000))
    expect([money(moved.values.total_ultimate), money(moved.values.total_reserve)]).toEqual(['27,830.87', '9,480.87'])
  })

  it('gives the same figures in a workflow, on the Reserve review template', () => {
    const wf = reserveReview()
    const base = evaluateWorkflow(wf).get(stepOf(wf, cl.id).id)!
    expect([money(base.result!.values.total_ultimate), money(base.result!.values.total_reserve)]).toEqual(['7,854.11', '1,204.11'])
    const moved = evaluateWorkflow(withTriangle(wf, lastOrigin(13000))).get(stepOf(wf, cl.id).id)!
    expect([money(moved.result!.values.total_ultimate), money(moved.result!.values.total_reserve)]).toEqual(['27,830.87', '9,480.87'])
  })

  it('says where the rows came from: the CDFs from Development to Ultimate, origins and latest from the triangle', () => {
    const wf = reserveReview()
    const run = evaluateWorkflow(wf).get(stepOf(wf, cl.id).id)!
    expect(run.piped).toEqual([
      { from: stepOf(wf, TRIANGLE_TOOL).id, fields: ['rows.origin', 'rows.latest'] },
      { from: stepOf(wf, dtu.id).id, fields: ['rows.cdf'] },
    ])
  })

  it('takes every origin of a triangle longer than the example', () => {
    const triangle = longTriangle(10)
    const wf = withTriangle(reserveReview(), triangle)
    const run = evaluateWorkflow(wf).get(stepOf(wf, cl.id).id)!
    const rows = run.input!.rows as TableRow[]
    expect(rows.map(r => r.origin)).toEqual(triangle.origins)
    expect(rows.map(r => r.latest)).toEqual(triangle.values.map(r => r.filter(v => v != null).pop()))
    expect(run.error).toBeNull()
    expect(run.result!.values.total_ultimate).toBeCloseTo(Number(pageChain(cl, triangle).values.total_ultimate), 6)
  })

  it('follows a second triangle after a first', () => {
    const wf = reserveReview()
    const id = stepOf(wf, cl.id).id
    const first = evaluateWorkflow(withTriangle(wf, longTriangle(6))).get(id)!
    const second = evaluateWorkflow(withTriangle(withTriangle(wf, longTriangle(6)), longTriangle(8))).get(id)!
    expect((first.input!.rows as TableRow[]).length).toBe(6)
    expect((second.input!.rows as TableRow[]).length).toBe(8)
  })

  it('leaves a column the triangle doesn’t hold blank once the triangle is the reader’s, and the tool says so', () => {
    const bf = tool('reserving.bornhuetter_ferguson')
    const wf = reserveReview()
    const id = stepOf(wf, bf.id).id
    // On the example triangle the example's expected claims stand.
    expect(evaluateWorkflow(wf).get(id)!.error).toBeNull()
    const run = evaluateWorkflow(withTriangle(wf, lastOrigin(13000))).get(id)!
    expect((run.input!.rows as TableRow[]).every(r => r.expected == null)).toBe(true)
    expect(run.error).toMatch(/expected/)
  })

  it('takes the triangle its input names, whatever else is above it, and leaves rows of the step’s own alone', () => {
    const wf = reserveReview()
    const id = stepOf(wf, cl.id).id
    // A second triangle in the workflow: the method still runs on the one its Latest names.
    const two: Workflow = { ...wf, steps: [{ id: 'n9', kind: 'tool', ref: TRIANGLE_TOOL, input: { triangle: longTriangle(6) } }, ...wf.steps] }
    expect((evaluateWorkflow(two).get(id)!.input!.rows as TableRow[]).length).toBe(4)
    // A new method finds the nearest triangle above it.
    const added = autoFill({ ...two, steps: [...two.steps, { id: 'x', kind: 'tool', ref: cl.id }] }, 'x', 1).workflow
    expect(added.steps.find(s => s.id === 'x')!.links!['rows.latest'].from).toBe(stepOf(wf, TRIANGLE_TOOL).id === 'n1' ? 'n1' : 'n9')

    // Rows of the reader's own keep their origins; only what is linked is laid over them.
    const own: TableRow[] = [{ origin: 'A', latest: 500, cdf: 2 }, { origin: 'B', latest: 700, cdf: 3 }]
    const links = { 'rows.cdf': stepOf(wf, cl.id).links!['rows.cdf'] }
    const typed = evaluateWorkflow(updateStep(withTriangle(wf, longTriangle(6)), id, { input: { rows: own }, links }, 2)).get(id)!
    expect((typed.input!.rows as TableRow[]).map(r => [r.origin, r.latest])).toEqual([['A', 500], ['B', 700]])
  })

  it('reads one row per origin off an Age-to-Age Factors run', () => {
    expect(triangleOrigins(runTool(a2a, {}))).toEqual([
      { origin: '2020', latest: 1700 },
      { origin: '2021', latest: 1850 },
      { origin: '2022', latest: 1800 },
      { origin: '2023', latest: 1300 },
    ])
  })

  it('starts every method that takes CDFs from the triangle', () => {
    for (const id of TRIANGLE_METHODS) {
      const spec = tool(id)
      const rows = triangleRows(spec, runTool(a2a, { triangle: longTriangle(7) }))
      expect(rows.length).toBe(7)
      // Only the origin and its latest value are the triangle's; every other column is blank.
      for (const row of rows) expect(Object.entries(row).filter(([k]) => k !== 'origin' && k !== 'latest').every(([, v]) => v == null)).toBe(true)
      // On the example triangle the method's own example stands, CDFs aside.
      expect(readerRows(spec, triangleRows(spec, runTool(a2a, {})))).toBe(false)
    }
  })

  it('tells rows the reader typed from the example’s and from an earlier triangle’s', () => {
    const arrived = triangleRows(cl, runTool(a2a, { triangle: longTriangle(6) }))
    const withCdfs = arrived.map((r, i) => ({ ...r, cdf: 1 + i / 10 }))
    expect(readerRows(cl, withCdfs, arrived)).toBe(false)
    // Without the record of what arrived, they would be taken for the reader's own.
    expect(readerRows(cl, withCdfs, null)).toBe(true)
    expect(readerRows(cl, withCdfs.map((r, i) => (i === 0 ? { ...r, latest: 1 } : r)), arrived)).toBe(true)
    expect(readerRows(cl, undefined, arrived)).toBe(false)
  })

  it('lets rows the reader typed win over the triangle’s on the tool pages', () => {
    const own: TableRow[] = [{ origin: 'A', latest: 500, cdf: 1 }, { origin: 'B', latest: 700, cdf: 1 }]
    const run = pageChain(cl, lastOrigin(13000), { rows: own })
    expect((run.input.rows as TableRow[]).map(r => [r.origin, r.latest])).toEqual([['A', 500], ['B', 700]])
  })
})

describe('an edit over a linked value is kept', () => {
  const cl = tool('reserving.chain_ladder')
  const wf = reserveReview()
  const id = stepOf(wf, cl.id).id

  /** What the step's card does when the reader types `value` over a cell: its result, read back as `changed`. */
  function typeOver(at: Workflow, column: string, origin: string, value: number): Workflow {
    const run = evaluateWorkflow(at).get(id)!
    const rows = (run.input!.rows as TableRow[]).map(r => (r.origin === origin ? { ...r, [column]: value } : r))
    const result = runTool(cl, { ...run.input!, rows })
    return updateStep(at, id, stepEdits(cl, stepOf(at, cl.id), run, result.input), 3)
  }

  it('stores the one cell, and the step runs on it', () => {
    const edited = typeOver(wf, 'latest', '2023', 5000)
    expect(stepOf(edited, cl.id).changed).toEqual({ 'rows.latest.2023': 5000 })
    expect(stepOf(edited, cl.id).input).toEqual({})
    const run = evaluateWorkflow(edited).get(id)!
    expect((run.input!.rows as TableRow[]).find(r => r.origin === '2023')!.latest).toBe(5000)
    // The link is kept: what it brought is still the triangle's 1,300.
    expect((run.linked!.rows as TableRow[]).find(r => r.origin === '2023')!.latest).toBe(1300)
    // The card, opened again on the run's input, reads the same change back.
    expect(changedFrom(cl, run.linked!, run.input!)).toEqual({ 'rows.latest.2023': 5000 })
  })

  it('survives being stored and read back', () => {
    const edited = typeOver(wf, 'latest', '2023', 5000)
    const back = parseWorkflow(JSON.parse(JSON.stringify(edited)))!
    expect(stepOf(back, cl.id).changed).toEqual({ 'rows.latest.2023': 5000 })
    expect(evaluateWorkflow(back).get(id)!.result!.values.total_ultimate).toBe(evaluateWorkflow(edited).get(id)!.result!.values.total_ultimate)
  })

  it('stays while the other values follow a new triangle', () => {
    const edited = withTriangle(typeOver(wf, 'latest', '2023', 5000), lastOrigin(13000))
    const rows = evaluateWorkflow(edited).get(id)!.input!.rows as TableRow[]
    expect(rows.find(r => r.origin === '2023')!.latest).toBe(5000)
    const plain = evaluateWorkflow(withTriangle(wf, lastOrigin(13000))).get(id)!.input!.rows as TableRow[]
    expect(rows.map(r => r.cdf)).toEqual(plain.map(r => r.cdf))
  })

  it('says what was changed and what the link has, and changes back', () => {
    const edited = typeOver(wf, 'cdf', '2023', 1.8)
    const run = evaluateWorkflow(edited).get(id)!
    const [entry] = changedEntries(cl, stepOf(edited, cl.id), run)
    expect(entry).toMatchObject({ key: 'rows.cdf.2023', row: '2023', value: 1.8, from: stepOf(wf, dtu.id).id })
    expect(entry.column!.label).toBe('CDF')
    // What Development to Ultimate has there: the CDF the step would run on without the change.
    expect(entry.linked).toBe((evaluateWorkflow(wf).get(id)!.input!.rows as TableRow[]).find(r => r.origin === '2023')!.cdf)
    // The latest value's own entry names the triangle's step.
    const latest = typeOver(wf, 'latest', '2023', 5000)
    expect(changedEntries(cl, stepOf(latest, cl.id), evaluateWorkflow(latest).get(id)!)[0].from).toBe(stepOf(wf, TRIANGLE_TOOL).id)

    const back = updateStep(edited, id, { changed: undefined }, 4)
    expect(evaluateWorkflow(back).get(id)!.result!.values.total_ultimate).toBe(evaluateWorkflow(wf).get(id)!.result!.values.total_ultimate)
  })

  it('makes the whole table the reader’s when a row is added or removed', () => {
    const run = evaluateWorkflow(wf).get(id)!
    const rows = [...(run.input!.rows as TableRow[]), { origin: '2024', latest: 900, cdf: 2 }]
    const changed = changedFrom(cl, run.linked!, runTool(cl, { ...run.input!, rows }).input)
    expect(Object.keys(changed)).toEqual(['rows'])
    const edited = withTriangle(updateStep(wf, id, { changed }, 3), lastOrigin(13000))
    const after = evaluateWorkflow(edited).get(id)!
    expect((after.input!.rows as TableRow[]).map(r => r.origin)).toEqual(['2020', '2021', '2022', '2023', '2024'])
    expect((after.input!.rows as TableRow[]).find(r => r.origin === '2023')!.latest).toBe(1300)
    const [entry] = changedEntries(cl, stepOf(edited, cl.id), after)
    expect(entry.key).toBe('rows')
    expect(entry.linked).toBeUndefined()
  })

  it('counts a cell the link leaves blank as filled in, not changed', () => {
    const bf = tool('reserving.bornhuetter_ferguson')
    const bfId = stepOf(wf, bf.id).id
    const at = withTriangle(wf, lastOrigin(13000))
    const run = evaluateWorkflow(at).get(bfId)!
    const rows = (run.input!.rows as TableRow[]).map(r => ({ ...r, expected: 2000 }))
    const changed = changedFrom(bf, run.linked!, runTool(bf, { ...run.input!, rows }).input)
    const filled = updateStep(at, bfId, { changed }, 3)
    const after = evaluateWorkflow(filled).get(bfId)!
    expect(after.error).toBeNull()
    expect(changedEntries(bf, stepOf(filled, bf.id), after)).toEqual([])
  })

  it('keeps a triangle following its file, whose cells are text, until one is changed', () => {
    const file = { name: 'q3.csv', columns: ['Accident Year', '12', '24', '36'], rows: [['2021', '300', '550', '1,050'], ['2022', '400', '950', ''], ['2023', '550', '', '']] }
    const next = { name: 'q4.csv', columns: file.columns, rows: [['2021', '1000', '1500', '1800'], ['2022', '1000', '1500', ''], ['2023', '1000', '', '']] }
    const base = addStep(addStep(newWorkflow('w', 0), { kind: 'data', ref: 'csv', csv: file }, 1).workflow, { kind: 'tool', ref: a2a.id }, 1, 'n1').workflow
    const factors = (at: Workflow) => evaluateWorkflow(at).get('n2')!.result!.tiles.map(t => Number(t.value).toFixed(2))
    /** What the step's card does as it opens: hands back the input as the tool read it. */
    const opened = (at: Workflow, edit: (t: Triangle) => Triangle = t => t) => {
      const run = evaluateWorkflow(at).get('n2')!
      const input = { ...run.input!, triangle: edit(run.input!.triangle as Triangle) }
      return updateStep(at, 'n2', stepEdits(a2a, stepOf(at, a2a.id), run, runTool(a2a, input).input), 2)
    }
    const wf = opened(base)
    expect(stepOf(wf, a2a.id).changed).toBeUndefined()
    const replaced = updateStep(wf, 'n1', { csv: next }, 3)
    expect(factors(wf)).not.toEqual(factors(replaced))
    expect(factors(replaced)).toEqual(expect.arrayContaining(['1.50', '1.20']))
    const typed = opened(wf, t => ({ ...t, values: t.values.map((r, i) => (i ? r : [301, ...r.slice(1)])) }))
    expect(Object.keys(stepOf(typed, a2a.id).changed!)).toEqual(['triangle'])
  })

  it('drops the changes with the link they were typed over', () => {
    const edited = typeOver(typeOver(wf, 'latest', '2023', 5000), 'cdf', '2023', 1.8)
    expect(stepOf(removeStep(edited, stepOf(wf, dtu.id).id, 5), cl.id).changed).toEqual({ 'rows.latest.2023': 5000 })
    expect(stepOf(unlink(edited, id, ['rows.latest', 'rows.cdf'], 5), cl.id).changed).toBeUndefined()
  })

  it('touches only a field a connection fills, and skips a row the link no longer brings', () => {
    const linked = { rows: [{ origin: '2020', latest: 1, cdf: 1 }] } as Partial<ToolInput>
    expect(withChanged(cl, linked, { basis: 'paid', 'rows.latest.1999': 5, 'rows.latest.2020': 7 })).toEqual({ rows: [{ origin: '2020', latest: 7, cdf: 1 }] })
  })

  it('reads stored changes defensively', () => {
    const raw = JSON.parse(JSON.stringify(wf)) as { steps: Record<string, unknown>[] }
    raw.steps.find(n => n.id === id)!.changed = { 'rows.latest.2023': 5000, 'rows.cdf.2022': { not: 'a value' }, tail: true, rows: [{ origin: 'A', latest: 1, cdf: 1 }], note: null }
    expect(stepOf(parseWorkflow(raw)!, cl.id).changed).toEqual({ 'rows.latest.2023': 5000, rows: [{ origin: 'A', latest: 1, cdf: 1 }], note: null })
    raw.steps.find(n => n.id === id)!.changed = 'nonsense'
    expect(stepOf(parseWorkflow(raw)!, cl.id).changed).toBeUndefined()
  })

  it('names a table’s rows by their first column, or their place where that can’t tell them apart', () => {
    const field = cl.fields.find(f => f.key === 'rows') as Parameters<typeof rowLabels>[0]
    expect(rowLabels(field, [{ origin: '2020' }, { origin: '' }, { origin: 'A' }, { origin: 'A' }])).toEqual(['2020', '#2', '#3', '#4'])
  })
})
