// The views Analytics opens in place of its main view (components/today/
// AnalyticsScreen.tsx): a section's learning objectives, one day's questions,
// the slowest questions, and the rows those share. The figures are
// `lib/analyticsInsights.ts` and `lib/accuracyTrend.ts`; nothing is computed here.

import { useMemo, useState, type ReactNode } from 'react'
import { ChevronLeft } from 'lucide-react'
import { dayQuestions, type AccuracyDay, type AnswerRow } from '@/lib/accuracyTrend'
import {
  focusQuestion, objectiveGroups, objectiveStandings, practiceFor,
  type ObjectiveStanding, type SlowAnswer,
} from '@/lib/analyticsInsights'
import { formatMarks } from '@/lib/analyticsSummary'
import { dayHeading } from '@/lib/todayAnalytics'
import { DIFFICULTY_LABEL } from '@/lib/difficultyBreakdown'
import { clock, type SectionLeak } from '@/lib/performanceAnalytics'
import { questionPreview } from '@/lib/questionPreview'
import { buildMasteryLookup, resolveConceptState } from '@/lib/conceptMatch'
import { ANSWER_FILL, ANSWER_TEXT } from '@/lib/answerState'
import type { ExamObjective } from '@/lib/examPage'
import type { ConceptMasteryRecord } from '@/lib/mastery'
import type { Question } from '@/lib/parser'
import type { WikiTopic } from '@/lib/wikiParser'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { PopupFoot } from '@/components/ui/Popup'
import { OUTLINE_CARD, OUTLINE_TILE, ROW_CARD } from '@/components/ui/OutlineCard'
import { LevelSquare } from '@/components/LevelSquare'
import { levelSquareLabel } from '@/lib/levelSquare'
import { MarkdownText } from '@/components/MarkdownText'

const DASH = '–'

