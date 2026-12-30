// A place's cover (style guide §14.6): on a phone, the top of Practice, Learn
// (Study Guides and Resources) and Apply is a short cover in the colour of the exam in focus, holding the
// place's own top row in glass and its title. It stands where the row and the
// title stood, so it costs the screen no height. On a wide screen the rail
// carries the exam and the reader, and the title is plain text on the ground.
//
// Today draws its own (pages/Dashboard.tsx), with the days left as its title.

import type { CSSProperties, ReactNode } from 'react'
import { Cover } from '@/components/ui/Cover'
import { PlaceTopRow } from '@/components/nav/Places'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useIsMobile } from '@/hooks/useIsMobile'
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
  const wide = !useIsMobile(1023)
  if (wide) {
    return (
      <div className={className}>
        {desk && <PlaceTopRow examKey={activeKey} label={active?.examLabel} testId={testId} desk className="mb-5" />}
        <h1 className="text-display font-bold tracking-tight">{title}</h1>
        {children}
      </div>
    )
  }
  return (
    <Cover
      seed={activeKey ?? title}
      motif={activeKey ? examCoverMotif(activeKey) : undefined}
      hue={examCoverHue(activeKey)}
      size="short"
      data-testid="place-cover"
      className={cn('place-cover dark mx-[calc(50%_-_50vw)] gap-4 px-5 pb-4 pt-3', className)}
    >
      <PlaceTopRow examKey={activeKey} label={active?.examLabel} testId={testId} back={back} />
      <h1 className="text-[34px] font-bold leading-none tracking-tight">{title}</h1>
      {children}
    </Cover>
  )
}
