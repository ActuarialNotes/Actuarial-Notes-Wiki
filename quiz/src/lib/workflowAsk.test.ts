import { describe, expect, it } from 'vitest'
import {
  addStep,
  evaluateWorkflow,
  filledFrom,
  fromTemplate,
  kindLabel,
  lastSteps,
  newWorkflow,
  parseWorkflow,
  removeStep,
  resolverFor,
  restsOnDefault,
  runOrder,
  stepName,
  stillToDo,
  toDoLabel,
  TEMPLATES,
  updateStep,
  uses,
  valueOf,
  type Workflow,
  type WorkflowStep,
} from './workflow'
import { JUDGMENT, TASK, answerNumber, answerTask, approve, askToDo, toggleSeen, withoutOptions, type Judgment } from './workflowAsk'
import { describeWorkflow } from './workflowBrief'
import { canMove, fillers, inputChoices, linkInput } from './workflowConnect'
import { pasteCells } from './workflowCsv'
import { duplicateWorkflow } from './workflowLibrary'

const CL = 'n3'
const BF = 'n4'
const J = 'n5'
const at = (wf: Workflow, id: string): WorkflowStep => wf.steps.find(s => s.id === id)!
const todoOf = (wf: Workflow, id: string) => askToDo(wf, at(wf, id), evaluateWorkflow(wf))
const judge = (wf: Workflow, patch: Partial<Judgment>, id = J) => updateStep(wf, id, { judgment: { ...at(wf, id).judgment!, ...patch } }, 2)

/** The Reserve review, with a judgment between its two methods, answered and not yet approved. */
function review(): Workflow {
  let wf = addStep(fromTemplate(TEMPLATES[0], 'wf', 0), { kind: 'judgment', ref: JUDGMENT }, 1, BF).workflow
  wf = updateStep(wf, J, toggleSeen(at(wf, J), CL), 1)
  return judge(wf, {
    question: 'Which method do we use?',
    options: [{ id: 'o1', label: 'Chain Ladder', from: CL }, { id: 'o2', label: 'Bornhuetter-Ferguson', from: BF }, { id: 'o3', label: 'Another figure', value: '1,500' }],
    choice: 'o1',
    reason: 'The triangle is stable.',
  })
}
const approved = (wf = review(), id = J) => updateStep(wf, id, { judgment: approve(wf, at(wf, id), 'A. Reviewer', evaluateWorkflow(wf), 9) }, 3)

