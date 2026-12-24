// Quiz history's reads (docs/quiz-history.md): the reader's finished quizzes
// for the list, and one quiz read back for its results screen. Pro only: a
// caller passes `enabled: false` for anyone else and nothing is fetched.

import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { loadQuestions } from '@/lib/parsedQuestions'
import {
  countStates,
  historyEntry,
  rebuildQuiz,
  spanStart,
  type GradeRow,
  type HistoryEntry,
  type HistoryKind,
  type LevelEventRow,
  type PastQuiz,
  type ResponseRow,
  type SessionRow,
  type SpanFilter,
  type StateCounts,
} from '@/lib/quizHistory'
import type { Question } from '@/lib/parser'

/** The most quizzes one read lists; the summary covers the same rows. */
export const HISTORY_LIMIT = 1000

const SESSION_COLUMNS =
  'id, mode, kind, sitting, exam, topic, total_questions, correct_count, time_taken_seconds, completed_at, points_earned, points_possible'
// The same without the history migration's columns, for a database without it.
const OLD_SESSION_COLUMNS = 'id, mode, exam, topic, total_questions, correct_count, time_taken_seconds, completed_at'

function withHistoryDefaults(row: Partial<SessionRow>): SessionRow {
  return { kind: null, sitting: null, points_earned: null, points_possible: null, ...row } as SessionRow
}

async function readSessions(userId: string, exams: readonly string[] | null, since: string | null): Promise<SessionRow[]> {
  const run = (columns: string) => {
    let q = supabase.from('quiz_sessions').select(columns).eq('user_id', userId)
    if (exams) q = q.in('exam', [...exams])
    if (since) q = q.gte('completed_at', since)
    return q.order('completed_at', { ascending: false }).limit(HISTORY_LIMIT)
  }
  const first = await run(SESSION_COLUMNS)
  if (!first.error) return ((first.data ?? []) as unknown as Partial<SessionRow>[]).map(withHistoryDefaults)
  const old = await run(OLD_SESSION_COLUMNS)
  if (old.error) throw new Error(old.error.message)
  return ((old.data ?? []) as unknown as Partial<SessionRow>[]).map(withHistoryDefaults)
}

export interface QuizHistory {
  entries: HistoryEntry[]
  loading: boolean
  error: string | null
}

/**
 * The reader's quizzes, newest first: one exam's (by its bank labels) or every
 * exam's (`exams` null), over a span. Read again when a quiz is saved.
 */
export function useQuizHistory({
  userId, exams, span, enabled,
}: {
  userId: string | null
  exams: readonly string[] | null
  span: SpanFilter
  enabled: boolean
}): QuizHistory {
  const [state, setState] = useState<QuizHistory>({ entries: [], loading: enabled, error: null })
  const [saved, setSaved] = useState(0)
  const examsKey = exams ? exams.join('|') : '*'

  useEffect(() => {
    const onSaved = () => setSaved(n => n + 1)
    window.addEventListener('quiz-session-saved', onSaved)
    return () => window.removeEventListener('quiz-session-saved', onSaved)
  }, [])

  useEffect(() => {
    if (!enabled || !userId) {
      setState({ entries: [], loading: false, error: null })
      return
    }
    let cancelled = false
    setState(s => ({ ...s, loading: true, error: null }))
    readSessions(userId, examsKey === '*' ? null : examsKey.split('|'), spanStart(span, new Date()))
      .then(rows => {
        if (cancelled) return
        const entries = rows.map(historyEntry).filter((e): e is HistoryEntry => e !== null)
        setState({ entries, loading: false, error: null })
      })
      .catch((err: Error) => {
        if (!cancelled) setState({ entries: [], loading: false, error: err.message })
      })
    return () => { cancelled = true }
  }, [userId, examsKey, span, enabled, saved])

  return state
}

/**
 * Each listed quiz's answer states, for its bar: read for the rows on screen
 * only, a page at a time.
 */
