// The Reports inbox (docs/verification.md, "The reader's write path"):
// `/you/reports/inbox`, every reader report under New, Replied, Published and
// All, and `/you/reports/inbox/<id>`, one report and the reply to it. Admins
// only (`report_admins`); anyone else is sent back to You.
//
// A reply says what was done (Fixed, Not a mistake, Need more detail, Looking
// into it), in the admin's words, and may ask the reader whether to publish the
// report. Send saves it, where the reader sees it on You › Your reports, and
// emails it to them.

import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { usePageLabel } from '@/hooks/useBack'
import { useIsReportAdmin, useReportInbox, type InboxReport } from '@/hooks/useReportInbox'
import { YouScreen } from '@/components/you/rows'
import { Button } from '@/components/ui/button'
import { StickyFoot } from '@/components/ui/StickyFoot'
import { TickBox } from '@/components/ui/TickBox'
import { inkChip } from '@/components/ui/ink'
import { OUTLINE_TILE, OUTLINE_TILE_PRESSABLE } from '@/components/ui/OutlineCard'
import { formatCheckedDate } from '@/lib/verification'
import { REPORT_OUTCOMES, reportCategory, type ReportOutcome } from '@/lib/reportIssue'
import {
  INBOX_TABS,
  REPORT_INBOX_PATH,
  inInboxTab,
  inboxCounts,
  inboxReportPath,
  inboxState,
  reportPageLink,
  reportPageName,
  resolveInboxTab,
} from '@/lib/reportReplies'
import { YOU_PATH } from '@/lib/you'
import { cn } from '@/lib/utils'

export default function ReportInbox() {
  usePageLabel('Reports')
  const admin = useIsReportAdmin()
  const inbox = useReportInbox(admin === true)
  const { id } = useParams<{ id?: string }>()

  if (admin === false) return <Navigate to={YOU_PATH} replace />

  const report = id ? inbox.reports.find((r) => r.id === id) ?? null : null
  if (id) {
    return (
      <YouScreen title="Report" way="back" to={REPORT_INBOX_PATH} label="Reports" testId="report-reply">
        {report ? (
          <ReplyScreen key={report.id} report={report} send={inbox.send} />
        ) : (
          <p className="px-5 pt-4 text-[15px]">{inbox.loading || admin === null ? 'Loading…' : 'No such report.'}</p>
        )}
      </YouScreen>
    )
  }
  return <InboxList reports={inbox.reports} loading={inbox.loading || admin === null} error={inbox.error} />
}

