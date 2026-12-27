import { useEffect, useState } from 'react'
import { loadParsedQuestions, loadQuestions } from '@/lib/parsedQuestions'
import type { Question } from '@/lib/parser'
import type { QuestionScope } from '@/lib/questionIndex'

interface UseQuestionsResult {
  questions: Question[]
  loading: boolean
  error: string | null
}

const NONE: Question[] = []
const FAILED = "The questions didn't load. Check your connection and try again."

/**
 * The questions of the banks a scope needs (`lib/parsedQuestions.ts`), whole
 * banks for the caller to filter. `null` asks for nothing; `'all'` is every
 * exam's, several megabytes.
 */
export function useScopedQuestions(scope: QuestionScope | 'all' | null): UseQuestionsResult {
  const key = scope === null ? null : JSON.stringify(scope)
  const [loaded, setLoaded] = useState<{ key: string; questions: Question[]; error: string | null } | null>(null)

  useEffect(() => {
    if (key === null) return
    let cancelled = false
    const wanted = JSON.parse(key) as QuestionScope | 'all'
    ;(wanted === 'all' ? loadParsedQuestions() : loadQuestions(wanted))
      .then(questions => { if (!cancelled) setLoaded({ key, questions, error: null }) })
      .catch(() => { if (!cancelled) setLoaded({ key, questions: NONE, error: FAILED }) })
    return () => { cancelled = true }
  }, [key])

  // What was loaded for another scope is never handed back for this one.
  const current = key !== null && loaded?.key === key ? loaded : null
  return {
    questions: current?.questions ?? NONE,
    loading: key !== null && !current,
    error: current?.error ?? null,
  }
}

/** Every exam's questions. Only for a surface that looks across all of them. */
export function useAllQuestions(): UseQuestionsResult {
  return useScopedQuestions('all')
}

/** One exam's bank, by its label; nothing while there is no exam. */
export function useExamQuestions(exam: string | null | undefined): UseQuestionsResult {
  return useScopedQuestions(exam ? { exam } : null)
}
