import { FormulaLine } from '@/components/sprint/SprintParts'
import { skillFormulas, type SprintSet } from '@/data/sprintSkills'
import { isAutomatic } from '@/lib/sprint'
import type { SkillTimes } from '@/lib/sprintStore'
import { cn } from '@/lib/utils'

/** About how many formulas a card has room for: the Mixed card shows this many, from across the exam. */
const FORMULAS_SHOWN = 8

/**
 * One sprint on the Sprints screen (docs/sprints.md): its name, the formulas
 * it asks for and how many are automatic, on its objective's wash. `tone` is
 * the objective's place on the syllabus from 1; 0 is a sprint on none.
 */
export function SprintCard({ set, tone, times, onOpen }: {
  set: SprintSet
  tone: number
  times: Record<string, SkillTimes>
  onOpen: () => void
}) {
  const formulas = set.skills.flatMap(skillFormulas)
  const every = Math.ceil(formulas.length / FORMULAS_SHOWN)
  const shown = formulas.filter((_, i) => i % every === 0)
  const automatic = set.skills.filter(s => isAutomatic(times[s.id])).length
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={`${set.title}, ${automatic} of ${set.skills.length} automatic`}
      onClick={onOpen}
      style={{ backgroundColor: `hsl(var(--sprint-${tone}))` }}
      className="flex h-full w-full flex-col gap-3 rounded-[22px] border border-transparent p-5 text-left transition-colors hover:border-foreground active:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
      data-testid={`sprint-card-${set.id}`}
    >
      <span className="text-lg font-bold leading-tight">{set.title}</span>
      <span className="flex flex-wrap items-center gap-x-5 gap-y-1.5" aria-hidden="true">
        {shown.map(formula => <FormulaLine key={formula} formula={formula} wrap className="max-w-full py-0.5 text-[13px]" />)}
        {formulas.length > shown.length && <span className="text-[15px]">{formulas.length - shown.length} more</span>}
      </span>
      <span className="mt-auto flex items-center gap-3 pt-1" aria-hidden="true">
        {/* A piece for each skill; the Mixed sprint's are too many to tell apart, so it is one bar. */}
        {every === 1 ? (
          <span className="flex flex-1 gap-[3px]">
            {set.skills.map((s, i) => (
              <span key={s.id} className={cn('h-1.5 flex-1 rounded-full', i < automatic ? 'bg-foreground' : 'bg-foreground/20')} />
            ))}
          </span>
        ) : (
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/20">
            <span className="block h-full rounded-full bg-foreground" style={{ width: `${(automatic / set.skills.length) * 100}%` }} />
          </span>
        )}
        <span className="shrink-0 text-[15px] tabular-nums">{automatic} of {set.skills.length} automatic</span>
      </span>
    </button>
  )
}
