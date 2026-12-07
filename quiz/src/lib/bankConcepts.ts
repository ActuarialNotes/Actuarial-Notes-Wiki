// Which syllabus concepts an exam's bank can ask (docs/study-plan-exam5-journey.md §4.2).
//
// The study plan books a concept for a quiz, so a concept no served question is
// tagged with can never be done: Exam 5's plan booked *Insurer* as its one new
// concept every day for 80 days, holding back the rest of the syllabus. The free
// session already draws only from what the bank can ask; this is the same rule
// for the plan, worked out at build time (`virtual:unaskable-concepts`) so the
// plan doesn't wait for the question bank's chunk.
//
// The table is built by `bankConceptsBuild.ts`; this half has no imports, so
// the plan carries none of the question parser into the first page.
import type { WikiExamSyllabus } from './wikiParser'

/** Per syllabus (wiki exam id): the lower-cased names of its concepts no served question asks. */
export type UnaskableConcepts = Record<string, string[]>

/**
 * The syllabus the study plan books from: the concepts its bank can ask. A
 * syllabus the table doesn't name comes back as it is.
 */
export function askableSyllabus(syllabus: WikiExamSyllabus, unaskable: UnaskableConcepts): WikiExamSyllabus {
  const missing = unaskable[syllabus.examId]
  if (!missing?.length) return syllabus
  const drop = new Set(missing)
  return {
    ...syllabus,
    topics: syllabus.topics.map(t => ({ ...t, concepts: t.concepts.filter(c => !drop.has(c.name.toLowerCase())) })),
  }
}
