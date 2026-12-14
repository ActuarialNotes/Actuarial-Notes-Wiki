import { cn } from '@/lib/utils'

/**
 * **My Library**, the filter that leads both of Cowork's shelves: a narrowing
 * of the catalogue to the part the reader has claimed — the publishers they
 * follow on Sources, the resources they have taken on Resources. It is a
 * filter rather than a section stacked above the shelf, so what a reader has
 * sits in the same place, in the same cards, as what they could have.
 */
export function LibraryPill({
  active,
  count,
  title,
  onToggle,
}: {
  active: boolean
  count: number
  title: string
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      title={title}
      data-sound="select"
      className={cn(
        'inline-flex h-9 items-center gap-1.5 rounded-full border-[1.5px] px-3.5 text-[15px] font-semibold transition-colors',
        active
          ? 'border-foreground bg-foreground text-ground'
          : 'border-foreground text-foreground hover:bg-foreground/5',
      )}
    >
      My Library
      <span
        className="text-[13px] font-normal tabular-nums"
      >
        {count}
      </span>
    </button>
  )
}
