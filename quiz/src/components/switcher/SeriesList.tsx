// A credential's exams, with each series drawn as one: a fellowship's practice
// area has its name over it and a line joining its logos, so GH 101, 201 and
// 301 read as steps of one thing. Exams in no series stay plain rows. Shared by
// Add an exam and Browse all exams; the runs are lib/examFocus.ts.

import { Fragment, useId, type ReactNode } from 'react'
import { seriesRuns } from '@/lib/examFocus'
import { cn } from '@/lib/utils'

/**
 * The line runs from the foot of one 34px logo to the head of the next, so it
 * needs the rows of a series to be one height (their text truncates; the 33px
 * is a logo less the row's own border). The
 * hairline between rows starts under the text here, clear of the line.
 */
const SERIES_ROWS = cn(
  'flex flex-col [&>li]:relative [&>li]:border-transparent',
  "[&>li]:after:absolute [&>li]:after:bottom-0 [&>li]:after:left-12 [&>li]:after:right-0 [&>li]:after:h-px [&>li]:after:bg-border [&>li]:after:content-['']",
  "[&>li:not(:last-child)]:before:pointer-events-none [&>li:not(:last-child)]:before:absolute [&>li:not(:last-child)]:before:left-4 [&>li:not(:last-child)]:before:top-[calc(50%+17px)] [&>li:not(:last-child)]:before:h-[calc(100%-33px)] [&>li:not(:last-child)]:before:w-0.5 [&>li:not(:last-child)]:before:bg-foreground [&>li:not(:last-child)]:before:content-['']",
)

function Series({ name, children }: { name: string; children: ReactNode }) {
  const headingId = useId()
  return (
    <li>
      <h4 id={headingId} className="pb-0.5 pt-4 text-sm">{name}</h4>
      <ul aria-labelledby={headingId} className={SERIES_ROWS}>{children}</ul>
    </li>
  )
}

/** `children` draws one item as an `<li>`, keyed by the caller. */
export function SeriesList<T>({ id, items, seriesOf, children }: {
  id?: string
  items: readonly T[]
  seriesOf: (item: T) => string | null
  children: (item: T) => ReactNode
}) {
  return (
    <ul id={id} className="flex flex-col">
      {seriesRuns(items, seriesOf).map((run, i) => run.series
        ? <Series key={run.series} name={run.series}>{run.items.map(children)}</Series>
        : <Fragment key={`plain-${i}`}>{run.items.map(children)}</Fragment>)}
    </ul>
  )
}
