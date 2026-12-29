import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { toolById, type TableRow, type Triangle } from './tools'
import { COWORK_RESOURCES } from '@/data/coworkSources'
import {
  CSV_DATA,
  CUSTOM_DATA,
  TEMPLATES,
  TEMPLATE_PREFIX,
  addStep,
  attach,
  autoFill,
  canNest,
  changedFrom,
  cardInput,
  detach,
  documentStep,
  evaluateWorkflow,
  figureArrived,
  fromTemplate,
  headline,
  kindLabel,
  lastSteps,
  leadTile,
  linkTable,
  newWorkflow,
  nextStepId,
  parseWorkflow,
  pipedValues,
  removeStep,
  resolverFor,
  restsOnDefault,
  runOrder,
  stepChanges,
  stepEdits,
  stepName,
  stepOwnInput,
  stepStatus,
  stepTable,
  stillToDo,
  tableMap,
  toDoLabel,
  unlink,
  updateStep,
  upstream,
  usedBy,
  uses,
  withResolvedLabels,
  type StepRun,
  type Workflow,
  heldBack,
  heldIn,
  heldReason,
  setStrict,
  strictRun,
  waitingOn,
} from './workflow'

const VAULT = resolve(__dirname, '../../..')
const A2A = 'reserving.age_to_age_factors'
const DTU = 'reserving.development_to_ultimate'
const CL = 'reserving.chain_ladder'
const BF = 'reserving.bornhuetter_ferguson'
const FIT = 'ratemaking.trend_fit'
const FACTOR = 'ratemaking.trend_factor'

const empty = () => newWorkflow('wf', 0)
const tool = (ref: string) => ({ kind: ref.startsWith('data.') ? 'data' as const : 'tool' as const, ref })

/** Steps with nothing linked, n1… */
function apart(...refs: string[]): Workflow {
  return refs.reduce((wf, ref) => addStep(wf, tool(ref), 1).workflow, empty())
}
/** Steps each added after the one before, so each fills itself in from those behind it. */
function chain(...refs: string[]): Workflow {
  return refs.reduce((wf, ref, i) => addStep(wf, tool(ref), 1, i ? `n${i}` : null).workflow, empty())
}
const at = (wf: Workflow, id: string) => wf.steps.find(s => s.id === id)!
const links = (wf: Workflow, id: string) => Object.fromEntries(Object.entries(at(wf, id).links ?? {}).map(([key, l]) => [key, l.from]))
const template = (id: string) => fromTemplate(TEMPLATES.find(t => t.id === id)!, 'wf', 0)

describe('adding steps', () => {
  it('adds at the end, linked to nothing, when no step is named', () => {
    const wf = apart(A2A, DTU)
    expect(wf.steps).toEqual([{ id: 'n1', kind: 'tool', ref: A2A }, { id: 'n2', kind: 'tool', ref: DTU }])
  })

  it('goes straight after the step it is added after, filled in from it and what is behind it', () => {
    const wf = addStep(chain(A2A, DTU), tool(CL), 2, 'n2').workflow
    expect(links(wf, 'n2')).toEqual({ factors: 'n1' })
    expect(links(wf, 'n3')).toEqual({ 'rows.cdf': 'n2', 'rows.latest': 'n1' })
    const between = addStep(wf, tool('finance.annuity'), 3, 'n1').workflow
    expect(between.steps.map(s => s.id)).toEqual(['n1', 'n4', 'n2', 'n3'])
    expect(at(between, 'n4').links).toBeUndefined()
  })

  it('looks at no step off to the side', () => {
    // Two triangles; the new method is added after the second one's chain.
    let wf = apart(A2A, A2A)
    wf = addStep(wf, tool(DTU), 1, 'n2').workflow
    expect(links(wf, 'n3')).toEqual({ factors: 'n2' })
  })

  it('never reuses an id', () => {
    expect(nextStepId(removeStep(apart(A2A, DTU, CL), 'n2', 2))).toBe('n4')
  })
})

describe('what a step uses', () => {
  const wf = template('reserve-review')

  it('is read off its links, and what uses it off theirs', () => {
    expect(uses(at(wf, 'n3'))).toEqual(['n1', 'n2'])
    expect(usedBy(wf, 'n1')).toEqual(['n2', 'n3', 'n4'])
    expect(usedBy(wf, 'n4')).toEqual([])
    expect([...upstream(wf, 'n2')].sort()).toEqual(['n1', 'n2'])
    expect(lastSteps(wf).map(s => s.id)).toEqual(['n3', 'n4'])
  })

  it('runs every step after those it uses, otherwise in the reader’s order', () => {
    const shuffled = { ...wf, steps: [at(wf, 'n4'), { id: 'x', kind: 'tool' as const, ref: 'finance.annuity' }, at(wf, 'n3'), at(wf, 'n2'), at(wf, 'n1')] }
    expect(runOrder(shuffled).map(s => s.id)).toEqual(['x', 'n1', 'n2', 'n4', 'n3'])
    expect(runOrder(wf).map(s => s.id)).toEqual(['n1', 'n2', 'n3', 'n4'])
  })
})

