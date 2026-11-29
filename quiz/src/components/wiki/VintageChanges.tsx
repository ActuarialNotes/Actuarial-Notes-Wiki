import { Minus, Plus } from 'lucide-react'
import type { VintageChange } from '@/lib/resourceVintages'
import { cn } from '@/lib/utils'

// The marks a syllabus edition's changes wear on a shelf of readings
// (`lib/resourceVintages.ts`): the Resources page and an exam study guide's
// Source Material both draw them, so the two shelves say "added" and
// "dropped" the same way. They wear the answer colours (style guide §13.3):
// green for what an edition added, red for what it dropped — the one use of
// them outside an answer besides Delete account, and the same tokens.

export function ChangePill({ change, edition }: { change: VintageChange; edition: string }) {
  const Icon = change === 'added' ? Plus : Minus
  return (
    <span
      className={cn(
        'inline-flex w-fit shrink-0 items-center gap-1 rounded-lg border-[1.5px] px-[7px] py-px text-[13px] font-bold',
        change === 'added'
          ? 'border-answer-correct text-answer-correct'
          : 'border-answer-incorrect text-answer-incorrect',
      )}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden />
      {change === 'added' ? `Added in ${edition}` : `Dropped in ${edition}`}
    </span>
  )
}

/**
 * What an edition added, with how many — a fact about the edition, not a
 * switch: the added readings are on its shelf and marked either way, so it
 * wears the green its rows wear and can't be pressed. (It was a toggle; turning
 * it off left the additions leading the grid with nothing saying why.)
 */
export function AddedCount({ count }: { count: number }) {
  return (
    <span
      className={cn(
        'inline-flex h-9 items-center gap-1.5 rounded-full border-[1.5px] px-3 text-[15px] font-semibold',
        count > 0 ? 'border-answer-correct text-answer-correct' : 'border-border opacity-40',
      )}
    >
      <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden />
      Added
      <span className="tabular-nums font-normal">{count}</span>
    </span>
  )
}

/**
 * The changes row's one toggle: put what the edition dropped back on the
 * shelf, struck through, with how many. Pressed, it wears the red the rows
 * it brings back wear.
 */
export function DroppedToggle({
  count,
  active,
  onToggle,
}: {
  count: number
  active: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onToggle}
      disabled={count === 0}
      data-sound="select"
      className={cn(
        'inline-flex h-9 items-center gap-1.5 rounded-full border-[1.5px] px-3 text-[15px] font-semibold transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40',
        active
          ? 'border-answer-incorrect text-answer-incorrect'
          : 'border-border enabled:hover:border-foreground',
      )}
    >
      <Minus className="h-3.5 w-3.5 shrink-0" aria-hidden />
      Dropped
      <span className="tabular-nums font-normal">{count}</span>
    </button>
  )
}
