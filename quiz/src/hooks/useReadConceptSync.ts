import { useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useReadConcepts } from '@/hooks/useReadConcepts'
import {
  fetchReadConcepts, pushReadConcepts, readSyncedReader, reconcileReadConcepts, setReadSyncUser,
  unsyncedReadConcepts, writeSyncedReader,
} from '@/lib/readConceptSync'

// Keeps the read marks in step with the signed-in reader's account. Mounted
// once at the app root beside the flashcard sync; signed out, it does nothing.
export function useReadConceptSync(): void {
  const { user } = useAuth()
  const userId = user?.id ?? null

  useEffect(() => {
    setReadSyncUser(userId)
    if (!userId) return
    let cancelled = false
    void fetchReadConcepts(userId).then(remote => {
      // Unreadable (offline): keep what is here, and try again next time.
      if (cancelled || !remote) return
      const local = useReadConcepts.getState().marks
      const merged = reconcileReadConcepts(local, remote, readSyncedReader(), userId)
      useReadConcepts.getState().hydrate(merged)
      writeSyncedReader(userId)
      void pushReadConcepts(userId, unsyncedReadConcepts(merged, remote))
    })
    return () => { cancelled = true }
  }, [userId])
}