describe('a step that fills itself in', () => {
  it('takes each input from the nearest step above, and offers the rest', () => {
    const wf = apart(A2A, A2A, DTU)
    const { workflow, linked, choices } = autoFill(wf, 'n3', 2)
    expect(links(workflow, 'n3')).toEqual({ factors: 'n2' })
    expect(linked).toEqual(['factors'])
    expect(choices.factors.map(c => c.step)).toEqual(['n1'])
  })

  it('fills a method’s CDFs and latest values from two steps', () => {
    const { workflow, linked } = autoFill(addStep(chain(A2A, DTU), tool(BF), 1).workflow, 'n3', 2)
    expect(links(workflow, 'n3')).toEqual({ 'rows.cdf': 'n2', 'rows.latest': 'n1' })
    expect(linked.sort()).toEqual(['rows.cdf', 'rows.latest'])
  })

  it('leaves alone what the reader typed and what is linked already, and says what could fill it', () => {
    let wf = apart(FIT, FACTOR)
    wf = updateStep(wf, 'n2', { input: { trend: 0.07 } }, 1)
    const typed = autoFill(wf, 'n2', 2)
    expect(typed.workflow).toBe(wf)
    expect(typed.linked).toEqual([])
    expect(typed.choices.trend.map(c => c.step)).toEqual(['n1'])
    const linked = chain(FIT, FACTOR)
    expect(autoFill(linked, 'n2', 2).workflow).toBe(linked)
  })

  it('only offers a figure that fits more than one input', () => {
    // One fitted trend is a frequency's, a severity's or the two together: the reader says which.
    const { linked, choices } = autoFill(apart(FIT, 'ratemaking.combined_trend'), 'n2', 2)
    expect(linked).toEqual([])
    expect(Object.keys(choices).length).toBeGreaterThan(1)
  })

  it('is undone exactly by taking its links off', () => {
    const wf = addStep(chain(A2A, DTU), tool(CL), 1).workflow
    const { workflow, linked } = autoFill(wf, 'n3', 2)
    expect(unlink(workflow, 'n3', linked, 2)).toEqual({ ...wf, updatedAt: 2 })
  })

  it('never takes from a step below, so nothing loops', () => {
    const wf = apart(DTU, A2A)
    expect(autoFill(wf, 'n1', 2).workflow).toBe(wf)
  })
})

describe('running a workflow', () => {
  it('hands one tool’s result to the next', () => {
    const runs = evaluateWorkflow(chain(A2A, DTU))
    const cdf = runs.get('n2')!
    expect(cdf.error).toBeNull()
    expect(cdf.piped).toEqual([{ from: 'n1', fields: ['factors'] }])
    const averages = runs.get('n1')!.result!.values.averages as (number | null)[]
    expect((cdf.input!.factors as { factor: number }[])[0].factor).toBeCloseTo(averages[0]!, 10)
  })

  it('runs on the linked value over the step’s own', () => {
    const wf = updateStep(chain('finance.bond_yield', 'finance.bond_price'), 'n2', { input: { face: 5000 } }, 1)
    const runs = evaluateWorkflow(wf)
    expect(runs.get('n2')!.input!.face).toBe(runs.get('n1')!.result!.input.face)
  })

  it('says why a step can’t run, and hands nothing on', () => {
    const wf = updateStep(chain('finance.bond_yield', 'finance.bond_price'), 'n1', { input: { face: 'lots' } }, 1)
    const runs = evaluateWorkflow(wf)
    expect(runs.get('n1')!.error).toMatch(/face/)
    expect(runs.get('n2')!.piped).toEqual([])
    expect(runs.get('n2')!.error).toBeNull()
  })

  it('leaves a row the source has no value for blank, rather than on the example’s figure', () => {
    // Expected claims for two origins, and a method with four.
    let wf = apart('reserving.expected_claims', BF)
    wf = updateStep(wf, 'n1', { input: { rows: [{ origin: '2021', premium: 1000, elr: 0.6 }, { origin: '2020', premium: 1000, elr: 0.6 }] } }, 1)
    wf = autoFill(wf, 'n2', 1).workflow
    expect(links(wf, 'n2')).toEqual({ 'rows.expected': 'n1' })
    const run = evaluateWorkflow(wf).get('n2')!
    const rows = run.input!.rows as TableRow[]
    expect(rows.map(r => r.expected)).toEqual([600, 600, null, null])
    expect(run.error).toMatch(/expected/)
    expect(stepStatus(at(wf, 'n2'), run)['rows.expected']).toBe('missing')
    // On rows of the reader's own, what they typed there stands.
    const own = rows.map(r => ({ ...r, expected: 9 }))
    const kept = evaluateWorkflow(updateStep(wf, 'n2', { input: { rows: own } }, 2)).get('n2')!.input!.rows as TableRow[]
    expect(kept.map(r => r.expected)).toEqual([600, 600, 9, 9])
  })

  it('keeps only what the reader moved off its default', () => {
    const spec = toolById('finance.bond_price')!
    const run = evaluateWorkflow(apart('finance.bond_price')).get('n1')!.result!
    expect(stepOwnInput(spec, run.input)).toEqual({})
    expect(stepOwnInput(spec, { ...run.input, face: 2500 })).toEqual({ face: 2500 })
  })
})

