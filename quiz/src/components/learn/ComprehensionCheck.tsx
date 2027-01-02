// The Comprehension Check, as a sheet over a concept's page or the reader:
// three short questions on what the page says (lib/comprehensionQuestions.ts).
// The button that opens it is in the foot (hooks/useComprehensionCheck.tsx).
// Getting all three right marks the page read (hooks/useReadConcepts.ts); a
// missed one comes round again. It is apart from Practice: no level moves and
// nothing is recorded but the read mark.

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { MarkdownText } from '@/components/MarkdownText'
import { FactCheckBadge } from '@/components/FactCheckBadge'
import { Button } from '@/components/ui/button'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { ReadTick } from '@/components/learn/ReadMark'
import { useIsRead, useReadConcepts } from '@/hooks/useReadConcepts'
import {
  advanceCheck, answerCheck, checkDone, isLastAnswer, loadComprehensionQuestions, startCheck, type CheckQuestion, type CheckState,
} from '@/lib/comprehensionQuestions'
import { ANSWER_EDGE, ANSWER_FILL, ANSWER_TEXT } from '@/lib/answerState'
import type { Question } from '@/lib/parser'
import { cn } from '@/lib/utils'

function Dots({ questions, state }: { questions: readonly Question[]; state: CheckState }) {
  const right = state.right.length
  return (
    <span className="flex items-center gap-1.5" role="img" aria-label={`${right} of ${questions.length} right`}>
      {questions.map(q => (
        <span
          key={q.id}
          className={cn(
            'h-2.5 w-2.5 rounded-full',
            state.right.includes(q.id) ? ANSWER_FILL.correct : q.id === state.queue[0] ? 'bg-foreground' : 'bg-border',
          )}
        />
      ))}
    </span>
  )
}

function QuestionStep({
  question, state, again, onAnswer, onRecord,
}: {
  question: CheckQuestion
  state: CheckState
  /** The reader missed it earlier and it has come round again. */
  again: boolean
  onAnswer: (letter: string) => void
  /** The question's fact-check record opened or closed over the sheet. */
  onRecord: (open: boolean) => void
}) {
  const picked = state.picked
  const correct = picked === question.answer
  const verdictRef = useRef<HTMLParagraphElement>(null)
  // The verdict clears the held foot, so the reader sees it without scrolling.
  useEffect(() => { if (picked !== null) verdictRef.current?.scrollIntoView({ block: 'nearest' }) }, [picked])
  return (
    <div data-testid="comprehension-question" data-question={question.id}>
      {again && picked === null && <p className="mb-2 text-sm font-semibold">Try this one again</p>}
      <MarkdownText className="text-[17px] leading-snug">{question.stem}</MarkdownText>
      <div className="mt-4 flex flex-col gap-2" role="group" aria-label="Answers">
        {question.options.map(option => {
          const isKey = option.key === question.answer
          const isPick = option.key === picked
          return (
            <button
              key={option.key}
              type="button"
              disabled={picked !== null}
              onClick={() => onAnswer(option.key)}
              data-option={option.key}
              className={cn(
                'flex min-h-[52px] items-start gap-3 rounded-[18px] px-4 py-3.5 text-left text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground',
                picked === null && 'border border-border hover:border-foreground active:border-foreground',
                picked !== null && isKey && ANSWER_EDGE.correct,
                picked !== null && isPick && !isKey && ANSWER_EDGE.incorrect,
                picked !== null && !isKey && !isPick && 'border border-border opacity-60',
              )}
            >
              <span className="w-5 shrink-0 font-semibold" aria-hidden="true">{option.key}</span>
              <span className="min-w-0 flex-1">
                <span className="sr-only">{option.key}. </span>
                <MarkdownText inline>{option.text}</MarkdownText>
              </span>
            </button>
          )
        })}
      </div>
      {picked !== null && (
        <div className="mt-4" aria-live="polite">
          <p ref={verdictRef} className={cn('scroll-mb-32 text-base font-bold', correct ? ANSWER_TEXT.correct : ANSWER_TEXT.incorrect)}>
            {correct ? 'Correct' : `Incorrect. The answer is ${question.answer}.`}
          </p>
          <MarkdownText className="mt-2 text-[15px] leading-relaxed [&_li]:mt-1 [&_p+p]:mt-3 [&_ul]:mt-1.5 [&_ul]:list-disc [&_ul]:pl-5">{question.explanation}</MarkdownText>
          <div className="mt-4 flex justify-end">
            <FactCheckBadge verification={question.verification} contentPath={question.path} contentName={question.id} undated onOpenChange={onRecord} />
          </div>
        </div>
      )}
    </div>
  )
}

