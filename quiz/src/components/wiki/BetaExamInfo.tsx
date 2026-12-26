import { useEffect } from 'react'
import { BetaMark } from '@/components/BetaMark'
import { InfoSheet, InfoBanner, BannerTile } from '@/components/ui/InfoSheet'
import { Group, GroupRow } from '@/components/ui/GroupedList'
import { EXAM_STATUS_POINTS } from '@/lib/examStatus'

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
        tile={<BannerTile><BetaMark /></BannerTile>}
        title="This exam is in Beta"
        titleId="beta-exam-info-title"
        onClose={onClose}
      />
      <p className="text-[15px] leading-relaxed">
        You can study from it now. Its pages and questions are still being added and checked.
      </p>
      <Group label="What Beta means">
        {EXAM_STATUS_POINTS.beta.map(p => <GroupRow key={p.label} label={p.label} detail={p.detail} />)}
      </Group>
    </InfoSheet>
  )
}
