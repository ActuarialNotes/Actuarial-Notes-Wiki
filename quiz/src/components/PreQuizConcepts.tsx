// The concepts a quiz is about to introduce, shown inside the Quiz page before
// the first question. There is nothing to unlock here — a New concept's card is
// collected by answering one of its questions right (docs/flashcard-collection.md)
// — so the screen is a look ahead: each row opens the concept in the popup, the
// same split pane the study guide reads one in, so a reader can brush up before
// the questions start.

import { useEffect, useRef } from 'react'
import { ChevronRight, X } from 'lucide-react'
import { ConceptPopup } from '@/components/wiki/ConceptPopup'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { refKey, useConceptHighlight } from '@/hooks/useConceptHighlight'
import type { WikiEntryRef } from '@/lib/wikiRoutes'
import { LevelSquare } from '@/components/LevelSquare'
import { GROUND, OUTLINE_CARD, OUTLINE_ROW_RULE } from '@/components/ui/OutlineCard'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** The popup's source for a walk opened from this list — what the highlight matches on. */
const PRE_QUIZ_SOURCE = 'quiz:pre-quiz-concepts'

interface Props {
  /** New-state concept names in this quiz (slug form — matches the mastery key). */
  concepts: string[]
  /**
   * Lower-cased keys of the concepts today's study plan is asking for
   * (`planConceptKeys`). Their level square is ringed, as in today's session:
   * getting them right is what moves today's plan forward.
   */
  planConcepts?: Set<string>
  /** Proceed into the questions. */
  onStart: () => void
  /** Leave the quiz entirely. */
  onQuit: () => void
}

export function PreQuizConcepts({ concepts, planConcepts, onStart, onQuit }: Props) {
  const openAt = useConceptPopup(s => s.openAt)
  const popupOpen = useConceptPopup(s => s.open)
  const listRef = useRef<HTMLUListElement>(null)
  // The study guide's active-concept highlight: as Previous / Next walk the
  // list, the row the popup is showing is ringed, the rest fade, and it is
  // scrolled into the part of the window the popup leaves free.
  useConceptHighlight(listRef, PRE_QUIZ_SOURCE)

  // The popup is mounted by this screen alone, so it must not outlive it: left
  // open, the store would pop it back up over the next page that mounts one
  // (the results screen does).
  useEffect(() => () => useConceptPopup.getState().close(), [])

  const refs: WikiEntryRef[] = concepts.map(name => ({ kind: 'concept' as const, name }))
  const isInPlan = (name: string) => planConcepts?.has(name.toLowerCase()) ?? false
  const highlightedCount = concepts.filter(isInPlan).length

  return (
    <>
      <div className={cn(GROUND, 'min-h-dvh')}>
        <div
          className="mx-auto flex min-h-dvh w-full max-w-[680px] flex-col px-5 pt-3"
          // Below lg the popup docks as a bottom sheet; keep the list and the
          // Start button scrollable out from under it, as the question screen does.
          style={popupOpen ? { paddingBottom: 'calc(var(--concept-split-height, 50vh) + 1.5rem)' } : undefined}
        >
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

          <h1 className="mt-3 text-[28px] font-bold leading-tight tracking-tight">New concepts</h1>
          <p className="mt-1 text-[17px] leading-snug">Get one right to collect its card.</p>

          <ul ref={listRef} className={cn(OUTLINE_CARD, 'mt-5 overflow-hidden')}>
            {concepts.map((name, i) => {
              const inPlan = isInPlan(name)
              return (
                <li key={name} className={OUTLINE_ROW_RULE}>
                  <button
                    type="button"
                    onClick={() => openAt(refs, i, PRE_QUIZ_SOURCE)}
                    data-wikiref={refKey(refs[i])}
                    className="concept-list-row flex min-h-[56px] w-full items-center gap-3.5 px-4 text-left text-[17px] font-semibold transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  >
                    <LevelSquare state="new" today={inPlan} decorative />
                    <span className="min-w-0 flex-1 truncate">{name}</span>
                    {inPlan && <span className="sr-only">, in today's study plan</span>}
                    <ChevronRight aria-hidden="true" strokeWidth={2.5} className="h-4 w-4 shrink-0" />
                  </button>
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
              next screen. Held to the bottom edge while a long list scrolls,
              except under the docked popup, which would cover it. */}
          <div className={cn('mt-auto bg-ground pb-6 pt-8', !popupOpen && 'sticky bottom-0')}>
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
      <ConceptPopup />
    </>
  )
}
