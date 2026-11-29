import { useEffect, useState } from 'react'
import { loadParsedQuestions } from '@/lib/parsedQuestions'
import type { Question } from '@/lib/parser'
import { pickSimilarQuestion } from '@/lib/similarQuestion'
import { useShowFlaggedQuestions } from '@/hooks/useShowFlaggedQuestions'

/**
 * The question **Try a similar one** would queue after a miss on `missed`
 * (lib/similarQuestion.ts), or null: nothing to offer, or still looking.
 * `inQuiz` are the ids already in the quiz, which are never offered again.
 */
export function useSimilarQuestion(missed: Question | null, inQuiz: readonly string[]): Question | null {
  const [showFlagged] = useShowFlaggedQuestions()
  const [similar, setSimilar] = useState<Question | null>(null)
  const inQuizKey = inQuiz.join(',')

  useEffect(() => {
    setSimilar(null)
    if (!missed) return
    let cancelled = false
    // The bank the quiz drew from, parsed once for the whole app.
    loadParsedQuestions()
      .then(pool => {
        if (cancelled) return
        setSimilar(pickSimilarQuestion(missed, pool, { excludeIds: inQuizKey.split(','), includeFlagged: showFlagged }))
      })
      .catch(() => { /* no bank, nothing to offer */ })
    return () => { cancelled = true }
  }, [missed, inQuizKey, showFlagged])

  return similar
}
