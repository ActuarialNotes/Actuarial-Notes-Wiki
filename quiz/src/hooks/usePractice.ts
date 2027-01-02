// What a Practice button needs (lib/practiceLaunch.ts): how many questions its
// pool holds, and the reader's own quiz settings for the launch.
//
// A concept's exam and count come from the build's index; a surface that needs the
// questions themselves names the exam they are for and gets that exam's bank.

import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { filterQuestions, type Question, type QuestionFilter } from '@/lib/parser'
import type { LaunchSettings } from '@/lib/quizBuilder'
import { loadConceptLinks } from '@/lib/quizConceptLinks'
import { loadTimed } from '@/lib/quizTiming'
import { loadRevealMode } from '@/lib/revealMode'
import { loadConceptPractice, loadQuestions } from '@/lib/parsedQuestions'
import { practiceExams } from '@/lib/practiceLaunch'
import type { ConceptPractice, QuestionScope } from '@/lib/questionIndex'
import { useExamInFocus } from '@/hooks/useExamInFocus'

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

/**
 * The one exam a concept's Practice starts on and how many questions it holds
 * there (`practiceExams`, `conceptPractice`); null until it is known.
 */
export function useConceptPractice(concept: string | null): ConceptPractice | null {
  const { pathname, search } = useLocation()
  const { active, syllabi } = useExamInFocus()
  const exams = useMemo(
    () => (concept === null ? [] : practiceExams({ concept, path: pathname + search, focus: active, syllabi })).join('|'),
    [concept, pathname, search, active, syllabi],
  )
  const questionId = pathname.match(/^\/wiki\/question\/([^/]+)$/)?.[1] ?? null
  const [found, setFound] = useState<{ concept: string; practice: ConceptPractice } | null>(null)
  useEffect(() => {
    if (concept === null) return
    let cancelled = false
    loadConceptPractice(concept, exams.split('|'), questionId && decodeURIComponent(questionId))
      .then(practice => { if (!cancelled) setFound({ concept, practice }) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [concept, exams, questionId])
  return concept !== null && found?.concept === concept ? found.practice : null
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
