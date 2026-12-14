import type { ComponentType } from 'react'
import { ChevronRight, ListChecks } from 'lucide-react'
import { LevelSquare } from '@/components/LevelSquare'
import { OUTLINE_CARD, OUTLINE_ROW_RULE, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { MASTERY_LABEL } from '@/lib/masteryBadge'
import { DECAY_DAYS_LEVEL1, DECAY_DAYS_LEVEL2, DECAY_DAYS_LEVEL3, type MasteryState } from '@/lib/mastery'
import { SESSION_LENGTHS } from '@/lib/todaySession'
import { cn } from '@/lib/utils'

// The guide to Today's slides (DashboardGuideModal, opened from Help on You).
// Every fact here is the app's own rule, read from where it lives: the ladder
// and decay from lib/mastery.ts (docs/concept-learning-progression.md), the
// session's lengths and steps from lib/todaySession.ts, the plan's pacing from
// lib/studyPlan.ts (docs/study-plan-generation.md: up to five new concepts a
// day, Level 1 reviewed a day later, Level 2 two days later), and the credit
// per level from lib/readiness.ts (docs/exam-readiness.md), which Today labels
// Syllabus. Change one of those and this copy has to change with it.
//
// Drawn as the redesigned screens are (style guide §13): outlines on the one
// ground, one text colour, a concept's level as its square.

const Arrow = () => <ChevronRight className="h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />

/** A bar's track and its fill, in the line and text colours. */
function Bar({ share, className }: { share: number; className?: string }) {
  return (
    <span className={cn('block h-2 overflow-hidden rounded-full bg-border', className)}>
      <span className="block h-full rounded-full bg-foreground" style={{ width: `${Math.min(100, share * 100)}%` }} />
    </span>
  )
}

// ─── 1 · How It Works ────────────────────────────────────────────────────────

const LOOP: { label: string; Picture: ComponentType }[] = [
  { label: 'Session', Picture: () => <ListChecks className="h-5 w-5" /> },
  {
    label: 'Levels',
    Picture: () => (
      <span className="flex items-center gap-1">
        {(['level1', 'level2', 'level3'] as const).map(s => <LevelSquare key={s} state={s} size="sm" decorative />)}
      </span>
    ),
  },
  { label: 'Syllabus', Picture: () => <Bar share={0.6} className="w-12" /> },
]

function LoopVisual() {
  return (
    <div className="flex items-center gap-1" aria-hidden="true">
      {LOOP.map(({ label, Picture }, i) => (
        <div key={label} className="flex min-w-0 flex-1 items-center gap-1">
          <div className={cn(OUTLINE_TILE, 'flex min-w-0 flex-1 flex-col items-center gap-2 px-1 py-3')}>
            <span className="flex h-5 items-center">
              <Picture />
            </span>
            <span className="truncate text-[13px] font-semibold">{label}</span>
          </div>
          {i < LOOP.length - 1 && <Arrow />}
        </div>
      ))}
    </div>
  )
}

export function HowItWorksSlide() {
  return (
    <div className="space-y-4">
      <LoopVisual />
      <p>
        Every exam's syllabus is split into concepts, about one idea each. Today gives you one session a day of
        questions on them. Answer a concept's questions correctly and it climbs from New to Level 3.
      </p>
      <p>
        The Syllabus tile adds up your levels across the whole syllabus, weighted the way the exam weights it. With
        Pro, the Analytics tile shows how your answers are going.
      </p>
    </div>
  )
}

// ─── 2 · Concept Levels ──────────────────────────────────────────────────────

const LADDER: { state: MasteryState; desc: string }[] = [
  { state: 'new', desc: 'Not answered yet.' },
  { state: 'level1', desc: 'Your first correct answer. Its flashcard joins your collection.' },
  { state: 'level2', desc: 'Correct again on a later day.' },
  { state: 'level3', desc: 'Correct on a third day.' },
  { state: 'forgotten', desc: 'Three wrong answers in a row, or left too long. One correct answer brings it back to Level 1.' },
]

const DECAY: { from: MasteryState; days: number }[] = [
  { from: 'level3', days: DECAY_DAYS_LEVEL3 },
  { from: 'level2', days: DECAY_DAYS_LEVEL2 },
  { from: 'level1', days: DECAY_DAYS_LEVEL1 },
]

export function ConceptLevelsSlide() {
  return (
    <div className="space-y-4">
      <p>
        Each concept moves up one level per day at most, so a concept you know well still takes three days to reach
        Level 3.
      </p>
      <ul className={OUTLINE_CARD}>
        {LADDER.map(({ state, desc }) => (
          <li key={state} className={cn('flex items-start gap-3 px-4 py-2.5', OUTLINE_ROW_RULE)}>
            <LevelSquare state={state} size="sm" decorative className="mt-[3px]" />
            <span className="min-w-0">
              <span className="font-semibold">{MASTERY_LABEL[state]}</span> {desc}
            </span>
          </li>
        ))}
      </ul>
      <p>A level lasts as long as you keep answering correctly. Leave a concept alone and it steps down:</p>
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="img"
        aria-label={`Level 3 to Level 2 after ${DECAY_DAYS_LEVEL3} days, Level 2 to Level 1 after ${DECAY_DAYS_LEVEL2} more, Level 1 to Forgotten after ${DECAY_DAYS_LEVEL1} more`}
      >
        {DECAY.map(({ from, days }) => (
          <span key={from} className="flex items-center gap-1.5">
            <LevelSquare state={from} size="md" decorative />
            <span className="flex flex-col items-center">
              <span className="text-[13px] leading-none tabular-nums">{days} days</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </span>
        ))}
        <LevelSquare state="forgotten" size="md" decorative />
      </div>
    </div>
  )
}

// ─── 3 · Today's session ─────────────────────────────────────────────────────

const STEPS: { name: string; desc: string }[] = [
  { name: 'Fix mistakes', desc: "Questions you missed and haven't answered right since." },
  { name: 'Learn', desc: 'Concepts that are still New.' },
  { name: 'Review', desc: "Concepts you've studied before." },
]

const LENGTHS = SESSION_LENGTHS.join(', ').replace(/, (\d+)$/, ' or $1')

export function SessionSlide() {
  return (
    <div className="space-y-4">
      <ol className={OUTLINE_CARD}>
        {STEPS.map(({ name, desc }, i) => (
          <li key={name} className={cn('flex items-start gap-3 px-4 py-2.5', OUTLINE_ROW_RULE)}>
            <span className="w-4 shrink-0 font-bold tabular-nums">{i + 1}</span>
            <span className="min-w-0">
              <span className="font-semibold">{name}.</span> {desc}
            </span>
          </li>
        ))}
      </ol>
      <p>
        The session is free and sized by time. Pick {LENGTHS} minutes, and that much time at the exam's pace becomes a
        number of questions, shared between the three steps in that order. Start runs it as one quiz.
      </p>
      <p>
        Without a plan, Learn takes the next New concepts in syllabus order and Review the concepts closest to
        stepping down a level. What doesn't fit is offered again tomorrow. The week row marks each day you studied.
      </p>
    </div>
  )
}

// ─── 4 · Today's Study Plan ──────────────────────────────────────────────────

// One concept's first four days: introduced, reviewed the next day, a day off
// (Level 2 waits two days), then reviewed to Level 3.
const PLAN_DAYS: { day: number; reach: MasteryState | null }[] = [
  { day: 1, reach: 'level1' },
  { day: 2, reach: 'level2' },
  { day: 3, reach: null },
  { day: 4, reach: 'level3' },
]

export function StudyPlanSlide() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-1.5" role="img" aria-label="One concept: Level 1 on day 1, Level 2 on day 2, nothing on day 3, Level 3 on day 4">
        {PLAN_DAYS.map(({ day, reach }) => (
          <div
            key={day}
            className={cn(OUTLINE_TILE, 'flex flex-col items-center gap-2 px-1 py-3', !reach && 'border-dashed')}
          >
            <span className="text-[13px] font-semibold">Day {day}</span>
            {reach ? (
              <span className="flex flex-col items-center gap-1.5">
                <LevelSquare state={reach} size="md" decorative />
                <span className="text-[13px]">{MASTERY_LABEL[reach]}</span>
              </span>
            ) : (
              <span className="flex flex-col items-center gap-1.5">
                <span className="h-5" />
                <span className="text-[13px]">Rest</span>
              </span>
            )}
          </div>
        ))}
      </div>
      <p>
        Today's Study Plan is part of Pro. It works back from your ready date and chooses what each day's session
        learns and reviews. It brings in up to five new concepts a day and books each one's reviews: the next day for
        Level 2, then two days after that for Level 3.
      </p>
      <p>
        Concepts that are slipping come first, and a Level 3 concept gets a refresher before it would step down.
        Its session length, Today's plan, is as long as the day's concepts take.
      </p>
    </div>
  )
}

