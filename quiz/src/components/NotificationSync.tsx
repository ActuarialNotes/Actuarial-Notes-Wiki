// Points the notifications store at the reader (stores/notifications.ts):
// their read marks, when they started, and, for an account, its Pro
// extensions. Mounted once inside AuthProvider; draws nothing.

import { useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useProExtensions } from '@/hooks/useProExtensions'
import { GUEST_MASTERY_ID, readLocalMastery } from '@/lib/localMasteryStore'
import { NOTIFICATIONS_METADATA, useNotificationStore } from '@/stores/notifications'

/** A visitor's first answer in this browser, or null for none. */
function visitorStartedAt(): string | null {
  let first: string | null = null
  for (const r of readLocalMastery(GUEST_MASTERY_ID)) {
    const at = r.last_attempted_at ?? r.last_correct_at
    if (at && (!first || at < first)) first = at
  }
  return first
}

export function NotificationSync() {
  const { user, loading } = useAuth()
  const userId = user?.id ?? null
  const { rows } = useProExtensions(userId)
  const setAccount = useNotificationStore(s => s.setAccount)
  const setProRows = useNotificationStore(s => s.setProRows)

  useEffect(() => {
    if (loading) return
    const meta = (user?.user_metadata as Record<string, unknown> | undefined)?.[NOTIFICATIONS_METADATA]
    setAccount(userId, meta, userId ? user?.created_at ?? null : visitorStartedAt())
    // The account's marks are read once a sign-in; this device's writes keep it current after.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, loading])

  useEffect(() => { setProRows(rows) }, [rows, setProRows])
  return null
}
