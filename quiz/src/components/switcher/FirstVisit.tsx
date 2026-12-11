// What a reader with no exams sees on Today and Practice: one line saying what
// the app is, one real question to try, and Add an exam. Kept to that on purpose:
// a first page with paragraphs of copy was too much (app-copy decisions log).
//
// It goes away once an exam is added: the page then draws that exam's own cards.
// The sample question opens on its own page (/wiki/question/<id>), answered in
// place with its worked solution: no setup screen and no quiz, though the answer
// counts toward the concept's level like any other (WikiQuestion.tsx).

import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { AddExamPanel } from './ExamScope'

/** SOA Exam P sample question 8: easy, fact checked against the SOA's file. */
export const FIRST_VISIT_QUESTION = 'p-008'

export function FirstVisit({ testId }: { testId: string }) {
  return (
    <div className="flex flex-col gap-5" data-testid="first-visit">
      <section aria-labelledby="first-visit-title" className="px-1">
        <h2 id="first-visit-title" className="text-[22px] font-bold leading-tight tracking-tight">
          Study guides and practice questions for actuarial exams
        </h2>
      </section>
      <ListPanel>
        <ListRow
          to={`/wiki/question/${FIRST_VISIT_QUESTION}`}
          data-testid="first-visit-question"
          title="Try a question"
          subtitle="Exam P, SOA sample question 8"
        />
      </ListPanel>
      <AddExamPanel testId={testId} />
    </div>
  )
}
