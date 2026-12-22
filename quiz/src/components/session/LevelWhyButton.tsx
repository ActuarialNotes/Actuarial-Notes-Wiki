// The info button at the end of a concept's row, before a quiz
// (`PreQuizConcepts`) and on the results (Your concepts): why the concept
// didn't level up, and the way to how levels work. The row itself carries no
// explanation (docs/style-guide.md §13.6).

import { useId, useState } from 'react'
import { ChevronRight, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { LEVELS_HELP_PATH } from '@/lib/about'
import type { LevelWhy } from '@/lib/sessionResults'
import { cn } from '@/lib/utils'

export function LevelWhyButton({ concept, why, className }: { concept: string; why: LevelWhy; className?: string }) {
  const [open, setOpen] = useState(false)
  const titleId = useId()
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`About ${concept}’s level`}
        aria-haspopup="dialog"
        className={cn(
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          className,
        )}
      >
        <Info aria-hidden="true" className="h-[18px] w-[18px]" />
      </button>
      {open && (
        <Popup onClose={() => setOpen(false)} labelledBy={titleId}>
          <PopupTitle id={titleId}>{why.title}</PopupTitle>
          <p className="text-[17px] leading-snug">{why.body}</p>
          <Link
            to={LEVELS_HELP_PATH}
            className={cn(OUTLINE_CARD, 'flex min-h-[52px] items-center justify-between gap-3 px-4 text-[17px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
          >
            How levels work
            <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0" />
          </Link>
        </Popup>
      )}
    </>
  )
}
