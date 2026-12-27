// Saves a finished quiz the account hasn't got yet (stores/quizStore.ts,
// `syncPendingSessionToCloud`). A quiz is kept in the browser the moment it
// is finished and saved in the background; if the page was reloaded or the
// connection dropped before that save landed, this tries again — on sign-in,
// when the connection comes back and when the tab is shown again. Mounted
// once inside AuthProvider; draws nothing.

import { useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { readLocalMastery } from '@/lib/localMasteryStore'
import { readLastSession, syncPendingSessionToCloud } from '@/stores/quizStore'

export function QuizSessionSync() {
  const { user, loading } = useAuth()
  const userId = user?.id ?? null

  useEffect(() => {
    if (loading || !userId) return
    const retry = () => {
      // Only a quiz finished on this account: one finished signed out is
      // offered to the account on the results screen, not saved behind it.
      if (readLastSession()?.savedBy !== userId) return
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return
      void syncPendingSessionToCloud(userId, readLocalMastery(userId))
        .catch(err => console.error('quiz: retrying the quiz save failed:', err))
    }
    const onVisible = () => { if (document.visibilityState === 'visible') retry() }
    retry()
    window.addEventListener('online', retry)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.removeEventListener('online', retry)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [userId, loading])

  return null
}