describe('a judgment', () => {
  it('starts using the step it was added after, and asks for one thing at a time', () => {
    let wf = addStep(fromTemplate(TEMPLATES[0], 'wf', 0), { kind: 'judgment', ref: JUDGMENT }, 1, BF).workflow
    expect(uses(at(wf, J))).toEqual([BF])
    expect([stepName(at(wf, J)), kindLabel(at(wf, J))]).toEqual(['Judgment', 'Judgment'])
    expect(todoOf(wf, J)).toEqual(['question', 'options'])
    wf = judge(wf, { question: 'Which?', options: [{ id: 'o1', label: 'A' }, { id: 'o2', label: 'B' }] })
    expect(todoOf(wf, J)).toEqual(['choice', 'reason'])
    wf = judge(wf, { choice: 'o2', reason: 'Because.' })
    expect(todoOf(wf, J)).toEqual(['approval'])
    expect(todoOf(approved(wf), J)).toEqual([])
  })

  it('can’t be approved before it is answered, or by nobody', () => {
    const wf = review()
    const runs = evaluateWorkflow(wf)
    expect(approve(wf, at(wf, J), '  ', runs, 1).approved).toBeUndefined()
    const blank = judge(wf, { reason: ' ' })
    expect(approve(blank, at(blank, J), 'A', runs, 1).approved).toBeUndefined()
  })

  it('needs approving again when a figure behind it changes, and not when it is put back', () => {
    const wf = approved()
    const input = at(wf, 'n1').input
    const triangle = structuredClone(evaluateWorkflow(wf).get('n1')!.input!.triangle) as { values: (number | null)[][] }
    triangle.values[0][0] = triangle.values[0][0]! * 1.5
    const moved = updateStep(wf, 'n1', { input: { ...input, triangle: triangle as never } }, 4)
    expect(todoOf(moved, J)).toEqual(['approval'])
    expect(at(moved, J).judgment!.approved?.by).toBe('A. Reviewer')
    expect(todoOf(updateStep(moved, 'n1', { input }, 5), J)).toEqual([])
  })

  it('needs approving again when the question, an option, the choice or the reason changes, and not its name', () => {
    const wf = approved()
    const { options } = at(wf, J).judgment!
    for (const patch of [{ question: 'Another?' }, { choice: 'o2' }, { reason: 'Other.' }, { options: options.map(o => (o.id === 'o3' ? { ...o, value: '1,600' } : o)) }]) {
      expect(todoOf(judge(wf, patch), J)).toEqual(['approval'])
    }
    expect(todoOf(updateStep(wf, J, { label: 'Method' }, 4), J)).toEqual([])
  })

  it('reads an option’s number from its step, live, and a typed one as the input would', () => {
    const wf = review()
    const runs = evaluateWorkflow(wf)
    const lead = valueOf(at(wf, CL), runs)!
    expect(valueOf(at(wf, J), runs)).toEqual({ label: 'Chain Ladder', text: lead.text })
    const typed = judge(wf, { choice: 'o3' })
    expect(answerNumber(at(typed, J), runs, 'money')).toBe(1500)
    const rate = judge(wf, { options: [{ id: 'o1', label: 'Low', value: '5' }, { id: 'o2', label: 'High', value: '7%' }] })
    expect(answerNumber(at(rate, J), runs, 'percent')).toBeCloseTo(0.05)
    expect(answerNumber(at(judge(rate, { choice: 'o2' }), J), runs, 'percent')).toBeCloseTo(0.07)
  })

  it('fills a later number, which is grey until the judgment is approved', () => {
    let wf = addStep(newWorkflow('wf', 0), { kind: 'judgment', ref: JUDGMENT }, 1).workflow
    wf = judge(wf, { question: 'Which trend?', options: [{ id: 'o1', label: 'Low', value: '5' }, { id: 'o2', label: 'High', value: '7' }], choice: 'o2', reason: 'Recent quarters.' }, 'n1')
    wf = addStep(wf, { kind: 'tool', ref: 'ratemaking.trend_factor' }, 1, 'n1').workflow
    // Never by itself: a choice is offered, not assumed.
    expect(at(wf, 'n2').links).toBeUndefined()
    expect(inputChoices(wf, 'n2', 'trend').here).toEqual([{ step: 'n1', via: 'answer', link: { from: 'n1', via: 'answer' }, how: 'The option chosen' }])
    expect(fillers(wf, 'n2', 'trend')[0]).toMatchObject({ kind: 'use', from: { step: 'n1' } })
    wf = linkInput(wf, 'n2', 'trend', { from: 'n1', via: 'answer' }, 2)
    const runs = evaluateWorkflow(wf)
    expect(runs.get('n2')!.input!.trend).toBeCloseTo(0.07)
    expect(restsOnDefault(wf, stillToDo(wf, runs).filter(t => t.step === 'n1')).has('n2')).toBe(true)
    const done = approved(wf, 'n1')
    expect(stillToDo(done, evaluateWorkflow(done)).some(t => t.step === 'n1')).toBe(false)
    expect(filledFrom(done, 'n1')).toEqual(['n2'])
    // Read back as it was kept.
    expect(parseWorkflow(JSON.parse(JSON.stringify(done)))).toEqual(done)
  })

  it('is in Still to do by name, runs after what it uses, and can’t be moved above it', () => {
    const wf = review()
    const runs = evaluateWorkflow(wf)
    const todo = stillToDo(wf, runs).find(t => t.step === J)!
    expect(todo).toEqual({ step: J, input: 'approval', status: 'missing' })
    expect(toDoLabel(wf, runs, todo)).toBe('Approval')
    expect(canMove(wf, J, -1)).toBe(false)
    const first = { ...wf, steps: [at(wf, J), ...wf.steps.filter(s => s.id !== J)] }
    expect(runOrder(first).map(s => s.id).indexOf(J)).toBe(4)
  })

  it('loses an option with its step, and the choice with the option', () => {
    const wf = removeStep(approved(), CL, 4)
    expect(uses(at(wf, J))).toEqual([BF])
    expect(at(wf, J).judgment!.options.map(o => o.id)).toEqual(['o2', 'o3'])
    expect(todoOf(wf, J)).toEqual(['choice'])
    expect(withoutOptions(at(review(), J).judgment!, o => o.id === 'o2').choice).toBe('o1')
  })

  it('is not carried into a copy as approved', () => {
    const wf = approved()
    const copy = duplicateWorkflow(wf, 'copy', 5)
    expect(todoOf(copy, J)).toEqual(['approval'])
    expect(at(wf, J).judgment!.approved).toBeDefined()
  })

  it('leaves a sub-workflow handing on its calculations', () => {
    const wf = review()
    expect(lastSteps(wf).map(s => s.id)).toEqual([CL, BF])
    const host = addStep(newWorkflow('host', 0), { kind: 'workflow', ref: 'wf', label: 'Review' }, 1).workflow
    const runs = evaluateWorkflow(host, resolverFor([wf]))
    expect(runs.get('n1')!.exits).toHaveLength(2)
    expect(stillToDo(host, runs).find(t => t.input === `${J}/approval`)).toBeDefined()
    expect(toDoLabel(host, runs, { step: 'n1', input: `${J}/approval` })).toBe('Judgment: Approval')
  })
})