// ─── 5 · Syllabus ────────────────────────────────────────────────────────────

const CREDIT: { state: MasteryState; share: number; label: string }[] = [
  { state: 'level1', share: 1 / 3, label: '⅓' },
  { state: 'level2', share: 2 / 3, label: '⅔' },
  { state: 'level3', share: 1, label: 'Full' },
]

/** The Syllabus slide; `pct` is the reader's own figure for the exam in focus, when there is one. */
export function SyllabusSlide({ pct }: { pct?: number | null }) {
  return (
    <div className="space-y-4">
      {pct !== undefined && pct !== null && (
        <p className="flex items-baseline gap-2">
          <span className="text-[34px] font-bold leading-none tabular-nums">{pct}%</span>
          <span className="text-[17px] font-medium">of your syllabus covered</span>
        </p>
      )}
      <div className="space-y-2" role="img" aria-label="Credit per concept: a third at Level 1, two-thirds at Level 2, full at Level 3">
        {CREDIT.map(({ state, share, label }) => (
          <div key={state} className="flex items-center gap-2.5">
            <span className="flex w-[5.5rem] shrink-0 items-center gap-2">
              <LevelSquare state={state} size="sm" decorative />
              <span className="text-[13px] font-semibold">{MASTERY_LABEL[state]}</span>
            </span>
            <Bar share={share} className="flex-1" />
            <span className="w-9 text-right text-[13px] font-semibold tabular-nums">{label}</span>
          </div>
        ))}
      </div>
      <p>
        Syllabus is how much of the exam's syllabus you've covered. Each concept counts a third at Level 1, two-thirds
        at Level 2 and in full at Level 3. A topic worth 30% of the exam counts three times as much as one worth 10%.
        100% means every concept is at Level 3.
      </p>
      <p>
        A concept that steps down a level takes its credit with it, so the figure can go down as well as up. Tap the
        tile to see each learning objective's concepts as level squares.
      </p>
    </div>
  )
}