export function useHistoryStates(userId: string | null, ids: readonly string[]): Record<string, StateCounts> {
  const [counts, setCounts] = useState<Record<string, StateCounts>>({})
  const key = ids.join(',')

  useEffect(() => {
    if (!userId || ids.length === 0) return
    const wanted = ids.filter(id => !(id in counts))
    if (wanted.length === 0) return
    let cancelled = false
    ;(async () => {
      const { data, error } = await supabase
        .from('question_responses')
        .select('session_id, chosen_answer, is_correct, credit')
        .eq('user_id', userId)
        .in('session_id', wanted)
      if (cancelled || error) return
      const rows = (data ?? []) as Pick<ResponseRow, 'session_id' | 'chosen_answer' | 'is_correct' | 'credit'>[]
      const bySession = new Map<string, typeof rows>()
      for (const row of rows) bySession.set(row.session_id, [...(bySession.get(row.session_id) ?? []), row])
      setCounts(prev => {
        const next = { ...prev }
        for (const id of wanted) next[id] = countStates(bySession.get(id) ?? [])
        return next
      })
    })().catch(() => { /* the bars stay grey */ })
    return () => { cancelled = true }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, key])

  return counts
}

export interface PastResults {
  entry: HistoryEntry
  quiz: PastQuiz
  mode: 'quiz' | 'mock-exam'
  kind: HistoryKind
}

/** One quiz, read back with its questions from the bank, for its results screen. */
export function usePastResults(userId: string | null, sessionId: string | undefined, enabled: boolean): {
  results: PastResults | null
  loading: boolean
  notFound: boolean
} {
  const [results, setResults] = useState<PastResults | null>(null)
  const [loading, setLoading] = useState(enabled)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!enabled || !userId || !sessionId) {
      setLoading(false)
      return
    }
    let cancelled = false
    setLoading(true)
    setNotFound(false)
    ;(async () => {
      let session = await supabase.from('quiz_sessions').select(SESSION_COLUMNS).eq('id', sessionId).eq('user_id', userId).maybeSingle()
      if (session.error) session = await supabase.from('quiz_sessions').select(OLD_SESSION_COLUMNS).eq('id', sessionId).eq('user_id', userId).maybeSingle()
      const row = session.data ? withHistoryDefaults(session.data as unknown as Partial<SessionRow>) : null
      const entry = row ? historyEntry(row) : null
      if (!row || !entry) {
        if (!cancelled) { setNotFound(true); setLoading(false) }
        return
      }

      const responseColumns = 'session_id, question_id, chosen_answer, is_correct, credit, points, position, time_spent_seconds'
      let responses = await supabase.from('question_responses').select(responseColumns).eq('session_id', sessionId).eq('user_id', userId)
      if (responses.error) {
        responses = await supabase.from('question_responses')
          .select('session_id, question_id, chosen_answer, is_correct, time_spent_seconds')
          .eq('session_id', sessionId).eq('user_id', userId)
      }
      const responseRows = ((responses.data ?? []) as Partial<ResponseRow>[])
        .map(r => ({ credit: null, points: null, position: null, ...r }) as ResponseRow)

      const bankLoad: Promise<Question[]> = loadQuestions({ ids: responseRows.map(r => r.question_id) })
      const grades = await supabase.from('written_part_grades').select('question_id, part_label, grade').eq('session_id', sessionId).eq('user_id', userId)
      const events = await supabase.from('concept_level_events').select('exam_id, concept_slug, from_state, to_state, at').eq('session_id', sessionId).eq('user_id', userId)
      const bank = await bankLoad
      const byId = new Map<string, Question>(bank.map(q => [q.id, q]))
      const quiz = rebuildQuiz(
        responseRows,
        byId,
        grades.error ? [] : (grades.data ?? []) as GradeRow[],
        events.error ? [] : (events.data ?? []) as LevelEventRow[],
      )
      if (cancelled) return
      setResults({ entry, quiz, mode: row.mode === 'mock-exam' ? 'mock-exam' : 'quiz', kind: entry.kind })
      setLoading(false)
    })().catch(err => {
      console.warn('Quiz history: reading a quiz failed:', err)
      if (!cancelled) { setNotFound(true); setLoading(false) }
    })
    return () => { cancelled = true }
  }, [userId, sessionId, enabled])

  return useMemo(() => ({ results, loading, notFound }), [results, loading, notFound])
}
