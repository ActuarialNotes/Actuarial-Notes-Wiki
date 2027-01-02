// A place's cover (style guide §14.7): the top of Practice, Learn (Study Guides
// and Resources), Apply, the Store and Tools is a short cover in the colour of
// the exam in focus. On a phone it holds the place's own top row in glass and
// its title, standing where they stood. On a wide screen, where the rail
// carries the exam and the reader, it is a card holding the title.
//
// Today draws its own (pages/Dashboard.tsx), with the days left as its title.

import type { CSSProperties, ReactNode } from 'react'
import { Cover, PLACE_COVER } from '@/components/ui/Cover'
import { PlaceTopRow } from '@/components/nav/Places'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { examCoverHue, examCoverMotif } from '@/lib/examCover'
import { FAMILY, familyStyle } from '@/lib/familyColor'
import { cn } from '@/lib/utils'

/** The class and style that give a place's root the colour of the exam in focus, for its icon tiles. */
export function useExamFamily(): { className: string; style: CSSProperties } {
  const { activeKey } = useExamInFocus()
  return { className: FAMILY, style: familyStyle(examCoverHue(activeKey)) }
}

export function PlaceCover({ title, testId, back, desk = false, className, children }: {
  title: string
  /** The exam switcher's test id. */
  testId?: string
  /** The way back (`HeaderBack`), before the exam. */
  back?: ReactNode
  /** Keep the exam above the title on a wide screen too (Practice). */
  desk?: boolean
  className?: string
  /** Under the title, on the cover: a search field in glass. */
  children?: ReactNode
}) {
  const { active, activeKey } = useExamInFocus()
  return (
    <Cover
      seed={activeKey ?? title}
      motif={activeKey ? examCoverMotif(activeKey) : undefined}
      hue={examCoverHue(activeKey)}
      size="short"
      data-testid="place-cover"
      className={cn(PLACE_COVER, 'gap-4 pb-4 pt-3', className)}
    >
      <PlaceTopRow examKey={activeKey} label={active?.examLabel} testId={testId} back={back} desk={desk} className="lg:mb-auto" />
      <h1 className="text-[34px] font-bold leading-none tracking-tight lg:text-[44px]">{title}</h1>
      {children}
    </Cover>
  )
}
