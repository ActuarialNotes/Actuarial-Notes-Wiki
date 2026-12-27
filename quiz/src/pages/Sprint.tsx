import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { Check, ChevronRight, Delete, X } from 'lucide-react'
import { HeaderBack } from '@/components/nav/Places'
import { AnswerRow } from '@/components/session/AnswerFeedback'
import { MarksBar } from '@/components/sprint/MarksBar'
import { Formula, MathLabel, plainLabel, SkillRow } from '@/components/sprint/SprintParts'
import { StreakCompleteOverlay } from '@/components/StreakCompleteOverlay'
import { Button } from '@/components/ui/button'
import { GROUND, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { StickyFoot } from '@/components/ui/StickyFoot'
import { SPRINT_SKILLS, type SprintSkill } from '@/data/sprintSkills'
import { useAuth } from '@/hooks/useAuth'
import { useBack } from '@/hooks/useBack'
import { openConceptOverlay } from '@/hooks/useConceptPopup'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { isTypingTarget } from '@/hooks/useKeyboard'
import { useQuizExamScreen } from '@/hooks/useQuizExamScreen'
import { track } from '@/lib/analytics'
import { STREAK_ENABLED } from '@/lib/featureFlags'
import { levelNumber } from '@/lib/mastery'
import { quizExamFor } from '@/lib/quizBuilder'
import { playSound, resetSoundCombo } from '@/lib/soundEngine'
import {
  answerSprint, bestLine, chosenSkills, clockText, formatAnswer, isAutomatic, nextCalculation, rightCount,
  skillSeconds, slowestFirst, SPRINT_SECONDS, startSprint, STREAK_RIGHT, typedAnswer, typeKey, UNTIMED_COUNT,
  untimedDone, withAnswer, withSprint, type Sprint as SprintState,
} from '@/lib/sprint'
import { loadSprints, saveSprints, SPRINTS_PATH, type SprintRecord } from '@/lib/sprintStore'
import { recordStreakActivity } from '@/lib/streakStore'
import { cn } from '@/lib/utils'

// One sprint and its results (docs/sprints.md), `/sprint`: a session screen,
// with no navigation of its own but the cross. The clock counts answering
// time only: it stands still while an answer is marked, right or wrong.

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫']
const KEY_NAME: Record<string, string> = { '⌫': 'Delete', '.': 'Point' }

/** A frame longer than this is a page that was hidden or held up, not thinking. */
const MAX_FRAME_SECONDS = 0.25

/**
 * How long the results stand before the streak popup: a reader still typing as
 * the time runs out would press Enter straight through it.
 */
const STREAK_POPUP_DELAY_MS = 900

/** How long a right answer's popup stands before the next calculation, unless its formula is opened. */
const RIGHT_POPUP_MS = 1500

const ROW_FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export default function Sprint() {
  const { topic, focusLoading } = useQuizExamScreen()
  const { state } = useLocation()
  const { levelOf } = useConceptLevels()
  const exam = topic ? quizExamFor(topic) : undefined
  const skills = exam ? SPRINT_SKILLS[exam.progressKey] : undefined

  if (!topic && focusLoading) return null
  if (!exam || !skills) return <Navigate to={SPRINTS_PATH} replace />

  // The skills the Sprints screen started it on; opened by its address, the reader's own.
  const asked = (state as { skills?: unknown } | null)?.skills
  const pool = chosenSkills(
    skills,
    Array.isArray(asked) ? asked as string[] : loadSprints(exam.progressKey).skills,
    concept => levelNumber(levelOf(concept)) >= 1,
  )
  return <Session key={exam.progressKey} exam={exam.progressKey} chosen={pool} />
}

type Phase = 'answering' | 'right' | 'missed' | 'finished'

function Session({ exam, chosen }: { exam: string; chosen: SprintSkill[] }) {
  const { user } = useAuth()
  // The pool as the sprint began: a level read later doesn't change it under the reader.
  const [skills] = useState(chosen)
  const [record, setRecord] = useState(() => loadSprints(exam))
  /** The record as this sprint began, for what it was against. */
  const [before, setBefore] = useState(record)
  const [sprint, setSprint] = useState(() => startSprint(skills, record.clock, record.times, Math.random))
  const [phase, setPhase] = useState<Phase>('answering')
  const [typed, setTyped] = useState('')
  const [streakDue, setStreakDue] = useState(false)
  const [formulaOpen, setFormulaOpen] = useState(false)

  // The clock moves every frame, so it is kept and drawn outside React.
  const left = useRef(SPRINT_SECONDS)
  const spent = useRef(0)
  const barRef = useRef<HTMLSpanElement>(null)
  const timeRef = useRef<HTMLSpanElement>(null)

  const drawClock = useCallback(() => {
    if (!sprint.clock) return
    if (barRef.current) barRef.current.style.width = `${(Math.max(0, left.current) / SPRINT_SECONDS) * 100}%`
    if (timeRef.current) timeRef.current.textContent = clockText(left.current)
  }, [sprint.clock])

  function keep(next: SprintRecord) {
    setRecord(next)
    saveSprints(exam, next)
  }

  function begin(pool: readonly SprintSkill[]) {
    left.current = SPRINT_SECONDS
    spent.current = 0
    setBefore(record)
    setSprint(startSprint(pool, record.clock, record.times, Math.random))
    setTyped('')
    setStreakDue(false)
    setFormulaOpen(false)
    setPhase('answering')
    resetSoundCombo('correct')
    window.scrollTo(0, 0)
  }

  function finish(done: SprintState, kept: SprintRecord) {
    keep(withSprint(kept, done, new Date().toISOString()))
    setSprint(done)
    setPhase('finished')
    window.scrollTo(0, 0)
    playSound('complete')
    const right = rightCount(done.log)
    track('sprint_finished', {
      exam,
      clock: done.clock,
      right,
      answered: done.log.length,
      skills: done.pool.length,
      automatic: done.pool.filter(s => isAutomatic(kept.times[s.id])).length,
    })
    if (STREAK_ENABLED && right >= STREAK_RIGHT) {
      void recordStreakActivity(user?.id ?? null)
      setStreakDue(true)
    }
  }

  function advance(from: SprintState, kept: SprintRecord) {
    if (untimedDone(from)) return finish(from, kept)
    spent.current = 0
    setTyped('')
    setFormulaOpen(false)
    setSprint(nextCalculation(from, kept.times, Math.random))
    setPhase('answering')
  }

  function check() {
    const answer = typedAnswer(typed)
    if (phase !== 'answering' || answer === null) return
    const marked = answerSprint(sprint, answer)
    const { skill, right } = marked.log[marked.log.length - 1]!
    const kept = { ...record, times: { ...record.times, [skill]: withAnswer(record.times[skill], right, spent.current) } }
    playSound('check')
    if (right) playSound('correct')
    else resetSoundCombo('correct')
    keep(kept)
    setSprint(marked)
    setFormulaOpen(false)
    setPhase(right ? 'right' : 'missed')
  }

  // The clock and the keys outlive a render, and act on the latest one.
  const latest = useRef({ timeUp: () => {}, next: () => {}, key: (_: KeyboardEvent) => {} })
  latest.current = {
    timeUp: () => finish(sprint, record),
    next: () => advance(sprint, record),
    key: e => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTypingTarget(e)) return
      // The concept reader, or a dialog, has the keyboard while it is open.
      if (document.documentElement.dataset.conceptSplitOpen || document.querySelector('[aria-modal="true"]')) return
      if (e.key === 'Enter') {
        // Enter on the cross or on the concept's row is that control's.
        if ((e.target as HTMLElement | null)?.closest?.('a, [data-own-enter]')) return
        if (phase === 'finished') return
        e.preventDefault()
        if (e.repeat) return
        if (phase === 'answering') check()
        else advance(sprint, record)
      } else if (phase === 'answering') {
        const key = e.key === 'Backspace' ? '⌫' : e.key === ',' ? '.' : e.key
        if (!KEYS.includes(key)) return
        e.preventDefault()
        setTyped(t => typeKey(t, key))
      }
    },
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => latest.current.key(e)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    drawClock()
    if (phase !== 'answering') return
    let previous = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const passed = Math.min(MAX_FRAME_SECONDS, Math.max(0, (now - previous) / 1000))
      previous = now
      // The search laid over the sprint holds the clock.
      if (!document.querySelector('[aria-modal="true"]')) {
        spent.current += passed
        left.current -= passed
      }
      if (sprint.clock && left.current <= 0) return latest.current.timeUp()
      drawClock()
      frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [phase, sprint, drawClock])

  useEffect(() => {
    if (phase !== 'right' || formulaOpen) return
    const id = window.setTimeout(() => latest.current.next(), RIGHT_POPUP_MS)
    return () => window.clearTimeout(id)
  }, [phase, formulaOpen])

  if (phase === 'finished') {
    return (
      <Results
        sprint={sprint}
        before={before}
        record={record}
        streakDue={streakDue}
        slowest={skills.length > 3 ? slowestFirst(skills, record.times).slice(0, 3) : null}
        onAgain={begin}
      />
    )
  }

  const { calculation } = sprint
  const last = sprint.log[sprint.log.length - 1]
  const missed = phase === 'missed'
  const right = phase === 'right'
  const answering = phase === 'answering'
  // Waiting on the reader. A right answer moves on by itself, so its clock only stands still.
  const paused = missed || (right && formulaOpen)
  const spoken = `${calculation.givens.map(([l, v]) => `${plainLabel(l)} ${v}`).join(', ')}. ${plainLabel(calculation.ask)}?`

  return (
    <div className={cn(GROUND, 'flex min-h-dvh flex-col')} data-testid="sprint">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-6 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex h-11 items-center gap-3">
          <Leave />
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-border" aria-hidden="true">
            <span
              ref={barRef}
              className="block h-full rounded-full bg-foreground"
              style={sprint.clock ? undefined : { width: `${(sprint.log.length / UNTIMED_COUNT) * 100}%` }}
            />
          </span>
          {paused ? (
            <span className="shrink-0 text-base font-semibold">Paused</span>
          ) : (
            <span
              ref={timeRef}
              role={sprint.clock ? 'timer' : undefined}
              className="min-w-[44px] shrink-0 text-right text-base font-semibold tabular-nums"
              data-testid="sprint-clock"
            >
              {sprint.clock ? null : `${sprint.log.length + (right ? 0 : 1)} of ${UNTIMED_COUNT}`}
            </span>
          )}
        </div>

        <p className="sr-only" role="status">
          {missed ? `Not right. ${last!.worked}` : right ? `Correct. ${formatAnswer(calculation)}` : spoken}
        </p>

        <div className={cn('flex flex-1 flex-col gap-5 pt-6', !missed && 'justify-center')}>
          <dl aria-hidden={!missed || undefined}>
            {calculation.givens.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4 border-b border-border py-2.5 text-lg">
                <dt><MathLabel>{label}</MathLabel></dt>
                <dd className="font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex min-h-[48px] items-baseline justify-between gap-4 text-[22px] font-bold" data-testid="sprint-ask">
            <span><MathLabel>{calculation.ask}</MathLabel></span>
            {!missed && (
              <span className="flex items-baseline text-[32px] leading-none tabular-nums" data-testid="sprint-typed">
                {typed}
                {answering && <span aria-hidden="true" className="mx-0.5 h-8 w-[2px] self-center bg-foreground" />}
                {calculation.unit}
              </span>
            )}
          </div>
          {missed && (
            <div className="flex flex-col gap-2.5" data-testid="sprint-miss">
              <AnswerRow state="incorrect" solid={false} yours>{typed}{calculation.unit}</AnswerRow>
              <AnswerRow state="correct" solid>{formatAnswer(calculation)}</AnswerRow>
              <p className="pt-2 text-[17px] tabular-nums">{last!.worked}</p>
              <Formula calculation={calculation} className="pb-2" />
              <ConceptRow concept={sprint.skill.concept} className={cn(OUTLINE_TILE, 'hover:border-foreground')} />
            </div>
          )}
        </div>
      </div>

      <StickyFoot className="border-t-0" innerClassName="max-w-[25.5rem]">
        {missed ? (
          <Button size="main" className="w-full" autoFocus onClick={() => advance(sprint, record)}>Next</Button>
        ) : (
          <>
            {/* One cell for the keypad and what covers it, so nothing on screen moves as it comes and goes. */}
            <div className="grid [&>*]:col-start-1 [&>*]:row-start-1">
              <div
                className={cn('grid content-end grid-cols-3 gap-2', (right || formulaOpen) && 'invisible')}
                role="group"
                aria-label="Keypad"
              >
                {KEYS.map(k => (
                  <button
                    key={k}
                    type="button"
                    aria-label={KEY_NAME[k] ?? k}
                    data-sound="keypadKey"
                    onClick={() => setTyped(t => typeKey(t, k))}
                    className={cn(ROW_FOCUS, 'flex h-[52px] touch-manipulation select-none items-center justify-center rounded-[14px] border border-border text-[22px] font-semibold tabular-nums hover:bg-foreground/5 active:bg-foreground/10')}
                  >
                    {k === '⌫' ? <Delete className="h-6 w-6" aria-hidden /> : k}
                  </button>
                ))}
              </div>
              {answering && formulaOpen && (
                <div className="flex flex-col justify-center rounded-[22px] border-[1.5px] border-foreground px-5 py-4" data-testid="sprint-formula">
                  <Formula calculation={calculation} />
                </div>
              )}
              {right && (
                <div
                  className="sprint-right-in flex flex-col justify-center gap-3 rounded-[22px] bg-answer-correct px-5 py-4 text-ground"
                  data-testid="sprint-right"
                >
                  <p className="flex items-center gap-2 text-lg font-bold">
                    <Check className="h-6 w-6 shrink-0" strokeWidth={3} aria-hidden="true" />
                    Correct
                  </p>
                  {formulaOpen ? (
                    <>
                      <p className="text-[17px] font-semibold tabular-nums">{last!.worked}</p>
                      <Formula calculation={calculation} />
                      <ConceptRow concept={sprint.skill.concept} className="rounded-2xl border-[1.5px] border-ground" />
                    </>
                  ) : (
                    <p className="text-[44px] font-bold leading-none tabular-nums">{formatAnswer(calculation)}</p>
                  )}
                </div>
              )}
            </div>
            <div className="flex gap-2.5">
              {!(right && formulaOpen) && (
                <Button
                  variant="edge"
                  size="main"
                  className="flex-1 touch-manipulation px-4"
                  data-own-enter
                  aria-expanded={formulaOpen}
                  onClick={e => {
                    setFormulaOpen(open => !open)
                    // Pressed rather than reached by Tab: Enter goes back to being Check.
                    if (e.detail > 0) e.currentTarget.blur()
                  }}
                >
                  {formulaOpen ? 'Keypad' : 'Formula'}
                </Button>
              )}
              {right ? (
                <Button key="next" size="main" className="flex-1 touch-manipulation px-4" onClick={() => advance(sprint, record)}>
                  Next
                </Button>
              ) : (
                <Button
                  key="check"
                  size="main"
                  className="flex-1 touch-manipulation px-4"
                  data-sound="none"
                  disabled={typedAnswer(typed) === null}
                  onClick={check}
                >
                  Check
                </Button>
              )}
            </div>
          </>
        )}
      </StickyFoot>
    </div>
  )
}

