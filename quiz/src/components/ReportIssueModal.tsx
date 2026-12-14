import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CalendarClock,
  FileDiff,
  Globe,
  HelpCircle,
  ImageOff,
  Link2Off,
  MessageCircle,
  Puzzle,
  ScanSearch,
  Send,
  Sigma,
  Type,
  Wrench,
  X,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import { Popup } from '@/components/ui/Popup'
import { OUTLINE_ROW_RULE } from '@/components/ui/OutlineCard'
import { Button } from '@/components/ui/button'
import { CheckMark } from '@/components/CheckMark'
import { TickBox } from '@/components/ui/TickBox'
import { NavProgressBar } from '@/components/NavProgressBar'
import { useContentReports } from '@/hooks/useContentReports'
import {
  REPORT_MAX_LENGTH,
  REPORT_STEPS,
  canContinue,
  reportCategoriesFor,
  reportCategory,
  type ReportCategory,
  type ReportDraft,
  type SentReport,
  type ReportStep,
} from '@/lib/reportIssue'
import { cn } from '@/lib/utils'
import { playSound } from '@/lib/soundEngine'

/**
 * "Report an issue" — the reader's way into the fact-check record.
 *
 * A student working a question line by line is the best-placed error detector
 * this project has, so the form asks them for as little as it can: three pages,
 * one decision each. What kind of problem it is; what's wrong, in their own
 * words; and whether their name goes on it. The last page shows the report
 * exactly as it will be published and says what happens to it next — it is
 * appended to the page's *public* fact-check log and read in full by the next
 * review — and Send stays off until the reader has agreed to that. A reader
 * deciding whether to put their name on something should know where it goes
 * before it goes there, not find out from the thank-you.
 *
 * The categories, the steps and the credit name are data, in `lib/reportIssue.ts`.
 */

interface ReportIssueModalProps {
  open: boolean
  onClose: () => void
  /** Repo-relative vault path, e.g. `questions/exam-5/cas5-2013f-009.md`. */
  contentPath: string
  contentName?: string
  /** Called with the report once it is in, so the Fact Check panel lists it at once. */
  onSent?: (report: SentReport) => void
}

const CATEGORY_ICONS: Record<ReportCategory, LucideIcon> = {
  'wrong answer': XCircle,
  'solution error': Calculator,
  mistranscribed: FileDiff,
  incorrect: Sigma,
  missing: Puzzle,
  outdated: CalendarClock,
  typo: Type,
  unclear: HelpCircle,
  display: ImageOff,
  'broken link': Link2Off,
  other: MessageCircle,
}

const STEP_TITLES: Record<ReportStep, string> = {
  category: "What's wrong?",
  details: 'Describe the problem',
  send: 'Review and send',
}

/** The three pages as chapters of the footer bar, so it reads as a stepper. */
const STEP_SEGMENTS = [
  { start: 1, label: 'Kind of problem' },
  { start: 2, label: 'Description' },
  { start: 3, label: 'Send' },
]

/** Past this many characters the count appears; below it, it's only noise. */
const SHOW_COUNT_FROM = REPORT_MAX_LENGTH - 500

// Anonymous by default: the log is a public repository, so putting a name on
// a report is the thing a reader opts into, not out of.
const EMPTY_DRAFT: ReportDraft = { category: null, body: '', anonymous: true, consent: false }

