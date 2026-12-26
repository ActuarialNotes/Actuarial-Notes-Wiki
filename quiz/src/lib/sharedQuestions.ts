// One exam's question served to a second exam (content plan §1.1a, D54). Two
// exams can share a concept while only one has questions on it. The reviewed
// list, scripts/shared_questions.json, names each question a second exam may
// use, the objective it serves there and which of its concepts it tests there.
//
// Each becomes a copy in the second exam's bank, under an id of its own, so
// everything that reads a bank by its exam (the draw, levels, pace, results)
// needs no second rule. Everything that looks across exams leaves the copies
// out: they are the same question twice.

import type { Question } from './parser'

export interface SharedEntry {
  objective: string
  concepts: readonly string[]
}

/** The second exam's bank label → question id → what it serves there. */
export type SharedList = Readonly<Record<string, Readonly<Record<string, SharedEntry>>>>

const MARK = '@'

/** The id of a question's copy in another exam's bank: `cas5-2019s-q3@exam-6u`. */
export function sharedId(id: string, exam: string): string {
  return `${id}${MARK}${exam.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
}

/** The question a copy was made from; any other id is its own. */
export function sourceQuestionId(id: string): string {
  return id.split(MARK)[0]
}

/** The copies the list asks for. A question off its syllabus, with no answer yet or not in the bank gives none. */
export function sharedCopies(questions: readonly Question[], list: SharedList): Question[] {
  const byId = new Map(questions.map(q => [q.id, q]))
  const out: Question[] = []
  for (const [exam, entries] of Object.entries(list)) {
    for (const [id, entry] of Object.entries(entries)) {
      const q = byId.get(id)
      if (!q || q.off_syllabus || q.no_solution || q.exam === exam) continue
      out.push({
        ...q,
        id: sharedId(id, exam),
        exam,
        topic: entry.concepts[0] ?? q.topic,
        learning_objective: entry.objective,
        wiki_link: entry.concepts.map(c => `Concepts/${c.replace(/ /g, '+')}`),
        // Its date is a sitting of its own exam's paper, never of this one's.
        originally_exam: q.originally_exam?.trim() || q.exam,
        shared_from: q.exam,
      })
    }
  }
  return out
}
