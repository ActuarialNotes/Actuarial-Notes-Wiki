// The knowledge graph's Recommended path, for the study plan
// (docs/knowledge-graph.md §2b, docs/study-plan-generation.md Step 2).
//
// The map orders an exam's concepts with `learningOrder` over the vault's links,
// which are hundreds of kilobytes. The plan needs only what that order is worked
// out from, so the build writes it per exam (`virtual:learning-paths`, by
// `learningPathBuild.ts`) and the same `learningOrder` runs here on the reader's
// own levels. A plan on this order introduces concepts as the map numbers them.
// Pure and tested; imports are relative, for the build's half.

import type { MasteryState } from './mastery'
import { learningOrder } from './learningOrder'

/** What one syllabus's order is worked out from. */
export interface LearningPath {
  /** The concepts on the map, in syllabus order. */
  names: string[]
  /** Each one's place by torque among them, higher is sooner; equal scores share a place. */
  score: number[]
  /** For each, the linked concepts the syllabus lists earlier, as places in `names`. */
  before: number[][]
}

/** By syllabus (wiki exam id). An exam with no linked concept pages has none. */
export type LearningPaths = Record<string, LearningPath>

/** The concepts still to learn, in the order the map gives them. `toLearn` takes a concept's page name. */
export function pathOrder(path: LearningPath, toLearn: (name: string) => boolean): string[] {
  const all = path.names.map((_, i) => i)
  return learningOrder({
    set: all,
    toLearn: i => toLearn(path.names[i]),
    adj: path.before,
    pos: all,
    scores: path.score,
  }).map(i => path.names[i])
}

/**
 * The first concepts a plan on this path introduces, for the picture over "How
 * do you want to study?": forgotten ones before new ones, as the plan sorts
 * them, and only the ones it can book (`stateOf` gives null for the rest).
 */
export function firstStops(
  path: LearningPath,
  stateOf: (name: string) => MasteryState | null,
  count: number,
): string[] {
  const order = pathOrder(path, name => {
    const state = stateOf(name)
    return state === null || state === 'new' || state === 'forgotten'
  })
  return [
    ...order.filter(n => stateOf(n) === 'forgotten'),
    ...order.filter(n => stateOf(n) === 'new'),
  ].slice(0, count)
}