/** The skill's concept, named once the answer is in; a tap opens its page over the sprint. */
function ConceptRow({ concept, className }: { concept: string; className: string }) {
  return (
    <button
      type="button"
      data-own-enter
      onClick={() => openConceptOverlay([concept])}
      className={cn(ROW_FOCUS, 'flex min-h-[54px] w-full items-center gap-3 px-4 text-left text-base font-medium', className)}
    >
      <span className="min-w-0 flex-1">{concept}</span>
      <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
    </button>
  )
}

function Leave() {
  const back = useBack({ to: SPRINTS_PATH, label: 'Sprints' })
  return (
    <Link
      to={back.to}
      onClick={back.onLinkClick}
      aria-label="Stop the sprint"
      className={cn(ROW_FOCUS, '-ml-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full')}
    >
      <X className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
    </Link>
  )
}

function Results({ sprint, before, record, streakDue, slowest, onAgain }: {
  sprint: SprintState
  before: SprintRecord
  record: SprintRecord
  streakDue: boolean
  slowest: SprintSkill[] | null
  onAgain: (pool: readonly SprintSkill[]) => void
}) {
  const back = useBack({ to: SPRINTS_PATH, label: 'Sprints' })
  const headingRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => { headingRef.current?.focus({ preventScroll: true }) }, [])
  const [streakOpen, setStreakOpen] = useState(false)
  useEffect(() => {
    if (!streakDue) return
    const id = window.setTimeout(() => setStreakOpen(true), STREAK_POPUP_DELAY_MS)
    return () => window.clearTimeout(id)
  }, [streakDue])

  const right = rightCount(sprint.log)
  const line = bestLine(sprint, before.best)
  const missed = sprint.log.filter(a => !a.right)
  const missedConcepts = [...new Set(missed.map(a => a.concept))]
  const tried = new Set(sprint.log.map(a => a.skill))
  const rows = slowestFirst(sprint.pool, record.times).filter(s => tried.has(s.id))

  return (
    <div className={cn(GROUND, 'flex min-h-dvh flex-col')} data-testid="sprint-results">
      <div className="mx-auto w-full max-w-md flex-1 px-5 pb-8 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex h-11 items-center gap-1">
          <HeaderBack back={back} />
          <span className="text-base font-semibold">Sprint finished</span>
        </div>
        <h1 ref={headingRef} tabIndex={-1} className="mt-4 flex items-baseline gap-2.5 outline-none">
          <span className="text-[64px] font-bold leading-none tracking-[-0.03em] tabular-nums">{right}</span>{' '}
          <span className="text-[22px] font-medium">right</span>
        </h1>
        {line && <p className="mt-2 text-base" data-testid="sprint-best">{line}</p>}
        {sprint.log.length > 0 && <div className="mt-4"><MarksBar marks={sprint.log.map(a => a.right)} /></div>}

        {missed.length > 0 && (
          <section className="mt-7">
            <h2 className="text-lg font-bold">To fix</h2>
            <ul>
              {missed.map((a, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => openConceptOverlay(missedConcepts, missedConcepts.indexOf(a.concept))}
                    className={cn(ROW_FOCUS, 'flex min-h-[60px] w-full items-center gap-3 border-b border-border py-2.5 text-left')}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-medium leading-snug">{a.concept}</span>
                      <span className="block text-[15px] tabular-nums">{a.worked}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {rows.length > 0 && (
          <section className="mt-7">
            <h2 className="text-lg font-bold">Your times</h2>
            <ul>
              {rows.map(s => (
                <SkillRow key={s.id} name={s.concept} times={record.times[s.id]} before={skillSeconds(before.times[s.id])} />
              ))}
            </ul>
          </section>
        )}
      </div>

      <StickyFoot innerClassName="max-w-[25.5rem]">
        {slowest && <Button variant="edge" className="w-full" onClick={() => onAgain(slowest)}>Sprint my slowest 3</Button>}
        <Button size="main" className="w-full" onClick={() => onAgain(sprint.pool)}>Go again</Button>
      </StickyFoot>

      {streakOpen && <StreakCompleteOverlay onResolved={() => {}} />}
    </div>
  )
}