describe('what a step’s card stores', () => {
  const spec = toolById(FACTOR)!

  it('a linked value typed over is a change; any other is the reader’s own; neither loses what is under the link', () => {
    const wf = updateStep(chain(FIT, FACTOR), 'n2', { input: { trend: 0.02 } }, 1)
    const run = evaluateWorkflow(wf).get('n2')!
    expect(stepEdits(spec, at(wf, 'n2'), run, run.input!)).toEqual({ input: { trend: 0.02 }, changed: undefined })
    const number = spec.fields.find(f => f.kind !== 'table' && f.key !== 'trend')!
    const value = number.kind === 'date' ? '2031-01-01' : 9
    expect(stepEdits(spec, at(wf, 'n2'), run, { ...run.input!, trend: 0.5, [number.key]: value })).toEqual({ input: { trend: 0.02, [number.key]: value }, changed: { trend: 0.5 } })
  })
})

describe('where each input stands', () => {
  it('linked, the reader’s own, the tool’s own, or missing', () => {
    const wf = template('reserve-review')
    const runs = evaluateWorkflow(wf)
    expect(stepStatus(at(wf, 'n1'), runs.get('n1')).triangle).toBe('default')
    expect(stepStatus(at(wf, 'n4'), runs.get('n4'))).toMatchObject({ 'rows.origin': 'linked', 'rows.latest': 'linked', 'rows.cdf': 'linked', 'rows.expected': 'default' })

    const example = runs.get('n1')!.input!.triangle as Triangle
    const mine = { ...example, values: example.values.map((r, i) => (i === 3 ? [13000, null, null, null] : r)) }
    const moved = updateStep(wf, 'n1', { input: { triangle: mine } }, 1)
    const after = evaluateWorkflow(moved)
    expect(stepStatus(at(moved, 'n1'), after.get('n1')).triangle).toBe('yours')
    expect(stepStatus(at(moved, 'n4'), after.get('n4'))['rows.expected']).toBe('missing')
  })

  it('a change over a linked value is the reader’s', () => {
    const wf = updateStep(chain(FIT, FACTOR), 'n2', { changed: { trend: 0.5 } }, 1)
    expect(stepStatus(at(wf, 'n2'), evaluateWorkflow(wf).get('n2')).trend).toBe('yours')
    expect(stepStatus(at(chain(FIT, FACTOR), 'n2'), evaluateWorkflow(chain(FIT, FACTOR)).get('n2')).trend).toBe('linked')
  })

  it('a published figure is published', () => {
    const wf = updateStep(apart(FACTOR), 'n1', { input: { trend: { assumption: 'set#row' } } as never }, 1)
    expect(stepStatus(at(wf, 'n1'), undefined).trend).toBe('published')
  })

  it('lists what is still to do: missing and default numbers, never a choice or a row’s name', () => {
    const wf = template('reserve-review')
    expect(stillToDo(wf, evaluateWorkflow(wf))).toEqual([
      { step: 'n1', input: 'triangle', status: 'default' },
      { step: 'n1', input: 'latest', status: 'default' },
      { step: 'n2', input: 'tail', status: 'default' },
      { step: 'n4', input: 'rows.expected', status: 'default' },
    ])
    for (const t of TEMPLATES) {
      const w = fromTemplate(t, 'w', 0)
      for (const todo of stillToDo(w, evaluateWorkflow(w))) {
        const field = toolById(at(w, todo.step).ref)!.fields.find(f => f.key === todo.input.split('.')[0])!
        expect(field.kind, `${t.id} ${todo.step} ${todo.input}`).not.toBe('choice')
      }
    }
  })
})

