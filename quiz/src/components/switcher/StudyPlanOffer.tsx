// What Pro's study plan does, over the cover of an exam just added
// (ExamAddedCover.tsx), for a reader without Pro who pressed Generate study
// plan. It draws the plan they would get, the way it draws itself once
// generated (PlanHeatmap.tsx), then three facts about it, the price and the way
// to get it. Nothing is saved. Closing it leaves the cover as it was.

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { GetProFoot } from '@/components/GetProFoot'
import { ProBadge } from '@/components/ProBadge'
import { PlanGrid, PlanSweepStatus } from '@/components/switcher/PlanHeatmap'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { useExamProgress } from '@/contexts/examProgress'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useLearningPath } from '@/hooks/useLearningPath'
import { usePlanSweep } from '@/hooks/usePlanSweep'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { askableSyllabus } from '@/lib/bankConcepts'
import { readTodayLevelUps } from '@/lib/dailyProgressStore'
import { examAccentStyle } from '@/lib/examColors'
import { defaultReadyPreset } from '@/lib/planSetup'
import { applyPreset, generateStudyPlan, loadStudyPlanConfig, restartPlanLine, todayISO, type StudyPlan } from '@/lib/studyPlan'
import { upgradeExam, upgradeHeadline } from '@/lib/upgradeExam'
import { wikiExamIdToProgressKey, type WikiExamSyllabus } from '@/lib/wikiParser'
import unaskable from 'virtual:unaskable-concepts'

// Each is a thing the plan does today (pages/Upgrade.tsx, BENEFITS).
const FACTS = [
  'It is rebuilt every morning, so a missed day moves into the days left.',
  'Go in syllabus order, or start with the topics worth the most marks.',
  'Listen to each day’s concepts as one short podcast episode.',
]

/**
 * The plan Generate study plan would build on the answers its two questions
 * open on: the usual ready date before the exam, and the order already chosen.
 * Built once for a date, and never kept: the reader hasn't answered them.
 */
function usePlanPreview(syllabus: WikiExamSyllabus | null, examKey: string, examDate: string | null): StudyPlan | null {
  const { records, loading } = useConceptMastery()
  const [saved] = useState(() => loadStudyPlanConfig(examKey))
  const learning = useLearningPath(syllabus?.examId ?? null, saved.targetStrengthLevel === 'strong_path')
  const [plan, setPlan] = useState<StudyPlan | null>(null)
  const builtFor = useRef<string | null>(null)
  useEffect(() => {
    const key = examDate ?? 'undated'
    if (!syllabus || loading || learning.loading || builtFor.current === key) return
    builtFor.current = key
    const today = todayISO()
    const preset = examDate ? defaultReadyPreset(examDate, today) : null
    const config = restartPlanLine({
      ...saved,
      targetReadyDate: examDate && preset ? applyPreset(examDate, preset) : null,
      planStartDate: today,
    }, examDate, today)
    setPlan(generateStudyPlan({
      examId: examKey,
      syllabus: askableSyllabus(syllabus, unaskable),
      masteryRecords: records,
      config,
      examDate,
      path: learning.path,
      todaysLevelUps: readTodayLevelUps().map(lu => lu.conceptSlug),
    }))
  }, [syllabus, examKey, examDate, saved, records, loading, learning.loading, learning.path])
  return plan
}

/** The plan drawing itself: a picture, whose days are Pro's to open. */
function PlanPreview({ plan, examDate }: { plan: StudyPlan; examDate: string | null }) {
  const sweep = usePlanSweep(plan, examDate)
  return (
    <>
      <PlanSweepStatus sweep={sweep} />
      <PlanGrid sweep={sweep} />
    </>
  )
}

export function StudyPlanOffer({ examKey, onClose, onSignIn }: {
  examKey: string
  onClose: () => void
  onSignIn: () => void
}) {
  const titleId = useId()
  const { syllabi } = useWikiSyllabus()
  const { targetDates } = useExamProgress()
  const targetDate = targetDates[examKey] ?? null
  const syllabus = syllabi.find(s => wikiExamIdToProgressKey(s.examId) === examKey) ?? null
  const plan = usePlanPreview(syllabus, examKey, targetDate)
  const exam = useMemo(
    () => upgradeExam(syllabus, targetDate, new Date()),
    [syllabus, targetDate],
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
        {/* Its room is kept while the plan is built, so the facts under it don't move. */}
        <div className="flex min-h-[224px] flex-col gap-3" data-testid="plan-preview">
          {plan && <PlanPreview key={plan.examDate ?? 'undated'} plan={plan} examDate={targetDate} />}
        </div>
        <ul className="grid gap-3 text-[15px] leading-snug">
          {FACTS.map(fact => (
            <li key={fact} className="flex items-start gap-3">
              <CheckMark className="mt-px h-[18px] w-[18px] shrink-0" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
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
