// Today, on a study vacation day (lib/studyVacation.ts): the card the session
// would be, saying the day is off. Studying anyway is a choice, not a
// correction: the session it opens is today's, as on any other day.

import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { cn } from '@/lib/utils'

export function VacationTodayCard({
  onStudyAnyway,
  onEditPlan,
  week,
  className,
}: {
  onStudyAnyway: () => void
  onEditPlan: () => void
  /** The week row, under the title, as on the session card. */
  week?: ReactNode
  className?: string
}) {
  return (
    <section
      aria-label="Today's session"
      data-testid="today-vacation"
      className={cn(OUTLINE_CARD, 'flex flex-col gap-4 p-5 lg:gap-5 lg:rounded-3xl lg:p-7', className)}
    >
      <h1 className="flex min-h-9 items-center text-xl font-bold lg:min-h-10 lg:text-[26px]">Study vacation</h1>
      {week}
      <p className="text-[17px] leading-normal">
        Today is a day off in your plan. Nothing is scheduled, and the plan picks up on your next study day.
      </p>
      <div className="flex flex-col gap-2.5">
        <Button variant="edge" className="w-full" onClick={onStudyAnyway} data-testid="today-study-anyway">
          Study anyway
        </Button>
        <Button variant="ghost" className="w-full" onClick={onEditPlan}>
          Edit plan
        </Button>
      </div>
    </section>
  )
}