describe('what the list says', () => {
  it('greys a result that rests on a default, and every result built on it', () => {
    const wf = chain(FIT, FACTOR)
    const runs = evaluateWorkflow(wf)
    expect(restsOnDefault(wf, stillToDo(wf, runs))).toEqual(new Set(['n1', 'n2']))
    // Nothing to do on the second step itself: it is still grey, for the first.
    const first = stillToDo(wf, runs).filter(t => t.step === 'n1')
    expect(restsOnDefault(wf, first)).toEqual(new Set(['n1', 'n2']))
    expect(restsOnDefault(wf, stillToDo(wf, runs).filter(t => t.step === 'n2'))).toEqual(new Set(['n2']))
    expect(restsOnDefault(wf, [])).toEqual(new Set())
  })

  it('names what is still to do as the step does, inside a sub-workflow too', () => {
    const wf = chain(BF)
    const runs = evaluateWorkflow(wf)
    expect(stillToDo(wf, runs).map(t => toDoLabel(wf, runs, t))).toContain('Expected')
    const host = addStep(empty(), { kind: 'workflow', ref: `${TEMPLATE_PREFIX}rate-indication` }, 0, null, resolverFor([])).workflow
    const resolve = resolverFor([])
    const inner = evaluateWorkflow(host, resolve)
    const labels = stillToDo(host, inner).map(t => toDoLabel(host, inner, t))
    expect(labels.length).toBeGreaterThan(0)
    for (const label of labels) expect(label).toMatch(/^[A-Z][^/]*: [^/]+$/)
  })

  it('leads a row with the figure the tool answers with', () => {
    const wf = apart('ratemaking.expense_ratios')
    expect(leadTile(evaluateWorkflow(wf).get('n1'))?.label).toBe('Total expense provision')
    expect(leadTile(undefined)).toBeUndefined()
  })

  it('says what was typed over, and which cell it is', () => {
    let wf = chain(A2A, DTU, CL)
    const cl = toolById(CL)!
    const was = evaluateWorkflow(wf).get('n3')!
    const rows = (was.input!.rows as TableRow[]).map((r, i) => (i === 2 ? { ...r, cdf: 1.8 } : r))
    wf = updateStep(wf, 'n3', stepEdits(cl, at(wf, 'n3'), was, { ...was.input!, rows }), 1)
    const { changes, cells } = stepChanges(cl, at(wf, 'n3'), evaluateWorkflow(wf).get('n3'), id => stepName(at(wf, id)))
    expect(cells).toEqual(new Set(['rows.cdf.2']))
    expect(changes).toHaveLength(1)
    expect(changes[0].text).toMatch(/^You changed \S+’s CDF to 1\.8000\. Development to Ultimate has 1\.\d{4}\.$/)
    // Past four they are counted, and taken back together.
    const all = rows.map((r, i) => ({ ...r, cdf: 2 + i, latest: 5 }))
    const many = updateStep(wf, 'n3', stepEdits(cl, at(wf, 'n3'), was, { ...was.input!, rows: all }), 2)
    const counted = stepChanges(cl, at(many, 'n3'), evaluateWorkflow(many).get('n3'), () => 'x').changes
    expect(counted).toHaveLength(1)
    expect(counted[0].text).toBe('You changed 8 of the values this step takes from others.')
    expect(counted[0].keys).toHaveLength(8)
  })

  it('reads a percent as a document writes it, not as a change', () => {
    const spec = toolById(FACTOR)!
    expect(changedFrom(spec, { trend: '5%' } as never, { trend: 0.05 })).toEqual({})
    expect(changedFrom(spec, { trend: '5%' } as never, { trend: 0.06 })).toEqual({ trend: 0.06 })
  })

  it('doesn’t call a figure no step supplies a change to one', () => {
    let wf = chain(A2A, DTU, BF)
    const bf = toolById(BF)!
    const run = evaluateWorkflow(wf).get('n3')!
    const rows = (run.input!.rows as TableRow[]).map((r, i) => (i === 0 ? { ...r, expected: 1700 } : r))
    wf = updateStep(wf, 'n3', stepEdits(bf, at(wf, 'n3'), run, { ...run.input!, rows }), 1)
    const after = evaluateWorkflow(wf).get('n3')!
    expect((after.input!.rows as TableRow[])[0].expected).toBe(1700)
    expect(stepChanges(bf, at(wf, 'n3'), after, () => 'x')).toEqual({ changes: [], cells: new Set() })
  })

  it('counts an emptied cell as missing, and hands nothing on from it', () => {
    let wf = chain(A2A, DTU, BF)
    const bf = toolById(BF)!
    const run = evaluateWorkflow(wf).get('n3')!
    const rows = (run.input!.rows as TableRow[]).map((r, i) => (i === 0 ? { ...r, expected: '' } : r))
    wf = updateStep(wf, 'n3', stepEdits(bf, at(wf, 'n3'), run, { ...run.input!, rows }), 1)
    const runs = evaluateWorkflow(wf)
    expect(runs.get('n3')!.result).toBeNull()
    expect(stillToDo(wf, runs)).toContainEqual({ step: 'n3', input: 'rows.expected', status: 'missing' })
  })

  it('opens a card on a published figure as the figure, not the number it was read as', () => {
    const run = { input: { fixed: 0.05 }, linked: {} } as unknown as StepRun
    expect(cardInput({ input: { fixed: { assumption: 'set#row' } } } as never, run)).toEqual({ fixed: { assumption: 'set#row' } })
    // One a link fills keeps the link's value.
    expect(cardInput({ input: { fixed: { assumption: 'set#row' } } } as never, { ...run, linked: { fixed: 0.05 } } as StepRun)).toEqual({ fixed: 0.05 })
  })
})

