// The picture over "How do you want to study?": the exam's own learning
// objectives as bars, each as tall as its weight on the exam, labelled with the
// objective's letter or number (`lib/strategyPicture.ts`). Syllabus order lays
// them out as the exam page lists them; Heaviest topics first sorts them the
// way the study plan will. On a change the bars that move hop to their new
// place, then fill one by one in the order they will be studied. For an exam
// whose objectives carry equal weight (or none), nothing moves, because the
// two orders are the same. Decoration only: the radios say it all.

import { useMemo, useState } from 'react'
import type { TargetStrengthLevel } from '@/lib/studyPlan'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { slotsFor, strategyBars } from '@/lib/strategyPicture'

const MOVE_MS = 620
/** The whole fill runs at most this long, however many objectives there are. */
const FILL_SPAN_MS = 660
const FILL_STEP_MS = 110

export function StrategyPicture({ strategy, examId }: { strategy: TargetStrengthLevel; examId: string }) {
  const { syllabi } = useWikiSyllabus()
  const bars = useMemo(
    () => strategyBars(syllabi.find(s => s.examId === examId)?.topics ?? []),
    [syllabi, examId],
  )

  // Remember the strategy before this one, so only the bars that move hop,
  // and a run counter whose parity swaps the animation names to replay them.
  const [seen, setSeen] = useState({ strategy, prev: strategy, run: 0 })
  if (seen.strategy !== strategy) setSeen({ strategy, prev: seen.strategy, run: seen.run + 1 })

  if (bars.length === 0) return null

  const columns = bars.length
  const slots = slotsFor(bars, strategy)
  const before = slotsFor(bars, seen.prev)
  const phase = seen.run % 2 === 0 ? 'a' : 'b'
  const fillAfter = seen.run === 0 ? 120 : MOVE_MS - 120
  const step = Math.min(FILL_STEP_MS, FILL_SPAN_MS / columns)
  // Narrower columns get a narrower gap and corner, so a 19-objective module
  // still reads as bars.
  const gap = columns <= 6 ? 5 : columns <= 10 ? 3 : 1.5
  const radius = columns <= 6 ? 8 : columns <= 10 ? 5 : 3
  // A crowded axis prints every other label.
  const every = columns > 12 ? 2 : 1

  return (
    <div
      aria-hidden="true"
      data-testid="strategy-picture"
      data-strategy={strategy}
      data-bars={columns}
      className="relative shrink-0 rounded-[18px] border-[1.5px] border-border px-3 pb-2 pt-4"
    >
      <div className="relative h-[104px]">
        {bars.map((bar, i) => {
          const slot = slots[i]
          const moved = before[i] !== slot
          return (
            <div
              key={i}
              className="absolute bottom-0 flex h-full items-end transition-[left] motion-reduce:transition-none"
              style={{
                left: `${(slot * 100) / columns}%`,
                width: `${100 / columns}%`,
                paddingInline: gap,
                transitionDuration: `${MOVE_MS}ms`,
                transitionTimingFunction: 'cubic-bezier(0.65, 0, 0.35, 1)',
              }}
            >
              <div
                className="strategy-bar relative w-full overflow-hidden border-2 border-foreground"
                style={{
                  height: `${bar.height}%`,
                  borderRadius: radius,
                  animationName: moved && seen.run > 0 ? `strategy-hop-${phase}` : 'none',
                  animationDuration: `${MOVE_MS}ms`,
                }}
              >
                <div
                  className="strategy-fill absolute inset-0 bg-foreground"
                  style={{
                    animationName: `strategy-fill-${phase}`,
                    animationDelay: `${fillAfter + slot * step}ms`,
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
      {/* The labels travel with their bars, so a letter always names the bar above it. */}
      <div className={`relative mt-1.5 h-4 font-semibold tabular-nums ${columns > 8 ? 'text-[10px]' : 'text-xs'}`}>
        {bars.map((bar, i) => (
          <span
            key={i}
            className="absolute top-0 text-center transition-[left] motion-reduce:transition-none"
            style={{
              left: `${(slots[i] * 100) / columns}%`,
              width: `${100 / columns}%`,
              transitionDuration: `${MOVE_MS}ms`,
              transitionTimingFunction: 'cubic-bezier(0.65, 0, 0.35, 1)',
            }}
          >
            {i % every === 0 ? bar.label : ''}
          </span>
        ))}
      </div>
    </div>
  )
}
