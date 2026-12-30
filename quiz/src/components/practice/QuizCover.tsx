// The top of the Quiz screen (style guide §14.7), in the shape of a study
// guide's (pages/wiki/WikiExam.tsx). On a phone it is the exam's cover, with the
// top row, the title, the bank's size and its button over the picture: the
// cover of Practice's home grown taller, so opening Quiz grows it down
// (`coverMove`, lib/viewTransition.ts). On a wide screen, where the rail
// carries the places, the same header is on the ground.

import type { ReactNode } from 'react'
import { PlaceTopRow, TOP_ROW_EDGES } from '@/components/nav/Places'
import { ExamStatusBanner } from '@/components/FloatingSearchBar'
import { PracticeBack } from '@/components/practice/PracticeHeader'
import { ScrollUpBar } from '@/components/wiki/ScrollUpBar'
import { Cover } from '@/components/ui/Cover'
import { useBack } from '@/hooks/useBack'
import { useIsMobile } from '@/hooks/useIsMobile'
import { examCoverHue, examCoverMotif } from '@/lib/examCover'
import type { ExamStatus } from '@/lib/examStatus'
import { cn } from '@/lib/utils'

const TITLE = 'Quiz'

export function QuizCover({ examKey, label, visiting = null, status = 'ready', line, tools, actions }: {
  /** The exam showing (its exam_progress key), or null with none to show. */
  examKey: string | null
  label?: string
  /** The page id of an exam that isn't one of the reader's. */
  visiting?: string | null
  status?: ExamStatus
  /** Under the title: how many questions the bank holds. */
  line?: string
  /** The top row's own controls on a wide screen. */
  tools?: ReactNode
  /** Labelled buttons under the title. */
  actions?: ReactNode
}) {
  const phone = useIsMobile(1023)
  const back = useBack({ to: '/', label: 'Practice' })
  // Full width and held at the top as the page scrolls, as on the study guide.
  const banner = status !== 'ready' && (
    <div data-testid="exam-status-line" className={cn('sticky top-0 z-40 bg-ground', phone ? cn(TOP_ROW_EDGES, 'max-lg:px-0') : 'mt-2')}>
      <ExamStatusBanner status={status} />
    </div>
  )
  const row = (
    <PlaceTopRow
      back={<PracticeBack />}
      examKey={examKey}
      label={label}
      visiting={visiting}
      testId="practice-exam"
      desk={!!examKey}
    >
      {!phone && tools}
    </PlaceTopRow>
  )
  const header = (
    <header className="flex flex-col gap-[18px] pt-2">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-[30px] font-bold leading-tight tracking-tight">{TITLE}</h1>
        {line && <p className="text-base tabular-nums">{line}</p>}
      </div>
      {actions && <div className="cover-actions flex flex-wrap gap-2.5">{actions}</div>}
    </header>
  )

  if (!phone) {
    return (
      <>
        {row}
        {banner}
        <div className="mt-5">{header}</div>
      </>
    )
  }
  return (
    <>
      <ScrollUpBar title={TITLE} back={back} />
      {banner}
      <Cover
        seed={examKey ?? TITLE}
        motif={examKey ? examCoverMotif(examKey) : undefined}
        hue={examCoverHue(examKey)}
        size="short"
        data-testid="quiz-cover"
        className="place-cover dark mx-[calc(50%_-_50vw)] gap-[18px] px-5 pb-5 pt-3"
      >
        {row}
        {header}
      </Cover>
    </>
  )
}
