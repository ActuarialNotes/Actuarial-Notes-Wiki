// The concepts a quiz could level up, shown inside the Quiz page before the
// first question: every concept a perfect score would move up, each with its
// level now and the level it would reach (a New concept's card is collected at
// Level 1 — docs/flashcard-collection.md). The screen is a look ahead. The rows are plain text, not links: opening a
// concept from here read as leaving the quiz before it had started.

import { useEffect } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { drawSchedule } from '@/lib/drawRun'
import { msSinceSound, playSound } from '@/lib/soundEngine'
import { LevelSquare } from '@/components/LevelSquare'
import type { MasteryState } from '@/lib/mastery'
import { MASTERY_LABEL } from '@/lib/masteryBadge'
import { GROUND, OUTLINE_CARD, OUTLINE_ROW_RULE } from '@/components/ui/OutlineCard'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** The Start Quiz count-in (`begin`) is let finish before the first card lands. */
const AFTER_BEGIN_MS = 650

/** One concept a perfect score would move: its level now and the one it would reach. */
export interface PreQuizLevelUp {
  /** The concept's name (slug form — matches the mastery key). */
  name: string
  from: MasteryState
  to: MasteryState
}

interface Props {
  /** The quiz's concepts a perfect score would level up, in question order. */
  concepts: PreQuizLevelUp[]
  /**
   * Lower-cased keys of the concepts today's study plan is asking for
   * (`planConceptKeys`). Their level square is ringed, as in today's session:
   * getting them right is what moves today's plan forward.
   */
  planConcepts?: Set<string>
  /**
   * How many questions the quiz holds: one card is dealt per question, so what
   * is heard is the size of the quiz the reader is about to sit.
   */
  questionCount: number
  /** Proceed into the questions. */
  onStart: () => void
  /** Leave the quiz entirely. */
  onQuit: () => void
}

export function PreQuizConcepts({ concepts, planConcepts, questionCount, onStart, onQuit }: Props) {
  const isInPlan = (name: string) => planConcepts?.has(name.toLowerCase()) ?? false

  // The quiz's questions dealt onto the desk, one card (`conceptDeal`) each, so
  // what is heard is how many questions are coming, once the count-in that
  // brought the reader here has finished. A long quiz deals faster, not longer
  // (`drawSchedule`).
  useEffect(() => {
    const wait = Math.max(0, AFTER_BEGIN_MS - msSinceSound('begin'))
    const timers = drawSchedule(questionCount, wait).map(at =>
      window.setTimeout(() => playSound('conceptDeal'), at))
    return () => timers.forEach(t => window.clearTimeout(t))
    // eslint-disable-next-line react-hooks/exhaustive-deps -- dealt once, on arrival
  }, [])
  const highlightedCount = concepts.filter(c => isInPlan(c.name)).length

  return (
      <div className={cn(GROUND, 'min-h-dvh')}>
        <div className="mx-auto flex min-h-dvh w-full max-w-[680px] flex-col px-5 pt-3">
          {/* The question screen's leave button, in the same place
              (docs/redesign-spec.md §5.1), so the chrome doesn't move when the
              questions start. */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={onQuit}
              aria-label="Leave the quiz"
              className="-ml-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" strokeWidth={2.5} className="h-[22px] w-[22px]" />
            </button>
          </div>

          <h1 className="mt-3 text-[28px] font-bold leading-tight tracking-tight">Level up</h1>
          <p className="mt-1 text-[17px] leading-snug">Get every question right and these move up a level.</p>

          <ul className={cn(OUTLINE_CARD, 'mt-5 overflow-hidden')}>
            {concepts.map(({ name, from, to }) => {
              const inPlan = isInPlan(name)
              return (
                <li
                  key={name}
                  className={cn(OUTLINE_ROW_RULE, 'flex min-h-[56px] w-full items-center gap-3.5 px-4 py-3 text-[17px] font-semibold leading-snug')}
                >
                  <LevelSquare state={from} today={inPlan} decorative />
                  <span className="min-w-0 flex-1 break-words">{name}</span>
                  <span className="flex shrink-0 items-center gap-2 text-[15px] font-medium">
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    <LevelSquare state={to} size="sm" decorative />
                    {MASTERY_LABEL[to]}
                  </span>
                  <span className="sr-only">, {MASTERY_LABEL[from]} to {MASTERY_LABEL[to]}</span>
                  {inPlan && <span className="sr-only">, in today's study plan</span>}
                </li>
              )
            })}
          </ul>

          {highlightedCount > 0 && (
            <p className="mt-4 flex items-center gap-3 text-[15px]" aria-hidden="true">
              <LevelSquare state="new" today size="sm" decorative className="ml-1" />
              In today's study plan
            </p>
          )}

          {/* The foot: the screen's one filled button, where Check sits on the
              next screen. Held to the bottom edge while a long list scrolls. */}
          <div className="sticky bottom-0 mt-auto bg-ground pb-6 pt-8">
            <Button
              onClick={onStart}
              size="main"
              data-tour="gate-start-quiz"
              // The *second* Start Quiz, so the second half of the launch cue:
              // `begin` counted in and stopped on one note when the quiz was
              // opened, and this is the press that finishes the phrase.
              data-sound="launch"
              className="w-full"
            >
              Start Quiz
            </Button>
          </div>
        </div>
      </div>
  )
}
