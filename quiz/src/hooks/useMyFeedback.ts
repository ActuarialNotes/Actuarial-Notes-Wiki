// The messages this reader sent with Send feedback, newest first: what
// You › Your reports lists beside their reports. A reader reads their own rows
// only (supabase/migrations/20261222_app_feedback_read_own.sql); a visitor has
// none to list. Read again whenever the sheet saves one (`useFeedback().sent`).

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/hooks/useAuth'
import { useFeedback } from '@/stores/feedback'
import { sentFeedbackFromRow, type AppFeedbackRow, type SentFeedback } from '@/lib/feedback'

export function useMyFeedback(): { feedback: SentFeedback[]; loading: boolean } {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const sent = useFeedback(s => s.sent)
  const [feedback, setFeedback] = useState<SentFeedback[]>([])
  const [loading, setLoading] = useState(Boolean(userId))

  useEffect(() => {
    if (!userId) { setFeedback([]); setLoading(false); return }
    let cancelled = false
    setLoading(true)
    void (async () => {
      try {
        const { data, error } = await supabase.from('app_feedback')
          .select('id, kind, body, page, created_at, handled')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(200)
        // A database without the read policy answers with nothing: list none.
        if (cancelled || error || !Array.isArray(data)) return
        setFeedback((data as AppFeedbackRow[]).map(sentFeedbackFromRow).filter((f): f is SentFeedback => f !== null))
      } catch {
        // The list is a courtesy; the message itself is safe in the table.
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [userId, sent])

  return { feedback, loading }
}
