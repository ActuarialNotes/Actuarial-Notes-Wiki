import { lazy, Suspense, useEffect, useState } from 'react'
import {
  AlertCircle,
  ChevronDown,
  CircleSlash,
  ExternalLink,
  Flag,
  History,
  Loader2,
  MessageSquare,
  Wrench,
} from 'lucide-react'
import { fetchWikiFile, githubBlobUrl } from '@/lib/github'
import { pdfFileName, pdfSourceHost } from '@/lib/examPdf'
import { Button } from '@/components/ui/button'
import { CheckMark } from '@/components/CheckMark'
import { PdfLinkButton } from '@/components/PdfLinkButton'
import { ReportIssueModal } from '@/components/ReportIssueModal'
import { useSentReports } from '@/hooks/useContentReports'
import { reportCategory, reportProgress, sentReportStatus, type SentReport } from '@/lib/reportIssue'
import { reportPath } from '@/lib/reportReplies'
import { Link } from 'react-router-dom'
import { FactCheckSection } from '@/components/FactCheckSection'
import { FactCheckSources } from '@/components/FactCheckSources'
import { FactCheckEdits } from '@/components/FactCheckEdits'
import { cn } from '@/lib/utils'
import {
  FACT_CHECK_DIFF,
  FACT_CHECK_TONE_CLASSES,
  SEVERITY_TONE,
} from '@/lib/factCheckTone'
import {
  checkerName,
  findingOutcome,
  formatCheckedDate,
  logField,
  summarizeEvidence,
  summarizeLog,
  verificationLogPath,
  type FactCheckTone,
  type FindingOutcome,
  type LogEntry,
  type LogEntryGroup,
  type LogEntrySeverity,
  type LogSummary,
  type Verification,
  type VerificationLog,
} from '@/lib/verification'
import { parseVerificationLog } from '@/lib/verificationParse'
import { Fold } from '@/components/ui/Fold'

// A question's answerability history reads the exam pages' raw markdown, which
// no page showing a Fact Check badge should have to load: fetched once the
// panel is open.
const AnswerabilitySection = lazy(() => import('@/components/AnswerabilitySection').then(m => ({ default: m.AnswerabilitySection })))

/**
 * The read-only **Fact Check** record for one page.
 *
 * A reader opens this with three questions, and the panel answers them in the
 * order they are asked:
 *
 *  0. For a stale page, **why does it need a re-check?** — **Edited since the
 *     check** (`components/FactCheckEdits.tsx`), each edit after the check
 *     with the lines it changed, unfolded and first.
 *  1. **Can I trust it?** — the verdict, in the banner of the sheet this is
 *     drawn in (`FactCheckBadge`): whether the page was checked, when, against
 *     how many sources, and how many issues are still open. Always on screen,
 *     and never contradicted by what is below it: the counts come from the
 *     page's own `verification:` block, which needs no fetch.
 *  2. **What's wrong with it?** — **Open issues**, the one section that starts
 *     unfolded, each finding a row that opens into a diff.
 *  3. **How do they know?** — **Checked against** (the sources, as the resource
 *     card a resource page leads with) and **Check history** (each pass, newest
 *     first: its date, the status it set and what it concluded, with what it
 *     actually compared one tap further). **Fixed** and **Notes** follow.
 *  4. For a question, **can I answer it from the notes?** — **Answerability**
 *     (`components/AnswerabilitySection.tsx`), the history of the check behind
 *     publication gate G8, last because it is about the notes, not the page.
 *
 * Every section is a row of one shape (`components/FactCheckSection.tsx`) on
 * one grouped surface, naming what it holds and how many, so the folded stack
 * is itself the summary. Everything the record carries beyond that — content hashes, run
 * ids, fingerprints, the page locator a finding was written against — is
 * auditor's material. It stays in the vault, where `verify_check.py` can
 * enforce it, and the footer's **Full record** link goes to it.
 *
 * Sidecar logs are not bundled at build time — they grow without bound and
 * only matter when someone opens this panel — so the log is fetched when the
 * panel mounts. A page with nothing recorded has no log file at all, the
 * normal state for most of the vault; a page whose block says it *was* checked
 * but whose log can't be read says that, rather than "nothing recorded".
 */

