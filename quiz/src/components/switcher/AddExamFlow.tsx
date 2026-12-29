// Add an exam, and "When is your exam?" (docs/redesign-spec.md §6; canvas
// `AddExam`, `ExamDate`). The exam switcher shows these as its own screens;
// a reader with no exams opens it from the Add an exam row (ExamScope.tsx).
// What each lists is lib/examFocus.ts.

import { BetaMark } from '@/components/BetaMark'
import { Fragment, useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { BookOpen, Calendar, ChevronDown, ChevronLeft, ChevronRight, Route, Sparkles, X } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { ExamLogo } from '@/components/ExamLogo'
import { Button } from '@/components/ui/button'
import { PopupFoot } from '@/components/ui/Popup'
import { useExamProgress } from '@/contexts/examProgress'
import { TRACKS } from '@/data/tracks'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useLearningPath } from '@/hooks/useLearningPath'
import { useSubscription } from '@/hooks/useSubscription'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { PlanForming } from '@/components/switcher/PlanForming'
import { SeriesList } from '@/components/switcher/SeriesList'
import { StrategyPicture } from '@/components/switcher/StrategyPicture'
import { VacationSheet } from '@/components/today/VacationSheet'
import { loadGuideBody, saveBody, type GuideBody } from '@/lib/bodyFilter'
import {
  addExamBody, addExamSections, daysAwayLabel, groupRegionalExams, isUsableExamDate, offeredSittings, regionLabel,
  variantForPage, type AddExamListSection, type AddExamRow, type ExamPage, type RegionalExamGroup,
} from '@/lib/examFocus'
import { readTodayLevelUps } from '@/lib/dailyProgressStore'
import { defaultReadyPreset, inWindow, isUsableReadyDate, readyOptions, windowWeeks, type ReadyPreset } from '@/lib/planSetup'
import {
  addDays, generateStudyPlan, loadStudyPlanConfig, restartPlanLine, saveCachedStudyPlan, saveStudyPlanConfig, todayISO,
  type StudyPlan, type TargetStrengthLevel,
} from '@/lib/studyPlan'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { useYourPath } from '@/stores/yourPath'
import { useExamAdded } from '@/stores/examAdded'
import { cn } from '@/lib/utils'
import unaskable from 'virtual:unaskable-concepts'
import { ORDER_ABOUT } from '@/lib/learningOrder'
import { STRATEGY_LABEL } from '@/lib/studyPlanOrder'
import { askableSyllabus } from '@/lib/bankConcepts'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { requirementDisplayName, wikiRoute } from '@/lib/wikiRoutes'
import { QUIZ_SCREEN } from '@/lib/practiceHome'

const FOCUS_RING = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'
const BODIES: readonly GuideBody[] = ['SOA', 'CAS', 'CIA']

/** An exam page's name as a row shows it: "Exam P-1", "DISC-DA". */
export function examRowName(page: ExamPage): string {
  // "Exam P-1" is "Exam P" wherever the app names it; every other page keeps
  // its own name ("Exam GH-101", "DISC-DA", "ACIA Module 1").
  if (/^[A-Z]+-\d$/.test(page.examId) || !page.fileName) return page.examLabel
  return requirementDisplayName(page.fileName)
}

/** The exam a flow is adding, or whose date it is changing. */
export interface ExamChoice {
  examId: string
  key: string
  name: string
}

/** What the reader chose for their study plan (Pro): the ready date and the order. */
export interface PlanChoice {
  readyDate: string | null
  strategy: TargetStrengthLevel
}

/** Adds an exam to the reader's, with its date (and its plan's settings), and puts it in focus. */
export function useAddExam() {
  const { saveExamRows, updateStudyPlanConfig, setFocusId } = useExamProgress()
  return async (exam: ExamChoice, date: string | null, planChoice: PlanChoice | null = null): Promise<boolean> => {
    if (!await saveExamRows([{ exam_id: exam.key, status: 'in_progress', target_date: date }])) return false
    // An exam sat under a syllabus per region: the page picked says which.
    const variant = variantForPage(exam.key, exam.examId)
    if (variant || planChoice) {
      const config = {
        ...loadStudyPlanConfig(exam.key),
        ...(variant ? { examVariant: variant } : {}),
        ...(planChoice ? {
          targetReadyDate: planChoice.readyDate,
          targetStrengthLevel: planChoice.strategy,
          planStartDate: todayISO(),
        } : {}),
      }
      // Record what the line was started for, so the next change starts it again.
      const lined = restartPlanLine(config, date, todayISO())
      saveStudyPlanConfig(exam.key, lined)
      await updateStudyPlanConfig(exam.key, lined)
    }
    setFocusId(exam.examId)
    return true
  }
}

/** Close, at the end of a screen's top row: the way out of the flow at any step. */
function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close"
      data-testid="add-exam-close"
      className={cn('-mr-3 ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full', FOCUS_RING)}
    >
      <X className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
    </button>
  )
}

// ── When is your exam? ───────────────────────────────────────────────────────

type DateChoice = { kind: 'sitting'; id: string } | { kind: 'other' } | { kind: 'unsure' }

