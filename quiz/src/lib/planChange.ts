// A change to what a study plan is built from, before it is saved
// (docs/study-plan-generation.md, "Changing the plan"): the settings it would
// leave, and the lines the "Regenerate your study plan?" popup shows for it.
// Nothing is written until the reader agrees, so undoing it is not saving it.

import { restartPlanLine, type StudyPlanConfig } from '@/lib/studyPlan'
import { STRATEGY_LABEL } from '@/lib/studyPlanOrder'
import { sameVacation, upcomingVacationDays, vacationDaysOf, vacationSummary } from '@/lib/studyVacation'

/** Everything the reader sets that a plan is built from. */
export interface PlanSettings {
  examDate: string | null
  config: StudyPlanConfig
}

/** What a screen asks to change: only the settings it owns. */
export interface PlanEdit {
  examDate?: string | null
  config?: Partial<Pick<StudyPlanConfig, 'targetReadyDate' | 'targetStrengthLevel' | 'vacationDays' | 'restWeekdays'>>
}

/** One setting that would change, in the words Your plan's rows use. */
export interface PlanChangeRow {
  label: 'Exam date' | 'Ready by' | 'Order' | 'Study vacation'
  from: string
  to: string
}

export function planDateLabel(iso: string, withYear = false): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, {
    weekday: 'short', month: 'short', day: 'numeric', ...(withYear ? { year: 'numeric' } : {}),
  })
}

/**
 * What the Ready by row says: the date the plan is built to. A ready date that
 * has passed no longer counts (generateStudyPlan plans to the exam date, or a
 * month out with no exam date), so the row shows what the plan uses instead.
 */
export function readyByValue(
  target: string | null, examDate: string | null, effective: string | null, today: string, withYear = false,
): string {
  // A ready date after the exam isn't used (generateStudyPlan builds to the exam).
  if (target && target > today && (!examDate || target <= examDate)) return planDateLabel(target, withYear)
  if (examDate && examDate > today) return 'Exam date'
  return effective && effective > today ? planDateLabel(effective, withYear) : 'Not set'
}

/** The settings with an edit made, and the plan's line started again from today. */
export function editPlan(before: PlanSettings, edit: PlanEdit, today: string): PlanSettings {
  const examDate = edit.examDate === undefined ? before.examDate : edit.examDate
  // The line is recorded for the old settings first: a config saved before it
  // was kept would otherwise take the new ones as the ones it started with.
  const config = { ...restartPlanLine(before.config, before.examDate, today), ...edit.config }
  // A ready date on or after a new exam date no longer means anything.
  if (edit.examDate !== undefined && config.targetReadyDate && (!examDate || config.targetReadyDate >= examDate)) {
    config.targetReadyDate = null
  }
  return { examDate, config: restartPlanLine(config, examDate, today) }
}

function differentYears(a: string | null, b: string | null): boolean {
  return !!a && !!b && a.slice(0, 4) !== b.slice(0, 4)
}

/** The settings that differ, as the popup lists them. Empty: nothing would change. */
export function planChangeRows(before: PlanSettings, after: PlanSettings, today: string): PlanChangeRow[] {
  const rows: PlanChangeRow[] = []
  const a = before.config
  const b = after.config

  if (before.examDate !== after.examDate) {
    const withYear = differentYears(before.examDate, after.examDate)
    const say = (d: string | null) => (d ? planDateLabel(d, withYear) : 'Not set')
    rows.push({ label: 'Exam date', from: say(before.examDate), to: say(after.examDate) })
  }

  const withYear = differentYears(a.targetReadyDate, b.targetReadyDate)
  const readyFrom = readyByValue(a.targetReadyDate, before.examDate, null, today, withYear)
  const readyTo = readyByValue(b.targetReadyDate, after.examDate, null, today, withYear)
  // With no ready date of its own, the row only ever follows the exam date above it.
  if (readyFrom !== readyTo && (a.targetReadyDate || b.targetReadyDate)) {
    rows.push({ label: 'Ready by', from: readyFrom, to: readyTo })
  }

  if (a.targetStrengthLevel !== b.targetStrengthLevel) {
    rows.push({
      label: 'Order',
      from: STRATEGY_LABEL[a.targetStrengthLevel] ?? STRATEGY_LABEL.strong_all,
      to: STRATEGY_LABEL[b.targetStrengthLevel],
    })
  }

  // A date off that has passed is dropped when the sheet saves: not a change.
  const ahead = (c: StudyPlanConfig) => ({ ...c, vacationDays: upcomingVacationDays(vacationDaysOf(c), today) })
  if (!sameVacation(ahead(a), ahead(b))) {
    const from = vacationSummary(a, today) ?? 'None'
    const to = vacationSummary(b, today) ?? 'None'
    rows.push({ label: 'Study vacation', from, to: from === to ? 'Different dates' : to })
  }
  return rows
}
