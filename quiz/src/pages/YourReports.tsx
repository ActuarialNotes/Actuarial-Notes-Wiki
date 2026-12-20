// Your reports (docs/verification.md, "The reader's write path"): `/you/reports`,
// every report the reader has sent, newest first, each with where it stands.
// A report opens in a popup (`?report=<id>`, the reply email's link): what they
// wrote, the reply, and — when the reply asks — the choice to publish it with
// their name, publish it anonymously or keep it private. The messages sent
// with Send feedback are listed with them (`?feedback=<id>` opens one), and
// **New report** at the foot starts either: a page's report from its Fact
// Check, or a message about the app.

import { useEffect, useId, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { usePageLabel } from '@/hooks/useBack'
import { useMyReports } from '@/hooks/useContentReports'
import { useMyFeedback } from '@/hooks/useMyFeedback'
import { useFeedback } from '@/stores/feedback'
import { StickyFoot } from '@/components/ui/StickyFoot'
import { YouScreen } from '@/components/you/rows'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { OUTLINE_TILE, OUTLINE_TILE_PRESSABLE } from '@/components/ui/OutlineCard'
import { formatCheckedDate } from '@/lib/verification'
import { outcomeLabel, reportCategory, sentReportStatus, type PublishChoice, type SentReport } from '@/lib/reportIssue'
import {
  asksReader,
  canChangeChoice,
  publishChoices,
  publishDone,
  reportPageLink,
  reportPageName,
  reportPath,
} from '@/lib/reportReplies'
import { YOU_PATH } from '@/lib/you'
import { feedbackKindLabel, newestFirst, sentFeedbackStatus, type SentFeedback } from '@/lib/feedback'
import { cn } from '@/lib/utils'

export default function YourReports() {
  usePageLabel('Your reports')
  const { user, loading: authLoading } = useAuth()
  const mine = useMyReports()
  const sent = useMyFeedback()
  const showFeedback = useFeedback((st) => st.show)
  const [params, setParams] = useSearchParams()
  const [starting, setStarting] = useState(false)
  const openId = params.get('report')
  const open = openId ? mine.reports.find((r) => r.id === openId) ?? null : null
  const feedbackId = params.get('feedback')
  const openFeedback = feedbackId ? sent.feedback.find((f) => f.id === feedbackId) ?? null : null
  const list = newestFirst(mine.reports, sent.feedback)
  const loading = (mine.loading || sent.loading) && list.length === 0

  const show = (key: 'report' | 'feedback', id: string | null) => {
    const next = new URLSearchParams(params)
    next.delete('report')
    next.delete('feedback')
    if (id) next.set(key, id)
    for (const k of [...next.keys()]) if (k.startsWith('utm_')) next.delete(k)
    setParams(next, { replace: true })
  }

  return (
    <YouScreen title="Your reports" way="back" to={YOU_PATH} label="You" testId="your-reports">
      <div className="flex flex-col gap-3 px-5 pb-10 pt-2">
        {!user && !authLoading ? (
          <>
            <p className="text-[15px]">Sign in to see the reports and feedback you’ve sent and the replies to them.</p>
            <Link to="/auth" state={{ from: reportPath(openId) }} className={cn(buttonVariants({ variant: 'edge' }), 'self-start')}>
              Sign in
            </Link>
          </>
        ) : loading ? (
          <p className="text-[15px]">Loading…</p>
        ) : list.length === 0 ? (
          <p className="text-[15px]" data-testid="your-reports-empty">
            You haven’t sent a report or any feedback yet. Choose New report to send one.
          </p>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {list.map((entry) => (
              <li key={`${entry.type}-${entry.item.id}`}>
                {entry.type === 'report'
                  ? <ReportRow report={entry.item} onOpen={() => show('report', entry.item.id)} />
                  : <FeedbackRow feedback={entry.item} onOpen={() => show('feedback', entry.item.id)} />}
              </li>
            ))}
          </ul>
        )}
      </div>
      {user && (
        <StickyFoot className="mt-auto bg-ground px-5">
          <Button size="main" className="w-full" onClick={() => setStarting(true)} data-testid="your-reports-new">
            New report
          </Button>
        </StickyFoot>
      )}
      {open && (
        <ReportPopup
          report={open}
          onClose={() => show('report', null)}
          onSeen={mine.markSeen}
          onChoose={mine.choose}
          error={mine.error}
        />
      )}
      {openFeedback && <FeedbackPopup feedback={openFeedback} onClose={() => show('feedback', null)} />}
      {starting && (
        <NewReportPopup
          onClose={() => setStarting(false)}
          onApp={() => { setStarting(false); showFeedback() }}
        />
      )}
    </YouScreen>
  )
}

/** New report: what it is about decides where it is written. */
function NewReportPopup({ onClose, onApp }: { onClose: () => void; onApp: () => void }) {
  const titleId = useId()
  const navigate = useNavigate()
  const [aboutPage, setAboutPage] = useState(false)

  if (aboutPage) {
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        <div className="flex flex-col gap-3" data-testid="new-report-page">
          <PopupTitle id={titleId}>Report a page or question</PopupTitle>
          <p className="text-[15px] leading-normal">
            A report is sent from the page it’s about, so it reaches the right fact check. Open the page or question,
            choose Fact Check, then Report an issue.
          </p>
        </div>
        <PopupFoot>
          <Button size="main" className="w-full" onClick={() => { onClose(); navigate('/search') }}>
            Find the page
          </Button>
        </PopupFoot>
      </Popup>
    )
  }

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex flex-col gap-2.5" data-testid="new-report">
        <PopupTitle id={titleId}>New report</PopupTitle>
        <p className="text-[15px]">What is it about?</p>
        <NewReportChoice
          title="A page or a question"
          line="Something wrong, unclear or out of date in the study material"
          onClick={() => setAboutPage(true)}
          testId="new-report-content"
        />
        <NewReportChoice
          title="The app"
          line="A problem, an idea or praise"
          onClick={onApp}
          testId="new-report-app"
        />
      </div>
    </Popup>
  )
}