describe('a strict run', () => {
  it('holds every result a plain run greys, each with the steps it waits on', () => {
    const wf = chain(FIT, FACTOR)
    const runs = evaluateWorkflow(wf)
    const todo = stillToDo(wf, runs)
    const held = heldBack(wf, todo)
    expect(new Set(held.keys())).toEqual(restsOnDefault(wf, todo))
    expect(held.get('n1')).toEqual(['n1'])
    // Only the first step has something to do: the second waits on it.
    const first = todo.filter(t => t.step === 'n1')
    expect(heldBack(wf, first)).toEqual(new Map([['n1', ['n1']], ['n2', ['n1']]]))
    expect(waitingOn(wf, ['n1'])).toBe('Waiting on Trend Fit')
    expect(heldReason(wf, runs, first, heldBack(wf, first), 'n2')).toBe('Waiting on Trend Fit.')
    expect(heldBack(wf, [])).toEqual(new Map())
  })

  it('is asked for by the workflow, and kept when it is stored and read back', () => {
    const wf = chain(FIT, FACTOR)
    const todo = stillToDo(wf, evaluateWorkflow(wf))
    expect(heldIn(wf, todo).size).toBe(0)
    const strict = setStrict(wf, true, 9)
    expect(strict.updatedAt).toBe(9)
    expect(heldIn(strict, todo).size).toBe(2)
    expect(parseWorkflow(JSON.parse(JSON.stringify(strict)))).toEqual(strict)
    expect('strict' in setStrict(strict, false, 10)).toBe(false)
    expect(parseWorkflow({ ...JSON.parse(JSON.stringify(wf)), strict: 'yes' })!.strict).toBeUndefined()
  })

  it('says why a step has no result, by the input still to do', () => {
    const wf = chain(BF)
    const runs = evaluateWorkflow(wf)
    const todo = stillToDo(wf, runs)
    const held = heldBack(wf, todo)
    expect(heldReason(wf, runs, todo, held, 'n1')).toMatch(/^\d+ (inputs are missing or|numbers are) still the tool’s defaults\.$/)
    const one = todo.filter(t => t.status === 'default').slice(0, 1)
    expect(heldReason(wf, runs, one, heldBack(wf, one), 'n1')).toBe(`${toDoLabel(wf, runs, one[0])} is still the tool’s default.`)
    expect(heldReason(wf, runs, [{ ...one[0], status: 'missing' }], heldBack(wf, one), 'n1')).toBe(`${toDoLabel(wf, runs, one[0])} is missing.`)
    expect(heldReason(wf, runs, [], new Map(), 'n1')).toBeNull()
  })

  it('stops at the first step with something to do, and gives only the results above it', () => {
    const wf = chain(FIT, FACTOR)
    const stopped = strictRun(wf)
    expect(stopped.status).toBe('stopped')
    expect(stopped.at).toBe('n1')
    expect(stopped.todo.length).toBeGreaterThan(0)
    expect(stopped.results.size).toBe(0)
    // A step that rests on nothing of the tool's own runs, whether the workflow asks for a strict run or not.
    const none = strictRun(empty())
    expect(none).toEqual({ status: 'finished', todo: [], results: new Map() })
  })
})

describe('removing a step', () => {
  const wf = template('reserve-review')
  const runs = evaluateWorkflow(wf)

  it('takes its links with it, and what was typed over them', () => {
    const edited = updateStep(wf, 'n3', { changed: { 'rows.cdf.2023': 1.8, 'rows.latest.2023': 5000 } }, 1)
    const after = removeStep(edited, 'n2', 2)
    expect(links(after, 'n3')).toEqual({ 'rows.latest': 'n1' })
    // The latest value's own link stands, so what was typed over it does too.
    expect(at(after, 'n3').changed).toEqual({ 'rows.latest.2023': 5000 })
    expect(at(removeStep(edited, 'n1', 2), 'n3').changed).toEqual({ 'rows.cdf.2023': 1.8 })
    expect(at(after, 'n4').input).toBeUndefined()
  })

  it('or keeps the values its steps were running on, as the reader’s own', () => {
    const after = removeStep(wf, 'n2', 2, runs)
    expect(at(after, 'n3').input!.rows).toEqual(runs.get('n3')!.input!.rows)
    const total = (r: Map<string, StepRun>) => r.get('n3')!.result!.values.total_ultimate
    expect(total(evaluateWorkflow(after))).toBeCloseTo(Number(total(runs)), 8)
    // A changed value is kept as it was run on.
    const edited = updateStep(chain(FIT, FACTOR), 'n2', { changed: { trend: 0.5 } }, 1)
    const kept = removeStep(edited, 'n1', 2, evaluateWorkflow(edited))
    expect(at(kept, 'n2')).toEqual({ id: 'n2', kind: 'tool', ref: FACTOR, input: { trend: 0.5 } })
  })

  it('leaves every other step as it was', () => {
    expect(at(removeStep(wf, 'n4', 2), 'n3')).toBe(at(wf, 'n3'))
  })
})