export function ComprehensionCheckSheet({
  concept, state, onState, onClose, practice,
}: {
  concept: string
  /** Where the reader stands, kept while the sheet is closed. Null when no check is under way. */
  state: CheckState | null
  onState: (state: CheckState | null) => void
  onClose: () => void
  /** The concept's Practice button, offered once the page is read. */
  practice?: ReactNode
}) {
  const [questions, setQuestions] = useState<CheckQuestion[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [recordOpen, setRecordOpen] = useState(false)
  const read = useIsRead(concept)
  const markRead = useReadConcepts(s => s.markRead)
  const nextRef = useRef<HTMLButtonElement>(null)
  const topRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    loadComprehensionQuestions(concept)
      .then(qs => { if (!cancelled) { setQuestions(qs); setFailed(qs.length === 0) } })
      .catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true }
  }, [concept])

  // Opening a page's first check starts it; a page already read shows that it is.
  const check = state ?? (questions && questions.length > 0 && !read ? startCheck(questions) : null)
  const current = check && questions ? questions.find(q => q.id === check.queue[0]) ?? null : null
  const picked = check?.picked ?? null

  useEffect(() => { if (picked !== null) nextRef.current?.focus({ preventScroll: true }) }, [picked])

  function answer(letter: string) {
    if (!check || !current) return
    const after = answerCheck(check, current, letter)
    // Read as soon as the last one is right: closing the sheet here loses nothing.
    if (isLastAnswer(after)) markRead(concept)
    onState(after)
  }

  function next() {
    if (!check) return
    const after = advanceCheck(check)
    onState(checkDone(after) ? null : after)
    requestAnimationFrame(() => topRef.current?.closest('[role="dialog"]')?.scrollTo({ top: 0 }))
  }

  const done = read && !state

  return (
    <Popup onClose={onClose} suspended={recordOpen} labelledBy="comprehension-check-title" className="on-paper">
      <div ref={topRef} data-testid="comprehension-check" className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <PopupTitle id="comprehension-check-title" className="min-w-0 flex-1">Comprehension Check</PopupTitle>
          {check && questions && <Dots questions={questions} state={check} />}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            data-sound="none"
            className="-mr-2.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>

        {failed && !done && <p className="text-base">Couldn’t load the questions. Close this and try again.</p>}

        {done && (
          <div className="flex flex-col items-center pb-2 pt-3 text-center" data-testid="comprehension-done">
            <span className="study-plan-check-in motion-reduce:animate-none"><ReadTick size="xl" /></span>
            <p className="mt-4 text-title font-bold">Read</p>
            <p className="mt-1 text-balance text-base">You got all {questions?.length || 3} questions on {concept} right.</p>
          </div>
        )}

        {check && current && (
          <QuestionStep
            key={`${current.id}:${check.right.length}:${check.queue.length}`}
            question={current}
            state={check}
            again={check.missed.includes(current.id)}
            onAnswer={answer}
            onRecord={setRecordOpen}
          />
        )}
      </div>

      {check && current && picked !== null && (
        <PopupFoot>
          <Button ref={nextRef} size="main" onClick={next} data-testid="comprehension-next">
            {isLastAnswer(check) ? 'Finish' : 'Next'}
          </Button>
        </PopupFoot>
      )}
      {done && (
        <PopupFoot>
          {practice ?? <Button size="main" onClick={onClose}>Done</Button>}
          <Button
            variant="edge"
            className="h-[52px] text-base"
            disabled={!questions || questions.length === 0}
            onClick={() => { if (questions) onState(startCheck(questions)) }}
          >
            Take it again
          </Button>
        </PopupFoot>
      )}
    </Popup>
  )
}