function NewReportChoice({ title, line, onClick, testId }: { title: string; line: string; onClick: () => void; testId: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'flex w-full items-center gap-3 px-4 py-3.5 text-left')}
      data-testid={testId}
    >
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold">{title}</span>
        <span className="mt-0.5 block text-[13px]">{line}</span>
      </span>
      <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
    </button>
  )
}

function FeedbackRow({ feedback, onOpen }: { feedback: SentFeedback; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'block w-full px-4 py-3.5 text-left')}
      data-testid="your-feedback-row"
    >
      <span className="flex items-center justify-between gap-2">
        <span className="min-w-0 truncate text-[15px] font-semibold">Feedback · {feedbackKindLabel(feedback.kind)}</span>
        <span className="shrink-0 rounded-full border-[1.5px] border-foreground px-2.5 py-0.5 text-[13px] font-semibold">
          {sentFeedbackStatus(feedback)}
        </span>
      </span>
      <span className="mt-2 line-clamp-2 block whitespace-pre-wrap break-words text-[15px]">“{feedback.body}”</span>
      <span className="mt-1.5 block text-[13px] tabular-nums">
        {[feedback.page, formatCheckedDate(feedback.createdAt.slice(0, 10))].filter(Boolean).join(' · ')}
      </span>
    </button>
  )
}

function FeedbackPopup({ feedback, onClose }: { feedback: SentFeedback; onClose: () => void }) {
  const titleId = useId()
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex flex-col gap-3.5" data-testid="feedback-popup">
        <PopupTitle id={titleId}>Your feedback</PopupTitle>
        <div className={cn(OUTLINE_TILE, 'px-4 py-3')}>
          <p className="text-[13px]">
            {[feedbackKindLabel(feedback.kind), formatCheckedDate(feedback.createdAt.slice(0, 10))].join(' · ')}
          </p>
          <p className="mt-1.5 whitespace-pre-wrap break-words text-[15px]">“{feedback.body}”</p>
          {feedback.page && (
            <Link to={feedback.page} className="mt-2 inline-block break-all text-sm font-semibold underline underline-offset-4">
              Sent from {feedback.page}
            </Link>
          )}
        </div>
        <p className="text-[15px]">
          {feedback.handled
            ? 'Read. Any reply goes to your email.'
            : 'Sent. A reply, if there is one, goes to your email.'}
        </p>
      </div>
    </Popup>
  )
}

