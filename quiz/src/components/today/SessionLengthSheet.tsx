// "How long today?" (docs/redesign-spec.md §4.3): with a paid plan, today's
// plan first, at the minutes it takes; then the four fixed lengths, a shorter
// one taking part of the plan and a longer one going past it. Each row says
// how many questions fit and what they are: mistakes to fix, concepts to
// learn, concepts to review. The choice is the reader's length for every day
// (R9), and it is kept however the sheet is closed: Done, the scrim, Escape
// or a drag on its handle. Today's plan is outlined in the exam's colour.

import { useId, useState } from 'react'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import {
  DEFAULT_SESSION_LENGTH,
  PLAN_LENGTH,
  SESSION_LENGTHS,
  countsSummary,
  questionsLine,
  type SessionChoice,
  type SessionOption,
} from '@/lib/todaySession'
import { cn } from '@/lib/utils'

const FIXED_OPTIONS: SessionOption[] = SESSION_LENGTHS.map(m => ({ choice: m, minutes: m }))

export function SessionLengthSheet({
  choice,
  options = FIXED_OPTIONS,
  standing,
  onPick,
  onClose,
}: {
  choice: SessionChoice
  /** The rows, with what fits in each for the exam Today shows; without counts a row is its minutes alone. */
  options?: SessionOption[]
  /** Opened from Settings: titled as the setting rather than as today's question. */
  standing?: boolean
  onPick: (minutes: SessionChoice, everyDay: boolean) => void
  onClose: () => void
}) {
  const titleId = useId()
  // Today's plan with no plan to size it is the default length.
  const [picked, setPicked] = useState<SessionChoice>(
    options.some(o => o.choice === choice) ? choice : DEFAULT_SESSION_LENGTH,
  )
  const [changed, setChanged] = useState(false)
  // Any way out keeps a new choice, not only Done.
  const close = () => {
    if (changed) onPick(picked, true)
    onClose()
  }

  return (
    <Popup onClose={close} labelledBy={titleId}>
      <PopupTitle id={titleId}>{standing ? 'Session length' : 'How long today?'}</PopupTitle>

      <div role="radiogroup" aria-label="Session length" className="flex flex-col gap-2.5">
        {options.map(option => {
          const on = option.choice === picked
          const counts = option.counts ?? null
          const isPlan = option.choice === PLAN_LENGTH
          const name = isPlan
            ? `Today's plan${option.minutes !== null ? `, ${option.minutes} minutes` : ''}`
            : `${option.minutes} minutes`
          return (
            <button
              key={option.choice}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={counts ? `${name}: ${questionsLine(counts, option.questions)}. ${countsSummary(counts)}` : name}
              onClick={() => { setPicked(option.choice); setChanged(true) }}
              className={cn(
                'grid min-h-[72px] grid-cols-[88px_minmax(0,1fr)_28px] items-center gap-x-3.5 rounded-[18px] px-[18px] py-3 text-left',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground',
                on ? 'border-2' : 'border-[1.5px]',
                // Today's plan wears the exam's colour, as the plan does on
                // every screen (style guide §13.2); the fixed lengths don't.
                isPlan ? 'border-tint' : on ? 'border-foreground' : 'border-border',
              )}
            >
              <span className="flex flex-col">
                {option.minutes !== null && (
                  <span className="flex items-baseline gap-1.5">
                    <span className="text-[26px] font-bold tabular-nums">{option.minutes}</span>
                    <span className="text-[15px]">min</span>
                  </span>
                )}
                {isPlan && (
                  <span className={option.minutes !== null ? 'text-[13px] font-semibold' : 'text-[17px] font-bold'}>
                    Today's plan
                  </span>
                )}
              </span>
              <span aria-hidden="true" className="flex min-w-0 flex-col gap-0.5">
                {counts && (
                  <>
                    <span className="text-[15px] font-semibold tabular-nums">{questionsLine(counts, option.questions)}</span>
                    <span className="text-[13px] leading-snug">{countsSummary(counts)}</span>
                  </>
                )}
              </span>
              {on && <CheckMark className="h-7 w-7 text-foreground" />}
            </button>
          )
        })}
      </div>

      <PopupFoot>
        <Button size="main" className="w-full" onClick={close}>
          Done
        </Button>
      </PopupFoot>
    </Popup>
  )
}
