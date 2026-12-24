// The one question Analytics asks the reader to do next (`focusQuestion` in
// lib/analyticsInsights.ts), drawn the same on Today's wide layout and at the
// top of the Analytics overlay: the question, how long the exam gives it, why
// it was picked, and the button that starts it on its own.

import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { MarkdownText } from '@/components/MarkdownText'
import { useQuizBuilderSettings } from '@/hooks/useQuizBuilderSettings'
import type { FocusQuestion } from '@/lib/analyticsInsights'
import { practiseQuery } from '@/lib/masteryCredit'
import type { Question } from '@/lib/parser'
import { askPreview } from '@/lib/questionPreview'
import { quizLaunchUrl, storeSelectedIds } from '@/lib/quizBuilder'
import { formatEstimate } from '@/lib/quizSetup'
import { timeAllowanceSeconds } from '@/lib/quizTiming'
import { focusReason } from '@/lib/todayAnalytics'

export function FocusQuestionCard({ focus, question, onConcept, onStart, quiet }: {
  focus: FocusQuestion
  question: Question
  /** Opens a concept in the reader. */
  onConcept?: (name: string) => void
  /** Called as the question opens, before the page changes. */
  onStart?: () => void
  /** Outlined button, for a screen whose filled button is something else. */
  quiet?: boolean
}) {
  const navigate = useNavigate()
  const settings = useQuizBuilderSettings('quiz')
  const seconds = timeAllowanceSeconds([question])
  const parts = question.parts?.length ?? 0
  const facts = [
    '1 question',
    ...(parts > 1 ? [`${parts} parts`] : []),
    ...(seconds !== null ? [formatEstimate(seconds)] : []),
  ]

  function start() {
    storeSelectedIds([question.id])
    onStart?.()
    const url = quizLaunchUrl(
      { kind: 'plan', count: 1 },
      { mode: 'quiz', reveal: settings.reveal, links: settings.conceptLinks ? '1' : '0', timed: settings.timed },
    )
    navigate(`${url}${practiseQuery([focus.concept])}`)
  }

  return (
    <section aria-label="Your next question" data-testid="focus-question" className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h3 className="text-[22px] font-bold leading-tight">{focus.concept}</h3>
        <p className="text-[15px]">{facts.join(' · ')}</p>
      </div>
      <MarkdownText inline className="line-clamp-4 text-[17px] leading-normal">
        {askPreview(question, 220) || question.id}
      </MarkdownText>
      <p className="text-[15px] leading-normal">{focusReason(focus)}</p>
      <div className="flex flex-wrap items-center gap-2.5">
        <Button variant={quiet ? 'edge' : undefined} size={quiet ? undefined : 'main'} className={quiet ? undefined : 'flex-1'} onClick={start}>
          Start
        </Button>
        {onConcept && (
          <Button variant="edge" size={quiet ? undefined : 'main'} onClick={() => onConcept(focus.concept)}>Read it first</Button>
        )}
      </div>
    </section>
  )
}
