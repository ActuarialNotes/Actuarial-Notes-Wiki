// One quiz from Quiz history (Pro, docs/quiz-history.md), read back from the
// database and drawn by the results screen (pages/Review.tsx, `past`).

import { Link, useParams } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { PracticeHeader } from '@/components/practice/PracticeHeader'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { GROUND } from '@/components/ui/OutlineCard'
import { usePageLabel } from '@/hooks/useBack'
import { useAuth } from '@/hooks/useAuth'
import { usePastResults } from '@/hooks/useQuizHistory'
import { useSubscription } from '@/hooks/useSubscription'
import { clockLabel, dayLabel, QUIZ_HISTORY_PATH } from '@/lib/quizHistory'
import type { MasteryTransition } from '@/stores/quizStore'
import { cn } from '@/lib/utils'
import Review from './Review'

export default function QuizHistoryResult() {
  const { id } = useParams<{ id: string }>()
  return <PastQuizResults id={id} />
}

/**
 * One past quiz's results. On its own page, or in Quiz history's overlay on
 * Today, where `onLeave` is the way back to the list.
 */
export function PastQuizResults({ id, onLeave }: { id: string | undefined; onLeave?: () => void }) {
  const { user, loading: authLoading } = useAuth()
  const { isPro, loading: subLoading } = useSubscription()
  const unlocked = !!user && isPro
  const { results, loading, notFound } = usePastResults(user?.id ?? null, id, unlocked)
  usePageLabel(onLeave ? undefined : results ? results.entry.title : 'Quiz')

  if (authLoading || subLoading || (unlocked && loading)) {
    return (
      <div className={cn(GROUND, 'flex items-center justify-center', onLeave ? 'min-h-[240px]' : 'min-h-dvh')}>
        <Loader2 className="h-8 w-8 animate-spin" aria-label="Loading" />
      </div>
    )
  }

  if (!unlocked || notFound || !results || results.quiz.questions.length === 0) {
    return (
      <div className={cn(GROUND, !onLeave && 'min-h-dvh')}>
        <div className={cn('mx-auto flex w-full max-w-xl flex-col gap-4', !onLeave && 'px-5 pb-10 pt-3 lg:pt-8')}>
          {!onLeave && <PracticeHeader title="Quiz history" />}
          <p className="text-[15px]" data-testid="past-results-missing">
            {!unlocked
              ? 'Quiz history is part of Pro.'
              : "This quiz can't be shown: it isn't in your history, or its questions are no longer in the bank."}
          </p>
          {onLeave ? (
            <button type="button" onClick={onLeave} className={cn(buttonVariants({ variant: 'edge' }), 'self-start')}>Back to Quiz history</button>
          ) : (
            <Link to={QUIZ_HISTORY_PATH} className={cn(buttonVariants({ variant: 'edge' }), 'self-start')}>Back to Quiz history</Link>
          )}
        </div>
      </div>
    )
  }

  const { entry, quiz, mode } = results
  const now = new Date()
  const masteryTransitions: MasteryTransition[] = quiz.moves.map(m => ({
    conceptSlug: m.conceptSlug,
    examId: m.examId,
    from: m.from,
    to: m.to,
    path: m.path,
  }))

  return (
    <Review
      key={entry.id}
      past={{
        heading: [entry.title, entry.detail].filter(Boolean).join(' · '),
        detail: [entry.exam, `${dayLabel(entry.at, now)}, ${clockLabel(entry.at)}`].filter(Boolean).join(' · '),
        missing: quiz.missing,
        onLeave,
        session: {
          questions: quiz.questions,
          responses: quiz.responses,
          mode,
          // Drives only the after-quiz popups, which a past quiz doesn't play.
          correctCount: 0,
          totalQuestions: quiz.questions.length,
          timeTakenSeconds: entry.seconds,
          completedAt: entry.at,
          masteryTransitions,
          manualGrades: Object.keys(quiz.manualGrades).length > 0 ? quiz.manualGrades : undefined,
        },
      }}
    />
  )
}
