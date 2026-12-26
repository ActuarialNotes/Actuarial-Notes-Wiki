// The human write path into VERIFY: a reader tells us a page is wrong.
//
// Reports land in `content_reports` (supabase/migrations/20260823_content_reports.sql),
// private. An admin replies (`useReportInbox.ts`), and if the reply asks, the
// reader chooses whether to publish it (`useMyReports` below); only a published
// report is appended by `scripts/sync_reports.py` to the page's public
// fact-check log, where the next sweep reads it in full.
//
// Signed-in only. Not for gatekeeping: an anonymous write path on a table whose
// contents get committed to a public repo is an open door, and the reporter's
// account is also the only way to come back to them if the report needs a
// follow-up. The account identity never reaches the log: a report is credited
// to the reader's display name, or to nobody if they report anonymously.

import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/hooks/useAuth'
import {
  REPORT_MAX_LENGTH,
  reportCreditName,
  sentReportFromRow,
  withSentReport,
  type ContentReportRow,
  type PublishChoice,
  type ReportCategory,
  type SentReport,
} from '@/lib/reportIssue'

export interface ContentReportDraft {
  contentPath: string
  body: string
  category?: ReportCategory
}

export interface UseContentReportsResult {
  /** Resolves to the report as sent, or null when it wasn't. */
  submit: (draft: ContentReportDraft) => Promise<SentReport | null>
  submitting: boolean
  error: string | null
  submitted: boolean
  reset: () => void
  canReport: boolean
  /**
   * The name the report would be published under, if the reader later chooses
   * to publish it with their name. Null when the account has no name.
   */
  creditName: string | null
}

export function useContentReports(): UseContentReportsResult {
  const { user } = useAuth()
  const creditName = reportCreditName(user?.user_metadata)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const reset = useCallback(() => {
    setError(null)
    setSubmitted(false)
  }, [])

  const submit = useCallback(async (draft: ContentReportDraft) => {
    if (!user) {
      setError('Sign in to report an issue.')
      return null
    }
    const body = draft.body.trim().slice(0, REPORT_MAX_LENGTH)
    if (!body) {
      setError('Tell us what looks wrong.')
      return null
    }
    const reporterName = creditName
    setSubmitting(true)
    setError(null)
    try {
      // Read the row back (the reader may select their own) so the panel can
      // list it at once with its real id and time.
      const row = {
        content_path: draft.contentPath,
        user_id: user.id,
        reporter_name: reporterName,
        body,
        severity: draft.category ?? null,
      }
      let { data, error: insertError } = await supabase.from('content_reports')
        .insert(row).select(REPORT_COLUMNS).single()
      // A database without the reply columns yet: read back the older ones.
      if (insertError && isMissingColumn(insertError)) {
        ;({ data, error: insertError } = await supabase.from('content_reports')
          .insert(row).select(BASE_COLUMNS).single())
      }
      if (insertError) throw insertError
      setSubmitted(true)
      return data
        ? sentReportFromRow(data as ContentReportRow)
        : {
            id: `local-${Date.now()}`,
            contentPath: draft.contentPath,
            category: draft.category ?? null,
            body,
            reporterName,
            createdAt: new Date().toISOString(),
            inLog: false,
            outcome: null,
            reply: null,
            repliedAt: null,
            askPublish: false,
            publishChoice: null,
            replySeen: false,
          }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send that report. Try again.')
      return null
    } finally {
      setSubmitting(false)
    }
  }, [user, creditName])

  return { submit, submitting, error, submitted, reset, canReport: Boolean(user), creditName }
}

const BASE_COLUMNS = 'id, content_path, severity, body, reporter_name, created_at, synced_to_log'
const REPORT_COLUMNS = `${BASE_COLUMNS}, outcome, reply, replied_at, ask_publish, publish_choice, reply_seen_at`

