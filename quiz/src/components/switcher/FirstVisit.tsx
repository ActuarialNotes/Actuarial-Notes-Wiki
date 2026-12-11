// What a reader with no exams sees above Add an exam on Today and Practice: what
// the app is, what is free, and one real question to try before adding anything.
// A first visit used to show the Add an exam row alone on an empty screen, which
// said nothing about what the app is or costs.
//
// It goes away once an exam is added: the page then draws that exam's own cards.
// The sample question opens on its own page (/wiki/question/<id>), answered in
// place with its worked solution: no setup screen and no quiz, though the answer
// counts toward the concept's level like any other (WikiQuestion.tsx).

import { Link } from 'react-router-dom'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { upgradePath } from '@/lib/upgradeBenefits'
import { AddExamPanel } from './ExamScope'

/** SOA Exam P sample question 8: easy, fact checked against the SOA's file. */
export const FIRST_VISIT_QUESTION = 'p-008'

export function FirstVisit({ testId }: { testId: string }) {
  return (
    <div className="flex flex-col gap-5" data-testid="first-visit">
      <section aria-labelledby="first-visit-title" className="flex flex-col gap-2 px-1">
        <h2 id="first-visit-title" className="text-[22px] font-bold leading-tight tracking-tight">
          Study guides and practice questions for actuarial exams
        </h2>
        <p className="text-[17px] leading-normal">
          Each exam's syllabus, a page on every concept, and the SOA's and CAS's own questions
          with worked solutions. Every page and question shows whether it has been fact checked,
          and against what.
        </p>
        <p className="text-[17px] leading-normal">
          Free to use, without an account. <Link to={upgradePath('plan')} className="font-semibold underline underline-offset-2">Pro</Link> adds
          a study plan paced to your exam date.
        </p>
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