function plural(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`
}

/** The concept a question is filed under first, as its page names it. */
function firstConcept(q: Question): string | null {
  const link = q.wiki_link[0]
  if (!link) return null
  return link.replace(/\+/g, ' ').replace(/\.md$/i, '').split('/').filter(Boolean).pop() ?? null
}

/** "Loss Trend · Hard". */
function questionMeta(q: Question): string {
  return [firstConcept(q), DIFFICULTY_LABEL[q.difficulty]].filter(Boolean).join(' · ')
}

export function BackHeader({ title, onBack, trailing, backLabel = 'Back to Analytics' }: { title: string; onBack: () => void; trailing?: ReactNode; backLabel?: string }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={onBack} aria-label={backLabel} className="-ml-1.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground/10">
          <ChevronLeft aria-hidden="true" className="h-5 w-5 -translate-x-px" />
        </span>
      </button>
      <h3 className="min-w-0 flex-1 text-title font-bold leading-tight">{title}</h3>
      {trailing}
    </div>
  )
}

/** One question in a list: a line of its prompt, its concept and difficulty, and what sits on the right. */
export function QuestionRow({ question, trailing }: { question: Question; trailing?: ReactNode }) {
  const preview = questionPreview(question, '', 110)
  return (
    <li className="grid min-h-[60px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5">
      <span className="flex min-w-0 flex-col gap-0.5">
        <MarkdownText inline className="line-clamp-2 text-[15px] leading-snug">{preview || question.id}</MarkdownText>
        <span className="text-sm text-muted-foreground">{questionMeta(question)}</span>
      </span>
      {trailing}
    </li>
  )
}

/** How much of it was right: green along a grey track. `label` says it in words. */
export function RightBar({ correct, answered, label }: { correct: number; answered: number; label?: string }) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className="block h-1.5 w-full overflow-hidden rounded-full bg-border"
    >
      {correct > 0 && <span className={cn('block h-full rounded-full', ANSWER_FILL.correct)} style={{ width: `${(100 * correct) / answered}%` }} />}
    </span>
  )
}

/** A dot per try, oldest first, in the answer colours. */
export function TryDots({ tries }: { tries: readonly boolean[] }) {
  return (
    <span aria-label={tries.map(t => (t ? 'right' : 'missed')).join(', then ')} role="img" className="flex shrink-0 gap-1">
      {tries.map((t, i) => (
        <span key={i} className={cn('h-2.5 w-2.5 rounded-full', ANSWER_FILL[t ? 'correct' : 'incorrect'])} />
      ))}
    </span>
  )
}

// ── A section ───────────────────────────────────────────────────────────────

export interface SectionViewProps {
  topic: WikiTopic
  /** The exam page's card for the section, for its numbered objectives; null when the page couldn't be read. */
  objective: ExamObjective | null
  leak: SectionLeak
  rows: readonly AnswerRow[]
  questionsById: ReadonlyMap<string, Question>
  bank: readonly Question[]
  examRecords: readonly ConceptMasteryRecord[]
  span: number
  onBack: () => void
  onPractice: (id: string) => void
  onConcept?: (name: string) => void
}

function ConceptPill({ name, answered, correct, state, onOpen }: {
  name: string; answered: number; correct: number
  state: ReturnType<typeof resolveConceptState>
  onOpen?: () => void
}) {
  const tried = answered > 0
  const good = tried && correct / answered >= 0.6
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={!onOpen}
      aria-label={`${name}: ${tried ? `${correct} of ${answered} right` : 'not tried'}. ${levelSquareLabel(state)}`}
      className={cn(
        'flex min-h-[34px] items-center gap-2 rounded-full border py-1 pl-2 pr-3 text-left text-[13px] disabled:cursor-default',
        tried ? 'border-border' : 'border-dashed border-border',
      )}
    >
      <LevelSquare state={state} size="xs" decorative />
      <span>{name}</span>
      {tried && (
        <span className={cn('font-bold tabular-nums', ANSWER_TEXT[good ? 'correct' : 'incorrect'])}>{correct}/{answered}</span>
      )}
    </button>
  )
}

function ObjectiveCard({ o, state, onConcept }: {
  o: ObjectiveStanding
  state: (name: string) => ReturnType<typeof resolveConceptState>
  onConcept?: (name: string) => void
}) {
  const tried = o.answered > 0
  return (
    <li className={cn(OUTLINE_TILE, 'flex flex-col gap-3 p-4')}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <span className="line-clamp-3 text-[15px] leading-snug">
          {o.code && <span className="font-bold">{o.code}. </span>}
          {o.text}
        </span>
        <span className={cn('whitespace-nowrap text-[15px] font-bold tabular-nums', !tried && 'font-medium text-muted-foreground')}>
          {!tried ? 'Not tried' : o.marks === null ? `${o.correct}/${o.answered}` : `−${formatMarks(o.marks)}`}
          {tried && o.marks !== null && <span className="sr-only"> marks lost</span>}
        </span>
      </div>
      {tried && (
        <RightBar correct={o.correct} answered={o.answered} />
      )}
      {o.concepts.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {[...o.concepts].sort((a, b) => Number(b.answered > 0) - Number(a.answered > 0)).map(c => (
            <ConceptPill
              key={c.name}
              {...c}
              state={state(c.name)}
              onOpen={onConcept ? () => onConcept(c.name) : undefined}
            />
          ))}
        </div>
      )}
    </li>
  )
}

/** A section opened: its learning objectives, each with its concepts and the marks its misses cost. */
export function SectionView({
  topic, objective, leak, rows, questionsById, bank, examRecords, span, onBack, onPractice, onConcept,
}: SectionViewProps) {
  const standings = useMemo(
    () => objectiveStandings(objectiveGroups(objective, topic), rows, questionsById, leak),
    [objective, topic, rows, questionsById, leak],
  )
  const state = useMemo(() => {
    const lookup = buildMasteryLookup(examRecords as ConceptMasteryRecord[])
    const byName = new Map(topic.concepts.map(c => [c.name.toLowerCase(), c]))
    const now = new Date()
    return (name: string) => resolveConceptState(lookup, byName.get(name.toLowerCase()) ?? { name }, now)
  }, [examRecords, topic])

  // One question: the section's own next one, else one on a concept not tried.
  const practice = useMemo(
    () => focusQuestion(rows, bank, { topics: [topic] })?.questionId
      ?? practiceFor(topic.concepts.map(c => c.name), bank, rows, 1).ids[0],
    [topic, bank, rows],
  )

  const tried = standings.filter(o => o.answered > 0).length
  const share = Math.round(leak.share)
  return (
    <div data-testid="analytics-section" className="flex flex-col gap-5">
      <BackHeader title={topic.name} onBack={onBack} trailing={<span className="shrink-0 text-sm">{span} days</span>} />
      <dl className={cn(OUTLINE_CARD, 'grid grid-cols-3 gap-3 p-[18px]')}>
        <div className="flex flex-col-reverse justify-end gap-0.5">
          <dt className="text-[13px]">marks lost of {share}</dt>
          <dd className="text-[26px] font-bold leading-none tabular-nums">{leak.marksLost === null ? DASH : formatMarks(leak.marksLost)}</dd>
        </div>
        <div className="flex flex-col-reverse justify-end gap-0.5">
          <dt className="text-[13px]">{leak.correct} of {leak.answered} right</dt>
          <dd className="text-[26px] font-bold leading-none tabular-nums">
            {leak.answered === 0 ? DASH : `${Math.round((100 * leak.correct) / leak.answered)}%`}
          </dd>
        </div>
        <div className="flex flex-col-reverse justify-end gap-0.5">
          <dt className="text-[13px]">of {plural(standings.length, 'objective')} tried</dt>
          <dd className="text-[26px] font-bold leading-none tabular-nums">{tried}</dd>
        </div>
      </dl>

      <section aria-labelledby="analytics-objectives" className="flex flex-col gap-2.5">
        <h4 id="analytics-objectives" className="px-1 text-lg font-bold">Learning Objectives</h4>
        <ul className="flex flex-col gap-2.5">
          {standings.map((o, i) => <ObjectiveCard key={`${o.code ?? ''}${i}`} o={o} state={state} onConcept={onConcept} />)}
        </ul>
      </section>

      {practice && (
        <PopupFoot>
          <Button size="main" className="w-full" onClick={() => onPractice(practice)}>
            Practice 1 question
          </Button>
        </PopupFoot>
      )}
    </div>
  )
}

// ── A day ───────────────────────────────────────────────────────────────────

type DayTab = 'all' | 'missed' | 'slowest'

export interface DayViewProps {
  day: AccuracyDay
  rows: readonly AnswerRow[]
  questionsById: ReadonlyMap<string, Question>
  dayOf: (iso: string) => string
  onBack: () => void
  onPractice: (id: string) => void
  /** The back button's name; Analytics' by default. */
  backLabel?: string
}

/** One day opened: its questions, right and wrong, with the misses to retry. */
export function DayView({ day, rows, questionsById, dayOf, onBack, onPractice, backLabel }: DayViewProps) {
  const [tab, setTab] = useState<DayTab>('all')
  const questions = useMemo(() => dayQuestions(day).filter(q => questionsById.has(q.questionId)), [day, questionsById])
  const seconds = useMemo(() => {
    const out = new Map<string, number>()
    for (const r of rows) {
      if (dayOf(r.answered_at) !== day.day || !r.time_spent_seconds || r.time_spent_seconds <= 0) continue
      out.set(r.question_id, (out.get(r.question_id) ?? 0) + r.time_spent_seconds)
    }
    return out
  }, [rows, day, dayOf])
  const missed = questions.filter(q => q.correct < q.answered)
  // The miss to retry: one whose last answer is still wrong, else the first.
  const retry = useMemo(() => {
    const last = new Map([...rows].sort((a, b) => a.answered_at.localeCompare(b.answered_at)).map(r => [r.question_id, r.is_correct]))
    const missedIds = questions.filter(q => q.correct < q.answered).map(q => q.questionId)
    return missedIds.find(id => last.get(id) === false) ?? missedIds[0]
  }, [rows, questions])
  const shown = tab === 'missed'
    ? missed
    : tab === 'slowest'
      ? questions.filter(q => seconds.has(q.questionId)).sort((a, b) => seconds.get(b.questionId)! - seconds.get(a.questionId)!).slice(0, 5)
      : questions
  const strip = [...day.answers].reverse()
  const totalSeconds = [...seconds.values()].reduce((a, b) => a + b, 0)
  const tabs: { id: DayTab; label: string }[] = [
    { id: 'all', label: `All ${questions.length}` },
    { id: 'missed', label: `Missed ${missed.length}` },
    ...(seconds.size > 0 ? [{ id: 'slowest' as const, label: 'Slowest' }] : []),
  ]

  return (
    <div data-testid="analytics-day" className="flex flex-col gap-5">
      <BackHeader title={dayHeading(day.day)} onBack={onBack} backLabel={backLabel} />
      <div className="flex flex-col gap-2.5">
        <div className="flex items-baseline gap-2.5">
          <span className="text-[40px] font-bold leading-none tabular-nums">{day.correct} of {day.answered}</span>
          <span className="text-base font-medium">right</span>
          {totalSeconds >= 60 && <span className="ml-auto text-sm tabular-nums">{Math.round(totalSeconds / 60)} min</span>}
        </div>
        <span aria-hidden="true" className="flex gap-[3px]">
          {strip.map((a, i) => (
            <span key={i} className={cn('h-2 min-w-0 flex-1 rounded-[2px]', ANSWER_FILL[a.correct ? 'correct' : 'incorrect'])} />
          ))}
        </span>
      </div>

      <div role="group" aria-label="Show" className="flex gap-1.5">
        {tabs.map(t => (
          <button
            key={t.id}
            type="button"
            aria-pressed={t.id === tab}
            onClick={() => setTab(t.id)}
            className={cn(
              'h-9 rounded-full px-3.5 text-sm',
              t.id === tab ? 'bg-foreground font-bold text-ground' : 'border border-border font-semibold',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {shown.length > 0 && <ul className={ROW_CARD}>
        {shown.map(q => (
          <QuestionRow
            key={q.questionId}
            question={questionsById.get(q.questionId)!}
            trailing={
              <span className="flex items-center gap-2.5">
                {seconds.has(q.questionId) && <span className="text-sm tabular-nums">{clock(seconds.get(q.questionId)!)}</span>}
                <TryDots tries={day.answers.filter(a => a.questionId === q.questionId).reverse().map(a => a.correct)} />
              </span>
            }
          />
        ))}
      </ul>}
      {shown.length === 0 && <p className="text-[15px]">No misses this day.</p>}

      {missed.length > 0 && (
        <PopupFoot>
          <Button size="main" className="w-full" onClick={() => onPractice(retry)}>
            Retry 1 miss
          </Button>
        </PopupFoot>
      )}
    </div>
  )
}

// ── The slowest ─────────────────────────────────────────────────────────────

export interface SlowViewProps {
  answers: readonly SlowAnswer[]
  allowed: number
  per: 'question' | 'point'
  questionsById: ReadonlyMap<string, Question>
  onBack: () => void
  onPractice: (id: string) => void
}

/** The slowest questions of the span against the exam's pace. */
export function SlowView({ answers, allowed, per, questionsById, onBack, onPractice }: SlowViewProps) {
  return (
    <div data-testid="analytics-slowest" className="flex flex-col gap-5">
      <BackHeader title="Slowest questions" onBack={onBack} />
      <p className="text-[15px] leading-normal">
        Exam pace: {clock(allowed)} a {per}
      </p>
      <ul className={ROW_CARD}>
        {answers.map(a => (
          <QuestionRow
            key={a.questionId}
            question={questionsById.get(a.questionId)!}
            trailing={
              <span className="flex items-center gap-2.5">
                <span className="text-[15px] font-bold tabular-nums">{clock(a.perUnit)}</span>
                <TryDots tries={[a.correct]} />
              </span>
            }
          />
        ))}
      </ul>
      {answers.length > 0 && (
        <PopupFoot>
          <Button size="main" className="w-full" onClick={() => onPractice(answers[0].questionId)}>
            Practice {answers.length === 1 ? 'this one' : 'the first one'}
          </Button>
        </PopupFoot>
      )}
    </div>
  )
}
