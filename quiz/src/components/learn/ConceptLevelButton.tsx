// A concept's level as a button (docs/redesign-spec.md §7.2): the level square
// and "Level 2", opening Learning Progress. It replaces the Learning Progress
// row of the menu a concept's title used to open.

import { useState } from 'react'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { LevelSquare } from '@/components/LevelSquare'
import { LearningProgressModal } from '@/components/wiki/LearningProgressModal'
import { useConceptStanding } from '@/hooks/useConceptStanding'
import { MASTERY_LABEL } from '@/lib/masteryBadge'
import { levelSquareLabel } from '@/lib/levelSquare'
import { cn } from '@/lib/utils'

export function ConceptLevelButton({ conceptName, examFile, className }: { conceptName: string; examFile?: string | null; className?: string }) {
  const { level, toward } = useConceptStanding(conceptName)
  const inPlan = useInTodaysPlan()
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`${levelSquareLabel(level, false, toward)}. Open Learning Progress`}
        data-testid="concept-level"
        className={cn(
          'inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-foreground px-3.5 text-[15px] font-semibold text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          className,
        )}
      >
        <LevelSquare state={level} size="sm" today={inPlan(conceptName)} toward={toward} decorative />
        {MASTERY_LABEL[level]}
      </button>
      {open && <LearningProgressModal conceptName={conceptName} examFile={examFile} onClose={() => setOpen(false)} />}
    </>
  )
}
