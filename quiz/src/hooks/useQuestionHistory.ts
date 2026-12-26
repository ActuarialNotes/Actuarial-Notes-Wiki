import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { QuestionHistoryRow } from '@/lib/questionHistory'
import { useAuth } from './useAuth'

const COLUMNS = 'chosen_answer, is_correct, credit, time_spent_seconds, answered_at'
// The same without the gem economy migration's column, for a database without it.
const OLD_COLUMNS = 'chosen_answer, is_correct, time_spent_seconds, answered_at'

export interface QuestionHistory {
  /** False for a signed-out reader: answers are kept with the account. */
  tracked: boolean
  /** Null while the answers are being read, or if they couldn't be. */
  rows: QuestionHistoryRow[] | null
  failed: boolean
}

/** Every answer the signed-in reader has given to one question (lib/questionHistory.ts). */
export function useQuestionHistory(questionId: string): QuestionHistory {
  const { user } = useAuth()
  const userId = user?.id
  const [rows, setRows] = useState<QuestionHistoryRow[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setRows(null)
    setFailed(false)
    if (!userId) return
    let cancelled = false
    const read = (columns: string) => supabase
      .from('question_responses')
      .select(columns)
      .eq('user_id', userId)
      .eq('question_id', questionId)
      .order('answered_at', { ascending: false })
    ;(async () => {
      let answer = await read(COLUMNS)
      if (answer.error) answer = await read(OLD_COLUMNS)
      if (answer.error) throw new Error(answer.error.message)
      const found = (answer.data ?? []) as unknown as Partial<QuestionHistoryRow>[]
      if (!cancelled) setRows(found.map(r => ({ credit: null, ...r }) as QuestionHistoryRow))
    })().catch(err => {
      console.warn("Question info: reading the question's attempts failed:", err)
      if (!cancelled) setFailed(true)
    })
    return () => { cancelled = true }
  }, [userId, questionId])

  return { tracked: !!userId, rows, failed }
}
