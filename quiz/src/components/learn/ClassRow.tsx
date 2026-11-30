import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Ami } from '@/components/ami/Ami'
import { ProBadge } from '@/components/ProBadge'
import { OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, PRO_LOCKED_EDGE } from '@/components/ui/OutlineCard'
import { classPath, type ClassRef } from '@/lib/classes'
import { cn } from '@/lib/utils'

/**
 * An objective's class, on its card on the exam page (docs/classes.md §7):
 * Ami resting, and what the class covers. For a reader without Pro it is the
 * dashed edge of a locked Pro feature, and leads to Upgrade.
 */
export function ClassRow({ examFileName, cls, pro }: { examFileName: string; cls: ClassRef; pro: boolean }) {
  return (
    <Link
      to={pro ? classPath(examFileName, cls.id) : '/upgrade'}
      className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'flex items-center gap-3 px-3 py-2.5', !pro && PRO_LOCKED_EDGE)}
      data-testid="class-row"
    >
      <span className="h-14 w-14 shrink-0"><Ami state="resting" size="card" /></span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-2 text-[16px] font-bold">Class with Ami{!pro && <ProBadge />}</span>
        <span className="text-sm">{cls.concepts.length} {cls.concepts.length === 1 ? 'concept' : 'concepts'}, taught out loud</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
    </Link>
  )
}