/** Worst first — the order the open section's breakdown and tile read in. */
const SEVERITIES: LogEntrySeverity[] = ['critical', 'major', 'minor', 'nit']

const ROW_FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

interface FactCheckPanelProps {
  verification: Verification | null | undefined
  contentPath: string
  contentName?: string
}

type LogState =
  | { kind: 'loading' }
  | { kind: 'loaded'; log: VerificationLog | null }
  | { kind: 'failed' }

export function FactCheckPanel({
  verification,
  contentPath,
  contentName,
}: FactCheckPanelProps) {
  const [state, setState] = useState<LogState>({ kind: 'loading' })
  const [reporting, setReporting] = useState(false)
  const sent = useSentReports(contentPath)

  const logPath = verification?.log || verificationLogPath(contentPath)
  const everChecked = Boolean(verification && verification.status !== 'unverified')

  useEffect(() => {
    let cancelled = false
    setState({ kind: 'loading' })
    fetchWikiFile(logPath)
      .then((raw) => { if (!cancelled) setState({ kind: 'loaded', log: parseVerificationLog(raw) }) })
      // No log is the normal state of a page nobody has checked. For one the
      // block says *was* checked, it means the record couldn't be reached.
      .catch(() => {
        if (!cancelled) setState(everChecked ? { kind: 'failed' } : { kind: 'loaded', log: null })
      })
    return () => { cancelled = true }
  }, [logPath, everChecked])

  const log = state.kind === 'loaded' ? state.log : null
  const summary = log && log.entries.length > 0 ? summarizeLog(log) : null

  return (
    <div className="space-y-4 text-sm">
      {/* The verdict leads the sheet (`FactCheckBadge`'s banner); the record
          is one grouped surface of folding rows under it. */}
      <div className="overflow-hidden rounded-[18px] border border-border divide-y divide-border empty:hidden">
        {/* What this reader sent, first: it shows the moment it is sent, with
            where it stands, so a report never seems to vanish. */}
        <SentReports reports={sent.reports} />

        {/* Why a stale page needs a re-check: what was edited after it. */}
        {verification?.status === 'stale' && verification.lastChecked && (
          <FactCheckEdits contentPath={contentPath} lastChecked={verification.lastChecked} />
        )}

        {summary && summary.open.length > 0 && (
          <FactCheckSection
            title="Open issues"
            count={summary.open.length}
            detail={severityBreakdown(summary.open)}
            tone={worstTone(summary.open)}
            icon={<AlertCircle className="h-4 w-4" aria-hidden />}
            defaultOpen
          >
            <EntryList groups={summary.open} />
          </FactCheckSection>
        )}

        {/* What the page was read against — folded, like the rest: the
            count on the row is the summary, the shelf one tap away. */}
        <FactCheckSources sources={verification?.sources ?? []} />

        {summary && <RecordSections summary={summary} />}

        {/* A question's other check: whether the notes teach what its
            solution uses. Draws nothing for a page or an unchecked question. */}
        <Suspense fallback={null}>
          <AnswerabilitySection contentPath={contentPath} />
        </Suspense>
      </div>

      {state.kind === 'loading' && everChecked && (
        <p className="flex items-center gap-2 px-1.5 text-sm">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          Loading the record
        </p>
      )}
      {state.kind === 'failed' && (
        <p className="px-1.5 text-sm">
          Couldn’t load the details of this check. The full record has them.
        </p>
      )}

      <div className="flex items-center justify-between gap-2 px-1.5 pb-1">
        {everChecked || log ? (
          <a
            href={githubBlobUrl(logPath)}
            target="_blank"
            rel="noreferrer"
            className={cn('inline-flex items-center gap-1 rounded-md text-[13px] underline-offset-2 hover:underline', ROW_FOCUS)}
          >
            <ExternalLink className="h-3 w-3" aria-hidden />
            Full record
          </a>
        ) : <span />}
        <Button size="sm" variant="outline" onClick={() => setReporting(true)} data-sound="click">
          <Flag className="mr-2 h-4 w-4" />
          Report
        </Button>
      </div>

      <ReportIssueModal
        open={reporting}
        onClose={() => setReporting(false)}
        contentPath={contentPath}
        contentName={contentName}
        onSent={sent.add}
      />
    </div>
  )
}

