import { useEffect } from 'react'
import { BadgeInfo } from 'lucide-react'
import { InfoSheet, InfoBanner, BannerTile } from '@/components/ui/InfoSheet'
import { Group, GroupRow } from '@/components/ui/GroupedList'

/**
 * What *Beta* means for an exam (`lib/examStatus.ts`), opened from the study
 * guide's status line. Lazy: the line is in the first-paint bundle, this isn't.
 */
export default function BetaExamInfo({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <InfoSheet onClose={onClose} labelledBy="beta-exam-info-title">
      <InfoBanner
        tile={<BannerTile><BadgeInfo className="h-5 w-5" /></BannerTile>}
        title="This exam is in Beta"
        titleId="beta-exam-info-title"
        onClose={onClose}
      />
      <p className="text-[15px] leading-relaxed">
        You can study from it now. Its pages and questions are still being added and checked.
      </p>
      <Group label="What Beta means">
        <GroupRow
          label="Not everything is fact checked yet"
          detail="Each page and question has a Fact Check that says whether it has been checked against its source."
        />
        <GroupRow
          label="More is on the way"
          detail="Concept pages, readings and questions are still being written for parts of the syllabus."
        />
        <GroupRow
          label="When it leaves Beta"
          detail="Once its pages are checked, every syllabus link leads to a written page and every concept has a question."
        />
      </Group>
      <Group label="Found a mistake?">
        <GroupRow
          label="Report it from Fact Check"
          detail="Open Fact Check on the page or question and press Report."
        />
      </Group>
    </InfoSheet>
  )
}
