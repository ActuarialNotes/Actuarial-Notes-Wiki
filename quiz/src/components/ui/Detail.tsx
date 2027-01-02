// One detail in a line of them: the icon of its kind and its words, kept
// together when the line wraps. Each screen that prints details keeps its own
// table of kinds (`components/jobs/JobMeta.tsx`, `components/community/CommunityMeta.tsx`),
// so a kind has one icon wherever the screen prints it.

import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Detail({ icon: Icon, kind, colour, children, className, testId }: {
  icon: LucideIcon
  kind: string
  /** The icon's own colour, where the colour says something the words say too. */
  colour?: string | null
  children: ReactNode
  className?: string
  testId?: string
}) {
  return (
    <span className={cn('inline-flex min-w-0 max-w-full items-start gap-1', className)} data-meta={kind} data-testid={testId}>
      <Icon className="mt-[0.15em] h-3.5 w-3.5 shrink-0" style={colour ? { color: colour } : undefined} aria-hidden />
      <span className="min-w-0">{children}</span>
    </span>
  )
}

/** A line of details. The icons part them on screen. */
export const DETAIL_LINE = 'flex flex-wrap items-start gap-x-3 gap-y-0.5'
