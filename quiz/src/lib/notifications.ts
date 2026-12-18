/**
 * Notifications (docs/notifications.md): what the app tells a reader it has
 * done, kept in one list they can read back at `/you/notifications`.
 *
 * Two sources feed it: the authored announcements of `data/announcements.ts`
 * (a change to the app) and the account's `pro_extensions` rows (Pro extended
 * by hand, docs/pro-extensions.md). An item is read once it is opened on the
 * page, dismissed on Today, or, for a Pro extension, marked seen on the
 * account. Pure and tested; the read marks are kept by
 * `lib/notificationStore.ts`.
 */

import { extensionNotice, type ProExtension } from './proExtension'

export interface Announcement {
  /** Never reused: read marks are kept by id. */
  id: string
  /** The day it is shown from, YYYY-MM-DD. */
  date: string
  /** `existing`: only for a reader who started before `date`. */
  audience: 'everyone' | 'existing'
  title: string
  body: readonly string[]
  link?: { label: string; to: string }
}

export interface NotificationItem {
  id: string
  kind: 'announcement' | 'pro'
  /** When it was sent, an ISO date or timestamp, for ordering. */
  at: string
  title: string
  lines: readonly string[]
  /** A quoted note (a Pro extension's message). */
  note?: string | null
  link?: { label: string; to: string }
  read: boolean
}

/** Read marks: item id → when it was read (ISO). */
export type ReadMarks = Readonly<Record<string, string>>

/** The id a Pro extension is listed under. */
export const proItemId = (rowId: string) => `pro:${rowId}`

/**
 * The announcements a reader is shown: those dated today or earlier, and of
 * the `existing` ones only those dated after the reader started.
 * `startedAt` is the account's creation, or a visitor's first answer in this
 * browser; null (a visitor who hasn't answered anything) sees none of them.
 */
export function announcementsFor(
  list: readonly Announcement[],
  startedAt: string | null,
  today: string,
): Announcement[] {
  const started = startedAt ? startedAt.slice(0, 10) : null
  return list.filter(a => {
    if (a.date > today) return false
    if (a.audience === 'everyone') return true
    return started !== null && started < a.date
  })
}

/** Every item the reader has, newest first. */
export function inboxItems(
  announcements: readonly Announcement[],
  proRows: readonly ProExtension[],
  read: ReadMarks,
): NotificationItem[] {
  const items: NotificationItem[] = [
    ...announcements.map((a): NotificationItem => ({
      id: a.id,
      kind: 'announcement',
      at: a.date,
      title: a.title,
      lines: a.body,
      link: a.link,
      read: Boolean(read[a.id]),
    })),
    ...proRows.map((r): NotificationItem => {
      const text = extensionNotice(r)
      const id = proItemId(r.id)
      return {
        id,
        kind: 'pro',
        at: r.created_at,
        title: text.title,
        lines: text.lines,
        note: r.note,
        link: { label: 'See it in Settings', to: '/settings' },
        read: Boolean(r.seen_at || read[id]),
      }
    }),
  ]
  // Dates and timestamps compare by their day first; an item sent on the same
  // day as an announcement sorts by its full timestamp.
  return items.sort((a, b) => b.at.localeCompare(a.at))
}

export function unreadCount(items: readonly NotificationItem[]): number {
  return items.reduce((n, i) => n + (i.read ? 0 : 1), 0)
}

/** The item Today shows: the newest one not yet read. */
export function newestUnread(items: readonly NotificationItem[]): NotificationItem | null {
  return items.find(i => !i.read) ?? null
}

/** Read marks from storage or user_metadata; anything else is none. */
export function parseReadMarks(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const out: Record<string, string> = {}
  for (const [id, at] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof at === 'string' && id) out[id] = at
  }
  return out
}

/** Two devices' marks joined: read on either is read, at the earlier time. */
export function mergeReadMarks(a: ReadMarks, b: ReadMarks): Record<string, string> {
  const out: Record<string, string> = { ...a }
  for (const [id, at] of Object.entries(b)) {
    out[id] = out[id] && out[id] < at ? out[id] : at
  }
  return out
}

export function sameReadMarks(a: ReadMarks, b: ReadMarks): boolean {
  const ka = Object.keys(a)
  if (ka.length !== Object.keys(b).length) return false
  return ka.every(k => a[k] === b[k])
}

/** "Dec 18", or "Dec 18, 2025" in another year. */
/** The date as the notifications page stamps it: the month over the day, the
 * year only when it isn't this one, and how long ago within the week. */
export interface DateStamp { month: string; day: string; year: string | null; ago: string | null }

export function itemStamp(at: string, now: Date = new Date()): DateStamp {
  const day = at.length === 10 ? new Date(`${at}T00:00:00`) : new Date(at)
  const start = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const days = Math.round((start(now) - start(day)) / 86_400_000)
  const ago = days === 0 ? 'Today' : days === 1 ? 'Yesterday' : days > 1 && days < 7 ? `${days} days ago` : null
  return {
    month: day.toLocaleDateString('en-US', { month: 'short' }),
    day: String(day.getDate()),
    year: day.getFullYear() === now.getFullYear() ? null : String(day.getFullYear()),
    ago,
  }
}

export function itemDate(at: string, now: Date = new Date()): string {
  const day = at.length === 10 ? new Date(`${at}T00:00:00`) : new Date(at)
  const sameYear = day.getFullYear() === now.getFullYear()
  return day.toLocaleDateString('en-US', sameYear
    ? { month: 'short', day: 'numeric' }
    : { month: 'short', day: 'numeric', year: 'numeric' })
}
