// The reader's notifications (docs/notifications.md): which they have read,
// the account's Pro extensions, and when the reader started, which decides
// the announcements meant for readers used to the old way. The list itself is
// derived by lib/notifications.ts, through hooks/useNotifications.ts.
//
// Read marks are kept in the browser (one key for a visitor, one per account)
// and, for an account, in `user_metadata.notifications_read`, so an item read
// on one device is read on every one. On sign-in the visitor's marks are
// joined into the account's (components/NotificationSync.tsx). A Pro
// extension marked read is also marked seen on its row, which is what the
// extension's own notice read before this list existed.

import { create } from 'zustand'
import { mergeReadMarks, parseReadMarks, sameReadMarks, type ReadMarks } from '@/lib/notifications'
import type { ProExtension } from '@/lib/proExtension'

export const NOTIFICATIONS_METADATA = 'notifications_read'

const GUEST_KEY = 'actuarial_notifications_read'
const accountKey = (id: string) => `actuarial_notifications_read:${id}`
const SAVE_DELAY_MS = 3000

function readKey(key: string): Record<string, string> {
  try {
    const raw = localStorage.getItem(key)
    return raw ? parseReadMarks(JSON.parse(raw)) : {}
  } catch {
    return {}
  }
}

function writeKey(key: string, value: ReadMarks): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* kept for this visit only */
  }
}

let saveTimer: ReturnType<typeof setTimeout> | null = null

function scheduleSave(read: ReadMarks): void {
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    saveTimer = null
    import('@/lib/supabase')
      .then(({ supabase }) => supabase.auth.updateUser({ data: { [NOTIFICATIONS_METADATA]: read } }))
      .catch(() => { /* best effort: the browser still has it */ })
  }, SAVE_DELAY_MS)
}

function markProSeen(rowId: string): void {
  import('@/lib/supabase')
    .then(({ supabase }) => supabase.rpc('mark_pro_extension_seen', { p_id: rowId }))
    .then(res => { if (res?.error) console.warn('mark_pro_extension_seen:', res.error.message) })
    .catch(() => { /* the read mark still holds */ })
}

interface NotificationState {
  userId: string | null
  /** The account's creation, or a visitor's first answer; null for neither. */
  startedAt: string | null
  read: Record<string, string>
  proRows: ProExtension[]
  /** Signed in (id) or out (null): load and join the read marks. */
  setAccount: (id: string | null, accountMarks: unknown, startedAt: string | null) => void
  setProRows: (rows: ProExtension[]) => void
  markRead: (ids: readonly string[]) => void
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  userId: null,
  startedAt: null,
  read: readKey(GUEST_KEY),
  proRows: [],

  setAccount: (id, accountMarks, startedAt) => {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null }
    if (!id) {
      set({ userId: null, startedAt, read: readKey(GUEST_KEY), proRows: [] })
      return
    }
    const account = parseReadMarks(accountMarks)
    const merged = mergeReadMarks(mergeReadMarks(readKey(accountKey(id)), account), readKey(GUEST_KEY))
    try { localStorage.removeItem(GUEST_KEY) } catch { /* ignore */ }
    writeKey(accountKey(id), merged)
    set({ userId: id, startedAt, read: merged })
    if (!sameReadMarks(merged, account)) scheduleSave(merged)
  },

  setProRows: rows => set({ proRows: rows }),

  markRead: ids => {
    const { read, userId, proRows } = get()
    const fresh = ids.filter(id => !read[id])
    if (fresh.length === 0) return
    const at = new Date().toISOString()
    const next = { ...read }
    for (const id of fresh) next[id] = at
    writeKey(userId ? accountKey(userId) : GUEST_KEY, next)
    let rows = proRows
    for (const id of fresh) {
      if (!id.startsWith('pro:')) continue
      const rowId = id.slice(4)
      rows = rows.map(r => (r.id === rowId && !r.seen_at ? { ...r, seen_at: at } : r))
      markProSeen(rowId)
    }
    set({ read: next, proRows: rows })
    if (userId) scheduleSave(next)
  },
}))