describe('concepts and documents on a step', () => {
  it('go on once, and come off every step', () => {
    let wf = attach(apart(CL, BF), 'n1', 'concepts', 'IBNR', 1)
    expect(attach(wf, 'n1', 'concepts', 'IBNR', 2)).toBe(wf)
    wf = attach(attach(wf, 'n2', 'concepts', 'IBNR', 2), 'n2', 'documents', 'doc', 2)
    expect(at(wf, 'n2')).toMatchObject({ concepts: ['IBNR'], documents: ['doc'] })
    const off = detach(wf, 'concepts', 'IBNR', 3)
    expect(at(off, 'n1')).toEqual({ id: 'n1', kind: 'tool', ref: CL })
    expect(at(off, 'n2').documents).toEqual(['doc'])
  })
})

describe('reading a stored workflow back', () => {
  it('round-trips every template', () => {
    for (const t of TEMPLATES) {
      const wf = fromTemplate(t, 'wf', 5)
      expect(parseWorkflow(JSON.parse(JSON.stringify(wf)))).toEqual(wf)
    }
  })

  it('drops what it can’t read, a link from nowhere and one that would close a loop', () => {
    const source = { via: 'source', source: 'x' }
    const wf = parseWorkflow({
      id: 'x',
      title: ' ',
      version: 3,
      steps: [
        { id: 'a', kind: 'tool', ref: DTU, links: { factors: { from: 'b', ...source }, tail: { from: 'zz', ...source } } },
        { id: 'b', kind: 'tool', ref: A2A, links: { triangle: { from: 'a', ...source }, basis: { from: 'b', ...source }, n: 'nonsense' } },
        { id: 'a', kind: 'tool', ref: CL },
        { id: 'c', kind: 'robot', ref: 'C' },
        { id: 'd', kind: 'tool', ref: CL, concepts: ['IBNR', 7, 'IBNR', ''], documents: 'no' },
        7,
      ],
    })!
    expect(wf.title).toBe('Untitled workflow')
    expect(wf.steps.map(s => s.id)).toEqual(['a', 'b', 'd'])
    expect(links(wf, 'a')).toEqual({ factors: 'b' })
    expect(at(wf, 'b').links).toBeUndefined()
    expect(at(wf, 'd')).toEqual({ id: 'd', kind: 'tool', ref: CL, concepts: ['IBNR'] })
    expect(runOrder(wf).map(s => s.id)).toEqual(['b', 'a', 'd'])
  })
})

describe('templates', () => {
  it.each(TEMPLATES)('$title names only tools and concept pages that exist, and runs cleanly', t => {
    const wf = fromTemplate(t, 'wf', 1)
    for (const s of t.steps) {
      expect(toolById(s.ref), s.ref).toBeDefined()
      for (const c of s.concepts ?? []) expect(existsSync(resolve(VAULT, 'Concepts', `${c}.md`)), c).toBe(true)
    }
    // Every link brings its value: none is there for show.
    for (const [id, run] of evaluateWorkflow(wf)) {
      expect(run.error, id).toBeNull()
      const filled = run.piped.flatMap(p => p.fields)
      for (const key of Object.keys(at(wf, id).links ?? {})) expect(filled, `${id} ${key}`).toContain(key)
    }
    expect(runOrder(wf).map(s => s.id)).toEqual(wf.steps.map(s => s.id))
  })
})

