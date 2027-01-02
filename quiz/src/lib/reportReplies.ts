// Replies to reader reports, and the reader's choice to publish
// (docs/verification.md, "The reader's write path").
//
// A report is private when it is sent. An admin replies from the Reports inbox
// (`pages/ReportInbox.tsx`, `/you/reports/inbox`), saying what was done; the
// reply reaches the reader on You › Your reports (`pages/YourReports.tsx`) and
// by email (`supabase/functions/report-reply`). When the reply asks, the reader
// chooses to publish with their name, publish anonymously or keep it private,
// and only a published report reaches the page's public fact-check log
// (`scripts/sync_reports.py`). This module is what those screens say. Pure.

import {
  isQuestionPath,
  type PublishChoice,
  type SentReport,
} from './reportIssue'
import { pathToEntryRef, wikiRoute } from './wikiRoutes'
import { REPORTS_PATH } from './you'

export { REPORTS_PATH }
export const REPORT_INBOX_PATH = '/you/reports/inbox'

/** A report on Your reports, opened in its popup. */
export function reportPath(id?: string | null): string {
  return id ? `${REPORTS_PATH}?report=${encodeURIComponent(id)}` : REPORTS_PATH
}

/** One report in the inbox, on its reply screen. */
export function inboxReportPath(id: string): string {
  return `${REPORT_INBOX_PATH}/${encodeURIComponent(id)}`
}

/**
 * What a report was about, in words: "Exam PA · pa-an-001" for a question,
 * the page's name otherwise. Read off the vault path, which is all a report keeps.
 */
export function reportPageName(contentPath: string): string {
  const path = contentPath.replace(/^\.?\//, '')
  const file = path.split('/').pop()?.replace(/\.md$/, '') ?? path
  if (isQuestionPath(path)) {
    const bank = path.match(/^(?:comprehension-)?questions\/exam-([^/]+)\//)?.[1]
    return bank ? `Exam ${bank.toUpperCase()} · ${file}` : file
  }
  return file
}

/** Where the report's page is read in the app. */
export function reportPageLink(contentPath: string): string {
  const path = contentPath.replace(/^\.?\//, '')
  const file = path.split('/').pop()?.replace(/\.md$/, '') ?? path
  // A comprehension question has no page of its own, and its path doesn't name its concept.
  if (path.startsWith('questions/')) return `/wiki/question/${encodeURIComponent(file)}`
  const ref = pathToEntryRef(path)
  return ref ? wikiRoute(ref) : `/search?q=${encodeURIComponent(file)}`
}

export const PUBLISH_CHOICES: readonly { value: PublishChoice; label: string; done: string }[] = [
  {
    value: 'named',
    label: 'Publish with my name',
    done: 'Published under your display name. It will appear in the page’s Fact Check history.',
  },
  {
    value: 'anon',
    label: 'Publish anonymously',
    done: 'Published as “A reader”. It will appear in the page’s Fact Check history.',
  },
  {
    value: 'private',
    label: 'Keep it private',
    done: 'Kept private. Only you and Actuarial Notes can see it.',
  },
]

/** The choices a reader is offered: with their name only when the account has one. */
export function publishChoices(report: Pick<SentReport, 'reporterName'>) {
  return PUBLISH_CHOICES.filter((c) => c.value !== 'named' || Boolean(report.reporterName))
}

export function publishDone(choice: PublishChoice | null): string | null {
  return PUBLISH_CHOICES.find((c) => c.value === choice)?.done ?? null
}

/** The reader is asked: a reply that asks, no choice yet, and not in the log. */
export function asksReader(report: Pick<SentReport, 'repliedAt' | 'askPublish' | 'publishChoice' | 'inLog'>): boolean {
  return Boolean(report.repliedAt) && report.askPublish && report.publishChoice === null && !report.inLog
}

/** The reader may change their answer until the report is copied into git. */
export function canChangeChoice(report: Pick<SentReport, 'repliedAt' | 'askPublish' | 'inLog'>): boolean {
  return Boolean(report.repliedAt) && report.askPublish && !report.inLog
}

/** Replies the reader hasn't opened, for You's Your reports row. */
export function unreadReplies(reports: readonly Pick<SentReport, 'repliedAt' | 'replySeen'>[]): number {
  return reports.filter((r) => r.repliedAt && !r.replySeen).length
}

/** Your reports' row on You: "1 reply", "3 sent", or nothing. */
export function reportsRowValue(reports: readonly Pick<SentReport, 'repliedAt' | 'replySeen'>[]): string | null {
  const unread = unreadReplies(reports)
  if (unread > 0) return unread === 1 ? '1 reply' : `${unread} replies`
  if (reports.length === 0) return null
  return reports.length === 1 ? '1 sent' : `${reports.length} sent`
}

// ── The inbox ─────────────────────────────────────────────────────────────

export type InboxTab = 'new' | 'replied' | 'published' | 'all'

export const INBOX_TABS: readonly { value: InboxTab; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'replied', label: 'Replied' },
  { value: 'published', label: 'Published' },
  { value: 'all', label: 'All' },
]

export function resolveInboxTab(value: string | null): InboxTab {
  return INBOX_TABS.find((t) => t.value === value)?.value ?? 'new'
}

type InboxReport = Pick<SentReport, 'repliedAt' | 'publishChoice' | 'inLog'>

/** Published: the reader chose to publish it (or it is already in the log). */
export function isPublished(r: InboxReport): boolean {
  return r.inLog || r.publishChoice === 'named' || r.publishChoice === 'anon'
}

export function inInboxTab(r: InboxReport, tab: InboxTab): boolean {
  if (tab === 'all') return true
  if (tab === 'new') return !r.repliedAt
  if (tab === 'replied') return Boolean(r.repliedAt)
  return isPublished(r)
}

export function inboxCounts(reports: readonly InboxReport[]): Record<InboxTab, number> {
  const counts: Record<InboxTab, number> = { new: 0, replied: 0, published: 0, all: reports.length }
  for (const r of reports) {
    if (inInboxTab(r, 'new')) counts.new++
    if (inInboxTab(r, 'replied')) counts.replied++
    if (inInboxTab(r, 'published')) counts.published++
  }
  return counts
}

/** Under a report in the inbox: where its reply and its publication stand. */
export function inboxState(r: Pick<SentReport, 'repliedAt' | 'askPublish' | 'publishChoice' | 'inLog'>): string {
  const replied = r.repliedAt ? 'Replied' : 'Not replied'
  let published: string
  if (r.inLog) published = 'in the public record'
  else if (r.publishChoice === 'named') published = 'to publish with name'
  else if (r.publishChoice === 'anon') published = 'to publish anonymously'
  else if (r.publishChoice === 'private') published = 'kept private'
  else if (r.repliedAt && r.askPublish) published = 'waiting for the reader'
  else published = 'not published'
  return `${replied} · ${published}`
}
