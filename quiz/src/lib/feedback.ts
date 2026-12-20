// Send feedback (the profile menu, the rail, Help): one sheet, reachable from
// every page, that saves a reader's message to `app_feedback` without a mail
// app. What kind it is, the page it was sent from and, for a visitor, an
// optional address to reply to. Pure and tested; the sheet is
// components/feedback/FeedbackSheet.tsx.

export type FeedbackKind = 'problem' | 'idea' | 'praise'

export const FEEDBACK_KINDS: readonly { value: FeedbackKind; label: string }[] = [
  { value: 'problem', label: 'A problem' },
  { value: 'idea', label: 'An idea' },
  { value: 'praise', label: 'Praise' },
]

export const FEEDBACK_MAX_LENGTH = 4000
export const FEEDBACK_EMAIL = 'jordan@actuarialnotes.com'

/**
 * The page a message was sent from: its path alone. A query can carry a
 * search the reader typed, and a hash a place in a page, so neither is kept.
 */
export function feedbackPage(pathname: string): string {
  const path = pathname.split(/[?#]/)[0] || '/'
  return path.slice(0, 300)
}

/** A plausible address, or nothing: the field is optional. */
export function replyAddress(raw: string): string | null {
  const email = raw.trim()
  if (!email) return null
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254 ? email : null
}

export interface FeedbackDraft {
  kind: FeedbackKind
  body: string
  page: string | null
  email: string
}

/** The row the sheet inserts, or null when there is nothing to send. */
export function feedbackRow(draft: FeedbackDraft, userId: string | null) {
  const body = draft.body.trim().slice(0, FEEDBACK_MAX_LENGTH)
  if (!body) return null
  return {
    user_id: userId,
    kind: draft.kind,
    body,
    page: draft.page,
    // An account is answered at its own address; only a visitor gives one.
    reply_to: userId ? null : replyAddress(draft.email),
  }
}

/** The way out when the message can't be saved: the same words, by email. */
export function feedbackMailto(draft: FeedbackDraft): string {
  const label = FEEDBACK_KINDS.find(k => k.value === draft.kind)?.label ?? 'Feedback'
  const subject = encodeURIComponent(`[Feedback: ${label}] Actuarial Notes`)
  const page = draft.page ? `\n\nPage: ${draft.page}` : ''
  const body = encodeURIComponent(draft.body.trim() + page)
  return `mailto:${FEEDBACK_EMAIL}?subject=${subject}&body=${body}`
}

/** A message the reader sent, as Your reports lists it. */
export interface SentFeedback {
  id: string
  kind: FeedbackKind
  body: string
  page: string | null
  /** ISO timestamp. */
  createdAt: string
  /** The maintainer has read it and marked it handled. */
  handled: boolean
}

export interface AppFeedbackRow {
  id: string
  kind: string
  body: string
  page: string | null
  created_at: string
  handled: boolean | null
}

/** A row read back, or null for one this version can't name. */
export function sentFeedbackFromRow(row: AppFeedbackRow): SentFeedback | null {
  if (!FEEDBACK_KINDS.some(k => k.value === row.kind)) return null
  return {
    id: row.id,
    kind: row.kind as FeedbackKind,
    body: row.body,
    page: row.page,
    createdAt: row.created_at,
    handled: Boolean(row.handled),
  }
}

/** The label a kind is chosen by: "A problem", "An idea", "Praise". */
export function feedbackKindLabel(kind: FeedbackKind): string {
  return FEEDBACK_KINDS.find(k => k.value === kind)?.label ?? 'Feedback'
}

/** Where a message stands: sent, or read by the maintainer. */
export function sentFeedbackStatus(feedback: Pick<SentFeedback, 'handled'>): string {
  return feedback.handled ? 'Read' : 'Sent'
}

/**
 * Reports and feedback as one list, newest first. Each entry keeps what it is,
 * so the list draws a report and a message each in its own way.
 */
export function newestFirst<R extends { createdAt: string }, F extends { createdAt: string }>(
  reports: readonly R[],
  feedback: readonly F[],
): ({ type: 'report'; item: R } | { type: 'feedback'; item: F })[] {
  const all = [
    ...reports.map(item => ({ type: 'report' as const, item })),
    ...feedback.map(item => ({ type: 'feedback' as const, item })),
  ]
  return all.sort((a, b) => b.item.createdAt.localeCompare(a.item.createdAt))
}
