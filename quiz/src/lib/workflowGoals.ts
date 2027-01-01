/**
 * **What a file can work out** (docs/workflows.md, "Starting a workflow"): a
 * goal the reader chooses by the answer it gives ("Ultimate claims"), which
 * adds their file and every calculation behind that answer, each filled in
 * from the ones above it by `autoFill`, as it is when added by hand.
 *
 * A goal is offered only when its first calculation takes the file as it was
 * read (`guessMapping`). Pure and tested.
 */

import { toolById, type ToolSpec } from './tools'
import { guessMapping, triangleShaped, type CsvTable } from './workflowCsv'
import { CSV_DATA, addStep, kindOfTool, type Workflow, type WorkflowResolver } from './workflow'

export interface Goal {
  id: string
  /** The answer it gives. */
  title: string
  /** Its calculations in order, one list for each kind of file it can start from. */
  ways: { from: 'triangle' | 'table'; tools: readonly string[] }[]
}

export const GOALS: readonly Goal[] = [
  {
    id: 'ultimate',
    title: 'Ultimate claims',
    ways: [
      { from: 'triangle', tools: ['reserving.age_to_age_factors', 'reserving.development_to_ultimate', 'reserving.chain_ladder'] },
      { from: 'table', tools: ['reserving.chain_ladder'] },
    ],
  },
  { id: 'development', title: 'Development factors', ways: [{ from: 'triangle', tools: ['reserving.age_to_age_factors'] }] },
  { id: 'trend', title: 'Annual trend', ways: [{ from: 'table', tools: ['ratemaking.trend_fit'] }] },
]

export interface GoalOffer { goal: Goal; tools: ToolSpec[] }

/** The goals a file can start, with the calculations each adds. */
export function goalsFor(table: CsvTable): GoalOffer[] {
  const from = triangleShaped(table) ? 'triangle' : 'table'
  return GOALS.flatMap(goal => {
    const way = goal.ways.find(w => w.from === from)
    const tools = (way?.tools ?? []).map(id => toolById(id)!)
    return tools.length && Object.keys(guessMapping(table, tools[0])).length ? [{ goal, tools }] : []
  })
}

/** Add a file and every calculation in turn, each after the last and filled in from those above it. Answers the ids, the file's first. */
export function addGoal(wf: Workflow, table: CsvTable, tools: readonly ToolSpec[], now: number, resolve?: WorkflowResolver): { workflow: Workflow; ids: string[] } {
  let { workflow, id } = addStep(wf, { kind: 'data', ref: CSV_DATA, csv: table }, now, null, resolve)
  const ids = [id]
  for (const tool of tools) {
    ;({ workflow, id } = addStep(workflow, { kind: kindOfTool(tool), ref: tool.id }, now, id, resolve))
    ids.push(id)
  }
  return { workflow, ids }
}
