// The placement quiz (lib/placement.ts, roadmap L17), opened from its card on
// Practice: choose the exam on the list Add an exam uses, answer two or three
// easy questions, then see where to start and the exam question that starts
// there. No answer is marked as it goes: this finds a starting point, and a
// verdict on each would make it an ordinary quiz.
//
// Lazy from Practice's home, which is in the first paint.

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import rawQuestions from 'virtual:placement-questions'
import { ExamLogo } from '@/components/ExamLogo'
import { MarkdownText } from '@/components/MarkdownText'
import { AddExamList, CloseButton, type ExamOffer } from '@/components/switcher/AddExamFlow'
import { Button } from '@/components/ui/button'
import { OUTLINE_ROW_RULE } from '@/components/ui/OutlineCard'
import { Popup, PopupFoot } from '@/components/ui/Popup'
import { trackPlacementAnswered, trackPlacementFinished, trackPlacementShown } from '@/lib/analytics'
import { PLACEMENT_EXAMS, hasPlacement, loadPlacement, placementLength, placementQuizUrl, readPlacement, savePlacement } from '@/lib/placement'
import { parseQuestion } from '@/lib/questionParser'
import { cn } from '@/lib/utils'

const FOCUS_RING = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'
const TEXT_BUTTON = cn('flex min-h-11 items-center rounded-md px-1 text-[15px] font-semibold underline-offset-4 hover:underline', FOCUS_RING)
const UNSURE = 'unsure'

/** What the reader's answers say about one objective. */
function standing(index: number, start: number, seen: ReadonlyMap<number, boolean>): string {
  if (index === start) return 'Start here'
  if (seen.get(index)) return 'Answered right'
  return index < start ? 'Probably fine' : 'Later'
}

const OFFER: ExamOffer = {
  title: 'Placement quiz',
  note: `Only ${Object.keys(PLACEMENT_EXAMS).map(key => `Exam ${key}`).join(' and ')} has one so far.`,
  available: hasPlacement,
}

/** The card's popup: the exam list, then that exam's quiz. */
export default function PlacementPopup({ onClose }: { onClose: () => void }) {
  const titleId = useId()
  const [examKey, setExamKey] = useState<string | null>(null)
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      {examKey === null
        ? <AddExamList offer={OFFER} onPick={exam => setExamKey(exam.key)} onClose={onClose} titleId={titleId} />
        : <PlacementTest examKey={examKey} onBack={() => setExamKey(null)} onClose={onClose} titleId={titleId} />}
    </Popup>
  )
}

