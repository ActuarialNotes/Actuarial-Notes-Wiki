// The redesign's **notice** (style guide §13.11): a message the app puts on a
// page itself — a deadline coming up, last week's league result, a submit that
// failed — rather than one the reader asked for. Every inline banner is this
// one shape, so a notice reads the same wherever it is:
//
// - an outlined tile on the ground, never a tinted fill (the answer hues are
//   for answers, §13.3);
// - one text colour: the headline at 17px semibold, any detail under it at
//   15px, hierarchy by size and weight;
// - its actions as outlined pills across the tile under the words, none of
//   them filled (the screen's one filled button is its own main action, §13.4);
// - a 44px ✕ at the top right when the reader may put it away.
//
// `tone="alert"` is for something that went wrong: the edge steps up to 1.5px
// in the text colour and the notice is announced as an alert.

import type { ComponentType, ReactNode, SVGProps } from 'react'
import { X } from 'lucide-react'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { cn } from '@/lib/utils'

export type NoticeTone = 'info' | 'alert'

/** An action under a notice's words: an outlined pill, 44px tall. */
export const NOTICE_ACTION = cn(buttonVariants({ variant: 'edge' }), 'gap-1.5 px-4')

export function Notice({
  title,
  children,
  icon: Icon,
  actions,
  onDismiss,
  dismissLabel = 'Dismiss',
  tone = 'info',
  className,
  testId,
}: {
  /** The one line that says what this is about. */
  title: ReactNode
  /** Any detail under it, in the same colour at body size. */
  children?: ReactNode
  icon?: ComponentType<SVGProps<SVGSVGElement>>
  /** Pills under the words: links or buttons styled with `NOTICE_ACTION`. */
  actions?: ReactNode
  /** Draws the ✕. Leave out for a notice that stays as long as its cause. */
  onDismiss?: () => void
  dismissLabel?: string
  tone?: NoticeTone
  className?: string
  testId?: string
}) {
  return (
    <div
      role={tone === 'alert' ? 'alert' : 'status'}
      data-testid={testId}
      className={cn(
        OUTLINE_TILE,
        'py-3.5 pl-4',
        onDismiss ? 'pr-1' : 'pr-4',
        tone === 'alert' && 'border-[1.5px] border-foreground',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        {Icon && <Icon className="mt-[3px] h-5 w-5 shrink-0" aria-hidden="true" />}
        <div className="min-w-0 flex-1">
          <p className="text-[17px] font-semibold leading-snug">{title}</p>
          {children && <div className="mt-1 text-[15px] leading-normal">{children}</div>}
        </div>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={dismissLabel}
            className="-my-2.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
          </button>
        )}
      </div>
      {/* The pills take the tile's whole width, so two fit on a phone. */}
      {actions && <div className={cn('mt-3 flex flex-wrap gap-2', onDismiss && 'pr-3')}>{actions}</div>}
    </div>
  )
}
