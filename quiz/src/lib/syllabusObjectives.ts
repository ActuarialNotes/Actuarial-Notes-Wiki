// A syllabus's learning objectives with the reader's standing on each: the
// percentage, and every concept's level in the order the syllabus names them.
// Today's Syllabus panel and the exam page both draw these, from this one
// function, so the two can't print different figures (docs/redesign-spec.md §4.4).

import { buildMasteryLookup, resolveConceptState } from './conceptMatch'
import type { ConceptMasteryRecord, MasteryState } from './mastery'
import type { ExamReadinessAssessment } from './readiness'
import type { WikiExamSyllabus } from './wikiParser'

export interface SyllabusObjective {
  name: string
  /** "23–30%", as the syllabus prints it; null when it prints none. */
  weight: string | null
  pct: number
  /** The objective's concepts, in syllabus order, and each one's level. */
  names: string[]
  states: MasteryState[]
  /** Indexes of the concepts in today's session. */
  today: Set<number>
}

/** One entry per objective of the syllabus, in its order, including one with no concepts. */
export function syllabusObjectives(
  syllabus: WikiExamSyllabus,
  readiness: Pick<ExamReadinessAssessment, 'sections'>,
  examRecords: readonly ConceptMasteryRecord[],
  todayKeys: ReadonlySet<string>,
  now: Date,
): SyllabusObjective[] {
  const lookup = buildMasteryLookup(examRecords as ConceptMasteryRecord[])
  return syllabus.topics.map(topic => {
    const today = new Set<number>()
    const states = topic.concepts.map((c, i) => {
      if (todayKeys.has(c.name.toLowerCase())) today.add(i)
      return resolveConceptState(lookup, c, now)
    })
    const section = readiness.sections.find(s => s.name === topic.name)
    return {
      name: topic.name,
      weight: topic.weight ? topic.weight.replace(/\s*-\s*/, '–') : null,
      pct: section ? Math.round(section.readinessPct) : 0,
      names: topic.concepts.map(c => c.name),
      states,
      today,
    }
  })
}

/**
 * Today's study plan's share of the syllabus bar, in points of the syllabus
 * percentage: what the plan's concepts already moved today (`done`) and what
 * the rest would add by stepping up one level each (`left`). One step of one
 * concept is a third of its share of its objective, at the objective's weight,
 * exactly as `computeReadiness` counts it, so the bar's plan segment adds up to
 * the figure the percentage moves by.
 */
export interface PlanShare {
  done: number
  left: number
}

export function planShare(
  syllabus: WikiExamSyllabus,
  readiness: Pick<ExamReadinessAssessment, 'sections'>,
  examRecords: readonly ConceptMasteryRecord[],
  items: readonly { key: string; achieved: boolean }[],
  now: Date,
): PlanShare | null {
  if (items.length === 0) return null
  const achieved = new Map(items.map(i => [i.key.toLowerCase(), i.achieved]))
  const totalWeight = readiness.sections.reduce((sum, s) => sum + s.weight, 0)
  if (!(totalWeight > 0)) return null
  const lookup = buildMasteryLookup(examRecords as ConceptMasteryRecord[])
  let done = 0
  let left = 0
  for (const topic of syllabus.topics) {
    const section = readiness.sections.find(s => s.name === topic.name)
    if (!section || section.total === 0) continue
    const step = (100 * section.weight) / (totalWeight * section.total * 3)
    for (const c of topic.concepts) {
      const got = achieved.get(c.name.toLowerCase())
      if (got === undefined) continue
      const state = resolveConceptState(lookup, c, now)
      if (got) {
        if (state !== 'new' && state !== 'forgotten') done += step
      } else if (state !== 'level3') {
        left += step
      }
    }
  }
  return done + left > 0 ? { done, left } : null
}

/** The closed panel's one line: where today's session is on the syllabus. */
export function syllabusSummary(objectives: readonly Pick<SyllabusObjective, 'name' | 'today'>[]): string {
  const withToday = objectives.filter(o => o.today.size > 0)
  if (withToday.length === 0) {
    return objectives.length === 1 ? '1 learning objective' : `${objectives.length} learning objectives`
  }
  const count = withToday.reduce((n, o) => n + o.today.size, 0)
  const names = withToday.length <= 2
    ? withToday.map(o => o.name).join(' and ')
    : `${withToday[0].name} and ${withToday.length - 1} more`
  return `Today: ${count === 1 ? '1 concept' : `${count} concepts`} in ${names}`
}