function PlacementTest({ examKey, onBack, onClose, titleId }: {
  examKey: string
  onBack: () => void
  onClose: () => void
  titleId: string
}) {
  const exam = PLACEMENT_EXAMS[examKey]
  const navigate = useNavigate()
  const [answers, setAnswers] = useState(() => loadPlacement(examKey).answers)
  const [picked, setPicked] = useState<string | null>(null)
  const questions = useMemo(
    () => new Map((rawQuestions[examKey] ?? []).flatMap(raw => {
      const q = parseQuestion(raw)
      return q ? [[q.id, q] as const] : []
    })),
    [examKey],
  )

  const count = exam.steps.length
  const { ask, start, seen } = readPlacement(count, answers)
  const question = ask === null ? null : questions.get(exam.steps[ask].check) ?? null

  const shown = useRef(false)
  useEffect(() => {
    if (shown.current || !question || answers.length > 0) return
    shown.current = true
    trackPlacementShown({ exam: examKey })
  }, [question, answers.length, examKey])

  // Each question, and the result, is read from its own start.
  const headingRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const heading = headingRef.current
    heading?.focus({ preventScroll: true })
    heading?.closest('[role="dialog"]')?.scrollTo(0, 0)
  }, [answers.length])

  function keep(next: boolean[]) {
    setPicked(null)
    setAnswers(next)
    savePlacement(examKey, { answers: next })
  }

  function next() {
    if (!question || picked === null) return
    const right = picked === question.answer
    const after = [...answers, right]
    trackPlacementAnswered({ exam: examKey, question_id: question.id, number: after.length, is_correct: right, unsure: picked === UNSURE })
    const end = readPlacement(count, after).start
    if (end !== null) trackPlacementFinished({ exam: examKey, start: exam.steps[end]?.objective ?? 'mix', questions: after.length })
    keep(after)
  }

  function begin(at: number) {
    savePlacement(examKey, { answers, ...(at !== start && { fromBeginning: true }) })
    navigate(placementQuizUrl(exam, at))
  }

  const topRow = (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onBack}
        aria-label="Back to the exams"
        className={cn('-ml-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full', FOCUS_RING)}
      >
        <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
      </button>
      <ExamLogo examKey={examKey} size="md" />
      <span className="truncate text-[17px] font-semibold">Exam {examKey}</span>
      <CloseButton onClose={onClose} />
    </div>
  )

  if (start !== null) {
    const objective = exam.steps[start]?.objective
    return (
      <div className="flex flex-col gap-4" data-testid="placement-result">
        {topRow}
        <h2 id={titleId} ref={headingRef} tabIndex={-1} className="text-title font-bold leading-tight outline-none">
          {objective ? `Start with ${objective}` : 'Start with a mix'}
        </h2>
        <ul>
          {exam.steps.map((step, i) => (
            <li key={step.objective} className={cn('flex min-h-11 items-center gap-4 py-2.5 text-[15px]', OUTLINE_ROW_RULE, i === start && 'font-bold')}>
              <span className="min-w-0 flex-1">{step.objective}</span>
              <span className="shrink-0">{standing(i, start, seen)}</span>
            </li>
          ))}
        </ul>
        <p className="text-[15px]">This is only where you start. It doesn’t change your levels.</p>
        <div className="flex flex-wrap justify-between gap-x-4">
          {start > 0 && (
            <button type="button" className={TEXT_BUTTON} onClick={() => begin(0)}>Start from the beginning</button>
          )}
          <button type="button" className={TEXT_BUTTON} onClick={() => keep([])}>Take it again</button>
        </div>
        <PopupFoot>
          <Button size="main" className="w-full" onClick={() => begin(start)} data-testid="placement-first">
            First question
          </Button>
        </PopupFoot>
      </div>
    )
  }

  if (!question) return null
  const { min, max } = placementLength(count, answers)
  const options = [...question.options, { key: UNSURE, text: 'I don’t know' }]

  return (
    <div className="flex flex-col gap-4" data-testid="placement-test" data-question={question.id}>
      {topRow}
      <div>
        <h2 id={titleId} ref={headingRef} tabIndex={-1} className="text-lg font-bold leading-tight outline-none">Placement quiz</h2>
        <p className="text-[15px] tabular-nums">Question {answers.length + 1} of {min === max ? max : `${min} or ${max}`}</p>
      </div>
      <div key={question.id} className="flex flex-col gap-4">
        <MarkdownText className="text-[17px] leading-snug">{question.stem}</MarkdownText>
        <div className="flex flex-col gap-2" role="group" aria-label="Answers">
          {options.map(option => (
            <button
              key={option.key}
              type="button"
              aria-pressed={picked === option.key}
              onClick={() => setPicked(option.key)}
              data-option={option.key}
              className={cn(
                'flex min-h-[52px] items-start gap-3 rounded-[18px] border px-4 py-3.5 text-left text-base transition-colors',
                FOCUS_RING,
                picked === option.key ? 'border-foreground ring-1 ring-inset ring-foreground' : 'border-border hover:border-foreground',
              )}
            >
              <span className="w-5 shrink-0 font-semibold" aria-hidden="true">{option.key === UNSURE ? '?' : option.key}</span>
              <span className="min-w-0 flex-1">
                {option.key !== UNSURE && <span className="sr-only">{option.key}. </span>}
                <MarkdownText inline>{option.text}</MarkdownText>
              </span>
            </button>
          ))}
        </div>
      </div>
      <PopupFoot>
        <Button size="main" className="w-full" disabled={picked === null} onClick={next} data-testid="placement-next">
          Next
        </Button>
      </PopupFoot>
    </div>
  )
}
