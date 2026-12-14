import { CheckMark } from '@/components/CheckMark'
import { FACT_CHECK_ICONS, FACT_CHECK_MARK_COLORS } from '@/lib/factCheckTone'
import { cn } from '@/lib/utils'
import type { FactCheckBadge } from '@/lib/verification'

/**
 * A Fact Check verdict as **one round mark**, the same everywhere it is drawn:
 * the pill, the record's banner, Question info's row and the record's Fixed
 * section. A verdict about a finished check is the app's `CheckMark` (green
 * checked, amber checked with something open, grey not yet checked); a known
 * issue or a dispute is the same disc with a cross, in the wrong-answer red; a
 * page edited since or under review is a round disc in its tone with the
 * verdict's icon cut out of it in the ground colour.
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
  if (badge.kind === 'checked' || badge.kind === 'checked-open' || badge.kind === 'unchecked') {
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
