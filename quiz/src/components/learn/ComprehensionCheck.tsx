// The Comprehension Check at the end of a concept's article, on its page and
// in the reader: three short questions on what the page says
// (lib/comprehensionQuestions.ts). Getting all three right marks the page read
// (hooks/useReadConcepts.ts); a missed one comes round again. It is apart from
// Practice: no level moves and nothing is recorded but the read mark.
//
// A concept with no questions draws nothing.

import { useEffect, useRef, useState } from 'react'
import { MarkdownText } from '@/components/MarkdownText'
import { FactCheckBadge } from '@/components/FactCheckBadge'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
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
  question, state, again, last, onAnswer, onNext,
}: {
  question: CheckQuestion
  state: CheckState
  /** The reader missed it earlier and it has come round again. */
  again: boolean
  last: boolean
  onAnswer: (letter: string) => void
  onNext: () => void
}) {
  const picked = state.picked
  const correct = picked === question.answer
  const nextRef = useRef<HTMLButtonElement>(null)
  useEffect(() => { if (picked !== null) nextRef.current?.focus({ preventScroll: true }) }, [picked])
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
          <p className={cn('text-base font-bold', correct ? ANSWER_TEXT.correct : ANSWER_TEXT.incorrect)}>
            {correct ? 'Correct' : `Incorrect. The answer is ${question.answer}.`}
          </p>
          <MarkdownText className="mt-2 text-[15px] leading-relaxed [&_li]:mt-1 [&_p+p]:mt-3 [&_ul]:mt-1.5 [&_ul]:list-disc [&_ul]:pl-5">{question.explanation}</MarkdownText>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <Button ref={nextRef} variant="edge" onClick={onNext} data-testid="comprehension-next">
              {last ? 'Finish' : 'Next'}
            </Button>
            <FactCheckBadge verification={question.verification} contentPath={question.path} contentName={question.id} undated />
          </div>
        </div>
      )}
    </div>
  )
}

export function ComprehensionCheck({ concept, className }: { concept: string; className?: string }) {
  const [questions, setQuestions] = useState<CheckQuestion[] | null>(null)
  const [state, setState] = useState<CheckState | null>(null)
  const read = useIsRead(concept)
  const markRead = useReadConcepts(s => s.markRead)
  const cardRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let cancelled = false
    setQuestions(null)
    setState(null)
    loadComprehensionQuestions(concept)
      .then(qs => { if (!cancelled) setQuestions(qs) })
      .catch(() => { if (!cancelled) setQuestions([]) })
    return () => { cancelled = true }
  }, [concept])

  if (!questions || questions.length === 0) return null

  const count = questions.length
  const current = state ? questions.find(q => q.id === state.queue[0]) ?? null : null

  function start() {
    setState(startCheck(questions!))
    requestAnimationFrame(() => cardRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
  }

  function next() {
    if (!state) return
    const after = advanceCheck(state)
    if (checkDone(after)) {
      markRead(concept)
      setState(null)
    } else {
      setState(after)
    }
  }

  return (
    <section
      ref={cardRef}
      aria-labelledby="comprehension-check-title"
      data-testid="comprehension-check"
      className={cn(OUTLINE_CARD, 'scroll-mt-24 p-5', className)}
    >
      <div className="flex items-center gap-3">
        <h2 id="comprehension-check-title" className="min-w-0 flex-1 text-[17px] font-semibold">Comprehension Check</h2>
        {state ? <Dots questions={questions} state={state} /> : read && (
          <span className="flex items-center gap-1.5 text-sm font-semibold">
            <ReadTick size="sm" /> Read
          </span>
        )}
      </div>

      {!state && (
        <>
          <p className="mt-1.5 text-base">
            {read
              ? `You got all ${count} questions on this page right.`
              : `Answer ${count} short questions on this page to mark it read.`}
          </p>
          <Button variant="edge" className="mt-4" onClick={start} data-testid="comprehension-start">
            {read ? 'Take it again' : 'Start the check'}
          </Button>
        </>
      )}

      {state && current && (
        <div className="mt-4">
          <QuestionStep
            key={`${current.id}:${state.right.length}:${state.queue.length}`}
            question={current}
            state={state}
            again={state.missed.includes(current.id)}
            last={isLastAnswer(state)}
            onAnswer={letter => setState(answerCheck(state, current, letter))}
            onNext={next}
          />
        </div>
      )}
    </section>
  )
}
