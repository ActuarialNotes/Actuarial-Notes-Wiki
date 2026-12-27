// What a Practice button needs (lib/practiceLaunch.ts): how many questions its
// pool holds, and the reader's own quiz settings for the launch.
//
// A concept's count comes from the build's index; a surface that needs the
// questions themselves names the exam they are for and gets that exam's bank.

import { useEffect, useState } from 'react'
import { filterQuestions, type Question, type QuestionFilter } from '@/lib/parser'
import type { LaunchSettings } from '@/lib/quizBuilder'
import { loadConceptLinks } from '@/lib/quizConceptLinks'
import { loadTimed } from '@/lib/quizTiming'
import { loadRevealMode } from '@/lib/revealMode'
import { loadConceptQuestionCount, loadQuestions } from '@/lib/parsedQuestions'
import type { QuestionScope } from '@/lib/questionIndex'

/** The questions of the banks a scope needs, or null until they have loaded. Pass null to fetch nothing. */
export function useQuestionBank(scope: QuestionScope | null): Question[] | null {
  const key = scope ? JSON.stringify(scope) : null
  const [bank, setBank] = useState<{ key: string; questions: Question[] } | null>(null)
  useEffect(() => {
    if (key === null) return
    let cancelled = false
    loadQuestions(JSON.parse(key) as QuestionScope)
      .then(questions => { if (!cancelled) setBank({ key, questions }) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [key])
  return key !== null && bank?.key === key ? bank.questions : null
}

/** How many questions a quiz on this concept can draw; null until it is known. */
export function useConceptQuestionCount(concept: string | null): number | null {
  const [found, setFound] = useState<{ concept: string; count: number } | null>(null)
  useEffect(() => {
    if (concept === null) return
    let cancelled = false
    loadConceptQuestionCount(concept)
      .then(count => { if (!cancelled) setFound({ concept, count }) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [concept])
  return concept !== null && found?.concept === concept ? found.count : null
}

/** How many questions a filter leaves, over a bank already loaded. */
export function countQuestions(questions: Question[] | null, filter: QuestionFilter): number | null {
  return questions ? filterQuestions(questions, filter).length : null
}

/** The reader's quiz settings, as the quiz setup sheet last left them. */
export function practiceSettings(): LaunchSettings {
  return {
    mode: 'quiz',
    reveal: loadRevealMode('quiz'),
    links: loadConceptLinks('quiz') ? '1' : '0',
    timed: loadTimed('quiz'),
  }
}
