// The picture over "How do you want to study?": six topics as bars, their
// height the topic's weight on the exam. Syllabus order lays them out as the
// syllabus lists them; Heaviest topics first sorts them tallest first. On a
// change the bars that move hop to their new place, then fill one by one in
// the order they will be studied. Decoration only: the radios say it all.

import { useState } from 'react'
import type { TargetStrengthLevel } from '@/lib/studyPlan'

/** Each topic's weight, as a share of the tallest, in syllabus order. */
const WEIGHTS = [46, 82, 60, 100, 38, 72] as const
const SYLLABUS = WEIGHTS.map((_, i) => i)
const HEAVIEST = [...SYLLABUS].sort((a, b) => WEIGHTS[b] - WEIGHTS[a])

/** The slot (study position) of every topic under a strategy. */
function slotsFor(strategy: TargetStrengthLevel): number[] {
  const order = strategy === 'strong_key' ? HEAVIEST : SYLLABUS
  const slots = new Array<number>(WEIGHTS.length)
  order.forEach((topic, slot) => { slots[topic] = slot })
  return slots
}

const COLUMNS = WEIGHTS.length
const MOVE_MS = 620
const FILL_STEP_MS = 110

export function StrategyPicture({ strategy }: { strategy: TargetStrengthLevel }) {
  // Remember the strategy before this one, so only the bars that move hop,
  // and a run counter whose parity swaps the animation names to replay them.
  const [seen, setSeen] = useState({ strategy, prev: strategy, run: 0 })
  if (seen.strategy !== strategy) setSeen({ strategy, prev: seen.strategy, run: seen.run + 1 })

  const slots = slotsFor(strategy)
  const before = slotsFor(seen.prev)
  const phase = seen.run % 2 === 0 ? 'a' : 'b'
  const fillAfter = seen.run === 0 ? 120 : MOVE_MS - 120

  return (
    <div
      aria-hidden="true"
      data-testid="strategy-picture"
      data-strategy={strategy}
      className="relative shrink-0 rounded-[18px] border-[1.5px] border-border px-3 pb-2 pt-4"
    >
      <div className="relative h-[104px]">
        {WEIGHTS.map((weight, topic) => {
          const slot = slots[topic]
          const moved = before[topic] !== slot
          return (
            <div
              key={topic}
              className="absolute bottom-0 flex h-full items-end px-[5px] transition-[left] motion-reduce:transition-none"
              style={{
                left: `${(slot * 100) / COLUMNS}%`,
                width: `${100 / COLUMNS}%`,
                transitionDuration: `${MOVE_MS}ms`,
                transitionTimingFunction: 'cubic-bezier(0.65, 0, 0.35, 1)',
              }}
            >
              <div
                className="strategy-bar relative w-full overflow-hidden rounded-[8px] border-2 border-foreground"
                style={{
                  height: `${weight}%`,
                  animationName: moved && seen.run > 0 ? `strategy-hop-${phase}` : 'none',
                  animationDuration: `${MOVE_MS}ms`,
                }}
              >
                <div
                  className="strategy-fill absolute inset-0 bg-foreground"
                  style={{
                    animationName: `strategy-fill-${phase}`,
                    animationDelay: `${fillAfter + slot * FILL_STEP_MS}ms`,
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-1.5 grid text-center text-xs font-semibold tabular-nums" style={{ gridTemplateColumns: `repeat(${COLUMNS}, minmax(0, 1fr))` }}>
        {SYLLABUS.map(i => <span key={i}>{i + 1}</span>)}
      </div>
    </div>
  )
}