/**
 * **Your reports**: the reports this reader sent about the page, each tagged
 * with where it stands — *Being reviewed* until it has a reply, then what the
 * reply said was done, *In the record* once published. Only the reader sees
 * their own; each opens on You › Your reports.
 */
export function SentReports({ reports, now }: { reports: SentReport[]; now?: Date }) {
  if (reports.length === 0) return null
  const waiting = reports.filter((r) => !r.inLog && !r.repliedAt).length
  return (
    <FactCheckSection
      title="Your reports"
      count={reports.length}
      detail={waiting > 0 ? `${waiting} being reviewed` : null}
      tone={waiting > 0 ? 'amber' : 'grey'}
      icon={<Flag className="h-4 w-4" aria-hidden />}
      defaultOpen
    >
      <ul className="divide-y divide-border">
        {reports.map((report) => <SentReportRow key={report.id} report={report} now={now} />)}
      </ul>
    </FactCheckSection>
  )
}

function SentReportRow({ report, now }: { report: SentReport; now?: Date }) {
  const status = sentReportStatus(report)
  const progress = report.inLog || report.repliedAt ? null : reportProgress(report.createdAt, now)
  const category = reportCategory(report.category)
  const date = formatCheckedDate(report.createdAt.slice(0, 10))
  return (
    <li className="space-y-1.5 px-3.5 py-3">
      <div className="flex items-center gap-2">
        <span className="min-w-0 flex-1 truncate text-sm font-medium">
          {category?.label ?? 'Report'}
        </span>
        <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[13px] font-semibold',
          FACT_CHECK_TONE_CLASSES[status.tone])}>
          {status.label}
        </span>
      </div>
      <p className="line-clamp-3 whitespace-pre-wrap break-words text-sm leading-relaxed">{report.body}</p>
      {report.reply && (
        <p className="line-clamp-3 whitespace-pre-wrap break-words border-l-2 border-foreground pl-2.5 text-sm leading-relaxed">
          {report.reply}
        </p>
      )}
      <p className="flex items-center justify-between gap-2 text-[13px] tabular-nums">
        <span>{date}</span>
        {!report.id.startsWith('local-') && (
          <Link to={reportPath(report.id)} className="font-semibold underline underline-offset-4">
            {report.repliedAt ? 'Open the reply' : 'Your reports'}
          </Link>
        )}
      </p>
      {progress && (
        <div className="pt-1">
          {/* The estimate as a bar: it grows in to the time gone by, and a
              slow sheen runs along it while the report waits. */}
          <div
            role="progressbar"
            aria-label="Estimated time to review"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress.fraction * 100)}
            aria-valuetext={progress.label}
            className="h-1 overflow-hidden rounded-full bg-foreground/10"
          >
            <div
              className="report-progress-fill h-full rounded-full bg-amber-500/70 dark:bg-amber-400/70"
              style={{ width: `${progress.fraction * 100}%` }}
            />
          </div>
          <p className="mt-1.5 text-[13px] tabular-nums">Estimated · {progress.label}</p>
        </div>
      )}
    </li>
  )
}

/** "1 critical · 2 minor" — how bad what is still open is, worst first. */
function severityBreakdown(groups: LogEntryGroup[]): string | null {
  const counts = new Map<string, number>()
  for (const { entry } of groups) {
    if (entry.severity) counts.set(entry.severity, (counts.get(entry.severity) ?? 0) + 1)
  }
  const parts = SEVERITIES.filter((s) => counts.has(s)).map((s) => `${counts.get(s)} ${s}`)
  return parts.length > 0 ? parts.join(' · ') : null
}