const OPTION = cn(
  'flex w-full items-center gap-3.5 rounded-[18px] px-[18px] text-left',
  FOCUS_RING,
)

export function ExamDateStep({
  exam, current, mode, onBack, onClose, onConfirm, error, confirmLabel, later,
}: {
  exam: ExamChoice
  /** Closes the popup the step is drawn in. */
  onClose?: () => void
  /** The reader's date so far, when changing it. */
  current?: string | null
  mode: 'add' | 'edit'
  onBack?: () => void
  onConfirm: (date: string | null) => void | Promise<void>
  error?: string | null
  /** The button's words, when the flow goes on past this screen. */
  confirmLabel?: string
  /** The footer's second button, which leaves this question for later. */
  later?: { label: string; onLater: () => void | Promise<void> }
}) {
  const titleId = useId()
  const today = useMemo(() => new Date(), [])
  // An exam sat by region offers only the windows the reader's region is sat in.
  const sittings = useMemo(
    () => offeredSittings(exam.key, today, undefined, undefined, variantForPage(exam.key, exam.examId)),
    [exam.key, exam.examId, today],
  )
  const [choice, setChoice] = useState<DateChoice>(() => {
    if (mode === 'edit' || current) {
      if (!current) return { kind: 'unsure' }
      const match = sittings.find(s => s.date === current || inWindow(current, s.id, s.endDate))
      return match ? { kind: 'sitting', id: match.id } : { kind: 'other' }
    }
    return sittings[0] ? { kind: 'sitting', id: sittings[0].id } : { kind: 'unsure' }
  })
  // The day inside a window: the one the reader booked, or the window's first day to come.
  const [day, setDay] = useState<string | null>(() => current ?? null)
  const [other, setOther] = useState(() => (current && !sittings.some(s => s.date === current || inWindow(current, s.id, s.endDate)) ? current : ''))
  const [saving, setSaving] = useState(false)

  const picked = choice.kind === 'sitting' ? sittings.find(s => s.id === choice.id) ?? null : null
  const pickedDay = picked && day && inWindow(day, picked.date, picked.endDate) ? day : null
  const date = choice.kind === 'sitting'
    ? pickedDay ?? picked?.date ?? null
    : choice.kind === 'other' ? other : null
  const ready = choice.kind !== 'other' || isUsableExamDate(other, today)

  async function confirm() {
    if (!ready || saving) return
    setSaving(true)
    try { await onConfirm(date || null) } finally { setSaving(false) }
  }

  const todayKey = todayISO()
  const row = (on: boolean) => (on ? 'border-2 border-foreground' : 'border-[1.5px] border-border hover:border-foreground')

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-[22px]" data-testid="exam-date">
      <div className="flex items-center gap-3">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className={cn('-ml-3 flex h-11 w-11 items-center justify-center rounded-full', FOCUS_RING)}
          >
            <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
          </button>
        )}
        <ExamLogo examKey={exam.key} size="md" />
        <span className="truncate text-[17px] font-semibold">{exam.name}</span>
        {onClose && <CloseButton onClose={onClose} />}
      </div>

      <h2 id={titleId} className="text-display font-bold leading-tight tracking-tight">When is your exam?</h2>

      <div role="radiogroup" aria-labelledby={titleId} className="flex flex-col gap-2.5">
        {sittings.map(s => {
          const on = choice.kind === 'sitting' && choice.id === s.id
          return (
            <Fragment key={s.id}>
            <button
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setChoice({ kind: 'sitting', id: s.id })}
              className={cn(OPTION, 'min-h-[68px] py-2.5', row(on))}
            >
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-lg font-bold">{s.label}</span>
                <span className="text-sm">{daysAwayLabel(s.daysAway)}</span>
              </span>
              {on && <CheckMark className="h-7 w-7 text-foreground" />}
            </button>
            {on && s.endDate && (
              <WindowDayPicker start={s.id} end={s.endDate} today={todayKey} value={date} onPick={setDay} />
            )}
            </Fragment>
          )
        })}

        <button
          type="button"
          role="radio"
          aria-checked={choice.kind === 'other'}
          onClick={() => setChoice({ kind: 'other' })}
          className={cn(OPTION, 'min-h-[60px] text-[17px] font-semibold', row(choice.kind === 'other'))}
        >
          <Calendar className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="flex-1">Another date</span>
          {choice.kind === 'other' && <CheckMark className="h-7 w-7 text-foreground" />}
        </button>
        {choice.kind === 'other' && (
          <label className="flex min-h-[52px] items-center gap-3 px-[18px] text-base">
            <span className="shrink-0">Exam date</span>
            <input
              type="date"
              value={other}
              min={new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10)}
              onChange={e => setOther(e.target.value)}
              autoFocus
              className={cn('h-11 min-w-0 flex-1 rounded-xl border-[1.5px] border-border bg-ground px-3 text-base text-foreground [color-scheme:light] dark:[color-scheme:dark]', FOCUS_RING)}
            />
          </label>
        )}
        <button
          type="button"
          role="radio"
          aria-checked={choice.kind === 'unsure'}
          onClick={() => setChoice({ kind: 'unsure' })}
          className={cn(OPTION, 'min-h-[60px] text-[17px] font-semibold', row(choice.kind === 'unsure'))}
        >
          <span className="flex-1">Not sure yet</span>
          {choice.kind === 'unsure' && <CheckMark className="h-7 w-7 text-foreground" />}
        </button>
      </div>

      {error && <p role="alert" className="text-[15px] font-semibold">{error}</p>}

      <PopupFoot>
        <Button
          size="main"
          className="w-full shrink-0"
          disabled={!ready || saving}
          onClick={confirm}
          // A date set is a pin pushed into the calendar; "Not sure yet" is a plain press.
          data-sound={date ? 'examDatePin' : undefined}
        >
          {confirmLabel ?? (mode === 'add' ? `Add ${exam.name}` : 'Save date')}
        </Button>
        {later && <LaterButton label={later.label} onLater={later.onLater} disabled={saving} />}
      </PopupFoot>
    </div>
  )
}