describe('sub-workflows', () => {
  /** A library workflow of one Trend Fit step, and a host that links it into a Trend Factor. */
  function nested() {
    const inner = { ...addStep(newWorkflow('inner', 0, 'Fit the trend'), tool(FIT), 1).workflow, goal: 'Fit it' }
    const resolve = resolverFor([inner])
    let host = addStep(newWorkflow('host', 0), { kind: 'workflow', ref: 'inner', label: 'old name' }, 1).workflow
    host = addStep(host, tool(FACTOR), 1, 'n1', resolve).workflow
    return { inner, host, resolve: resolverFor([inner, host]) }
  }

  it('gives its last calculations’ results, by their place inside it', () => {
    const { host, resolve } = nested()
    expect(links(host, 'n2')).toEqual({ trend: 'n1/n1' })
    expect(uses(at(host, 'n2'))).toEqual(['n1'])
    const runs = evaluateWorkflow(host, resolve)
    const sub = runs.get('n1')!
    expect(sub.inner?.workflow.id).toBe('inner')
    expect(sub.exits).toHaveLength(1)
    expect(runs.get('n2')!.piped).toEqual([{ from: 'n1', fields: ['trend'] }])
    expect(runs.get('n2')!.input!.trend).toBe(sub.exits[0].values.trend)
  })

  it('takes what is linked into the steps inside it', () => {
    const { inner } = nested()
    const resolve = resolverFor([inner])
    let host = apart('data.price_index')
    host = addStep(host, { kind: 'workflow', ref: 'inner' }, 1, 'n1', resolve).workflow
    expect(Object.keys(at(host, 'n2').links!).sort()).toEqual(['n1/model', 'n1/per_year', 'n1/points'])
    const runs = evaluateWorkflow(host, resolve)
    const sub = runs.get('n2')!
    expect(sub.piped).toEqual([{ from: 'n1', fields: ['Trend Fit: model', 'Trend Fit: per_year', 'Trend Fit: points'] }])
    const innerFit = sub.inner!.runs.get('n1')!
    expect((innerFit.input!.points as { period: string }[]).map(p => p.period)).toEqual(runs.get('n1')!.result!.values.periods)
    // Still to do inside it is named by the step inside; what the host linked in isn't.
    expect(stillToDo(host, runs).filter(t => t.step === 'n2').every(t => t.input.startsWith('n1/') && !t.input.includes('points'))).toBe(true)
  })

  it('runs a template as a sub-workflow', () => {
    const host = addStep(empty(), { kind: 'workflow', ref: TEMPLATE_PREFIX + 'reserve-review' }, 1).workflow
    expect(evaluateWorkflow(host, resolverFor([])).get('n1')!.exits.map(r => r.tool)).toEqual([CL, BF])
  })

  it('shows the last result it ends on', () => {
    const host = addStep(empty(), { kind: 'workflow', ref: TEMPLATE_PREFIX + 'rate-indication' }, 1).workflow
    const run = evaluateWorkflow(host, resolverFor([])).get('n1')
    expect(headline(run)!.tool).toBe('ratemaking.loss_ratio_method')
    expect(headline(undefined)).toBeUndefined()
  })

  it('says when a sub-workflow is no longer in the library', () => {
    const host = addStep(empty(), { kind: 'workflow', ref: 'gone' }, 1).workflow
    expect(evaluateWorkflow(host, resolverFor([])).get('n1')!.error).toMatch(/no longer/)
  })

  it('never nests a workflow in itself, at any depth', () => {
    const { resolve } = nested()
    expect(canNest(resolve, 'inner', 'inner')).toBe(false)
    expect(canNest(resolve, 'inner', 'host')).toBe(false)
    expect(canNest(resolve, 'host', 'inner')).toBe(true)
    expect(canNest(resolve, 'inner', TEMPLATE_PREFIX + 'bond-risk')).toBe(true)
  })

  it('names a sub-workflow by its title now', () => {
    const { host, resolve } = nested()
    const named = withResolvedLabels(host, resolve)
    expect(named.steps[0].label).toBe('Fit the trend')
    expect(withResolvedLabels(named, resolve)).toBe(named)
  })
})

describe('a CSV in a workflow', () => {
  const csv = { name: 'cpi.csv', columns: ['Quarter', 'Index'], rows: [['2022Q1', '100'], ['2022Q2', '101.5'], ['2022Q3', '103'], ['2022Q4', '104.2']] }
  const withCsv = (ref: string) => addStep(addStep(empty(), { kind: 'data', ref: CSV_DATA, csv }, 1).workflow, tool(ref), 1, 'n1').workflow

  it('links its guessed columns into the next calculation, and runs it on them', () => {
    const wf = withCsv(FIT)
    expect(tableMap(at(wf, 'n2'), 'n1')).toEqual({ points: { kind: 'columns', columns: { period: 0, value: 1 } } })
    const fit = evaluateWorkflow(wf).get('n2')!
    expect(fit.error).toBeNull()
    expect(fit.piped).toEqual([{ from: 'n1', fields: ['points'] }])
    expect((fit.input!.points as { value: number }[]).map(p => p.value)).toEqual([100, 101.5, 103, 104.2])
  })

  it('links nothing where no column fits, and the reader chooses', () => {
    const wf = withCsv('finance.annuity')
    expect(at(wf, 'n2').links).toBeUndefined()
    expect(stepName(wf.steps[0])).toBe('cpi.csv')
    const chosen = linkTable(withCsv(FIT), 'n2', 'n1', {}, 2)
    expect(at(chosen, 'n2').links).toBeUndefined()
  })

  it('round-trips through storage', () => {
    const wf = addStep(withCsv(FIT), { kind: 'workflow', ref: TEMPLATE_PREFIX + 'bond-risk', label: 'Bonds' }, 1).workflow
    expect(parseWorkflow(JSON.parse(JSON.stringify(wf)))).toEqual(wf)
  })
})

