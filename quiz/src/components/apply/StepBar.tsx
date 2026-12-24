// A project attempt's four steps as one bar. Apart from `ApplyParts.tsx`
// because it reads `lib/attemptOverview.ts`, which carries the PCPA briefs:
// Practice's home draws Apply's card shapes without needing those.

import { attemptViewLabel } from '@/lib/attemptViews'
import { stepSummary, type AttemptOverview, type OverviewStep } from '@/lib/attemptOverview'
import { cn } from '@/lib/utils'

const SEGMENT: Record<AttemptOverview['steps'][number]['state'], string> = {
  done: 'bg-foreground',
  // Dashed: the step being worked. The gaps show the ground, in either theme.
  current: 'bg-[repeating-linear-gradient(90deg,hsl(var(--foreground))_0_6px,transparent_6px_10px)]',
  todo: 'bg-border',
}

/**
 * A project's steps as one bar: done solid, the current one dashed and
 * its name in bold, the rest in the line colour. One image to a screen reader.
 */
export function StepBar({ overview, size = 'md', className }: { overview: AttemptOverview; size?: 'sm' | 'md'; className?: string }) {
  const stepLabel = (step: OverviewStep) => attemptViewLabel(step, overview.kind)
  return (
    <div role="img" aria-label={stepSummary(overview, stepLabel)} data-testid="step-bar" data-step={overview.current} className={cn('flex gap-1.5', className)}>
      {overview.steps.map(step => (
        <span key={step.id} className={cn('flex min-w-0 flex-1 flex-col', size === 'md' ? 'gap-2' : 'gap-1.5')} data-state={step.state}>
          <span className={cn('rounded-full', size === 'md' ? 'h-2' : 'h-1.5', SEGMENT[step.state])} />
          <span className={cn('truncate text-[13px]', step.state === 'current' ? 'font-bold' : 'font-medium')}>{stepLabel(step.id)}</span>
        </span>
      ))}
    </div>
  )
}
