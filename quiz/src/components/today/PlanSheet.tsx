// "Your plan" (docs/study-plan-generation.md, "Changing the plan"): every
// setting a paid plan is built from, each on its row, opened from Today's
// Edit plan. The exam date, ready date and order open the plan's own setup at
// that step; Study vacation opens its sheet; Refresh builds today's plan again
// from the reader's levels as they are now, with the same settings.

import { useId, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Row } from '@/components/you/rows'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { CheckMark } from '@/components/CheckMark'
import { RestAdvice } from '@/components/today/RestAdvice'
import type { StudyPlanConfig } from '@/lib/studyPlan'
import { nextVacationDay, vacationSummary, vacationTester } from '@/lib/studyVacation'
import { cn } from '@/lib/utils'

/** How long a run of study days goes before the sheet suggests a day off. */
export const REST_NUDGE_DAYS = 14

function shortDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
}

export function PlanSheet({
  examLabel,
  config,
  examDate,
  today,
  onExamDate,
  onReadyDate,
  onOrder,
  onVacation,
  onRefresh,
  onClose,
}: {
  examLabel: string
  config: StudyPlanConfig
  examDate: string | null
  today: string
  onExamDate: () => void
  onReadyDate: () => void
  onOrder: () => void
  onVacation: () => void
  /** Build today's plan again from the reader's levels now, settings unchanged. */
  onRefresh: () => void
  onClose: () => void
}) {
  const titleId = useId()
  const [refreshed, setRefreshed] = useState(false)
  const vacation = vacationSummary(config, today)
  // Two weeks of study with no day off: the sheet says so, under the row.
  const restless = examDate !== null && examDate > today &&
    nextVacationDay(vacationTester(config), today, REST_NUDGE_DAYS) === null

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex flex-col gap-1">
        <PopupTitle id={titleId}>Your plan</PopupTitle>
        <p className="text-[15px]">{examLabel}</p>
      </div>

      <div className={cn(OUTLINE_TILE, 'flex flex-col divide-y divide-border px-4')}>
        <Row label="Exam date" value={examDate ? shortDate(examDate) : 'Not set'} onClick={onExamDate} testId="plan-exam-date" />
        <Row
          label="Ready by"
          value={config.targetReadyDate ? shortDate(config.targetReadyDate) : 'Exam date'}
          onClick={onReadyDate}
          testId="plan-ready-date"
        />
        <Row
          label="Order"
          value={config.targetStrengthLevel === 'strong_key' ? 'Heaviest topics first' : 'Syllabus order'}
          onClick={onOrder}
          testId="plan-order"
        />
        <Row label="Study vacation" value={vacation ?? 'None'} onClick={onVacation} testId="plan-vacation" />
      </div>

      {restless && (
        <p className="text-[15px] leading-snug" data-testid="plan-rest-nudge">
          Your plan has no day off in the next two weeks. A day off a week keeps a long plan going.
        </p>
      )}

      <div className="flex flex-col gap-2">
        <Button
          variant="edge"
          className="w-full gap-2"
          data-testid="plan-refresh"
          onClick={() => { onRefresh(); setRefreshed(true) }}
        >
          {refreshed
            ? <CheckMark className="h-5 w-5 text-foreground" />
            : <RefreshCw className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />}
          {refreshed ? 'Plan refreshed' : 'Refresh plan'}
        </Button>
        <p className="text-[13px] leading-snug" aria-live="polite">
          {refreshed
            ? "Today's plan is built again from your levels as they are now."
            : 'Builds the plan again from your levels now, with the same settings.'}
        </p>
      </div>

      <RestAdvice />

      <Button size="main" className="w-full" onClick={onClose}>
        Done
      </Button>
    </Popup>
  )
}
