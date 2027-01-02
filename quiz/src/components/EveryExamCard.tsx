// Upgrade's card under the prices: one plan covers every exam (docs/pro-plans.md). The
// logos are the ladder's exams, with a count of the others that can be studied
// from today (modules and fellowship exams), read off the vault.

import { useMemo } from 'react'
import { ExamLogo } from '@/components/ExamLogo'
import { OutlineCard } from '@/components/ui/OutlineCard'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { compareExams, isLadderExam } from '@/lib/examColors'
import { isExamInDevelopment } from '@/lib/examStatus'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'

/** `examLabel` is the exam in focus ("Exam P"), when there is one. */
export function EveryExamCard({ examLabel }: { examLabel?: string }) {
  const { syllabi } = useWikiSyllabus()
  const keys = useMemo(() => [...new Set(
    syllabi
      .filter(s => !isExamInDevelopment(wikiExamIdToProgressKey(s.examId), s.examId))
      .map(s => wikiExamIdToProgressKey(s.examId)),
  )].sort(compareExams), [syllabi])

  const core = keys.filter(isLadderExam)

  return (
    <OutlineCard className="flex flex-col gap-4" data-testid="upgrade-every-exam">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-title font-bold">Every Exam, One Price</h2>
        <p className="text-[17px] leading-normal">
          Pro covers every exam on Actuarial Notes. When you pass {examLabel ?? 'one'}, you can go straight on to the next.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {core.map(key => <ExamLogo key={key} examKey={key} size="md" />)}
        {keys.length > core.length && <span className="pl-1 text-[15px] font-semibold">and {keys.length - core.length} more</span>}
      </div>
    </OutlineCard>
  )
}
