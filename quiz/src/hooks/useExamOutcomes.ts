// How the reader's exams went (roadmap L18; lib/examOutcome.ts): the answers
// kept in the browser and, for an account, in `exam_outcomes`, joined so a
// question answered on one device isn't asked on another. The ✕'s "ask me
// later" is this device's alone.

import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import {
  laterDate, mergeOutcomeRecords, outcomeKey, outcomeRecord, parseOutcomeRecords,
  type ExamOutcome, type OutcomeQuestion, type OutcomeRecord,
} from '@/lib/examOutcome'

const RECORDS_KEY = 'quiz.examOutcomes'
const LATER_KEY = 'quiz.examOutcomesLater'

function readRecords(): OutcomeRecord[] {
  try { return parseOutcomeRecords(localStorage.getItem(RECORDS_KEY)) } catch { return [] }
}

function writeRecords(records: OutcomeRecord[]) {
  try { localStorage.setItem(RECORDS_KEY, JSON.stringify(records)) } catch { /* private window */ }
}

function readLater(): Record<string, string> {
  try {
    const data = JSON.parse(localStorage.getItem(LATER_KEY) ?? '{}')
    if (!data || typeof data !== 'object' || Array.isArray(data)) return {}
    return Object.fromEntries(Object.entries(data).filter(([, v]) => typeof v === 'string')) as Record<string, string>
  } catch { return {} }
}

export function useExamOutcomes(userId: string | null) {
  const [records, setRecords] = useState<OutcomeRecord[]>(readRecords)
  const [later, setLater] = useState<Record<string, string>>(readLater)
  // Until the account's rows are read, nothing is asked: they may hold the answer.
  const [loaded, setLoaded] = useState(!userId)

  useEffect(() => {
    if (!userId) { setLoaded(true); return }
    let cancelled = false
    setLoaded(false)
    supabase
      .from('exam_outcomes')
      .select('exam_id, exam_date, outcome, ask_after, answered_at')
      .eq('user_id', userId)
      .then(({ data, error }: { data: unknown[] | null; error: unknown }) => {
        if (cancelled) return
        if (!error && data) {
          const server = parseOutcomeRecords(JSON.stringify(data))
          setRecords(local => {
            const merged = mergeOutcomeRecords(local, server)
            writeRecords(merged)
            return merged
          })
        }
        setLoaded(true)
      }, () => { if (!cancelled) setLoaded(true) })
    return () => { cancelled = true }
  }, [userId])

  const answer = useCallback((question: OutcomeQuestion, outcome: ExamOutcome | 'waiting', resultsDate: string | null) => {
    const record = outcomeRecord(question, outcome, new Date(), resultsDate)
    setRecords(prev => {
      const next = mergeOutcomeRecords(prev, [record])
      writeRecords(next)
      return next
    })
    if (userId) {
      void supabase
        .from('exam_outcomes')
        .upsert({ user_id: userId, ...record }, { onConflict: 'user_id,exam_id,exam_date' })
        .then(() => { /* best-effort: the browser keeps it either way */ }, () => {})
    }
  }, [userId])

  const askLater = useCallback((question: OutcomeQuestion, today: string) => {
    setLater(prev => {
      const next = { ...prev, [outcomeKey(question.examId, question.examDate)]: laterDate(today) }
      try { localStorage.setItem(LATER_KEY, JSON.stringify(next)) } catch { /* private window */ }
      return next
    })
  }, [])

  return { records, later, loaded, answer, askLater }
}