/**
 * The open section's tile takes the worst open finding's tone — a critical one
 * is the same red as the *Known issue* verdict it produces.
 */
function worstTone(groups: LogEntryGroup[]) {
  const worst = SEVERITIES.find((s) => groups.some((g) => g.entry.severity === s))
  return worst ? SEVERITY_TONE[worst] : 'grey'
}

/** The record below the sources: the checks, then what was fixed, then notes. */
export function RecordSections({ summary }: { summary: LogSummary }) {
  const latest = summary.checks[0]
  const latestDate = latest ? formatCheckedDate(latest.entry.date) : null
  return (
    <>
      {summary.checks.length > 0 && (
        <FactCheckSection
          title="Check history"
          count={summary.checks.length}
          detail={latestDate && summary.checks.length > 1 ? `Latest ${latestDate}` : null}
          tone="grey"
          icon={<History className="h-4 w-4" aria-hidden />}
        >
          <ul className="divide-y divide-border">
            {summary.checks.map((group) => (
              <CheckRow key={group.entry.id} entry={group.entry} />
            ))}
          </ul>
        </FactCheckSection>
      )}
      {summary.resolved.length > 0 && (
        <FactCheckSection
          title="Fixed"
          count={summary.resolved.length}
          tone="green"
          bare
          icon={<CheckMark className="text-answer-correct" />}
        >
          <EntryList groups={summary.resolved} />
        </FactCheckSection>
      )}
      {summary.notes.length > 0 && (
        <FactCheckSection
          title="Notes"
          count={summary.notes.length}
          tone="grey"
          icon={<MessageSquare className="h-4 w-4" aria-hidden />}
        >
          <EntryList groups={summary.notes} />
        </FactCheckSection>
      )}
    </>
  )
}

const STATUS_LABEL: Record<string, { label: string; tone: FactCheckTone }> = {
  verified: { label: 'Fact checked', tone: 'green' },
  in_review: { label: 'Under review', tone: 'amber' },
  stale: { label: 'Re-check needed', tone: 'amber' },
  disputed: { label: 'Disputed', tone: 'red' },
  unverified: { label: 'Not fact checked', tone: 'grey' },
}

/**
 * One pass of the check history. Folded, it is *when* and *with what result*;
 * opened, what the pass concluded and who ran it, with the itemised list of
 * what it compared behind one more tap — that list is long, and it is the
 * evidence for the conclusion rather than the conclusion.
 */
function CheckRow({ entry }: { entry: LogEntry }) {
  const [open, setOpen] = useState(false)
  const [showChecks, setShowChecks] = useState(false)
  const status = STATUS_LABEL[logField(entry, 'status_set')] ?? null
  const date = formatCheckedDate(entry.date) ?? entry.date
  const confidence = logField(entry, 'confidence')
  const note = logField(entry, 'note')
  const checks = logField(entry, 'checks_run')
  const meta = [checkerName(entry.author), confidence && `${confidence} confidence`]
    .filter(Boolean).join(' · ')

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        data-sound="click"
        className={cn('flex w-full items-center gap-2.5 px-3 py-3 text-left transition-colors hover:bg-foreground/10', ROW_FOCUS)}
      >
        <span className={cn('min-w-0 flex-1 text-sm tabular-nums', open && 'font-medium')}>{date}</span>
        {status && (
          <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[13px] font-semibold',
            FACT_CHECK_TONE_CLASSES[status.tone])}>
            {status.label}
          </span>
        )}
        <ChevronDown
          className={cn('h-4 w-4 shrink-0 transition-transform', open && 'rotate-180')}
          aria-hidden
        />
      </button>

      <Fold open={open}>
        <div className="space-y-3 px-3 pb-4">
          {note && <p className="break-words text-sm leading-relaxed">{note}</p>}
          {checks && (
            <div>
              <button
                type="button"
                onClick={() => setShowChecks((v) => !v)}
                aria-expanded={showChecks}
                data-sound="click"
                className={cn('inline-flex items-center gap-1 rounded-md text-[13px] font-medium underline-offset-2 hover:underline', ROW_FOCUS)}
              >
                What was compared
                <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', showChecks && 'rotate-180')} aria-hidden />
              </button>
              <Fold open={showChecks}>
                <p className="mt-1.5 break-words text-[13px] leading-relaxed">{checks}</p>
              </Fold>
            </div>
          )}
          {meta && <p className="text-[13px]">{meta}</p>}
        </div>
      </Fold>
    </li>
  )
}