describe('a task', () => {
  const tasked = () => addStep(fromTemplate(TEMPLATES[0], 'wf', 0), { kind: 'task', ref: TASK }, 1, BF).workflow
  const ask = (wf: Workflow, edit: Parameters<typeof answerTask>[2]) => updateStep(wf, J, answerTask(wf, at(wf, J), edit, evaluateWorkflow(wf)), 3)

  it('needs what to do, then an answer, then a second look when what it used changes', () => {
    let wf = tasked()
    expect(todoOf(wf, J)).toEqual(['instructions'])
    wf = updateStep(wf, J, { task: { ...at(wf, J).task!, instructions: 'Say how the two compare.' } }, 2)
    expect(todoOf(wf, J)).toEqual(['answer'])
    wf = ask(wf, { answer: 'They are close.' })
    expect(todoOf(wf, J)).toEqual([])
    expect(todoOf(updateStep(wf, J, { task: { ...at(wf, J).task!, instructions: 'Something else.' } }, 4), J)).toEqual(['recheck'])
    expect(todoOf(updateStep(wf, J, toggleSeen(at(wf, J), CL), 4), J)).toEqual(['recheck'])
  })

  it('holds a number to a number, and a table to every cell', () => {
    let wf = tasked()
    wf = updateStep(wf, J, { task: { instructions: 'Read it.', form: 'number' } }, 2)
    expect(todoOf(ask(wf, { answer: 'about five' }), J)).toEqual(['answer'])
    expect(todoOf(ask(wf, { answer: '1,250' }), J)).toEqual([])
    wf = updateStep(wf, J, { task: { instructions: 'Find it.', form: 'table' }, csv: { name: 'Answer', columns: ['Finding', 'Source'], rows: [['', '']] } }, 2)
    expect(todoOf(ask(wf, { csv: { ...at(wf, J).csv!, rows: [['A rule changed', '']] } }), J)).toEqual(['answer'])
    expect(todoOf(ask(wf, { csv: { ...at(wf, J).csv!, rows: [['A rule changed', 'The guideline, §2']] } }), J)).toEqual([])
  })

  it('takes a pasted block, adding rows and dropping what is past the last column', () => {
    const table = { name: 'Answer', columns: ['A', 'B'], rows: [['1', '2']] }
    expect(pasteCells(table, 0, 1, 'x\ty\nz').rows).toEqual([['1', 'x'], ['', 'z']])
    expect(table.rows).toEqual([['1', '2']])
  })
})

describe('read back from storage', () => {
  it('drops a use of a step that is gone, or that would close a loop, and a choice of no option', () => {
    const raw = {
      id: 'w', version: 3, title: 'T', goal: '', updatedAt: 1,
      steps: [
        { id: 'n1', kind: 'judgment', ref: 'x', sees: ['n2', 'gone'], judgment: { question: 'Q', options: [{ id: 'a', label: 'A', from: 'n2' }, 7], choice: 'zz', approved: { by: 'B' } } },
        { id: 'n2', kind: 'task', ref: 'y', sees: ['n1'], task: { instructions: 3, form: 'poem' } },
      ],
    }
    const wf = parseWorkflow(raw)!
    expect(uses(at(wf, 'n1'))).toEqual(['n2'])
    expect(uses(at(wf, 'n2'))).toEqual([])
    expect(at(wf, 'n1').judgment).toEqual({ question: 'Q', options: [{ id: 'a', label: 'A', from: 'n2' }] })
    expect(at(wf, 'n2')).toMatchObject({ ref: TASK, task: { instructions: '', form: 'words' } })
  })
})

describe('in the brief', () => {
  it('asks for advice on a judgment nobody has approved, and never for the decision', () => {
    const wf = review()
    const brief = describeWorkflow(wf, evaluateWorkflow(wf))
    expect(brief).toContain('### 5. Judgment — Judgment')
    expect(brief).toContain('Weigh: step 4 (Bornhuetter-Ferguson), step 3 (Chain Ladder).')
    expect(brief).toMatch(/- Chain Ladder: [\d,.]+/)
    expect(brief).toContain('Never decide it for me.')
  })

  it('gives an approved one as settled, without the approver’s name', () => {
    const wf = approved()
    const brief = describeWorkflow(wf, evaluateWorkflow(wf))
    expect(brief).toContain('I approved: Chain Ladder. Why: The triangle is stable.')
    expect(brief).not.toContain('Never decide it for me.')
    expect(brief).not.toContain('A. Reviewer')
  })

  it('gives a task its instructions, what it may use and the form of its answer', () => {
    let wf = addStep(newWorkflow('w', 0), { kind: 'task', ref: TASK }, 1).workflow
    wf = updateStep(wf, 'n1', { task: { instructions: 'Find rule changes.', form: 'table' }, csv: { name: 'Answer', columns: ['Finding', 'Source'], rows: [['', '']] } }, 2)
    const brief = describeWorkflow(wf, evaluateWorkflow(wf))
    expect(brief).toContain('What to do: Find rule changes.')
    expect(brief).toContain('a table with the columns Finding, Source. Fill every cell')
    expect(brief).toContain('Not answered yet.')
  })
})
