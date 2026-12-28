// The calculations a sprint draws (docs/sprints.md). A skill is one formula
// used once, with figures that come out clean enough to do in the reader's
// head: the answer is picked first and the givens are worked back from it. A
// sprint is a set of them that belong together, on one learning objective of
// the exam or on what the exam expects a reader to know already.
// `sprintSkills.test.ts` holds every skill to its formula, to the concept page
// it is drawn from and to at least 30 different sets of figures.
//
// In a label or a value, `*x*` is a letter set in italics and `^{2x}` is set
// raised.

import { EXAM_FM_SETS } from '@/data/sprints/examFM'
import { EXAM_P_SETS } from '@/data/sprints/examP'
import type { Rng } from '@/lib/distributionMath'

export interface Calculation {
  /** What is given, as label and value. */
  givens: [label: string, value: string][]
  ask: string
  answer: number
  /** The unit printed after the answer, so the reader never types it. */
  unit?: string
  /** The one line that gives the answer, without it. */
  working: string
  /** The formula in LaTeX, as the concept page prints it. */
  formula: string
  /** What its letters are, where what is given doesn't already say. */
  where?: string
}

export interface SprintSkill {
  /** Kept in the reader's record: never change or reuse one. */
  id: string
  /** What the reader sees it called. */
  name: string
  /** The concept page it is drawn from; null for arithmetic, which has none. */
  concept: string | null
  draw: (rng: Rng) => Calculation
}

export interface SprintSet {
  /** In the address, and in the reader's record for its best: never change or reuse one. */
  id: string
  title: string
  /** The syllabus page's learning objective, as it is headed there; null for what comes before them. */
  objective: string | null
  skills: readonly SprintSkill[]
}

/** The sprint on every formula of the exam's own objectives. */
export const MIXED_SET = 'mixed'

function withMixed(sets: readonly SprintSet[]): readonly SprintSet[] {
  const own = sets.filter(s => s.objective !== null).flatMap(s => s.skills)
  return [...sets, { id: MIXED_SET, title: 'Mixed', objective: null, skills: own }]
}

/** By progress key, in the order the screen lists them. `SPRINT_EXAMS` (lib/sprintStore.ts) names the same exams. */
export const SPRINT_SETS: Record<string, readonly SprintSet[]> = {
  P: withMixed(EXAM_P_SETS),
  FM: withMixed(EXAM_FM_SETS),
}

/** The set an address names, or the mixed one. */
export function sprintSet(exam: string, id: string | null): SprintSet | undefined {
  const sets = SPRINT_SETS[exam]
  return sets?.find(s => s.id === id) ?? sets?.find(s => s.id === MIXED_SET)
}

/** The formulas a skill can ask for. One that asks for two decides between them on a half. */
export function skillFormulas(skill: SprintSkill): string[] {
  return [...new Set([0, 0.999].map(r => skill.draw(() => r).formula))]
}