function EntryList({ groups }: { groups: LogEntryGroup[] }) {
  return (
    <ul className="divide-y divide-border">
      {groups.map((group) => (
        <EntryRow key={group.entry.id} group={group} />
      ))}
    </ul>
  )
}

function EntryRow({ group }: { group: LogEntryGroup }) {
  const [open, setOpen] = useState(false)
  const { entry, closedBy } = group
  // `applied` is independent of status: the page can be corrected before the
  // finding is signed off, and that a reader is looking at already-corrected
  // text is the single most useful thing this row can tell them. Under *Fixed*
  // the same mark would only repeat the heading, so it is drawn here alone.
  const isOpenFinding = entry.entryType === 'finding' && !closedBy
  const applied = isOpenFinding && entry.applied

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        data-sound="click"
        className={cn('flex w-full items-start gap-2.5 px-3 py-3 text-left transition-colors hover:bg-foreground/10', ROW_FOCUS)}
      >
        {applied && <CheckMark className="mt-0.5 h-4 w-4 text-answer-correct" />}
        <span className={cn('min-w-0 flex-1 break-words text-sm', open && 'font-medium')}>
          {entry.title || entry.id}
          {applied && <span className="sr-only">, already corrected on the page</span>}
        </span>
        {isOpenFinding && entry.severity && (
          <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[13px] font-semibold',
            FACT_CHECK_TONE_CLASSES[SEVERITY_TONE[entry.severity] ?? 'grey'])}>
            {entry.severity}
          </span>
        )}
        <ChevronDown
          className={cn('mt-0.5 h-4 w-4 shrink-0 transition-transform',
            open && 'rotate-180')}
          aria-hidden
        />
      </button>

      <Fold open={open}>
        <div className="px-3 pb-4">
          <EntryDetail group={group} />
        </div>
      </Fold>
    </li>
  )
}

/**
 * What one entry says, in the order a reader asks it: *what was wrong* (the
 * diff), *what was done about it* (the outcome), and last, quietly, *when and
 * by whom*. Exported for its test.
 */
export function EntryDetail({ group }: { group: LogEntryGroup }) {
  const { entry, closedBy } = group
  const claim = logField(entry, 'claim')
  const evidence = summarizeEvidence(logField(entry, 'evidence'))
  const outcome = findingOutcome(group)
  const note = logField(entry, 'note')
  // A resolution folded into something other than a finding still has its say.
  const closingNote = !outcome && closedBy ? logField(closedBy, 'note') : ''
  const hasDiff = Boolean(claim || evidence.text)
  const date = formatCheckedDate(entry.date) ?? entry.date
  const author = entry.author.replace(/^(agent|human):/, '')
  const meta = [entry.entryType === 'finding' && date ? `Found ${date}` : date, author]
    .filter(Boolean).join(' · ')

  return (
    <div className="space-y-4">
      {hasDiff && (
        <div className="overflow-hidden rounded-lg border border-border">
          {claim && <DiffSide side="removed" label="Page said" text={claim} />}
          {evidence.text && (
            <DiffSide side="added" label="Source says" text={evidence.text} links={evidence.links} />
          )}
        </div>
      )}
      {outcome && <Outcome outcome={outcome} />}
      {note && <EntryNote label={hasDiff || outcome ? 'Note' : null} text={note} />}
      {closingNote && <EntryNote label="Closed" text={closingNote} />}
      {meta && <p className="text-[13px]">{meta}</p>}
    </div>
  )
}

