// The read mark: a tick in a ring beside a concept whose Comprehension Check
// the reader has got right (hooks/useReadConcepts.ts). Drawn in the text
// colour: it is a fact about the page, not an answer, so it takes no green.

import { Check } from 'lucide-react'
import { useIsRead } from '@/hooks/useReadConcepts'
import { cn } from '@/lib/utils'

export function ReadTick({ size = 'md', className }: { size?: 'sm' | 'md'; className?: string }) {
  return (
    <span
      role="img"
      aria-label="Read"
      title="Read"
      data-testid="read-mark"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full border-[1.5px] border-current',
        size === 'sm' ? 'h-4 w-4' : 'h-[22px] w-[22px]',
        className,
      )}
    >
      <Check className={size === 'sm' ? 'h-2.5 w-2.5' : 'h-3.5 w-3.5'} strokeWidth={3} aria-hidden="true" />
    </span>
  )
}

/** The tick for a concept, drawn only once its page is read. */
export function ReadMark({ concept, size, className }: { concept: string; size?: 'sm' | 'md'; className?: string }) {
  return useIsRead(concept) ? <ReadTick size={size} className={className} /> : null
}
