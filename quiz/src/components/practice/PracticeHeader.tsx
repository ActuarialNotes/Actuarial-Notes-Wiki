import type { ReactNode } from 'react'
import { backLabel, useBack } from '@/hooks/useBack'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { HeaderBack, PlaceTopRow, TOP_ROW_EDGES } from '@/components/nav/Places'
import { cn } from '@/lib/utils'

/** A round, outlined 44px button in a Practice screen's top row (style guide §13.10). */
export const PRACTICE_HEADER_BUTTON =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground text-foreground ' +
  'transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ' +
  'focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

/**
 * The way back from a screen under Practice: to the page left, else up to
 * Practice, or to `to` where the screen knows where it was opened from (the
 * search, `?from=`).
 */
export function PracticeBack({ to = '/', label: name = 'Practice' }: { to?: string; label?: string }) {
  const back = useBack({ to, label: name })
  const label = back.fromTrail ? backLabel(back) : `Back to ${name}`
  return <HeaderBack back={back} label={label} testId="practice-back" />
}

/** The app's top row on a screen under Practice: the way back, the exam in focus, the search and the profile button. */
export function PracticeTopRow({ children }: { children?: ReactNode }) {
  const { active, activeKey } = useExamInFocus()
  return (
    <PlaceTopRow
      back={<PracticeBack />}
      examKey={activeKey}
      label={active?.examLabel}
      testId="practice-exam"
      className={TOP_ROW_EDGES}
      desk
    >
      {children}
    </PlaceTopRow>
  )
}

/**
 * The top of a screen opened from Practice (docs/redesign-spec.md §7a): the
 * app's top row with the way back in it (`PracticeTopRow`, or the screen's
 * own `topRow`), then an optional mark (the exam's logo), the screen's name
 * and its own buttons at the right.
 */
export function PracticeHeader({
  title,
  lead,
  children,
  className,
  topRow,
  banner,
}: {
  title: string
  /** Drawn before the title: the exam's logo. */
  lead?: ReactNode
  /** The title row's buttons, at the right. */
  children?: ReactNode
  className?: string
  /** A screen's own top row, in place of `PracticeTopRow`. It must carry the way back. */
  topRow?: ReactNode
  /** Drawn between the top row and the title: the exam's status line (`ExamStatusBanner`). */
  banner?: ReactNode
}) {
  return (
    <>
      {topRow ?? <PracticeTopRow />}
      {banner}
      <div className={cn('mt-5 flex items-center gap-3', className)}>
        {lead}
        <h1 className="min-w-0 flex-1 truncate text-[22px] font-bold leading-tight">{title}</h1>
        {children}
      </div>
    </>
  )
}
