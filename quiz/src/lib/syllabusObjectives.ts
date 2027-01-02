// A syllabus's learning objectives with the reader's standing on each: the
// percentage, and every concept's level in the order the syllabus names them.
// Today's Syllabus panel and the exam page both draw these, from this one
// function, so the two can't print different figures (docs/redesign-spec.md §4.4).

import { buildMasteryLookup, lookupConceptRecord, resolveConceptState } from './conceptMatch'
import { towardNextLevel, type ConceptMasteryRecord, type MasteryState } from './mastery'
import type { ExamReadinessAssessment } from './readiness'
import { localDayKey } from './streak'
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

/** A concept a right answer moved today: its level now, and how far it is toward the next. */
export interface MovedConcept {
  name: string
  state: MasteryState
  /** 0 to 1 (`towardNextLevel`). */
  toward: number
}

/**
 * The exam's concepts that levelled up today or earned points toward their
 * next level, in the order they were last answered: in today's plan or not,
 * and on the syllabus page or not. An exam's questions credit concepts its page
 * doesn't name (Loan Amortization on Exam FM), and those level up too. A
 * Level 3 concept answered right again has nothing left to earn, so it is here
 * only on the day it got there.
 */
export function conceptsMovedToday(
  syllabus: WikiExamSyllabus,
  examRecords: readonly ConceptMasteryRecord[],
  today: string,
): MovedConcept[] {
  const lookup = buildMasteryLookup(examRecords as ConceptMasteryRecord[])
  const isToday = (iso: string | null | undefined) => !!iso && localDayKey(new Date(iso)) === today
  const moved: (MovedConcept & { at: number })[] = []
  const add = (name: string, record: ConceptMasteryRecord) => {
    if (!record.last_correct_at || !isToday(record.last_correct_at)) return
    const toward = towardNextLevel(record)
    // A record from before `level_up_at` was kept: its last right answer stands in (lib/mastery.ts).
    const levelled = isToday(record.level_up_at ?? record.last_correct_at)
    if (!levelled && toward === 0) return
    moved.push({ name, state: record.state, toward, at: Date.parse(record.last_correct_at) })
  }
  // The syllabus's own concepts first, under the names it gives them; each
  // record once, though two names can point at it.
  const seen = new Set<ConceptMasteryRecord>()
  for (const topic of syllabus.topics) {
    for (const c of topic.concepts) {
      const record = lookupConceptRecord(lookup, c)
      if (!record || seen.has(record)) continue
      seen.add(record)
      add(c.name, record)
    }
  }
  const rest = [...lookup.values()].filter(r => !seen.has(r))
  // One quiz stamps its answers with one time: by name, so they keep their places.
  rest.sort((a, b) => a.concept_slug.localeCompare(b.concept_slug))
  for (const record of rest) add(record.concept_slug, record)
  return moved.sort((a, b) => a.at - b.at).map(({ name, state, toward }) => ({ name, state, toward }))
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
