// Why a plan keeps days free: what the research on spacing, retrieval and
// sleep says, in a fold on the plan sheet and the Study vacation sheet. Every
// claim is one the cited reviews make; the last point is what the app itself
// does over a break (lib/mastery.ts: Level 1 lasts 7 days without practice).

import { ChevronDown, Moon } from 'lucide-react'
import { RowTile } from '@/components/ui/infoRows'
import { DECAY_DAYS_LEVEL1 } from '@/lib/mastery'
import { cn } from '@/lib/utils'

const POINTS: { title: string; body: string }[] = [
  {
    title: 'Gaps make recall last',
    body: 'Coming back to a concept after a few days, once it has started to fade, makes it last longer than going over it again the same day. A day off is one of those gaps.',
  },
  {
    title: 'Recall from memory, then rest',
    body: 'Answering a question from memory strengthens it more than rereading the page. A little forgetting before the next review makes that recall harder, and the effort is what makes it stick.',
  },
  {
    title: 'Sleep keeps what you learned',
    body: 'Memories are consolidated during sleep. An evening of study followed by a full night keeps more than a late night that cuts the sleep short.',
  },
  {
    title: 'Plan the rest before you need it',
    body: 'Months of study are easier to keep up with a day off each week set in advance than with rest taken when you are too tired to go on. Mark exam-free weekends, holidays and busy weeks at work too.',
  },
  {
    title: 'Keep long breaks short',
    body: `Your plan fits its reviews around your days off, but levels still fade over a break: a Level 1 concept falls back after ${DECAY_DAYS_LEVEL1} days without practice. After a week or more away, expect some review when you come back.`,
  },
]

export function RestAdvice({ className, open }: { className?: string; open?: boolean }) {
  return (
    <details className={cn('group rounded-[18px] border border-border px-4', className)} open={open} data-testid="rest-advice">
      <summary className="flex min-h-[52px] cursor-pointer list-none items-center gap-3.5 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
        <RowTile><Moon strokeWidth={2.25} /></RowTile>
        <span className="flex-1">Why plan days off</span>
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" strokeWidth={2.5} aria-hidden="true" />
      </summary>
      <div className="flex flex-col gap-3.5 pb-4">
        {POINTS.map(p => (
          <div key={p.title} className="flex flex-col gap-0.5">
            <h3 className="text-[15px] font-bold">{p.title}</h3>
            <p className="text-[15px] leading-snug">{p.body}</p>
          </div>
        ))}
        <p className="text-[13px] leading-snug">
          From research on spacing (Cepeda et al., 2006, <i>Psychological Bulletin</i>), retrieval
          practice (Roediger &amp; Karpicke, 2006, <i>Psychological Science</i>) and sleep (Diekelmann &amp; Born,
          2010, <i>Nature Reviews Neuroscience</i>).
        </p>
      </div>
    </details>
  )
}
