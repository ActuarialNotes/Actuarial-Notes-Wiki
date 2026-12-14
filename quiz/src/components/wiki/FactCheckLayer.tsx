import { useEffect, useState } from 'react'
import { Info, Loader2, X } from 'lucide-react'
import { FactCheckDialog } from '@/components/FactCheckBadge'
import type { FactCheckMarksState } from '@/hooks/useFactCheckMarks'
import { markExplanation, type FactCheckMarkKind } from '@/lib/factCheckMarks'
import { formatCheckedDate } from '@/lib/verification'
import { useFactCheckMarksSwitch } from '@/stores/factCheckMarks'

/**
 * Fact Check on the page (`lib/factCheckMarks.ts`): the strip over a page's
 * article while its text is marked — what green, yellow and red mean here,
 * the sentence for the mark last tapped, the ⓘ that opens the full record
 * (the Fact Check panel the more menu used to open), and the way to turn the
 * marks off. On a page it sits at the foot of what the reader can see, so the
 * sentence for a tap is beside the thumb that tapped; in the concept popup it
 * is a row under the header. The host places the strip, marks the element
 * holding its article `data-fact-check-page`, and passes the marks into the
 * article: `useFactCheckLayer` returns both.
 */

const KINDS: Array<{ kind: FactCheckMarkKind; label: string }> = [
  { kind: 'checked', label: 'Checked' },
  { kind: 'changed', label: 'Not checked' },
  { kind: 'issue', label: 'Open issue' },
]

function summary(state: Extract<FactCheckMarksState, { kind: 'ready' }>): string {
  const { marks, verification, editsLoaded } = state
  const date = formatCheckedDate(verification?.lastChecked ?? null)
  const status = verification?.status ?? 'unverified'
  const unplaced = marks.issues.filter(i => !i.placed).length
  const parts: string[] = []
  if (status === 'stale' && editsLoaded) {
    parts.push(marks.changedWords > 0
      ? `Checked on ${date}. ${marks.changedWords} ${marks.changedWords === 1 ? 'word' : 'words'} changed since.`
      : `Checked on ${date}. Only its record changed since.`)
  } else if (status === 'stale') {
    parts.push(`Changed since the check on ${date}. Couldn’t load which words.`)
  } else if (status === 'verified' || status === 'disputed') {
    parts.push(`Checked on ${date}.`)
  } else if (status === 'in_review') {
    parts.push('Under review: not every sentence has been checked yet.')
  } else {
    parts.push('Not fact checked yet.')
  }
  if (unplaced > 0) parts.push(`${unplaced} open ${unplaced === 1 ? 'issue isn’t' : 'issues aren’t'} tied to a sentence: open the record to read ${unplaced === 1 ? 'it' : 'them'}.`)
  else parts.push('Tap any text to see why it has its colour.')
  return parts.join(' ')
}

export function FactCheckStrip({
  state,
  contentPath,
  contentName,
  className,
}: {
  state: FactCheckMarksState
  contentPath: string
  contentName: string
  className?: string
}) {
  const setOn = useFactCheckMarksSwitch(s => s.setOn)
  const [recordOpen, setRecordOpen] = useState(false)
  const [tapped, setTapped] = useState<{ kind: FactCheckMarkKind; issue?: number } | null>(null)

  // A tap on marked text says why it has its colour. One listener on the
  // document, read off the mark's data attributes, so the article stays as it is.
  useEffect(() => {
    if (state.kind !== 'ready') return
    function onClick(e: MouseEvent) {
      const mark = (e.target as HTMLElement | null)?.closest?.('[data-fc]') as HTMLElement | null
      if (!mark || !mark.closest(`[data-fact-check-page="${CSS.escape(contentPath)}"]`)) return
      const kind = mark.dataset.fc as FactCheckMarkKind
      const issue = mark.dataset.fcIssue !== undefined ? Number(mark.dataset.fcIssue) : undefined
      setTapped({ kind, issue })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [state.kind, contentPath])

  const ready = state.kind === 'ready' ? state : null
  const tappedIssue = ready && tapped?.issue !== undefined ? ready.marks.issues[tapped.issue] : undefined
  const line = !ready
    ? null
    : tapped
      ? markExplanation(tapped.kind, ready.verification, tappedIssue)
      : summary(ready)

  return (
    <div
      data-fact-check-strip=""
      className={`z-10 border-border pb-2.5 pt-2.5 ${className ?? 'sticky bottom-0 mt-4 border-t bg-background'}`}
    >
      <div className="flex items-center gap-1">
        <ul aria-label="Fact Check colours" className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px]">
          {KINDS.map(k => (
            <li key={k.kind} className="flex items-center gap-1.5 whitespace-nowrap">
              <span aria-hidden className={`fc-swatch fc-${k.kind}`} />
              {k.label}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setRecordOpen(true)}
          aria-label="Fact Check details"
          title="Details"
          className="-my-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Info className="h-5 w-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => setOn(false)}
          aria-label="Hide Fact Check colours"
          title="Hide"
          className="-my-1 -mr-2 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <p className="mt-1 text-sm" aria-live="polite">
        {state.kind === 'loading'
          ? <span className="inline-flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" aria-hidden />Reading the record</span>
          : line}
      </p>
      {/* What the checker proposed: the part a reader fixing the page needs. */}
      {tapped?.kind === 'issue' && tappedIssue?.action && (
        <p className="mt-1 text-sm"><span className="font-semibold">Proposed fix:</span> {tappedIssue.action}</p>
      )}
      <FactCheckDialog
        open={recordOpen}
        onClose={() => setRecordOpen(false)}
        verification={ready?.verification ?? null}
        contentPath={contentPath}
        contentName={contentName}
      />
    </div>
  )
}
