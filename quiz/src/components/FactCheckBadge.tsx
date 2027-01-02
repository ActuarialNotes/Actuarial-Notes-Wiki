import { useEffect, useLayoutEffect, useState } from 'react'
import { holdFollowUps, playSound } from '@/lib/soundEngine'
import { cn } from '@/lib/utils'
import { FACT_CHECK_UI_ENABLED } from '@/lib/featureFlags'
import { factCheckBadge, factCheckOverview, formatCheckedDate, type Verification } from '@/lib/verification'
import { FACT_CHECK_TONE_CLASSES } from '@/lib/factCheckTone'
import { FactCheckMark } from '@/components/FactCheckMark'
import { useIsReadingPdf } from '@/hooks/usePdfReader'
import { InfoBanner, InfoSheet, Stat } from '@/components/ui/InfoSheet'
import { FactCheckPanel } from '@/components/FactCheckPanel'

/**
 * **Fact Check** — the one badge that says what has been checked about a page.
 *
 * It is a trust signal, and a trust signal that can only be good is worth
 * nothing — so this shows "Not fact checked" as readily as it shows "Fact
 * checked", and tapping any state opens the page's fact-check record. Showing
 * the work is the point (docs/verification.md).
 *
 * The dialog half is exported on its own as `FactCheckDialog`, because on a
 * concept or resource page the way in is the **Fact Check** row of the action
 * menu rather than a badge in the title row.
 */

interface FactCheckBadgeProps {
  verification: Verification | null | undefined
  /** Repo-relative path of the page, e.g. `Concepts/Convexity.md`. */
  contentPath: string
  /** Human-readable page name, for the log panel's header. */
  contentName?: string
  className?: string
  /** Hide the label and show only the icon — for dense rows. */
  compact?: boolean
  /**
   * Leave the date off the pill ("Fact checked", not "Fact checked · 9 Oct
   * 2026"), for a row it would wrap — the resource page's actions. The date
   * stays in the tooltip, the accessible name and the panel the pill opens.
   */
  undated?: boolean
  /** The record opened or closed, for a popup that must leave Escape to it (`Popup`'s `suspended`). */
  onOpenChange?: (open: boolean) => void
}

export function FactCheckBadge({
  verification,
  contentPath,
  contentName,
  className,
  compact = false,
  undated = false,
  onOpenChange,
}: FactCheckBadgeProps) {
  const [open, setOpen] = useState(false)
  const show = (next: boolean) => { setOpen(next); onOpenChange?.(next) }
  if (!FACT_CHECK_UI_ENABLED) return null

  const badge = factCheckBadge(verification)

  return (
    <>
      <button
        type="button"
        onClick={() => show(true)}
        data-sound="click"
        title={`${badge.label}. ${badge.detail}`}
        aria-label={`Fact check: ${badge.label}. ${badge.detail}`}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold',
          'transition-colors hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-ring',
          FACT_CHECK_TONE_CLASSES[badge.tone],
          className,
        )}
      >
        <FactCheckMark badge={badge} className="h-3.5 w-3.5" />
        {!compact && <span className="truncate">{undated ? undatedLabel(badge.label) : badge.label}</span>}
      </button>

      <FactCheckDialog
        open={open}
        onClose={() => show(false)}
        verification={verification}
        contentPath={contentPath}
        contentName={contentName}
      />
    </>
  )
}

interface FactCheckDialogProps {
  open: boolean
  onClose: () => void
  verification: Verification | null | undefined
  contentPath: string
  contentName?: string
}

/** The fact-check record for one page, in the sheet every surface opens it in. */
export function FactCheckDialog(props: FactCheckDialogProps) {
  if (!props.open || !FACT_CHECK_UI_ENABLED) return null
  return <FactCheckSheet {...props} />
}

/**
 * Mounted only while open, so the sound and the key handler belong to one
 * viewing rather than to the surface that owns the button.
 *
 * An info popup (`components/ui/InfoSheet.tsx`): the verdict leads as the
 * header, its tile in the verdict's tone, the page's name over the verdict, and the
 * strip's figures (when last checked, against how many sources, how many
 * issues are open) — and the record follows as one grouped surface. A verdict
 * the figures can't say (stale, under review, unchecked) keeps its sentence.
 */
function FactCheckSheet({
  onClose,
  verification,
  contentPath,
  contentName,
}: FactCheckDialogProps) {
  // A source from the "Checked against" shelf is read over this sheet, and the
  // reader binds Esc itself — so the sheet hands the key over while a document
  // is up, or one press closed the document *and* the record behind it.
  // Heard on the document and stopped there, so the press that closes the record
  // never reaches the concept popup under it, which listens on the window.
  const readingPdf = useIsReadingPdf()
  useEffect(() => {
    if (readingPdf) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onClose()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, readingPdf])

  const badge = factCheckBadge(verification)
  // A verified page's record opens under a notary's embosser rather than the
  // plain `open`: a layout effect, so the hold is in place before the overlay
  // observer hears the sheet arrive.
  const sealed = badge.kind === 'checked'
  useLayoutEffect(() => {
    if (!sealed) return
    holdFollowUps(400)
    playSound('verifiedSeal')
  }, [sealed])
  const overview = factCheckOverview(verification)
  const checked = badge.kind === 'checked' || badge.kind === 'checked-open' || badge.kind === 'issue'
  const date = formatCheckedDate(verification?.lastChecked ?? null)
  const sources = verification?.sources.length ?? 0

  return (
    <InfoSheet
      onClose={onClose}
      label={`Fact check for ${contentName ?? contentPath}`}
      layer="z-[130]"
    >
      <InfoBanner
        tile={(
          <FactCheckMark badge={badge} className="h-10 w-10" />
        )}
        eyebrow={contentName ?? contentPath}
        title={badge.label.split(' · ')[0]}
        onClose={onClose}
        stats={checked ? [
          date ? <Stat key="date" value={date.endsWith(String(new Date().getFullYear())) ? date.replace(/ \d{4}$/, '') : date} label="last checked" /> : null,
          sources > 0 ? <Stat key="sources" value={sources} label={sources === 1 ? 'source' : 'sources'} /> : null,
          <Stat key="open" value={verification?.openFindings ?? 0} label={(verification?.openFindings ?? 0) === 1 ? 'open issue' : 'open issues'} />,
        ] : undefined}
      >
        {!checked && <p className="text-[15px] leading-relaxed">{overview.sentence}</p>}
      </InfoBanner>

      <FactCheckPanel
        verification={verification}
        contentPath={contentPath}
        contentName={contentName}
      />
    </InfoSheet>
  )
}

/** A verdict's label without its date: "Fact checked · 9 Oct 2026" → "Fact checked". */
function undatedLabel(label: string): string {
  return label.split(' · ')[0]
}
