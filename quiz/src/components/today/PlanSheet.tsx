// "Your plan" (docs/study-plan-generation.md, "Changing the plan"): every
// setting a paid plan is built from, each on its row, opened from Today's
// Edit plan. The exam date, ready date and order each open the step of Add an
// exam that asks it (PlanStepSheet below); Plan calendar shows every day of the
// plan and its concepts (PlanCalendarSheet); Study vacation opens its sheet; Refresh builds today's plan again
// from the reader's levels as they are now, with the same settings, and Today
// plays the plan forming in the sheet's place (PlanRefreshSheet below).

import { useId } from 'react'
import { CalendarDays, CalendarRange, Flag, ListOrdered, Palmtree, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { Row } from '@/components/you/rows'
import { ROW_CARD } from '@/components/ui/OutlineCard'
import { RowTile } from '@/components/ui/infoRows'
import { PlanForming } from '@/components/switcher/PlanForming'
import { ExamDateStep, ReadyDateStep, StrategyStep, type ExamChoice } from '@/components/switcher/AddExamFlow'
import { RestAdvice } from '@/components/today/RestAdvice'
import type { StudyPlan, StudyPlanConfig, TargetStrengthLevel } from '@/lib/studyPlan'
import { STRATEGY_LABEL } from '@/lib/studyPlanOrder'
import type { WikiEntryRef } from '@/lib/wikiRoutes'
import { nextVacationDay, vacationSummary, vacationTester } from '@/lib/studyVacation'

/** How long a run of study days goes before the sheet suggests a day off. */
export const REST_NUDGE_DAYS = 14

function shortDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
}

/**
 * What the Ready by row says: the date the plan is built to. A ready date that
 * has passed no longer counts (generateStudyPlan plans to the exam date, or a
 * month out with no exam date), so the row shows what the plan uses instead.
 */
function readyByValue(
  target: string | null, examDate: string | null, effective: string | null, today: string,
): string {
  // A ready date after the exam isn't used (generateStudyPlan builds to the exam).
  if (target && target > today && (!examDate || target <= examDate)) return shortDate(target)
  if (examDate && examDate > today) return 'Exam date'
  return effective && effective > today ? shortDate(effective) : 'Not set'
}

export function PlanSheet({
  examLabel,
  config,
  examDate,
  readyDate,
  today,
  onCalendar,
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
  /** The date the plan is built to (StudyPlan.effectiveReadyDate), when there is a plan. */
  readyDate: string | null
  today: string
  /** Opens the plan calendar; absent until there is a plan to show. */
  onCalendar?: () => void
  onExamDate: () => void
  onReadyDate: () => void
  onOrder: () => void
  onVacation: () => void
  /** Build today's plan again from the reader's levels now, settings unchanged. */
  onRefresh: () => void
  onClose: () => void
}) {
  const titleId = useId()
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

      {onCalendar && (
        <div className={ROW_CARD}>
          <Row leading={<RowTile><CalendarRange strokeWidth={2.25} /></RowTile>} label="Plan calendar" onClick={onCalendar} testId="plan-calendar" />
        </div>
      )}

      <div className={ROW_CARD}>
        <Row leading={<RowTile><CalendarDays strokeWidth={2.25} /></RowTile>} label="Exam date" value={examDate ? shortDate(examDate) : 'Not set'} onClick={onExamDate} testId="plan-exam-date" />
        <Row
          leading={<RowTile><Flag strokeWidth={2.25} /></RowTile>}
          label="Ready by"
          value={readyByValue(config.targetReadyDate, examDate, readyDate, today)}
          onClick={onReadyDate}
          testId="plan-ready-date"
        />
        <Row
          leading={<RowTile><ListOrdered strokeWidth={2.25} /></RowTile>}
          label="Order"
          value={STRATEGY_LABEL[config.targetStrengthLevel] ?? STRATEGY_LABEL.strong_all}
          onClick={onOrder}
          testId="plan-order"
        />
        <Row leading={<RowTile><Palmtree strokeWidth={2.25} /></RowTile>} label="Study vacation" value={vacation ?? 'None'} onClick={onVacation} testId="plan-vacation" />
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
          data-sound="planRefresh"
          onClick={onRefresh}
        >
          <RefreshCw className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          Refresh plan
        </Button>
        <p className="text-[13px] leading-snug">
          Builds the plan again from your levels now, with the same settings.
        </p>
      </div>

      <RestAdvice />

      <PopupFoot>
        <Button size="main" className="w-full" onClick={onClose}>
          Done
        </Button>
      </PopupFoot>
    </Popup>
  )
}

