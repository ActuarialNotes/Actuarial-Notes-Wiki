// The order the study plan works through a syllabus.
//
// This module answers one question — *in what order should concepts be
// introduced?* — and nothing else. `studyPlan.ts` still owns the state ladder
// (forgotten before level1 before level2 before new), the spacing gaps and the
// daily load; it asks here only how to break ties *within* a state.
//
// The three strategies:
//
//   strong_all  — syllabus order. The exam page lists its concepts in the order
//                 the syllabus teaches them ("Ratemaking, Exposure Base, Line of
//                 Business, …"), so following that order means never meeting a
//                 concept before the one it is defined in terms of. This is the
//                 identity ordering: `allConcepts` is already built by walking
//                 the syllabus top to bottom.
//
//   strong_key  — heaviest topic first. Concepts are ordered by the weight of
//                 the topic that owns them, so the parts of the syllabus worth
//                 the most on the exam are introduced first. Within a weight,
//                 syllabus order still holds.
//
//   strong_path — the knowledge graph's Recommended path (lib/learningPath.ts):
//                 no concept before a linked one the syllabus lists earlier,
//                 and of those free to go next, the one that is quick to learn
//                 and that many pages rely on. Worked out from the concepts
//                 still to learn, as the map does it.
//
// No strategy is alphabetical, which is what the plan used to fall back to
// once state was tied — and with a fresh account *everything* is tied at New, so
// a new learner's first week was whatever the syllabus happened to name starting
// with "A".

import type { TargetStrengthLevel } from '@/lib/studyPlan'
import { pathOrder, type LearningPath } from '@/lib/learningPath'
import { ORDER_ABOUT } from '@/lib/learningOrder'

/** Each strategy as the app names it. */
export const STRATEGY_LABEL: Record<TargetStrengthLevel, string> = {
  strong_path: ORDER_ABOUT.torque.label,
  strong_all: 'Syllabus order',
  strong_key: 'Heaviest topics first',
}

/** The shape `studyPlan.ts` orders — a syllabus concept with its topic weight. */
export interface OrderableConcept {
  /** Display name, as the syllabus links it. */
  name: string
  /** Parsed weight of the topic that owns it. */
  numericWeight?: number
}

export interface OrderOptions {
  strategy: TargetStrengthLevel
  /** The exam's path, for `strong_path`; without one that strategy is syllabus order. */
  path?: LearningPath | null
  /** Whether a concept (by page name) is still to learn, for `strong_path`. */
  toLearn?: (name: string) => boolean
}

/**
 * Order a syllabus's concepts for introduction. Returns the same objects, so a
 * caller can build a rank map by identity. Every input concept comes back
 * exactly once under every strategy; on the path, one the map doesn't order (it is
 * learned, or has no page) comes after the rest, in syllabus order.
 */
export function orderConceptsForPlan<T extends OrderableConcept>(
  concepts: T[],
  { strategy, path, toLearn = () => true }: OrderOptions,
): T[] {
  if (strategy === 'strong_path' && path) {
    const rank = new Map(pathOrder(path, toLearn).map((name, i) => [name.toLowerCase(), i]))
    const at = (c: T) => rank.get(c.name.toLowerCase()) ?? rank.size
    return [...concepts].sort((a, b) => at(a) - at(b))
  }
  if (strategy !== 'strong_key') return [...concepts]
  // Array.sort is stable, so concepts of equal weight stay in syllabus order.
  return [...concepts].sort((a, b) => (b.numericWeight ?? 0) - (a.numericWeight ?? 0))
}