function ReportRow({ report, onOpen }: { report: SentReport; onOpen: () => void }) {
  const status = sentReportStatus(report)
  const unread = Boolean(report.repliedAt) && !report.replySeen
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'block w-full px-4 py-3.5 text-left', unread && 'border-foreground')}
      data-testid="your-report-row"
    >
      <span className="flex items-center justify-between gap-2">
        <span className="min-w-0 truncate text-[15px] font-semibold">{reportPageName(report.contentPath)}</span>
        <span className="shrink-0 rounded-full border-[1.5px] border-foreground px-2.5 py-0.5 text-[13px] font-semibold">
          {unread ? 'New reply' : status.label}
        </span>
      </span>
      <span className="mt-2 line-clamp-2 block whitespace-pre-wrap break-words text-[15px]">“{report.body}”</span>
      <span className="mt-1.5 block text-[13px] tabular-nums">
        {[reportCategory(report.category)?.label, formatCheckedDate(report.createdAt.slice(0, 10))].filter(Boolean).join(' · ')}
      </span>
    </button>
  )
}

function ReportPopup({ report, onClose, onSeen, onChoose, error }: {
  report: SentReport
  onClose: () => void
  onSeen: (id: string) => void
  onChoose: (id: string, choice: PublishChoice) => Promise<boolean>
  error: string | null
}) {
  const titleId = useId()
  const [changing, setChanging] = useState(false)
  const [saving, setSaving] = useState<PublishChoice | null>(null)

  // Opening a reply reads it.
  useEffect(() => {
    if (report.repliedAt && !report.replySeen) onSeen(report.id)
  }, [report.id, report.repliedAt, report.replySeen, onSeen])

  const asking = asksReader(report) || (changing && canChangeChoice(report))
  const done = !asking && report.askPublish ? publishDone(report.publishChoice) : null
  const outcome = outcomeLabel(report.outcome)

  async function choose(choice: PublishChoice) {
    setSaving(choice)
    const ok = await onChoose(report.id, choice)
    setSaving(null)
    if (ok) setChanging(false)
  }

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex flex-col gap-3.5">
        <PopupTitle id={titleId}>{report.repliedAt ? 'Your report got a reply' : 'Your report'}</PopupTitle>

        <div className={cn(OUTLINE_TILE, 'px-4 py-3')}>
          <p className="text-[13px]">
            {['You wrote', formatCheckedDate(report.createdAt.slice(0, 10)), reportPageName(report.contentPath)].filter(Boolean).join(' · ')}
          </p>
          <p className="mt-1.5 whitespace-pre-wrap break-words text-[15px]">“{report.body}”</p>
          <Link to={reportPageLink(report.contentPath)} className="mt-2 inline-block text-sm font-semibold underline underline-offset-4">
            Open the page
          </Link>
        </div>

        {report.repliedAt ? (
          <div className="rounded-[18px] border-[1.5px] border-foreground px-4 py-3" data-testid="report-reply-card">
            <p className="flex items-center justify-between gap-2 text-[13px]">
              <span className="font-semibold">Actuarial Notes</span>
              {outcome && (
                <span className="rounded-full border-[1.5px] border-foreground px-2 py-px font-semibold">{outcome}</span>
              )}
            </p>
            <p className="mt-1.5 whitespace-pre-wrap break-words text-[15px] leading-relaxed">{report.reply}</p>
          </div>
        ) : (
          <p className="text-[15px]">No reply yet. You’ll see it here, and get it by email, when there is one.</p>
        )}

        {asking && (
          <section className="flex flex-col gap-2" aria-label="Publish your report">
            <h3 className="text-[15px] font-semibold">Add this to the page’s Fact Check record?</h3>
            <p className="text-sm">Other readers see your report and this reply. Your email is never shown.</p>
            {publishChoices(report).map((c, i) => (
              <Button
                key={c.value}
                size="lg"
                variant={i === 0 ? 'default' : 'edge'}
                disabled={saving !== null}
                onClick={() => void choose(c.value)}
                data-testid={`report-choice-${c.value}`}
              >
                {saving === c.value ? 'Saving…' : c.label}
              </Button>
            ))}
            {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
          </section>
        )}

        {done && (
          <>
            <p className={cn(OUTLINE_TILE, 'px-4 py-3 text-[15px]')} data-testid="report-choice-done">
              {report.inLog ? 'In the page’s public Fact Check record.' : done}
            </p>
            {canChangeChoice(report) && (
              <button
                type="button"
                onClick={() => setChanging(true)}
                className="min-h-11 self-center text-sm font-semibold underline underline-offset-4"
              >
                Change my answer
              </button>
            )}
          </>
        )}
      </div>
    </Popup>
  )
}
