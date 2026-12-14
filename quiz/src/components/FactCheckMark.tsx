import { CheckMark } from '@/components/CheckMark'
import { FACT_CHECK_ICONS, FACT_CHECK_MARK_COLORS } from '@/lib/factCheckTone'
import { cn } from '@/lib/utils'
import type { FactCheckBadge } from '@/lib/verification'

/**
 * A Fact Check verdict as **one round mark**, the same everywhere it is drawn:
 * the pill, the record's banner, Question info's row and the record's Fixed
 * section, each the app's `CheckMark` disc with a glyph cut out: a tick for a
 * finished check (green, or amber with something still open), a cross in the
 * wrong-answer red for a known issue or a dispute, a question mark in amber for
 * a page edited since its check, and a dash in grey for one nobody has checked.
 * Under review, the one verdict with no glyph of its own, cuts the clock out of
 * a round disc in its tone.
 *
 * Sized by the caller (`h-4 w-4`, `h-5 w-5`, `h-10 w-10`).
 */
export function FactCheckMark({
  badge,
  className,
}: {
  badge: Pick<FactCheckBadge, 'kind' | 'tone'>
  className?: string
}) {
  const color = FACT_CHECK_MARK_COLORS[badge.tone]
  if (badge.kind === 'issue' || badge.kind === 'disputed') {
    return <CheckMark glyph="cross" className={cn(color, className)} />
  }
  if (badge.kind === 'stale') return <CheckMark glyph="question" className={cn(color, className)} />
  if (badge.kind === 'unchecked') return <CheckMark glyph="dash" className={cn(color, className)} />
  if (badge.kind === 'checked' || badge.kind === 'checked-open') {
    return <CheckMark className={cn(color, className)} />
  }
  const Icon = FACT_CHECK_ICONS[badge.kind]
  return (
    <span
      className={cn('inline-flex shrink-0 items-center justify-center rounded-full bg-current', color, className)}
      aria-hidden
    >
      <Icon className="h-[60%] w-[60%] text-background" strokeWidth={2.75} />
    </span>
  )
}
