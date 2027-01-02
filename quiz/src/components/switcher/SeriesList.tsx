// A credential's exams, with each series drawn as one: a fellowship's practice
// area has its name over it and a line joining its logos, so GH 101, 201 and
// 301 read as steps of one thing. Exams in no series stay plain rows. Each run
// is a card, as a group of rows in Settings is. Shared by Add an exam and
// Browse all exams; the runs are lib/examFocus.ts.

import { useId, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { BetaMark } from '@/components/BetaMark'
import { OUTLINE_TILE, ROW_CARD } from '@/components/ui/OutlineCard'
import { seriesRuns } from '@/lib/examFocus'
import { cn } from '@/lib/utils'
import { Fold } from '@/components/ui/Fold'

/** An exam's row: 64px, its line starting past the 34px logo and the gap. */
export const EXAM_ROW = 'flex min-h-[64px] w-full items-center gap-3.5 py-2 text-left'
export const EXAM_ROW_INSET = '[--row-inset:48px]'

/**
 * The line runs from the foot of one 34px logo to the head of the next, so it
 * needs the rows of a series to be one height (their text truncates). The
 * hairline between rows starts under the text, clear of the line.
 */
const SERIES_ROWS =
  "[&>li:not(:last-child)]:before:pointer-events-none [&>li:not(:last-child)]:before:absolute [&>li:not(:last-child)]:before:left-4 [&>li:not(:last-child)]:before:top-[calc(50%+17px)] [&>li:not(:last-child)]:before:h-[calc(100%-34px)] [&>li:not(:last-child)]:before:w-0.5 [&>li:not(:last-child)]:before:bg-foreground [&>li:not(:last-child)]:before:content-['']"

/** A row's words: the exam's name, Beta beside it, and a line under it where it says something more. */
export function ExamRowText({ name, beta = false, detail }: { name: string; beta?: boolean; detail?: string }) {
  return (
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="flex items-center gap-2 text-[17px] font-semibold">
        <span className="truncate">{name}</span>
        {beta && <BetaMark />}
      </span>
      {detail && detail !== name && <span className="truncate text-sm">{detail}</span>}
    </span>
  )
}

function Series({ name, inCard, children }: { name: string; inCard: boolean; children: ReactNode }) {
  const headingId = useId()
  return (
    <section aria-labelledby={headingId}>
      <h4 id={headingId} className={cn('text-[15px] font-bold', inCard ? 'pt-3' : 'mb-1')}>{name}</h4>
      <ul aria-labelledby={headingId} className={cn(inCard ? 'row-lines flex flex-col' : ROW_CARD, SERIES_ROWS)}>{children}</ul>
    </section>
  )
}

interface FoldProps<T> {
  /** The credential, when it has nothing but these: the row then names it. */
  track?: string
  items: readonly T[]
  seriesOf: (item: T) => string | null
  children: (item: T) => ReactNode
}

/** A credential's in-development exams, folded under one row of a card. */
function DevelopmentFold<T>({ track, items, seriesOf, children }: FoldProps<T>) {
  const [open, setOpen] = useState(false)
  const listId = useId()
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(v => !v)}
        className="flex min-h-[56px] w-full items-center gap-3.5 text-left text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
      >
        {track
          ? <><span className="flex-1 text-[17px] font-semibold">{track}</span><span>In development</span></>
          : <span className="flex-1">In development</span>}
        <span className="font-bold tabular-nums">{items.length}</span>
        <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', open && 'rotate-180')} strokeWidth={2.5} aria-hidden="true" />
      </button>
      <Fold open={open}>
        <div id={listId} className="row-lines flex flex-col">
          {seriesRuns(items, seriesOf).map((run, i) => run.series
            ? <Series key={run.series} name={run.series} inCard>{run.items.map(children)}</Series>
            : <ul key={`plain-${i}`} className="row-lines flex flex-col">{run.items.map(children)}</ul>)}
        </div>
      </Fold>
    </>
  )
}

/**
 * A credential's exams in cards: one for each series, under its name, and one
 * for each run of exams in no series. `children` and `developmentRow` draw one
 * item as an `<li>`, keyed by the caller. The in-development exams fold into
 * the last row of the card above them, or into a card of their own after a
 * series, which they aren't part of.
 */
export function ExamCards<T, D>({ track, items, seriesOf, children, development, developmentSeriesOf, developmentRow }: {
  track: string
  items: readonly T[]
  seriesOf: (item: T) => string | null
  children: (item: T) => ReactNode
  development: readonly D[]
  developmentSeriesOf: (item: D) => string | null
  developmentRow: (item: D) => ReactNode
}) {
  const runs = seriesRuns(items, seriesOf)
  const last = runs[runs.length - 1]
  const joined = !!last && !last.series
  const fold = development.length > 0 && (
    <DevelopmentFold track={last ? undefined : track} items={development} seriesOf={developmentSeriesOf}>
      {developmentRow}
    </DevelopmentFold>
  )
  return (
    <div className="flex flex-col gap-[18px]">
      {runs.map((run, i) => run.series
        ? <Series key={run.series} name={run.series} inCard={false}>{run.items.map(children)}</Series>
        : (
          <div key={`plain-${i}`} className={cn(OUTLINE_TILE, 'px-4')}>
            <ul className="row-lines flex flex-col">{run.items.map(children)}</ul>
            {joined && run === last && fold && <div className="row-lines-all flex flex-col">{fold}</div>}
          </div>
        ))}
      {!joined && fold && <div className={ROW_CARD}>{fold}</div>}
    </div>
  )
}
