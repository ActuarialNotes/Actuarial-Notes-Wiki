// The Reports inbox: every reader report, for an admin (docs/verification.md,
// "The reader's write path"). Reads and replies go through SECURITY DEFINER
// functions that check `report_admins` (20261218_content_report_replies.sql);
// the email is the `report-reply` edge function. Nobody else can read another
// reader's report, so for anyone else this hook says no and reads nothing.

import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/hooks/useAuth'
import { sentReportFromRow, type ContentReportRow, type ReportOutcome, type SentReport } from '@/lib/reportIssue'

export interface InboxReport extends SentReport {
  emailedAt: string | null
  hasAccount: boolean
}

interface InboxRow extends ContentReportRow {
  reply_emailed_at: string | null
  has_account: boolean
}

/** Whether the signed-in account may read and reply to reports. */
export function useIsReportAdmin(): boolean | null {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [admin, setAdmin] = useState<boolean | null>(userId ? null : false)
  useEffect(() => {
    if (!userId) { setAdmin(false); return }
    let cancelled = false
    setAdmin(null)
    void (async () => {
      try {
        const { data, error } = await supabase.rpc('is_report_admin')
        if (!cancelled) setAdmin(!error && data === true)
      } catch {
        if (!cancelled) setAdmin(false)
      }
    })()
    return () => { cancelled = true }
  }, [userId])
  return admin
}

export interface ReplyDraft {
  outcome: ReportOutcome
  reply: string
  askPublish: boolean
}

export interface SendResult {
  /** The reply is saved; the reader sees it on Your reports. */
  saved: boolean
  /** The email went. False with a reason when it didn't. */
  emailed: boolean
  error: string | null
}

export function useReportInbox(enabled: boolean) {
  const [reports, setReports] = useState<InboxReport[]>([])
  const [loading, setLoading] = useState(enabled)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    const { data, error: rpcError } = await supabase.rpc('admin_list_reports')
    if (rpcError || !data) {
      setError('Could not load the reports.')
    } else {
      setReports((data as InboxRow[]).map((row) => ({
        ...sentReportFromRow(row),
        emailedAt: row.reply_emailed_at,
        hasAccount: row.has_account,
      })))
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (enabled) void load()
    else setLoading(false)
  }, [enabled, load])

  const send = useCallback(async (id: string, draft: ReplyDraft): Promise<SendResult> => {
    const reply = draft.reply.trim()
    if (!reply) return { saved: false, emailed: false, error: 'Write a reply first.' }
    const { error: saveError } = await supabase.rpc('admin_reply_report', {
      p_id: id, p_outcome: draft.outcome, p_reply: reply, p_ask_publish: draft.askPublish,
    })
    if (saveError) return { saved: false, emailed: false, error: 'Could not save the reply. Try again.' }
    const now = new Date().toISOString()
    setReports((current) => current.map((r) => (r.id === id
      ? { ...r, outcome: draft.outcome, reply, repliedAt: now, askPublish: draft.askPublish, replySeen: false, emailedAt: null }
      : r)))
    try {
      const { data, error: fnError } = await supabase.functions.invoke<{ emailed: boolean; reason?: string }>(
        'report-reply', { body: { report_id: id } },
      )
      if (fnError) throw fnError
      if (data?.emailed) {
        setReports((current) => current.map((r) => (r.id === id ? { ...r, emailedAt: new Date().toISOString() } : r)))
        return { saved: true, emailed: true, error: null }
      }
      return { saved: true, emailed: false, error: 'The reader has no email on file, so the reply is in the app only.' }
    } catch {
      return { saved: true, emailed: false, error: 'The reply is saved, but the email didn’t send.' }
    }
  }, [])

  return { reports, loading, error, reload: load, send }
}
