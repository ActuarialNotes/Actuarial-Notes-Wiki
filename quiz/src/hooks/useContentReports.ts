// The human write path into VERIFY: a reader tells us a page is wrong.
//
// Reports land in `content_reports` (supabase/migrations/20260823_content_reports.sql)
// and `scripts/sync_reports.py` appends each one to the target page's
// append-only sidecar log before the next fact-check sweep, where the agent
// reads it in full. So this is not a support ticket that disappears into an
// inbox — what a reader writes here becomes part of the page's permanent record.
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
  type ReportCategory,
  type SentReport,
} from '@/lib/reportIssue'

export interface ContentReportDraft {
  contentPath: string
  body: string
  category?: ReportCategory
  /** Leave the credit off: the log entry is authored `human:anon`. */
  anonymous: boolean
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
   * The name a non-anonymous report is credited to — the one the modal shows
   * the reader before they consent, and the one `submit` sends. Null when the
   * account has no name to credit, in which case every report is anonymous.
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
    const reporterName = draft.anonymous ? null : creditName
    setSubmitting(true)
    setError(null)
    try {
      // Read the row back (the reader may select their own) so the panel can
      // list it at once with its real id and time.
      const { data, error: insertError } = await supabase.from('content_reports').insert({
        content_path: draft.contentPath,
        user_id: user.id,
        reporter_name: reporterName,
        body,
        severity: draft.category ?? null,
      }).select(REPORT_COLUMNS).single()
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

const REPORT_COLUMNS = 'id, content_path, severity, body, reporter_name, created_at, synced_to_log'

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
        const { data, error } = await supabase
          .from('content_reports')
          .select(REPORT_COLUMNS)
          .eq('user_id', userId)
          .eq('content_path', contentPath)
          .order('created_at', { ascending: false })
          .limit(20)
        if (cancelled || error || !data) return
        const fetched = (data as ContentReportRow[]).map(sentReportFromRow)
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