/** The footer's second button: leave the question for later without answering it. */
function LaterButton({ label, onLater, disabled }: { label: string; onLater: () => void | Promise<void>; disabled?: boolean }) {
  return (
    <Button variant="edge" size="main" className="w-full shrink-0" disabled={disabled} onClick={() => void onLater()} data-testid="set-later">
      {label}
    </Button>
  )
}

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

/** The days of a sitting's window, for the reader to say which one they booked. */
function WindowDayPicker({
  start, end, today, value, onPick,
}: {
  start: string
  end: string
  today: string
  value: string | null
  onPick: (date: string) => void
}) {
  const labelId = useId()
  const weeks = useMemo(() => windowWeeks(start, end, today), [start, end, today])
  return (
    <div className="flex flex-col gap-2 px-1 pb-1" data-testid="exam-day">
      <span id={labelId} className="text-[15px] font-semibold">Which day?</span>
      <div role="group" aria-labelledby={labelId} className="grid grid-cols-7 gap-1.5">
        {WEEKDAYS.map((d, i) => (
          <span key={i} aria-hidden="true" className="text-center text-xs font-semibold">{d}</span>
        ))}
        {weeks.flat().map(cell => {
          if (!cell.inWindow) return <span key={cell.date} aria-hidden="true" />
          const on = cell.date === value
          return (
            <button
              key={cell.date}
              type="button"
              aria-pressed={on}
              aria-label={new Date(`${cell.date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
              disabled={!cell.open}
              onClick={() => onPick(cell.date)}
              className={cn(
                'flex h-10 items-center justify-center rounded-xl text-[15px] font-semibold tabular-nums disabled:opacity-35',
                on ? 'bg-foreground text-background' : 'border-[1.5px] border-border hover:border-foreground',
                FOCUS_RING,
              )}
            >
              {cell.day}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function StepHeader({ exam, onBack, onClose }: { exam: ExamChoice; onBack?: () => void; onClose?: () => void }) {
  return (
    <div className="flex items-center gap-3">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className={cn('-ml-3 flex h-11 w-11 items-center justify-center rounded-full', FOCUS_RING)}
        >
          <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
        </button>
      )}
      <ExamLogo examKey={exam.key} size="md" />
      <span className="truncate text-[17px] font-semibold">{exam.name}</span>
      {onClose && <CloseButton onClose={onClose} />}
    </div>
  )
}

const pickRow = (on: boolean) => (on ? 'border-2 border-foreground' : 'border-[1.5px] border-border hover:border-foreground')

function shortDay(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
}

type ReadyChoice = { kind: 'preset'; preset: ReadyPreset } | { kind: 'other' }

// ── When do you want to be ready? ────────────────────────────────────────────

export function ReadyDateStep({
  exam, examDate, initial, onBack, onClose, onConfirm, confirmLabel = 'Next', later,
}: {
  exam: ExamChoice
  examDate: string
  initial: string | null
  /** The button's words, when the step saves rather than goes on. */
  confirmLabel?: string
  onBack?: () => void
  onClose?: () => void
  onConfirm: (readyDate: string) => void
  /** The footer's second button, which leaves this question for later. */
  later?: { label: string; onLater: () => void | Promise<void> }
}) {
  const titleId = useId()
  const today = todayISO()
  const options = useMemo(() => readyOptions(examDate, today), [examDate, today])
  const [choice, setChoice] = useState<ReadyChoice>(() => {
    const match = initial ? options.find(o => o.usable && o.date === initial) : null
    if (match) return { kind: 'preset', preset: match.preset }
    if (initial) return { kind: 'other' }
    const preset = defaultReadyPreset(examDate, today)
    return preset ? { kind: 'preset', preset } : { kind: 'other' }
  })
  const [other, setOther] = useState(() => (initial && !options.some(o => o.date === initial) ? initial : ''))

  const readyDate = choice.kind === 'preset' ? options.find(o => o.preset === choice.preset)!.date : other
  const ok = choice.kind === 'preset' || isUsableReadyDate(other, examDate, today)

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-[22px]" data-testid="ready-date">
      <StepHeader exam={exam} onBack={onBack} onClose={onClose} />
      <h2 id={titleId} className="text-display font-bold leading-tight tracking-tight">When do you want to be ready?</h2>
      <div role="radiogroup" aria-labelledby={titleId} className="flex flex-col gap-2.5">
        {options.filter(o => o.usable).map(o => {
          const on = choice.kind === 'preset' && choice.preset === o.preset
          return (
            <button
              key={o.preset}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setChoice({ kind: 'preset', preset: o.preset })}
              className={cn(OPTION, 'min-h-[68px] py-2.5', pickRow(on))}
            >
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-lg font-bold">{o.label}</span>
                <span className="text-sm">{shortDay(o.date)}</span>
              </span>
              {on && <CheckMark className="h-7 w-7 text-foreground" />}
            </button>
          )
        })}
        <button
          type="button"
          role="radio"
          aria-checked={choice.kind === 'other'}
          onClick={() => setChoice({ kind: 'other' })}
          className={cn(OPTION, 'min-h-[60px] text-[17px] font-semibold', pickRow(choice.kind === 'other'))}
        >
          <Calendar className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="flex-1">Another date</span>
          {choice.kind === 'other' && <CheckMark className="h-7 w-7 text-foreground" />}
        </button>
        {choice.kind === 'other' && (
          <label className="flex min-h-[52px] items-center gap-3 px-[18px] text-base">
            <span className="shrink-0">Ready date</span>
            <input
              type="date"
              value={other}
              min={addDayISO(today, 1)}
              max={examDate}
              onChange={e => setOther(e.target.value)}
              autoFocus
              className={cn('h-11 min-w-0 flex-1 rounded-xl border-[1.5px] border-border bg-ground px-3 text-base text-foreground [color-scheme:light] dark:[color-scheme:dark]', FOCUS_RING)}
            />
          </label>
        )}
      </div>
      <PopupFoot>
        <Button size="main" className="w-full shrink-0" disabled={!ok} onClick={() => onConfirm(readyDate)}>
          {confirmLabel}
        </Button>
        {later && <LaterButton label={later.label} onLater={later.onLater} />}
      </PopupFoot>
    </div>
  )
}

function addDayISO(iso: string, n: number): string {
  const d = new Date(`${iso}T12:00:00`)
  d.setDate(d.getDate() + n)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// ── How do you want to study? ────────────────────────────────────────────────

const STRATEGIES = [
  { value: 'strong_path', label: STRATEGY_LABEL.strong_path, desc: ORDER_ABOUT.torque.what, icon: Route },
  { value: 'strong_all', label: STRATEGY_LABEL.strong_all, desc: 'The concepts in the order the syllabus lists them.', icon: BookOpen },
  { value: 'strong_key', label: STRATEGY_LABEL.strong_key, desc: 'The topics worth the most on the exam first.', icon: Sparkles },
] as const

export function StrategyStep({
  exam, initial, onBack, onClose, onConfirm, error, confirmLabel, later,
}: {
  exam: ExamChoice
  initial: TargetStrengthLevel
  /** The button's words, when the step saves rather than adds the exam. */
  confirmLabel?: string
  onBack?: () => void
  onClose?: () => void
  onConfirm: (strategy: TargetStrengthLevel) => void | Promise<void>
  error?: string | null
  /** The footer's second button, which leaves this question for later. */
  later?: { label: string; onLater: () => void | Promise<void> }
}) {
  const titleId = useId()
  const [strategy, setStrategy] = useState<TargetStrengthLevel>(initial)
  const [saving, setSaving] = useState(false)
  // An exam whose concepts have no pages, or no links between them, has no path to offer.
  const { path, loading, failed } = useLearningPath(exam.examId, true)
  const noPath = !path && !loading && !failed
  const choices = noPath ? STRATEGIES.filter(o => o.value !== 'strong_path') : STRATEGIES

  async function confirm() {
    if (saving) return
    setSaving(true)
    try { await onConfirm(strategy) } finally { setSaving(false) }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-[22px]" data-testid="plan-strategy">
      <StepHeader exam={exam} onBack={onBack} onClose={onClose} />
      <h2 id={titleId} className="text-display font-bold leading-tight tracking-tight">How do you want to study?</h2>
      <StrategyPicture strategy={strategy} examId={exam.examId} path={path} />
      <div role="radiogroup" aria-labelledby={titleId} className="flex flex-col gap-2.5">
        {choices.map(o => {
          const on = strategy === o.value
          const Icon = o.icon
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setStrategy(o.value)}
              className={cn(OPTION, 'min-h-[76px] py-3', pickRow(on))}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-lg font-bold">{o.label}</span>
                <span className="text-sm">{o.desc}</span>
              </span>
              {on && <CheckMark className="h-7 w-7 text-foreground" />}
            </button>
          )
        })}
      </div>
      {error && <p role="alert" className="text-[15px] font-semibold">{error}</p>}
      <PopupFoot>
        <Button size="main" className="w-full shrink-0" disabled={saving} onClick={confirm}>
          {confirmLabel ?? `Add ${exam.name}`}
        </Button>
        {later && <LaterButton label={later.label} onLater={later.onLater} disabled={saving} />}
      </PopupFoot>
    </div>
  )
}

// ── The plan forming ─────────────────────────────────────────────────────────

/** Builds the new exam's plan the way Today will, keeps it as today's, and plays it forming. */
function PlanFormingStep({
  exam, examDate, onDone, onStay, doneLabel,
}: {
  exam: ExamChoice
  examDate: string | null
  onDone: () => void
  onStay?: () => void
  doneLabel: string
}) {
  const { syllabi } = useWikiSyllabus()
  const { records, loading } = useConceptMastery()
  const { updateStudyPlanCache, updateStudyPlanConfig } = useExamProgress()
  const [plan, setPlan] = useState<StudyPlan | null>(null)
  const built = useRef(false)
  const syllabus = syllabi.find(s => s.examId === exam.examId) ?? null
  const [onPath] = useState(() => loadStudyPlanConfig(exam.key).targetStrengthLevel === 'strong_path')
  const learning = useLearningPath(exam.examId, onPath)

  // Study vacation, offered once the plan is drawn: saving it builds the plan
  // again and plays it forming once more.
  const [vacationOpen, setVacationOpen] = useState(false)
  const [build, setBuild] = useState(0)

  useEffect(() => {
    if (built.current || loading || learning.loading || !syllabus) return
    built.current = true
    // The plan as set up just now (a new date, or days kept free) starts its line today.
    const saved = loadStudyPlanConfig(exam.key)
    const config = restartPlanLine(saved, examDate, todayISO())
    if (config !== saved) {
      saveStudyPlanConfig(exam.key, config)
      updateStudyPlanConfig(exam.key, config).catch(() => { /* best-effort */ })
    }
    const fresh = generateStudyPlan({
      examId: exam.key,
      // Only what the bank can ask, as useStudyPlan books (lib/bankConcepts.ts).
      syllabus: askableSyllabus(syllabus, unaskable),
      masteryRecords: records,
      config,
      examDate,
      path: learning.path,
      todaysLevelUps: readTodayLevelUps().map(lu => lu.conceptSlug),
    })
    // Today reads this plan as today's, so what the reader watched forming is what it shows.
    // (Not when its path couldn't be fetched: Today tries again.)
    if (!learning.failed) {
      saveCachedStudyPlan(fresh)
      updateStudyPlanCache(exam.key, fresh).catch(() => { /* best-effort */ })
    }
    setPlan(fresh)
  }, [loading, learning.loading, learning.path, learning.failed, syllabus, records, exam.key, examDate, updateStudyPlanCache, updateStudyPlanConfig, build])

  // With nothing to build from (no syllabus bundled), the flow simply ends.
  useEffect(() => {
    if (!syllabus && syllabi.length > 0) onDone()
  }, [syllabus, syllabi.length, onDone])

  if (!plan) {
    return <div className="flex min-h-[320px] flex-1" data-testid="plan-forming" aria-busy="true" />
  }
  const today = todayISO()
  return (
    <>
      <PlanForming
        key={build}
        plan={plan}
        examDate={examDate}
        examKey={exam.key}
        examName={exam.name}
        onDone={onDone}
        onStay={onStay}
        doneLabel={doneLabel}
        onVacation={() => setVacationOpen(true)}
      />
      {vacationOpen && (
        <VacationSheet
          config={loadStudyPlanConfig(exam.key)}
          today={today}
          lastDay={examDate ?? addDays(today, 365)}
          layer="z-[90]"
          onSave={next => {
            const config = { ...loadStudyPlanConfig(exam.key), ...next }
            saveStudyPlanConfig(exam.key, config)
            updateStudyPlanConfig(exam.key, config).catch(() => { /* best-effort */ })
            built.current = false
            setBuild(b => b + 1)
          }}
          onClose={() => setVacationOpen(false)}
        />
      )}
    </>
  )
}

// ── Add an exam ──────────────────────────────────────────────────────────────

function ExamListRow({ row, onPick }: { row: AddExamRow; onPick: (row: AddExamRow) => void }) {
  const text = (
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="flex items-center gap-2 text-[17px] font-semibold">
        <span className="truncate">{row.name}</span>
        {row.status === 'beta' && (
          <BetaMark />
        )}
      </span>
      <span className="truncate text-sm">{row.passed ? `Passed · ${row.topic}` : row.topic}</span>
    </span>
  )
  if (row.added) {
    return (
      <li className="flex min-h-[64px] items-center gap-3.5 border-b border-border py-2">
        <ExamLogo examKey={row.key} size="md" />
        {text}
        <CheckMark className="h-7 w-7 text-foreground" label="Added" />
      </li>
    )
  }
  return (
    <li className="border-b border-border">
      <button
        type="button"
        onClick={() => onPick(row)}
        className={cn('flex min-h-[64px] w-full items-center gap-3.5 py-2 text-left', FOCUS_RING)}
      >
        <ExamLogo examKey={row.key} size="md" />
        {text}
        <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </button>
    </li>
  )
}

/** A credential's in-development exams, folded under one row; each opens its study guide. */
function DevelopmentFold({ section, alone, onLeave }: { section: AddExamListSection; alone: boolean; onLeave?: () => void }) {
  const [open, setOpen] = useState(false)
  const listId = useId()
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(v => !v)}
        className={cn('flex min-h-[56px] w-full items-center gap-3.5 text-left text-base', alone && 'border-t border-border', FOCUS_RING)}
      >
        {alone
          ? <><span className="flex-1 text-[15px] font-semibold">{section.track}</span><span>In development</span></>
          : <span className="flex-1">In development</span>}
        <span className="font-bold tabular-nums">{section.development.length}</span>
        <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', open && 'rotate-180')} strokeWidth={2.5} aria-hidden="true" />
      </button>
      {open && (
        <SeriesList id={listId} items={section.development} seriesOf={row => row.series}>
          {row => (
            <li key={row.examId} className="border-b border-border">
              <Link
                to={wikiRoute({ kind: 'exam', name: row.fileName })}
                onClick={onLeave}
                className={cn('flex min-h-[56px] items-center gap-3.5 py-2', FOCUS_RING)}
              >
                <ExamLogo examKey={row.key} size="md" muted />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-base font-semibold">{row.name}</span>
                  <span className="truncate text-sm">{row.topic}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </li>
          )}
        </SeriesList>
      )}
    </>
  )
}

/** A regional exam on the list: one row, which opens the choice of region. */
function RegionalExamRow({ group, onOpen }: { group: RegionalExamGroup; onOpen: () => void }) {
  const held = group.held
  const heldRegion = held ? regionLabel(group.key, held.examId) : null
  const status = group.regions.some(r => r.status === 'ready') ? 'ready' : 'beta'
  return (
    <li className="border-b border-border">
      <button
        type="button"
        onClick={onOpen}
        data-testid={`add-exam-regional-${group.key}`}
        className={cn('flex min-h-[64px] w-full items-center gap-3.5 py-2 text-left', FOCUS_RING)}
      >
        <ExamLogo examKey={group.key} size="md" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="flex items-center gap-2 text-[17px] font-semibold">
            <span className="truncate">{group.name}</span>
            {status === 'beta' && (
              <BetaMark />
            )}
          </span>
          <span className="truncate text-sm">
            {held
              ? `${held.passed ? 'Passed · ' : ''}${held.name}${heldRegion ? ` · ${heldRegion}` : ''}`
              : 'Choose your region'}
          </span>
        </span>
        {held?.added && <CheckMark className="h-7 w-7 text-foreground" label="Added" />}
        <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </button>
    </li>
  )
}

/** "Which region do you sit?": a regional exam's pages, one a region. */
function RegionStep({
  group, onPick, onBack, onClose, onLeave, titleId,
}: {
  group: RegionalExamGroup
  onPick: (row: AddExamRow) => void
  onBack: () => void
  onClose?: () => void
  onLeave?: () => void
  titleId?: string
}) {
  const held = group.held
  return (
    <div className="flex flex-col gap-[18px]" data-testid="add-exam-region">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to Add an exam"
          className={cn('-ml-3 flex h-11 w-11 items-center justify-center rounded-full', FOCUS_RING)}
        >
          <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
        </button>
        <h2 id={titleId} className="text-title font-bold leading-tight">Which region do you sit?</h2>
        {onClose && <CloseButton onClose={onClose} />}
      </div>
      <p className="text-[15px]">
        {group.name} has a syllabus for each region, and you sit one of them.
        {held && ` Choosing another replaces ${held.name}.`}
      </p>
      <ul className="flex flex-col">
        {group.regions.map(row => {
          const region = regionLabel(row.key, row.examId) ?? row.topic
          const label = (
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="flex items-center gap-2 text-[17px] font-semibold">
                <span className="truncate">{region}</span>
                {row.status === 'beta' && (
                  <BetaMark />
                )}
              </span>
              <span className="truncate text-sm">
                {row.passed ? `Passed · ${row.name}` : row.status === 'development' ? `${row.name} · In development` : row.name}
              </span>
            </span>
          )
          if (row.added) {
            return (
              <li key={row.examId} className="flex min-h-[64px] items-center gap-3.5 border-b border-border py-2">
                <ExamLogo examKey={row.key} size="md" />
                {label}
                <CheckMark className="h-7 w-7 text-foreground" label="Added" />
              </li>
            )
          }
          // An in-development region can't be added yet: it opens its study guide, as the fold does.
          if (row.status === 'development') {
            return (
              <li key={row.examId} className="border-b border-border">
                <Link
                  to={wikiRoute({ kind: 'exam', name: row.fileName })}
                  onClick={onLeave}
                  className={cn('flex min-h-[64px] items-center gap-3.5 py-2', FOCUS_RING)}
                >
                  <ExamLogo examKey={row.key} size="md" muted />
                  {label}
                  <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                </Link>
              </li>
            )
          }
          return (
            <li key={row.examId} className="border-b border-border">
              <button
                type="button"
                onClick={() => onPick(row)}
                data-testid={`add-exam-region-${row.examId}`}
                className={cn('flex min-h-[64px] w-full items-center gap-3.5 py-2 text-left', FOCUS_RING)}
              >
                <ExamLogo examKey={row.key} size="md" />
                {label}
                <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function AddExamList({
  onPick, onBack, onClose, onLeave, titleId,
}: {
  onPick: (exam: ExamChoice) => void
  /** Closes the popup the list is drawn in. */
  onClose?: () => void
  /** Back to the reader's exams, when the list was opened from them. */
  onBack?: () => void
  /** Called when a row leaves for a study guide, so a sheet can close. */
  onLeave?: () => void
  titleId?: string
}) {
  const { syllabi } = useWikiSyllabus()
  const { progress, examVariants, selectedTrack } = useExamProgress()
  const [body, setBody] = useState<GuideBody>(() => addExamBody(loadGuideBody(), selectedTrack))
  const sections = useMemo(
    () => addExamSections(body, TRACKS, syllabi, progress, examVariants, examRowName).map(groupRegionalExams),
    [body, syllabi, progress, examVariants],
  )
  // A regional exam's row opens the choice of region in place of the list.
  const [regionKey, setRegionKey] = useState<string | null>(null)
  const showPath = useYourPath(st => st.show)
  const regionGroup = regionKey
    ? sections.flatMap(s => s.items).find(i => i.kind === 'regional' && i.group.key === regionKey)
    : undefined
  if (regionGroup?.kind === 'regional') {
    return (
      <RegionStep
        group={regionGroup.group}
        onPick={r => onPick({ examId: r.examId, key: r.key, name: r.name })}
        onBack={() => setRegionKey(null)}
        onClose={onClose}
        onLeave={onLeave}
        titleId={titleId}
      />
    )
  }

  return (
    <div className="flex flex-col gap-[18px]" data-testid="add-exam">
      <div className="flex items-center gap-2">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to your exams"
            className={cn('-ml-3 flex h-11 w-11 items-center justify-center rounded-full', FOCUS_RING)}
          >
            <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
          </button>
        )}
        <h2 id={titleId} className="text-title font-bold leading-tight">Add an exam</h2>
        {onClose && <CloseButton onClose={onClose} />}
      </div>

      <div role="group" aria-label="Society" className="grid grid-cols-3 gap-1 rounded-3xl border border-border p-1">
        {BODIES.map(b => (
          <button
            key={b}
            type="button"
            aria-pressed={b === body}
            onClick={() => { setBody(b); saveBody(b) }}
            className={cn(
              'h-10 rounded-[20px] text-[15px]',
              b === body ? 'bg-foreground font-bold text-background' : 'font-semibold',
              FOCUS_RING,
            )}
          >
            {b}
          </button>
        ))}
      </div>

      <div className="flex flex-col">
        {sections.map(section => {
          const alone = section.items.length === 0
          return (
            <section key={section.track} aria-label={section.track} className="flex flex-col">
              {!alone && <h3 className="mb-1 mt-2 text-[15px] font-semibold first:mt-0">{section.track}</h3>}
              {!alone && (
                <SeriesList items={section.items} seriesOf={item => item.kind === 'exam' ? item.row.series : null}>
                  {item => item.kind === 'regional' ? (
                    <RegionalExamRow key={item.group.key} group={item.group} onOpen={() => setRegionKey(item.group.key)} />
                  ) : (
                    <ExamListRow
                      key={item.row.examId}
                      row={item.row}
                      onPick={r => onPick({ examId: r.examId, key: r.key, name: r.name })}
                    />
                  )}
                </SeriesList>
              )}
              {section.development.length > 0 && <DevelopmentFold section={section} alone={alone} onLeave={onLeave} />}
            </section>
          )
        })}
      </div>

      {/* Credit for a requirement takes it off the list of things to study (roadmap L36). */}
      <ListPanel>
        <ListRow
          title="Already have credit for something?"
          subtitle="Old exams, VEEs and designations"
          onClick={() => { onClose?.(); showPath({ kind: 'add' }) }}
          data-testid="add-exam-credit"
        />
      </ListPanel>
    </div>
  )
}

/**
 * The whole flow: pick an exam, say when it is, and land on Today with it in
 * focus. `initial` starts on the date for an exam already chosen (the page the
 * reader is visiting). `to` is where the reader lands instead of Today:
 * Practice passes its own address, so an exam added there opens its quiz setup.
 */
export function AddExamFlow({
  initial = null, onBack, onClose, onDone, onLeave, titleId, to = '/dashboard',
}: {
  initial?: ExamChoice | null
  to?: string
  onBack?: () => void
  onClose?: () => void
  onDone?: () => void
  onLeave?: () => void
  titleId?: string
}) {
  const navigate = useNavigate()
  const location = useLocation()
  const addExam = useAddExam()
  const showAdded = useExamAdded(s => s.play)
  // Its picture is fetched while the reader chooses, so it is here when the exam is added.
  useEffect(() => { import('@/components/switcher/ExamAddedCover').catch(() => {}) }, [])
  // The study plan's questions are Pro's: a free reader's session has no plan to pace.
  const { isPro } = useSubscription()
  const [picked, setPicked] = useState<ExamChoice | null>(initial)
  const [step, setStep] = useState<'date' | 'ready' | 'strategy' | 'forming' | 'added'>('date')
  const [date, setDate] = useState<string | null>(null)
  const [readyDate, setReadyDate] = useState<string | null>(null)
  const [planChoice, setPlanChoice] = useState<PlanChoice | null>(null)
  const [error, setError] = useState<string | null>(null)

  if (!picked) {
    return <AddExamList onPick={exam => { setError(null); setStep('date'); setPicked(exam) }} onBack={onBack} onClose={onClose} onLeave={onLeave} titleId={titleId} />
  }

  const finish = () => {
    onDone?.()
    navigate(to, { replace: to === QUIZ_SCREEN })
  }
  // Added from a page other than Today, the reader is asked whether to go there
  // or stay where they are. Practice goes on to its own quiz setup without asking.
  const asks = to !== QUIZ_SCREEN && location.pathname !== to
  const stay = () => { (onClose ?? onDone)?.() }

  async function add(exam: ExamChoice, examDate: string | null, choice: PlanChoice | null) {
    if (!await addExam(exam, examDate, choice)) {
      setError(`${exam.name} wasn't added. Check your connection and try again.`)
      return
    }
    // The exam's cover fills the screen; what comes next is put in place under it.
    await showAdded(exam, choice || asks ? 'popup' : 'page')
    if (choice) {
      setPlanChoice(choice)
      setStep('forming')
    } else if (asks) {
      setStep('added')
    } else {
      finish()
    }
  }

  const today = todayISO()
  const hasReadyStep = (d: string | null) => !!d && defaultReadyPreset(d, today) !== null

  // Leaving the plan's questions for later adds the exam with its date and no plan settings.
  const planLater = { label: 'Set study plan later', onLater: () => add(picked, date, null) }

  if (step === 'forming' && planChoice) {
    return (
      <PlanFormingStep
        exam={picked}
        examDate={date}
        onDone={finish}
        onStay={asks ? stay : undefined}
        doneLabel={to === QUIZ_SCREEN ? 'Go to Practice' : 'Go to Today'}
      />
    )
  }

  if (step === 'added') {
    return <AddedStep exam={picked} onClose={onClose} onGo={finish} onStay={stay} />
  }

  if (step === 'ready' && date) {
    return (
      <ReadyDateStep
        exam={picked}
        examDate={date}
        initial={readyDate}
        onBack={() => setStep('date')}
        onClose={onClose}
        onConfirm={r => { setReadyDate(r); setStep('strategy') }}
        later={planLater}
      />
    )
  }

  if (step === 'strategy') {
    return (
      <StrategyStep
        exam={picked}
        initial={loadStudyPlanConfig(picked.key).targetStrengthLevel}
        error={error}
        onBack={() => setStep(hasReadyStep(date) ? 'ready' : 'date')}
        onClose={onClose}
        onConfirm={strategy => add(picked, date, { readyDate: hasReadyStep(date) ? readyDate : null, strategy })}
        later={planLater}
      />
    )
  }

  return (
    <ExamDateStep
      exam={picked}
      mode="add"
      current={date ?? undefined}
      error={error}
      confirmLabel={isPro ? 'Next' : undefined}
      later={{ label: 'Set exam date later', onLater: () => { setError(null); return add(picked, null, null) } }}
      onBack={initial ? onBack : () => setPicked(null)}
      onClose={onClose}
      onConfirm={async d => {
        setError(null)
        if (!isPro) {
          await add(picked, d, null)
          return
        }
        setDate(d)
        setStep(hasReadyStep(d) ? 'ready' : 'strategy')
      }}
    />
  )
}

/** The exam is added: go to Today, or stay on the page it was added from. */
function AddedStep({
  exam, onClose, onGo, onStay,
}: {
  exam: ExamChoice
  onClose?: () => void
  onGo: () => void
  onStay: () => void
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-[22px]" data-testid="exam-added">
      <div className="flex items-center gap-3">
        <ExamLogo examKey={exam.key} size="md" />
        <span className="truncate text-[17px] font-semibold">{exam.name}</span>
        {onClose && <CloseButton onClose={onClose} />}
      </div>
      <div className="flex items-center gap-3">
        <CheckMark className="h-8 w-8 shrink-0 text-foreground" />
        <h2 className="text-display font-bold leading-tight tracking-tight">{exam.name} is added</h2>
      </div>
      <PopupFoot>
        <Button size="main" className="w-full shrink-0" onClick={onGo} autoFocus>Go to Today</Button>
        <Button variant="edge" size="main" className="w-full shrink-0" onClick={onStay}>Stay here</Button>
      </PopupFoot>
    </div>
  )
}

/** Whether a page's exam is one the flow can add: studied material, not yet the reader's. */
export function examChoiceFor(page: ExamPage): ExamChoice {
  return { examId: page.examId, key: wikiExamIdToProgressKey(page.examId), name: examRowName(page) }
}
