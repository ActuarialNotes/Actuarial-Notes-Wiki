import { useEffect, useState, useCallback, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import type { QuizSession } from '@/lib/supabase'
import { useAuth } from './useAuth'

export function useProgress() {
  const { user } = useAuth()
  const [sessions, setSessions] = useState<QuizSession[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Mount, a save on this device, Realtime and tab focus can all start a fetch,
  // so they overlap. Only the latest one, for the account still signed in, is
  // kept: an older response would drop the quiz just saved, and one landing
  // after sign-out would bring the last account's sessions back.
  const ticketRef = useRef(0)
  const userIdRef = useRef<string | undefined>(undefined)
  userIdRef.current = user?.id

  const fetchSessions = useCallback((uid: string) => {
    const ticket = ++ticketRef.current
    const current = () => ticket === ticketRef.current && userIdRef.current === uid
    setLoading(true)
    setError(null)
    supabase
      .from('quiz_sessions')
      .select('*')
      .eq('user_id', uid)
      .order('completed_at', { ascending: false })
      .limit(1000)
      .then(({ data, error: err }: { data: QuizSession[] | null; error: { message: string } | null }) => {
        if (!current()) return
        if (err) {
          setError(err.message)
        } else {
          setSessions(data ?? [])
        }
      })
      .finally(() => { if (current()) setLoading(false) })
  }, [])

  // Keyed on the id, not the user object — stable across token refreshes.
  const userId = user?.id
  useEffect(() => {
    if (!userId) {
      ticketRef.current++
      setSessions([])
      setLoading(false)
      return
    }
    fetchSessions(userId)
  }, [userId, fetchSessions])

  // Supabase realtime — reflects quiz completions from other devices instantly
  useEffect(() => {
    if (!user?.id) return
    const uid = user.id
    const channel = supabase
      .channel(`quiz_sessions:${uid}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'quiz_sessions', filter: `user_id=eq.${uid}` },
        () => { fetchSessions(uid) },
      )
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [user?.id, fetchSessions])

  // Refetch immediately when a quiz is saved on this device (Supabase Realtime
  // won't fire because quiz_sessions is not in the realtime publication).
  useEffect(() => {
    if (!user?.id) return
    const uid = user.id
    const handleSaved = () => fetchSessions(uid)
    window.addEventListener('quiz-session-saved', handleSaved)
    return () => window.removeEventListener('quiz-session-saved', handleSaved)
  }, [user?.id, fetchSessions])

  // Refetch when tab regains focus
  useEffect(() => {
    if (!user?.id) return
    const uid = user.id
    const handleVisible = () => {
      if (document.visibilityState === 'visible') fetchSessions(uid)
    }
    document.addEventListener('visibilitychange', handleVisible)
    return () => document.removeEventListener('visibilitychange', handleVisible)
  }, [user?.id, fetchSessions])

  return { sessions, loading, error }
}