export function ReportIssueModal({ open, onClose, contentPath, contentName, onSent }: ReportIssueModalProps) {
  const { submit, submitting, error, submitted, reset, canReport, creditName } = useContentReports()
  const [stepIndex, setStepIndex] = useState(0)
  const [draft, setDraft] = useState<ReportDraft>(EMPTY_DRAFT)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const bodyRef = useRef<HTMLTextAreaElement>(null)
  const headingId = useId()
  const bodyId = useId()

  const step = REPORT_STEPS[stepIndex]
  const categories = useMemo(() => reportCategoriesFor(contentPath), [contentPath])
  const chosen = reportCategory(draft.category)
  // No name on the account means nothing to credit, whatever the box says.
  const anonymous = draft.anonymous || !creditName

  useEffect(() => {
    if (!open) return
    reset()
    setStepIndex(0)
    setDraft(EMPTY_DRAFT)
  }, [open, reset])

  // Esc closes the report and only the report: `Popup` takes the key in the
  // capture phase and stops it there, ahead of the Fact Check sheet's own.

  // Focus follows the page: into the text box on the page that is one, onto
  // the new heading otherwise, so a screen reader hears which page this is.
  useEffect(() => {
    if (!open || submitted || !canReport) return
    if (step === 'details') bodyRef.current?.focus()
    else headingRef.current?.focus()
  }, [open, step, submitted, canReport])

  // The report is in: a slip dropped through the suggestion box's slot.
  useEffect(() => {
    if (submitted) playSound('reportSent')
  }, [submitted])

  if (!open) return null

  function update(patch: Partial<ReportDraft>) {
    setDraft((d) => {
      const nextDraft = { ...d, ...patch }
      // Consent is to *this* report. Change what it says and it is asked again.
      if (patch.body !== undefined || patch.category !== undefined) nextDraft.consent = false
      return nextDraft
    })
  }

  function goNext() {
    if (canContinue(step, draft)) setStepIndex((i) => Math.min(i + 1, REPORT_STEPS.length - 1))
  }

  function goBack() {
    setStepIndex((i) => Math.max(i - 1, 0))
  }

  function send() {
    if (!canContinue('send', draft) || !draft.category || submitting) return
    void submit({ contentPath, body: draft.body, category: draft.category, anonymous })
      .then((sent) => { if (sent) onSent?.(sent) })
  }

  const title = !canReport ? 'Report an issue' : submitted ? 'Report sent' : STEP_TITLES[step]
  const showSteps = canReport && !submitted

  return (
    <Popup onClose={onClose} labelledBy={headingId} layer="z-[130]" className="sm:max-w-lg">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[15px]">
            Report an issue · {contentName ?? contentPath}
          </p>
          <h2
            ref={headingRef}
            id={headingId}
            tabIndex={-1}
            className="mt-0.5 text-[22px] font-bold leading-tight outline-none"
          >
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          data-sound="click"
          className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div>
        {!canReport ? (
          <p className="py-4 text-[15px]">
            Sign in to report an issue with this page.
          </p>
        ) : submitted ? (
          <div className="space-y-3 py-4 text-center">
            <CheckMark className="mx-auto h-8 w-8 text-foreground" />
            <p className="text-[15px]">
              Thank you. It's listed on this page's Fact Check as Being reviewed, and
              will be added to its public log and read in full at the next review.
            </p>
          </div>
        ) : step === 'category' ? (
          <ul className="overflow-hidden rounded-[22px] border border-border">
            {categories.map((option) => {
              const Icon = CATEGORY_ICONS[option.value]
              const selected = draft.category === option.value
              return (
                <li key={option.value} className={OUTLINE_ROW_RULE}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    data-sound="select"
                    onClick={() => {
                      update({ category: option.value })
                      setStepIndex(1)
                    }}
                    className={cn(
                      'flex h-full w-full items-start gap-3 px-4 py-3 text-left transition-colors',
                      'hover:bg-foreground/5 active:bg-foreground/10',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                    )}
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17px] font-semibold leading-snug">{option.label}</span>
                      <span className="block text-[15px] leading-snug">{option.hint}</span>
                    </span>
                    {selected && <CheckMark className="mt-0.5 h-5 w-5 text-foreground" />}
                  </button>
                </li>
              )
            })}
          </ul>
        ) : step === 'details' ? (
          <div>
            {chosen && <CategoryPill category={chosen.value} label={chosen.label} />}
            <label htmlFor={bodyId} className="sr-only">
              Describe the problem
            </label>
            <textarea
              id={bodyId}
              ref={bodyRef}
              value={draft.body}
              onChange={(e) => update({ body: e.target.value.slice(0, REPORT_MAX_LENGTH) })}
              onKeyDown={(e) => {
                // ⌘/Ctrl+Enter moves on; a plain Enter is a new line.
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                  e.preventDefault()
                  goNext()
                }
              }}
              rows={6}
              placeholder={chosen?.prompt ?? 'What looks wrong?'}
              className="mt-3 w-full resize-y rounded-[14px] border border-border bg-ground px-3.5 py-2.5 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {draft.body.length >= SHOW_COUNT_FROM && (
              <p className="mt-1 text-right text-[13px] tabular-nums">
                {draft.body.length}/{REPORT_MAX_LENGTH}
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {/* The report exactly as it will appear in the log — what the
                reader is agreeing to publish, not a description of it. */}
            <figure className="rounded-[18px] border border-border p-4">
              {chosen && <CategoryPill category={chosen.value} label={chosen.label} />}
              <blockquote className="mt-2 line-clamp-5 whitespace-pre-wrap break-words text-[15px]">
                {draft.body.trim()}
              </blockquote>
              <figcaption className="mt-2 text-[13px]">
                — {anonymous ? 'Anonymous' : creditName}
              </figcaption>
            </figure>

            <CheckRow
              checked={anonymous}
              disabled={!creditName}
              onToggle={() => update({ anonymous: !draft.anonymous })}
              detail={creditName ? undefined : 'No display name is set on your account'}
            >
              Report anonymously
            </CheckRow>

            <section aria-label="What happens next">
              <h3 className="mb-2 text-[15px] font-semibold">What happens next</h3>
              <ol className="space-y-2.5">
                <NextStep icon={Globe} title="It's published">
                  Added to this page's public fact-check log on GitHub. Your email and account
                  are never included, so leave out anything private.
                </NextStep>
                <NextStep icon={ScanSearch} title="It's reviewed">
                  The next fact-check review reads it in full and checks it against the source.
                </NextStep>
                <NextStep icon={Wrench} title="It's fixed if it holds up">
                  A confirmed problem is corrected, and shows up in this page's Fact Check record.
                </NextStep>
              </ol>
            </section>

            <CheckRow checked={draft.consent} onToggle={() => update({ consent: !draft.consent })}>
              I agree to this report being published as shown
            </CheckRow>

            {error && (
              <p className="text-[13px] text-destructive" role="alert">{error}</p>
            )}
          </div>
        )}
      </div>

      {showSteps && (
        <NavProgressBar
          current={stepIndex + 1}
          total={REPORT_STEPS.length}
          segments={STEP_SEGMENTS}
          label={`Step ${stepIndex + 1} of ${REPORT_STEPS.length}`}
        />
      )}
      <div className="flex items-center justify-between gap-2">
        {showSteps && stepIndex > 0 ? (
          <Button type="button" variant="edge" onClick={goBack} data-sound="click">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        ) : showSteps ? (
          <Button type="button" variant="edge" onClick={onClose} data-sound="click">
            Cancel
          </Button>
        ) : <span />}
        {!showSteps ? (
          <Button type="button" onClick={onClose} data-sound="click">
            Close
          </Button>
        ) : step === 'send' ? (
          <Button
            type="button"
            onClick={send}
            disabled={submitting || !canContinue('send', draft)}
            data-sound="click"
          >
            <Send className="mr-2 h-4 w-4" />
            {submitting ? 'Sending…' : 'Send report'}
          </Button>
        ) : (
          <Button type="button" onClick={goNext} disabled={!canContinue(step, draft)} data-sound="click">
            Next
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </Popup>
  )
}