function InboxList({ reports, loading, error }: { reports: InboxReport[]; loading: boolean; error: string | null }) {
  const [params, setParams] = useSearchParams()
  const tab = resolveInboxTab(params.get('tab'))
  const counts = useMemo(() => inboxCounts(reports), [reports])
  const shown = reports.filter((r) => inInboxTab(r, tab))
  const pick = (value: string) => {
    const next = new URLSearchParams(params)
    if (value === 'new') next.delete('tab')
    else next.set('tab', value)
    setParams(next, { replace: true })
  }

  return (
    <YouScreen title="Reports" way="back" to={YOU_PATH} label="You" testId="report-inbox">
      <div className="flex flex-col gap-4 px-5 pb-10 pt-2">
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Show">
          {INBOX_TABS.map((t) => (
            <button
              key={t.value}
              type="button"
              role="radio"
              aria-checked={tab === t.value}
              onClick={() => pick(t.value)}
              className={inkChip(tab === t.value, 'h-11 text-[15px]')}
            >
              {t.label}
              {t.value !== 'all' && counts[t.value] > 0 && <span className="tabular-nums">{counts[t.value]}</span>}
            </button>
          ))}
        </div>

        {error && <p className="text-[15px] text-destructive" role="alert">{error}</p>}
        {loading && reports.length === 0 && <p className="text-[15px]">Loading…</p>}
        {!loading && shown.length === 0 && !error && (
          <p className="text-[15px]">{tab === 'new' ? 'Every report has a reply.' : 'None here.'}</p>
        )}

        <ul className="flex flex-col gap-2.5">
          {shown.map((r) => (
            <li key={r.id}>
              <Link
                to={inboxReportPath(r.id)}
                className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'block px-4 py-3.5')}
                data-testid="report-inbox-row"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="rounded-full border-[1.5px] border-foreground px-2.5 py-0.5 text-[13px] font-semibold">
                    {reportCategory(r.category)?.label ?? 'Report'}
                  </span>
                  <span className="text-[13px] tabular-nums">{formatCheckedDate(r.createdAt.slice(0, 10))}</span>
                </span>
                <span className="mt-2.5 line-clamp-3 block whitespace-pre-wrap break-words text-base">“{r.body}”</span>
                <span className="mt-2 block text-[13px]">{reportPageName(r.contentPath)}</span>
                <span className="mt-0.5 block text-[13px]">{inboxState(r)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </YouScreen>
  )
}

function ReplyScreen({ report, send }: {
  report: InboxReport
  send: ReturnType<typeof useReportInbox>['send']
}) {
  const navigate = useNavigate()
  const [outcome, setOutcome] = useState<ReportOutcome>(report.outcome ?? 'fixed')
  const [reply, setReply] = useState(report.reply ?? '')
  const [askPublish, setAskPublish] = useState(report.repliedAt ? report.askPublish : !report.inLog && report.publishChoice === null)
  const [sending, setSending] = useState(false)
  const [note, setNote] = useState<string | null>(null)
  const alreadyChosen = report.publishChoice !== null || report.inLog

  async function submit() {
    if (sending || !reply.trim()) return
    setSending(true)
    setNote(null)
    const result = await send(report.id, { outcome, reply, askPublish: askPublish && !alreadyChosen })
    setSending(false)
    if (result.saved && result.emailed) {
      navigate(REPORT_INBOX_PATH)
      return
    }
    setNote(result.error)
  }

  return (
    <>
      <div className="flex flex-col gap-4 px-5 pb-6 pt-2">
        <div className={cn(OUTLINE_TILE, 'px-4 py-3.5')}>
          <p className="text-[13px]">
            {[reportCategory(report.category)?.label ?? 'Report',
              formatCheckedDate(report.createdAt.slice(0, 10)),
              reportPageName(report.contentPath)].filter(Boolean).join(' · ')}
          </p>
          <p className="mt-2 whitespace-pre-wrap break-words text-base">“{report.body}”</p>
          <Link to={reportPageLink(report.contentPath)} className="mt-2.5 inline-block text-[15px] font-semibold underline underline-offset-4">
            Open the page
          </Link>
        </div>

        <section aria-labelledby="reply-outcome">
          <h2 id="reply-outcome" className="mb-2 text-[15px] font-bold">What did you do?</h2>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="reply-outcome">
            {REPORT_OUTCOMES.map((o) => (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={outcome === o.value}
                onClick={() => setOutcome(o.value)}
                className={inkChip(outcome === o.value, 'h-11 text-[15px]')}
              >
                {o.label}
              </button>
            ))}
          </div>
        </section>

        <div>
          <label htmlFor="report-reply" className="mb-2 block text-[15px] font-bold">Your reply</label>
          <textarea
            id="report-reply"
            value={reply}
            onChange={(e) => setReply(e.target.value.slice(0, 4000))}
            rows={6}
            placeholder="What you found, and what you changed."
            className="w-full resize-y rounded-[14px] border border-border bg-ground px-3.5 py-2.5 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        {alreadyChosen ? (
          <p className="text-[15px]">
            {report.inLog
              ? 'This report is already in the public record.'
              : report.publishChoice === 'private'
                ? 'The reader chose to keep this report private.'
                : 'The reader chose to publish this report.'}
          </p>
        ) : (
          <button
            type="button"
            role="checkbox"
            aria-checked={askPublish}
            onClick={() => setAskPublish((a) => !a)}
            data-sound="tick"
            className={cn(OUTLINE_TILE, 'flex w-full items-start gap-3 px-4 py-3.5 text-left hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
          >
            <TickBox state={askPublish ? 'all' : 'none'} />
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold">Ask to publish</span>
              <span className="block text-sm">The reader chooses whether their report and your reply go on the page’s Fact Check record.</span>
            </span>
          </button>
        )}

        <p className="text-sm">
          {report.hasAccount
            ? 'Sent to the reader in the app (You › Your reports) and by email.'
            : 'This report has no account behind it any more, so nobody will see the reply.'}
          {report.emailedAt && ` Last emailed ${formatCheckedDate(report.emailedAt.slice(0, 10))}.`}
        </p>
        {note && <p className="text-[15px]" role="status">{note}</p>}
      </div>
      <StickyFoot>
        <Button size="main" onClick={() => void submit()} disabled={sending || !reply.trim()} data-testid="report-send-reply">
          {sending ? 'Sending…' : report.repliedAt ? 'Send new reply' : 'Send reply'}
        </Button>
      </StickyFoot>
    </>
  )
}
