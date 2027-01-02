// The read mark: a green disc with a tick, for a concept whose Comprehension
// Check the reader has got right (hooks/useReadConcepts.ts). It is the correct
// answer's green (lib/answerState.ts), since right answers are what earn it. It
// is after the concept's name on its own page, before it on its pill on the
// exam's page, and in the foot where Check was. The reader's header has none: its foot does.

import { Check } from 'lucide-react'
import { useIsRead } from '@/hooks/useReadConcepts'
import { ANSWER_SOLID } from '@/lib/answerState'
import { cn } from '@/lib/utils'

const SIZES = {
  sm: ['h-[18px] w-[18px]', 'h-3 w-3'],
  md: ['h-6 w-6', 'h-4 w-4'],
  lg: ['h-7 w-7', 'h-[18px] w-[18px]'],
  /** The end of a check. */
  xl: ['h-20 w-20', 'h-11 w-11'],
} as const

type ReadTickSize = keyof typeof SIZES

export function ReadTick({ size = 'md', className }: { size?: ReadTickSize; className?: string }) {
  const [disc, tick] = SIZES[size]
  return (
    <span
      role="img"
      aria-label="Read"
      title="Read"
      data-testid="read-mark"
      className={cn('inline-flex shrink-0 items-center justify-center rounded-full', ANSWER_SOLID.correct, disc, className)}
    >
      <Check className={tick} strokeWidth={3.5} aria-hidden="true" />
    </span>
  )
}

/** The tick for a concept, drawn only once its page is read. */
export function ReadMark({ concept, size, className }: { concept: string; size?: ReadTickSize; className?: string }) {
  return useIsRead(concept) ? <ReadTick size={size} className={className} /> : null
}
