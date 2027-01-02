// Analytics' headline card: how many answers were right, over a bar a day
// (three days a bar over 90), green right under red missed. Sliding a finger
// along the bars, or the arrow keys, reads one day in place of the whole span.
// The bars are `chartBars` and their heights `scaleColumns`
// (lib/todayAnalytics.ts); nothing is counted here.

import { useMemo, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { ANSWER_FILL } from '@/lib/answerState'
import { chartDayLabel, daysLabel, nearestBar, scaleColumns, type ChartBar } from '@/lib/todayAnalytics'
import { cn } from '@/lib/utils'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'

const HEIGHT = 112

function monthDay(day: string): string {
  return new Date(`${day}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function AnswersCard({ bars, right, answered, percent, change, children }: {
  bars: readonly ChartBar[]
  right: number
  answered: number
  /** Null until the span has enough answers for one: the card then reads the fraction. */
  percent: number | null
  /** Points up or down on the same number of days before; null when there is nothing to say. */
  change: { points: number; span: number } | null
  /** What sits under the chart, in the same card. */
  children?: ReactNode
}) {
  const [picked, setPicked] = useState<number | null>(null)
  const columns = useMemo(() => scaleColumns(bars, HEIGHT, 1), [bars])
  const most = Math.max(...bars.map(b => b.answered))
  const first = bars[0]
  const last = bars[bars.length - 1]
  const bar = picked === null ? null : bars[picked]
  const reading = (b: ChartBar) => `${daysLabel(b.from, b.to)}: ${b.correct} of ${b.answered} right`

  function pickAt(e: PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    const at = Math.floor(((e.clientX - box.left) / box.width) * bars.length)
    setPicked(nearestBar(bars, Math.max(0, Math.min(bars.length - 1, at))))
  }

  function onKeyDown(e: KeyboardEvent) {
    const withAnswers = bars.flatMap((b, i) => (b.answered > 0 ? [i] : []))
    const at = picked === null ? withAnswers.length : withAnswers.indexOf(picked)
    const to = e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? at - 1
      : e.key === 'ArrowRight' || e.key === 'ArrowUp' ? at + 1
      : e.key === 'Home' ? 0
      : e.key === 'End' ? withAnswers.length - 1
      : null
    if (to === null) return
    e.preventDefault()
    setPicked(withAnswers[Math.max(0, Math.min(withAnswers.length - 1, to))])
  }

  return (
    <section aria-label="How you're doing" data-testid="analytics-headline" className={cn(OUTLINE_CARD, 'flex flex-col gap-4 p-[18px]')}>
      <div className="flex flex-col gap-1.5">
        <span className="text-[13px] font-semibold tabular-nums">{daysLabel((bar ?? first).from, (bar ?? last).to)}</span>
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-[44px] font-bold leading-none tracking-[-0.03em] tabular-nums">
            {bar ? `${bar.correct} of ${bar.answered}` : percent === null ? `${right} of ${answered}` : `${percent}%`}
          </span>
          <span className="text-[17px] font-semibold">right</span>
          {!bar && change && (
            <span
              role="img"
              aria-label={`${change.points > 0 ? 'Up' : 'Down'} ${Math.abs(change.points)} ${Math.abs(change.points) === 1 ? 'point' : 'points'} on the ${change.span} days before`}
              className={cn('text-[17px] font-bold tabular-nums', change.points > 0 ? 'text-answer-correct' : 'text-answer-incorrect')}
            >
              {change.points > 0 ? '▲' : '▼'}{Math.abs(change.points)}
            </span>
          )}
          {!bar && percent !== null && <span aria-hidden="true" className="ml-auto text-[15px] tabular-nums">{right}/{answered}</span>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex gap-2">
          <div
            role="slider"
            tabIndex={0}
            aria-label="Answers by day"
            aria-valuemin={0}
            aria-valuemax={bars.length - 1}
            aria-valuenow={picked ?? bars.length - 1}
            aria-valuetext={bar ? reading(bar) : `${daysLabel(first.from, last.to)}: ${right} of ${answered} right`}
            data-testid="analytics-chart"
            // A finger sliding up or down still scrolls the sheet.
            className="relative flex min-w-0 flex-1 cursor-default touch-pan-y select-none items-end border-b border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
            style={{ height: HEIGHT + 1 }}
            onPointerDown={pickAt}
            onPointerMove={pickAt}
            onPointerUp={e => { if (e.pointerType !== 'mouse') setPicked(null) }}
            onPointerLeave={() => setPicked(null)}
            onPointerCancel={() => setPicked(null)}
            onKeyDown={onKeyDown}
            onBlur={() => setPicked(null)}
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 border-t border-dashed border-border" />
            {columns.map((c, i) => (
              <span key={i} aria-hidden="true" className="relative flex min-w-0 flex-1 justify-center">
                <span
                  className={cn(
                    'flex w-[68%] max-w-7 flex-col gap-px overflow-hidden rounded-t-[4px] transition-opacity duration-150 motion-reduce:transition-none',
                    picked !== null && picked !== i && 'opacity-30',
                  )}
                >
                  {c.missed > 0 && <span className={ANSWER_FILL.incorrect} style={{ height: c.missed }} />}
                  {c.correct > 0 && <span className={ANSWER_FILL.correct} style={{ height: c.correct }} />}
                </span>
              </span>
            ))}
          </div>
          <span aria-hidden="true" className="w-5 shrink-0 text-right text-[13px] leading-none tabular-nums">{most}</span>
        </div>
        <div aria-hidden="true" className="mr-7 flex text-[13px]">
          {bars.length <= 7
            ? bars.map(b => <span key={b.to} className="min-w-0 flex-1 text-center">{chartDayLabel(b.to, last.to)}</span>)
            : (
              <>
                <span className="flex-1">{monthDay(first.from)}</span>
                <span>{monthDay(bars[Math.floor(bars.length / 2)].from)}</span>
                <span className="flex-1 text-right">Today</span>
              </>
            )}
        </div>
      </div>
      {children}
    </section>
  )
}
