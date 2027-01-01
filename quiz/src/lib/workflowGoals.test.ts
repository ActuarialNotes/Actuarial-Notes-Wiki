import { describe, expect, it } from 'vitest'
import { evaluateWorkflow, headline, newWorkflow, restsOnDefault, stepName, stillToDo, updateStep, uses } from './workflow'
import { addGoal, goalsFor } from './workflowGoals'
import { parseCsv, type CsvTable } from './workflowCsv'
import { answer, interpret } from './workflowRead'
import { describeWorkflow } from './workflowBrief'

const read = (text: string, name = 'data.csv'): CsvTable => {
  const parsed = parseCsv(text, name)
  if (!parsed.ok) throw new Error(parsed.error)
  return interpret(parsed.table)
}
const CLEAN = 'Accident Year,12,24,36\n2021,300,550,1050\n2022,400,950,\n2023,550,,'
const LIST = 'Accident Year,Age,Paid\n2021,12,300\n2021,24,550\n2021,36,1050\n2022,12,400\n2022,24,950\n2023,12,550'

const build = (table: CsvTable, id = 'ultimate') => {
  const { goal: _goal, tools } = goalsFor(table).find(g => g.goal.id === id)!
  const { workflow, ids } = addGoal(newWorkflow('wf-1', 0), table, tools, 1)
  return { workflow, ids, runs: evaluateWorkflow(workflow) }
}

describe('what a file can work out', () => {
  it('offers a triangle its goals, and a table its own', () => {
    expect(goalsFor(read(CLEAN)).map(g => g.goal.title)).toEqual(['Ultimate claims', 'Development factors'])
    expect(goalsFor(read('Quarter,Index\n2022Q1,100\n2022Q2,102')).map(g => g.goal.title)).toEqual(['Annual trend'])
    expect(goalsFor(read('AY,Latest,CDF\n2021,1050,1\n2022,950,1.9')).map(g => g.goal.id)).toEqual(['ultimate'])
    expect(goalsFor(read('Name,Note\na,b\nc,d'))).toEqual([])
  })

  it.each([
    ['clean', CLEAN],
    ['with a title', `Auto liability\n${CLEAN}`],
    ['with a Total row', `${CLEAN}\nTotal,1250,1500,1050`],
    ['with “12 mo” headers', CLEAN.replace('12,24,36', '12 mo,24 mo,36 mo')],
    ['with “Dev 1” headers', CLEAN.replace('12,24,36', 'Dev 1,Dev 2,Dev 3')],
    ['as a list', LIST],
    ['each period by itself', 'Accident Year,12,24,36\n2021,300,250,500\n2022,400,550,\n2023,550,,'],
  ])('gives the same ultimate from a file %s', (_name, text) => {
    let table = answer(read(text), { claims: 'paid' })
    if (/Dev/.test(text)) table = answer(table, { period: 12 })
    if (/300,250/.test(text)) table = answer(table, { running: false })
    const { workflow, ids, runs } = build(table)
    expect(workflow.steps.map(stepName)).toEqual(['data.csv', 'Age-to-Age Factors', 'Development to Ultimate', 'Chain Ladder'])
    const [file, ata, dtu, cl] = ids
    expect(uses(workflow.steps[1])).toEqual([file])
    expect(uses(workflow.steps[2])).toEqual([ata])
    expect(uses(workflow.steps[3]).sort()).toEqual([ata, dtu].sort())
    expect((runs.get(ata)!.input!.triangle as { ages: number[] }).ages).toEqual([12, 24, 36])
    const text2 = JSON.stringify(headline(runs.get(cl)))
    expect(text2).toMatch(/5113\.63\d*|5,113\.64/)
    // The one answer about the file reaches the step with the choice.
    expect(runs.get(cl)!.input!.basis).toBe('paid')
    expect(runs.get(cl)!.piped).toContainEqual({ from: file, fields: ['basis'] })
    expect(stillToDo(workflow, runs).every(t => t.status === 'default')).toBe(true)
    expect(restsOnDefault(workflow, []).size).toBe(0)
  })

  it('follows a new answer, and keeps what the reader chose on the step', () => {
    const { workflow, ids } = build(answer(read(CLEAN), { claims: 'paid' }))
    const reported = updateStep(workflow, ids[0], { csv: answer(read(CLEAN), { claims: 'reported' }) }, 2)
    expect(evaluateWorkflow(reported).get(ids[3])!.input!.basis).toBe('reported')
    const neither = updateStep(workflow, ids[0], { csv: answer(read(CLEAN), { claims: 'other' }) }, 2)
    expect(evaluateWorkflow(neither).get(ids[3])!.linked).not.toHaveProperty('basis')
    const mine = updateStep(workflow, ids[3], { changed: { basis: 'reported' } }, 2)
    expect(evaluateWorkflow(mine).get(ids[3])!.input!.basis).toBe('reported')
  })

  it('says in the brief that the claims are the file’s', () => {
    const { workflow, runs } = build(answer(read(CLEAN), { claims: 'paid' }))
    const brief = describeWorkflow(workflow, runs)
    expect(brief).toContain('The claims are paid.')
    expect(brief).toMatch(/data\.csv.*Claims \(`basis`\)/)
  })
})
