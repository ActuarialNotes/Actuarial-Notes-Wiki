import { useMemo } from 'react'
import { ANNOUNCEMENTS } from '@/data/announcements'
import { announcementsFor, inboxItems, newestUnread, unreadCount, type NotificationItem } from '@/lib/notifications'
import { localDayKey } from '@/lib/streak'
import { useNotificationStore } from '@/stores/notifications'

/** The reader's notifications, newest first (docs/notifications.md). */
export function useNotifications(): {
  items: NotificationItem[]
  unread: number
  newest: NotificationItem | null
  markRead: (ids: readonly string[]) => void
} {
  const startedAt = useNotificationStore(s => s.startedAt)
  const read = useNotificationStore(s => s.read)
  const proRows = useNotificationStore(s => s.proRows)
  const markRead = useNotificationStore(s => s.markRead)
  const today = localDayKey(new Date())
  return useMemo(() => {
    const items = inboxItems(announcementsFor(ANNOUNCEMENTS, startedAt, today), proRows, read)
    return { items, unread: unreadCount(items), newest: newestUnread(items), markRead }
  }, [startedAt, read, proRows, today, markRead])
}
