// The preview of Today's Study Plan (lib/planPreview.ts): for a reader without
// Pro whose exam is within 60 days, the plan the app has built for them, under
// the free session. Today's concepts by name, the week as bars, and one outlined
// button to Upgrade (Start keeps the screen's one filled button).

import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ProBadge } from '@/components/ProBadge'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { OUTLINE_CARD, PRO_LOCKED_EDGE } from '@/components/ui/OutlineCard'
import { track } from '@/lib/analytics'
import { previewNames, previewPace, type PlanPreview } from '@/lib/planPreview'
import { cn } from '@/lib/utils'

const shown = new Set<string>()

const WEEKDAY = new Intl.DateTimeFormat(undefined, { weekday: 'narrow' })

export function PlanPreviewCard({
  preview,
  exam,
  daysLeft,
  to,
  className,
}: {
  preview: PlanPreview
  /** The exam's label, for analytics. */
  exam: string
  daysLeft: number
  /** Upgrade, opened on the plan. */
  to: string
  className?: string
}) {
  useEffect(() => {
    if (shown.has(exam)) return
    shown.add(exam)
    track('plan_preview_shown', { exam, days_left: daysLeft })
  }, [exam, daysLeft])

  const readyLabel = new Date(`${preview.readyBy}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  const most = Math.max(1, ...preview.days.map(d => d.count))

  return (
    <section
      aria-label="Today's Study Plan, a Pro feature"
      data-testid="today-plan-preview"
      className={cn(OUTLINE_CARD, PRO_LOCKED_EDGE, 'flex flex-col gap-4 p-5 lg:rounded-3xl lg:p-6', className)}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold lg:text-xl">Today's Study Plan</h2>
        <ProBadge />
      </div>
      <p className="text-[15px] leading-normal">{previewPace(preview, readyLabel)}</p>

      {preview.today.length > 0 && (
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold">Today</p>
          <p className="text-[15px] leading-normal" data-testid="plan-preview-today">{previewNames(preview.today)}</p>
        </div>
      )}

      <ol aria-label="The next 7 days" className="grid grid-cols-7 items-end gap-1.5">
        {preview.days.map(d => (
          <li key={d.day} className="flex flex-col items-center gap-1" aria-label={`${d.count} ${d.count === 1 ? 'concept' : 'concepts'}`}>
            <span className="flex h-12 w-full items-end">
              <span
                className={cn('block w-full rounded', d.count === 0 ? 'h-0.5 bg-border' : d.isToday ? 'bg-tint' : 'bg-tint opacity-40')}
                style={d.count === 0 ? undefined : { height: `${Math.max(12, (d.count / most) * 100)}%` }}
              />
            </span>
            <span className={cn('text-xs tabular-nums', d.isToday ? 'font-bold' : 'text-muted-foreground')} aria-hidden="true">
              {WEEKDAY.format(new Date(`${d.day}T00:00:00`))}
            </span>
          </li>
        ))}
      </ol>

      <Link
        to={to}
        data-testid="plan-preview-upgrade"
        onClick={() => track('plan_preview_clicked', { exam, days_left: daysLeft })}
        className={cn(buttonVariants({ variant: 'edge' }), 'w-full')}
      >
        Follow this plan with Pro
      </Link>
    </section>
  )
}
