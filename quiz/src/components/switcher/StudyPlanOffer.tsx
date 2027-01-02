// What Pro's study plan does, over the cover of an exam just added
// (ExamAddedCover.tsx), for a reader without Pro who pressed Generate study
// plan. It sells the plan alone: three facts about it, the plan drawn for
// this exam, the price and the way to get it. Closing it leaves the cover as it was.

import { useId, useMemo } from 'react'
import { X } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { GetProFoot } from '@/components/GetProFoot'
import { ProBadge } from '@/components/ProBadge'
import { StudyPlanArt } from '@/components/ProBenefitArt'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { useExamProgress } from '@/contexts/examProgress'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { examAccentStyle } from '@/lib/examColors'
import { upgradeExam, upgradeHeadline } from '@/lib/upgradeExam'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'

// Each is a thing the plan does today (pages/Upgrade.tsx, BENEFITS).
const FACTS = [
  'It is rebuilt every morning, so a missed day moves into the days left.',
  'Go in syllabus order, or start with the topics worth the most marks.',
  'Listen to each day’s concepts as one short podcast episode.',
]

export function StudyPlanOffer({ examKey, onClose, onSignIn }: {
  examKey: string
  onClose: () => void
  onSignIn: () => void
}) {
  const titleId = useId()
  const { syllabi } = useWikiSyllabus()
  const { targetDates } = useExamProgress()
  const targetDate = targetDates[examKey]
  const exam = useMemo(
    () => upgradeExam(syllabi.find(s => wikiExamIdToProgressKey(s.examId) === examKey), targetDate, new Date()),
    [syllabi, examKey, targetDate],
  )
  const headline = upgradeHeadline('plan', exam)

  return (
    // Over the cover, which is a ceremony (style guide §8.2).
    <Popup onClose={onClose} labelledBy={titleId} layer="z-[130]">
      <div className="flex flex-col gap-[18px]" style={examAccentStyle(examKey)} data-testid="study-plan-offer">
        <div className="flex flex-col gap-2">
          <div className="flex items-center">
            <ProBadge size="md" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="-my-1 -mr-2 ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
          <PopupTitle id={titleId} className="text-balance">{headline.before}{headline.exam}{headline.after}</PopupTitle>
          <p className="text-[17px] leading-normal">{headline.lead}</p>
        </div>
        <ul className="grid gap-3 text-[15px] leading-snug">
          {FACTS.map(fact => (
            <li key={fact} className="flex items-start gap-3">
              <CheckMark className="mt-px h-[18px] w-[18px] shrink-0" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
        <StudyPlanArt concepts={exam?.concepts} daysLeft={exam?.daysLeft} />
        <PopupFoot className="border-t border-border">
          <p className="flex items-baseline justify-center gap-1.5">
            <span className="text-title font-bold leading-none">$10</span>
            <span className="text-[15px] font-medium">a month</span>
          </p>
          <GetProFoot onSignIn={onSignIn} />
        </PopupFoot>
      </div>
    </Popup>
  )
}