/** Postgres's "column does not exist", or PostgREST's word for it. */
function isMissingColumn(error: { code?: string; message?: string }): boolean {
  return error.code === '42703' || error.code === 'PGRST204' || /column .* does not exist/i.test(error.message ?? '')
}

/** The reader's own reports, with the reply columns where the database has them. */
async function readOwnReports(userId: string, contentPath?: string): Promise<ContentReportRow[] | null> {
  const query = (columns: string) => {
    let q = supabase.from('content_reports').select(columns).eq('user_id', userId)
    if (contentPath) q = q.eq('content_path', contentPath)
    return q.order('created_at', { ascending: false }).limit(contentPath ? 20 : 200)
  }
  let { data, error } = await query(REPORT_COLUMNS)
  if (error && isMissingColumn(error)) ({ data, error } = await query(BASE_COLUMNS))
  if (error || !data) return null
  return data as unknown as ContentReportRow[]
}

export interface UseSentReportsResult {
  reports: SentReport[]
  /** List a report the moment it is sent, ahead of any reload. */
  add: (report: SentReport) => void
}

/**
 * The reports this reader has sent about one page, newest first, each with
 * where it stands (`sentReportStatus`). Nobody else's: the table's select
 * policy returns a reader's own rows only. Empty for a visitor.
 */
export function useSentReports(contentPath: string): UseSentReportsResult {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [reports, setReports] = useState<SentReport[]>([])

  useEffect(() => {
    setReports([])
    if (!userId) return
    let cancelled = false
    void (async () => {
      try {
        const data = await readOwnReports(userId, contentPath)
        if (cancelled || !data) return
        const fetched = data.map(sentReportFromRow)
        // A report sent while this was loading stays listed.
        setReports((current) => current.reduce(withSentReport, fetched))
      } catch {
        // The list is a courtesy; the report itself is safe in the table.
      }
    })()
    return () => { cancelled = true }
  }, [userId, contentPath])

  const add = useCallback((report: SentReport) => {
    setReports((current) => withSentReport(current, report))
  }, [])

  return { reports, add }
}

export interface UseMyReportsResult {
  reports: SentReport[]
  loading: boolean
  /** Record the reader's choice on a report whose reply asks. */
  choose: (id: string, choice: PublishChoice) => Promise<boolean>
  /** The reader has opened a reply. */
  markSeen: (id: string) => void
  error: string | null
}

/**
 * Every report this reader has sent, newest first, with its reply: what
 * You › Your reports lists. Empty for a visitor.
 */
export function useMyReports(): UseMyReportsResult {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [reports, setReports] = useState<SentReport[]>([])
  const [loading, setLoading] = useState(Boolean(userId))
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setReports([])
    if (!userId) { setLoading(false); return }
    let cancelled = false
    setLoading(true)
    void readOwnReports(userId)
      .then((data) => { if (!cancelled && data) setReports(data.map(sentReportFromRow)) })
      .catch(() => { /* the list is a courtesy */ })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [userId])

  const patch = useCallback((id: string, change: Partial<SentReport>) => {
    setReports((current) => current.map((r) => (r.id === id ? { ...r, ...change } : r)))
  }, [])

  const choose = useCallback(async (id: string, choice: PublishChoice) => {
    setError(null)
    const { error: rpcError } = await supabase.rpc('choose_report_publication', { p_id: id, p_choice: choice })
    if (rpcError) {
      setError('Could not save that. Try again.')
      return false
    }
    setReports((current) => current.map((r) => (r.id === id
      ? { ...r, publishChoice: choice === 'named' && !r.reporterName ? 'anon' : choice, replySeen: true }
      : r)))
    return true
  }, [])

  const markSeen = useCallback((id: string) => {
    patch(id, { replySeen: true })
    void supabase.rpc('mark_report_reply_seen', { p_id: id }).then(() => undefined, () => undefined)
  }, [patch])

  return { reports, loading, choose, markSeen, error }
}
