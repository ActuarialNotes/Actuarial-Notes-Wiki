import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from './useAuth'
import { useExamQuestions } from './useAllQuestions'
import {
  buildRecentMistakes,
  countCorrectedMistakes,
  type MistakeResponseRow,
  type RecentMistake,
} from '@/lib/recentMistakes'
import type { ConceptMasteryRecord } from '@/lib/mastery'
import type { Question } from '@/lib/parser'
import { hasCriticalFinding } from '@/lib/verification'

interface UseRecentMistakesResult {
  mistakes: RecentMistake[]
  /** Questions once missed and since re-answered correctly (this exam). */
  correctedCount: number
  loading: boolean
}

/**
 * Recent-mistakes for the Dashboard card. Pulls the learner's question-response
 * history once, joins it against the question bank the app already loads, and
 * asks buildRecentMistakes to rank the likely-problematic concepts per miss.
 *
 * @param masteryRecords mastery rows already scoped to the active exam
 * @param examTopic      active exam label (q.exam) — filters to this exam's misses
 * @param limit          max mistakes to surface
 */
export function useRecentMistakes(
  masteryRecords: ConceptMasteryRecord[],
  examTopic: string | null,
  limit = 4,
): UseRecentMistakesResult {
  const { user } = useAuth()
  const { questions, loading: questionsLoading } = useExamQuestions(examTopic)
  const [rows, setRows] = useState<MistakeResponseRow[]>([])
  const [loading, setLoading] = useState(false)

  const userId = user?.id
  useEffect(() => {
    if (!userId) {
      setRows([])
      return
    }
    let cancelled = false
    setLoading(true)
    supabase
      .from('question_responses')
      .select('question_id, is_correct, answered_at')
      .eq('user_id', userId)
      .order('answered_at', { ascending: false })
      .limit(2000)
      .then(({ data }: { data: MistakeResponseRow[] | null }) => {
        if (!cancelled) setRows(data ?? [])
      })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [userId])

  // Refetch when a quiz is saved on this device so a just-missed question shows
  // up (and a just-corrected one drops off) without a page reload.
  useEffect(() => {
    if (!userId) return
    const uid = userId
    const refetch = () => {
      supabase
        .from('question_responses')
        .select('question_id, is_correct, answered_at')
        .eq('user_id', uid)
        .order('answered_at', { ascending: false })
        .limit(2000)
        .then(({ data }: { data: MistakeResponseRow[] | null }) => { setRows(data ?? []) })
    }
    window.addEventListener('quiz-session-saved', refetch)
    return () => window.removeEventListener('quiz-session-saved', refetch)
  }, [userId])

  // Only questions a quiz can serve: an off-syllabus question or one with an
  // open critical finding is never asked again (`filterQuestions`), so listing
  // it as a mistake would leave a miss that can never be fixed.
  const examQuestions = useMemo<Question[]>(
    () => questions.filter(q =>
      q.exam === examTopic && !q.off_syllabus && !q.no_solution && !hasCriticalFinding(q.verification)),
    [questions, examTopic],
  )

  const mistakes = useMemo(
    () => buildRecentMistakes(rows, examQuestions, masteryRecords, new Date(), limit),
    [rows, examQuestions, masteryRecords, limit],
  )

  const correctedCount = useMemo(
    () => countCorrectedMistakes(rows, examQuestions),
    [rows, examQuestions],
  )

  return { mistakes, correctedCount, loading: loading || questionsLoading }
}