/**
 * Refresh plan's answer: the rebuilt plan forming, from the ready date back to
 * today, the way Add an exam shows a new plan. Empty (and busy) until the
 * rebuilt plan arrives.
 */
export function PlanRefreshSheet({
  plan, examDate, examKey, examName, conceptRefs, onDone,
}: {
  plan: StudyPlan | null
  examDate: string | null
  examKey: string
  examName: string
  /** Every concept on the syllabus, for the reader. */
  conceptRefs: WikiEntryRef[]
  onDone: () => void
}) {
  return (
    <Popup onClose={onDone} label="Your study plan" full aboveReader>
      {plan
        ? <PlanForming plan={plan} examDate={examDate} examKey={examKey} examName={examName} conceptRefs={conceptRefs} onDone={onDone} />
        : <div className="flex min-h-[320px] flex-1" data-testid="plan-forming" aria-busy="true" />}
    </Popup>
  )
}

/** The plan calendar: today's plan as it stands, opened from Your plan and left by its Back. */
export function PlanCalendarSheet({
  plan, examDate, examKey, examName, conceptRefs, onBack, onClose,
}: {
  plan: StudyPlan
  examDate: string | null
  examKey: string
  examName: string
  conceptRefs: WikiEntryRef[]
  onBack: () => void
  onClose: () => void
}) {
  return (
    <Popup onClose={onClose} label="Your study plan" full aboveReader back={{ label: 'Your plan', onBack }}>
      <PlanForming settled plan={plan} examDate={examDate} examKey={examKey} examName={examName} conceptRefs={conceptRefs} onDone={onClose} />
    </Popup>
  )
}

export type PlanStep = 'date' | 'ready' | 'order'

/**
 * One setting of the plan, asked the way Add an exam asks it: the exam date,
 * the ready date or the order. Saving hands the answer up; Back (when the
 * sheet was opened from Your plan) returns there.
 */
export function PlanStepSheet({
  step, exam, examDate, config, error, onBack, onClose, onExamDate, onReadyDate, onOrder,
}: {
  step: PlanStep
  exam: ExamChoice
  examDate: string | null
  config: StudyPlanConfig
  error?: string | null
  onBack?: () => void
  onClose: () => void
  onExamDate: (date: string | null) => void | Promise<void>
  onReadyDate: (date: string) => void
  onOrder: (order: TargetStrengthLevel) => void
}) {
  const label = step === 'date' ? 'When is your exam?' : step === 'ready' ? 'When do you want to be ready?' : 'How do you want to study?'
  return (
    <Popup onClose={onClose} label={`${label} ${exam.name}`}>
      {step === 'ready' && examDate ? (
        <ReadyDateStep
          exam={exam}
          examDate={examDate}
          initial={config.targetReadyDate}
          confirmLabel="Save"
          onBack={onBack}
          onClose={onClose}
          onConfirm={onReadyDate}
          later={{ label: 'Set study plan later', onLater: onClose }}
        />
      ) : step === 'order' ? (
        <StrategyStep
          exam={exam}
          initial={config.targetStrengthLevel}
          confirmLabel="Save"
          onBack={onBack}
          onClose={onClose}
          onConfirm={onOrder}
          later={{ label: 'Set study plan later', onLater: onClose }}
        />
      ) : (
        <ExamDateStep
          exam={exam}
          mode="edit"
          current={examDate}
          error={error}
          onBack={onBack}
          onClose={onClose}
          onConfirm={onExamDate}
          later={{ label: 'Set exam date later', onLater: onClose }}
        />
      )}
    </Popup>
  )
}