/**
 * One side of the diff. The mark and its label carry the colour; the words stay
 * in the foreground colour so a long passage of evidence reads as text, not as
 * an alarm (`FACT_CHECK_DIFF`).
 */
function DiffSide({
  side,
  label,
  text,
  links = [],
}: {
  side: 'removed' | 'added'
  label: string
  text: string
  links?: string[]
}) {
  const tone = FACT_CHECK_DIFF[side]
  return (
    <div className={cn('flex gap-2 px-3 py-2.5', tone.surface)}>
      <span
        className={cn('w-3 shrink-0 select-none text-center font-mono text-sm font-bold leading-5', tone.mark)}
        aria-hidden
      >
        {side === 'removed' ? '−' : '+'}
      </span>
      <div className="min-w-0 flex-1">
        <p className={cn('text-[13px] font-semibold leading-5', tone.mark)}>{label}</p>
        <p className="mt-0.5 break-words text-sm leading-relaxed">{text}</p>
        {links.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {links.map((url) => <SourceLink key={url} url={url} />)}
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * A URL the evidence cited, named by its publisher. A PDF is read in the app
 * like every other PDF the app offers (`PdfLinkButton`); anything else is a
 * link out, in the same shape so the two don't read as different kinds of thing.
 */
function SourceLink({ url }: { url: string }) {
  const host = pdfSourceHost(url) || 'Source'
  if (/\.pdf(?:$|[?#])/i.test(url)) {
    return (
      <PdfLinkButton
        url={url}
        label={host}
        title={pdfFileName(url)}
        subtitle={host}
        ariaLabel={`Read the source on ${host} (PDF)`}
        className="min-h-[32px] px-2.5 py-1"
      />
    )
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open the source on ${host}`}
      className={cn('inline-flex min-h-[32px] items-center gap-2 rounded-md border border-foreground px-2.5 py-1 text-sm font-medium transition-colors hover:bg-foreground/10', ROW_FOCUS)}
    >
      <ExternalLink className="h-4 w-4 shrink-0 text-primary" aria-hidden />
      {host}
    </a>
  )
}

const OUTCOME_LABEL: Record<FindingOutcome['kind'], string> = {
  fixed: 'Fixed',
  wontfix: 'Won’t fix',
  superseded: 'Superseded',
  applied: 'Corrected on the page',
  proposed: 'Suggested fix',
}

/** What became of a finding: the line under the diff. */
function Outcome({ outcome }: { outcome: FindingOutcome }) {
  const done = outcome.kind === 'fixed' || outcome.kind === 'applied'
  const Icon = outcome.kind === 'proposed' ? Wrench : CircleSlash
  // The date it was closed, or — for a correction already on the page — that
  // nobody has signed it off yet, which is why it is still listed as open.
  const aside = 'date' in outcome
    ? formatCheckedDate(outcome.date) ?? outcome.date
    : outcome.kind === 'applied' ? 'not yet signed off' : ''
  return (
    <div className="flex gap-2.5">
      {done
        ? <CheckMark className="mt-0.5 h-4 w-4 text-answer-correct" />
        : <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium leading-5">
          {OUTCOME_LABEL[outcome.kind]}
          {aside && <span className="font-normal"> · {aside}</span>}
        </p>
        {outcome.note && (
          <p className="mt-1 break-words text-sm leading-relaxed">{outcome.note}</p>
        )}
      </div>
    </div>
  )
}

function EntryNote({ label, text }: { label: string | null; text: string }) {
  return (
    <div>
      {label && <p className="text-[13px] font-semibold">{label}</p>}
      <p className={cn('break-words text-sm leading-relaxed', label && 'mt-0.5')}>{text}</p>
    </div>
  )
}
