// A page's fixed foot (docs/redesign-spec.md §7, style guide §13.12): the
// screen's one filled button held at the bottom while the page scrolls under
// it, blurred (`.material-bar` in index.css). Above the place bar where the bar is drawn, flush with the screen's edge
// where it isn't, and its height published as `--action-bar-height` so the
// resume dock, the toast and the Tutor ride above it.
//
// A page with one action that the reader should never have to scroll back to
// (Practice on a concept, an exam or a tool; Fix these on the results; Join
// on the league) draws it here rather than at the end of its content.

import { useRef, type ReactNode } from 'react'
import { useActionBarHeight } from '@/hooks/useActionBarHeight'
import { cn } from '@/lib/utils'

/**
 * The foot's padding below its buttons: a phone's home indicator where the
 * foot is the screen's last thing, a plain 12px where the place bar under it
 * already keeps clear of it.
 */
export const STICKY_FOOT_PAD =
  'pb-[max(0.75rem,calc(env(safe-area-inset-bottom)_-_var(--place-bar-height,0px)))]'

export function StickyFoot({
  children,
  active = true,
  className,
  innerClassName,
  testId,
}: {
  children: ReactNode
  /** Drawn but not counted (a foot hidden by its page). Defaults to true. */
  active?: boolean
  /** The bar: its margins to bleed past the page's padding, its background. */
  className?: string
  /** The row its buttons sit in: its width and how they stack. */
  innerClassName?: string
  testId?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useActionBarHeight(ref, active)
  return (
    <div
      ref={ref}
      data-sticky-foot
      data-testid={testId}
      className={cn(
        'material-bar sticky bottom-[var(--place-bar-height,0px)] z-30 mt-auto border-t border-border bg-ground px-5 pt-3',
        STICKY_FOOT_PAD,
        className,
      )}
    >
      <div className={cn('mx-auto flex w-full max-w-xl flex-col gap-2.5', innerClassName)}>{children}</div>
    </div>
  )
}
