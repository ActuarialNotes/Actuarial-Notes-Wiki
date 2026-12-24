// The one question Analytics asks the reader to do next (`focusQuestion` in
// lib/analyticsInsights.ts), drawn the same on Today's wide layout and at the
// top of the Analytics overlay. It says nothing about itself: the reader's
// tries are dots, the time is a clock, and reading is a book.

import { useNavigate } from 'react-router-dom'
import { BookOpen, Clock } from 'lucide-react'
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
import { TryDots } from './AnalyticsViews'

/** Most tries drawn as dots, the latest ones. */
const TRIES_SHOWN = 5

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
    <section aria-label="Your next question" data-testid="focus-question" className="flex flex-col gap-3.5">
      <div className="flex items-center gap-3">
        <h3 className="min-w-0 flex-1 text-[22px] font-bold leading-tight">{focus.concept}</h3>
        {focus.tries.length > 0 && <TryDots tries={focus.tries.slice(-TRIES_SHOWN)} />}
        {seconds !== null && (
          <span className="flex shrink-0 items-center gap-1 text-[15px] tabular-nums">
            <Clock aria-hidden="true" className="h-4 w-4" />
            {formatEstimate(seconds)}
          </span>
        )}
      </div>
      <MarkdownText inline className="line-clamp-3 text-[17px] leading-normal">
        {askPreview(question, 220) || question.id}
      </MarkdownText>
      <div className="flex items-center gap-2.5 pt-1">
        <Button variant={quiet ? 'edge' : undefined} size={quiet ? undefined : 'main'} className={quiet ? undefined : 'flex-1'} onClick={start}>
          Start
        </Button>
        {onConcept && (
          <Button
            variant="edge"
            size={quiet ? undefined : 'main'}
            className="aspect-square shrink-0 px-0"
            aria-label={`Read ${focus.concept}`}
            title={`Read ${focus.concept}`}
            onClick={() => onConcept(focus.concept)}
          >
            <BookOpen aria-hidden="true" className="h-5 w-5" />
          </Button>
        )}
      </div>
    </section>
  )
}