describe('an example’s answer beside the reader’s file', () => {
  const file = (text: string[][]) => ({ kind: 'data' as const, ref: CSV_DATA, csv: { name: 'mine.csv', columns: text[0], rows: text.slice(1) } })
  const long = file([['Accident Year', 'Age', 'Paid'], ['2021', '12', '300'], ['2021', '24', '550'], ['2022', '12', '400']])
  const triangle = file([['Year', '12', '24'], ['2021', '300', '550'], ['2022', '400', '']])
  const built = (data: typeof long, ...refs: string[]) => refs.reduce((wf, ref, i) => addStep(wf, tool(ref), 1, `n${i + 1}`).workflow, addStep(empty(), data, 1).workflow)
  const heldOf = (wf: Workflow) => {
    const runs = evaluateWorkflow(wf)
    const todo = stillToDo(wf, runs)
    const held = heldIn(wf, todo)
    return { ids: [...held.keys()], why: (id: string) => heldReason(wf, runs, todo, held, id) }
  }
  const A2A = 'reserving.age_to_age_factors'
  const CL = 'reserving.chain_ladder'

  it('isn’t shown, here or down the list, and the step says what it needs', () => {
    const at = heldOf(built(long, A2A, 'reserving.development_to_ultimate'))
    expect(at.ids).toEqual(['n2', 'n3'])
    expect(at.why('n2')).toBe('This step uses nothing from mine.csv yet. It needs a triangle: a row for each year, and ages such as 12, 24 and 36 as the column headers.')
    expect(at.why('n3')).toBe('Waiting on Age-to-Age Factors.')
    expect(heldOf(built(long, CL)).why('n2')).toBe('This step uses nothing from mine.csv yet. It needs Latest and CDF, and no column there has those names.')
    expect(heldOf(built(triangle, CL)).why('n2')).toMatch(/It needs Latest and CDF/)
  })

  it('is shown once the step uses the file, whatever setting is left, and where there is no file', () => {
    expect(heldOf(built(triangle, A2A)).ids).toEqual([])
    expect(heldOf(addStep(empty(), tool(CL), 1).workflow).ids).toEqual([])
    // Numbers of the reader's own are not the example's.
    const typed = updateStep(built(long, CL), 'n2', { input: { rows: [{ origin: 'A', latest: 500, cdf: 2 }] } }, 2)
    expect(heldOf(typed).ids).toEqual([])
  })
})

describe('a document in a workflow', () => {
  const fsra = COWORK_RESOURCES.find(r => r.id === 'fsra-ppa-loss-trend-benchmarks')!
  const withFsra = () => addStep(addStep(empty(), documentStep(fsra)!, 1).workflow, tool(FACTOR), 1, 'n1').workflow

  it('brings its table with it, blanks and all, as a copy; one with no table is no step', () => {
    const step = documentStep(fsra)!
    expect(step).toMatchObject({ kind: 'data', ref: fsra.id, label: fsra.title })
    expect(step.csv!.rows).toEqual(fsra.table!.rows)
    step.csv!.rows[0][1] = '9%'
    expect(fsra.table!.rows[0][1]).toBe('')
    expect(documentStep(COWORK_RESOURCES.find(r => !r.table)!)).toBeNull()
  })

  it('is a source, not a calculation, named by its title', () => {
    const wf = withFsra()
    expect([stepName(wf.steps[0]), kindLabel(wf.steps[0])]).toEqual([fsra.title, 'Source'])
    expect(stepTable(wf.steps[0])).toEqual(wf.steps[0].csv)
    expect(evaluateWorkflow(wf).has('n1')).toBe(false)
  })

  it('links a figure read off the document into a calculation, by its row; a blank one carries nothing', () => {
    let wf = withFsra()
    // A single cell is never guessed.
    expect(at(wf, 'n2').links).toBeUndefined()
    const collision = fsra.table!.rows.findIndex(r => r[0] === 'Collision')
    wf = linkTable(wf, 'n2', 'n1', { trend: { kind: 'cell', column: 1, row: collision } }, 2)
    expect(evaluateWorkflow(wf).get('n2')!.piped).toEqual([])
    const rows = wf.steps[0].csv!.rows.map((r, i) => (i === collision ? [r[0], '5%', '', ''] : r))
    wf = updateStep(wf, 'n1', { csv: { ...wf.steps[0].csv!, rows } }, 3)
    const run = evaluateWorkflow(wf).get('n2')!
    expect(run.piped).toEqual([{ from: 'n1', fields: ['trend'] }])
    expect(run.input!.trend).toBeCloseTo(0.05, 12)
    expect(parseWorkflow(JSON.parse(JSON.stringify(wf)))).toEqual(wf)
  })
})

describe('steps', () => {
  it('names the reader’s own data as they do', () => {
    expect(stepName({ kind: 'data', ref: CUSTOM_DATA, label: 'Paid triangle' })).toBe('Paid triangle')
    expect(kindLabel({ kind: 'data', ref: CUSTOM_DATA })).toBe('Data')
  })
})

describe('a figure arriving down a link', () => {
  const run = (input: Record<string, unknown>, piped: { from: string; fields: string[] }[]) =>
    ({ input, result: null, error: null, piped, exits: [] }) as unknown as StepRun
  const runs = (trend: number) => new Map([['b', run({ trend, n: 3 }, [{ from: 'a', fields: ['trend'] }])]])

  it('reads each piped field by step, source and field', () => {
    expect([...pipedValues(runs(0.05))]).toEqual([['b|a|trend', '0.05']])
  })

  it('is a new value down the same connections', () => {
    expect(figureArrived(pipedValues(runs(0.05)), pipedValues(runs(0.06)))).toBe(true)
    expect(figureArrived(pipedValues(runs(0.05)), pipedValues(runs(0.05)))).toBe(false)
  })

  it('is not a connection drawn or removed', () => {
    expect(figureArrived(new Map(), pipedValues(runs(0.05)))).toBe(false)
    expect(figureArrived(pipedValues(runs(0.05)), new Map())).toBe(false)
  })
})
