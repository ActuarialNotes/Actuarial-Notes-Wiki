import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Info, Loader2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FactCheckDialog } from '@/components/FactCheckBadge'
import type { FactCheckMarksState } from '@/hooks/useFactCheckMarks'
import { markExplanation, type FactCheckMarkKind } from '@/lib/factCheckMarks'
import { formatCheckedDate } from '@/lib/verification'
import { useFactCheckMarksSwitch } from '@/stores/factCheckMarks'

/**
 * Fact Check on the page (`lib/factCheckMarks.ts`): the strip over a page's
 * article while its text is marked — what green, yellow and red mean here,
 * the sentence for the mark last tapped, the ⓘ that opens the full record
 * again (the more menu's Fact Check row opens it as the marks go on), and the way to turn the
 * marks off. On a page it sits at the foot of what the reader can see, so the
 * sentence for a tap is beside the thumb that tapped; in the concept popup it
 * is a row under the header. The host places the strip, marks the element
 * holding its article `data-fact-check-page`, and passes the marks into the
 * article: `useFactCheckLayer` returns both.
 *
 * The legend is a set of buttons: one picked dims the other colours and
 * walks the paragraphs holding that colour with the arrows beside the count.
 */

/** The block a mark is read as part of: the paragraph, list item, table row or heading holding it. */
const PARAGRAPH = 'p, li, tr, h1, h2, h3, h4, h5, h6, blockquote, div.fc-mark'

/** The paragraphs of one colour on a page, in reading order. */
function paragraphsOf(page: Element, kind: FactCheckMarkKind): HTMLElement[] {
  const seen = new Set<HTMLElement>()
  const out: HTMLElement[] = []
  page.querySelectorAll<HTMLElement>(`.fc-mark.fc-${kind}`).forEach(mark => {
    const block = (mark.matches('div.fc-mark') ? mark : mark.closest<HTMLElement>(PARAGRAPH)) ?? mark
    if (!seen.has(block)) { seen.add(block); out.push(block) }
  })
  return out
}

/** The first mark of a kind inside a paragraph (the paragraph itself for a block of math). */
function markIn(block: HTMLElement, kind: FactCheckMarkKind): HTMLElement | null {
  return block.matches(`.fc-${kind}`) ? block : block.querySelector<HTMLElement>(`.fc-mark.fc-${kind}`)
}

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
  const [picked, setPicked] = useState<FactCheckMarkKind | null>(null)
  const [at, setAt] = useState(0)
  const [counts, setCounts] = useState<Record<FactCheckMarkKind, number>>({ checked: 0, changed: 0, issue: 0 })

  const page = useCallback(
    () => document.querySelector(`[data-fact-check-page="${CSS.escape(contentPath)}"]`),
    [contentPath],
  )

  // How many paragraphs hold each colour, counted again whenever the article redraws.
  useEffect(() => {
    if (state.kind !== 'ready') return
    const root = page()
    if (!root) return
    const count = () => {
      const next = {
        checked: paragraphsOf(root, 'checked').length,
        changed: paragraphsOf(root, 'changed').length,
        issue: paragraphsOf(root, 'issue').length,
      }
      setCounts(prev => (prev.checked === next.checked && prev.changed === next.changed && prev.issue === next.issue ? prev : next))
    }
    count()
    const observer = new MutationObserver(count)
    observer.observe(root, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [state.kind, page])

  // The picked colour: the page dims the others, and the current paragraph is outlined.
  useEffect(() => {
    const root = page()
    if (!root || !picked) return
    root.setAttribute('data-fc-show', picked)
    return () => root.removeAttribute('data-fc-show')
  }, [picked, page])

  const goTo = useCallback((kind: FactCheckMarkKind, index: number) => {
    const root = page()
    if (!root) return
    const blocks = paragraphsOf(root, kind)
    if (blocks.length === 0) return
    const i = ((index % blocks.length) + blocks.length) % blocks.length
    root.querySelectorAll('.fc-current').forEach(el => el.classList.remove('fc-current'))
    const block = blocks[i]
    block.classList.add('fc-current')
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    block.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' })
    const mark = markIn(block, kind)
    const issue = mark?.dataset.fcIssue !== undefined ? Number(mark.dataset.fcIssue) : undefined
    setAt(i)
    setTapped({ kind, issue })
  }, [page])

  // Unpicking, or leaving the page, takes the outline away.
  useEffect(() => {
    if (picked) return
    page()?.querySelectorAll('.fc-current').forEach(el => el.classList.remove('fc-current'))
  }, [picked, page])

  function pick(kind: FactCheckMarkKind) {
    if (picked === kind) {
      setPicked(null)
      setTapped(null)
      return
    }
    setPicked(kind)
    goTo(kind, 0)
  }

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
      if (picked === kind) {
        const root = page()
        const block = (mark.matches('div.fc-mark') ? mark : mark.closest<HTMLElement>(PARAGRAPH)) ?? mark
        const i = root ? paragraphsOf(root, kind).indexOf(block) : -1
        if (i >= 0) {
          root?.querySelectorAll('.fc-current').forEach(el => el.classList.remove('fc-current'))
          block.classList.add('fc-current')
          setAt(i)
        }
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [state.kind, contentPath, picked, page])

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
        <div role="group" aria-label="Fact Check colours" className="-ml-2 flex min-w-0 flex-1 flex-wrap items-center gap-0.5">
          {KINDS.map(k => {
            const on = picked === k.kind
            const none = state.kind === 'ready' && counts[k.kind] === 0
            return (
              <button
                key={k.kind}
                type="button"
                aria-pressed={on}
                disabled={none}
                onClick={() => pick(k.kind)}
                title={on ? 'Show every colour' : `Go through the ${k.label.toLowerCase()} paragraphs`}
                className={cn(
                  'inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-2 text-[13px] transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40',
                  on ? 'bg-pick font-semibold text-pick-foreground' : 'enabled:hover:bg-foreground/10',
                )}
              >
                <span aria-hidden className={`fc-swatch fc-${k.kind}`} />
                {k.label}
              </button>
            )
          })}
        </div>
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
      {picked && counts[picked] > 0 && (
        <div className="mt-1.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(picked, at - 1)}
            aria-label="Previous paragraph"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <span className="flex-1 text-center text-sm tabular-nums">
            {KINDS.find(k => k.kind === picked)?.label} · {Math.min(at + 1, counts[picked])} of {counts[picked]}
          </span>
          <button
            type="button"
            onClick={() => goTo(picked, at + 1)}
            aria-label="Next paragraph"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      )}
      <div className="mt-1 flex items-start gap-2">
        <p className="min-w-0 flex-1 pt-1 text-sm" aria-live="polite">
          {state.kind === 'loading'
            ? <span className="inline-flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" aria-hidden />Reading the record</span>
            : line}
        </p>
        <button
          type="button"
          onClick={() => setRecordOpen(true)}
          aria-label="Fact Check details"
          title="Details"
          className="-mr-1.5 -mt-1 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Info className="h-7 w-7" aria-hidden strokeWidth={2.25} />
        </button>
      </div>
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