function CategoryPill({ category, label }: { category: ReportCategory; label: string }) {
  const Icon = CATEGORY_ICONS[category]
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-foreground px-2.5 py-0.5 text-[13px] font-semibold">
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {label}
    </span>
  )
}

/** A checkbox drawn with the app's check mark — the same row the quiz settings menu ticks. */
function CheckRow({
  checked,
  onToggle,
  disabled,
  detail,
  children,
}: {
  checked: boolean
  onToggle: () => void
  disabled?: boolean
  /** A line under the label, for why a locked row is locked. */
  detail?: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      data-sound="tick"
      onClick={onToggle}
      className={cn(
        'flex w-full items-start gap-3 rounded-[18px] border border-border px-4 py-3 text-left text-[15px] transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        disabled ? 'cursor-not-allowed opacity-60' : 'hover:bg-foreground/5',
      )}
    >
      <TickBox state={checked ? 'all' : 'none'} />
      <span className="min-w-0 flex-1">
        <span className="block font-semibold leading-snug">{children}</span>
        {detail && <span className="block text-[13px]">{detail}</span>}
      </span>
    </button>
  )
}

function NextStep({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
      <p className="min-w-0 text-[15px]">
        <span className="font-semibold">{title}.</span>{' '}
        <span>{children}</span>
      </p>
    </li>
  )
}
