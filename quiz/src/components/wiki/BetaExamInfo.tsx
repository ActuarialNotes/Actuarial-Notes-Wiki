import { useEffect } from 'react'
import { BadgeCheck, FilePlus2, Flag, GraduationCap, type LucideIcon } from 'lucide-react'
import { BetaMark } from '@/components/BetaMark'
import { InfoSheet, InfoBanner } from '@/components/ui/InfoSheet'
import { Group, GroupRow } from '@/components/ui/GroupedList'
import { EXAM_STATUS_POINTS } from '@/lib/examStatus'

const POINT_ICON: Record<(typeof EXAM_STATUS_POINTS.beta)[number]['id'], LucideIcon> = {
  checks: BadgeCheck,
  more: FilePlus2,
  leaves: GraduationCap,
  mistake: Flag,
}

/** What Beta means, in full: this popup's body, and the screen shown before a Beta exam is added (`BetaExamScreen`). */
export function BetaExamDetails() {
  return (
    <>
      <p className="text-[15px] leading-relaxed">
        You can study from it now. Its pages and questions are still being added and checked.
      </p>
      <Group label="What Beta means">
        {EXAM_STATUS_POINTS.beta.map(p => {
          const Icon = POINT_ICON[p.id]
          return (
            <GroupRow
              key={p.id}
              marker={<Icon className="h-5 w-5" aria-hidden />}
              label={p.label}
              detail={p.detail}
            />
          )
        })}
      </Group>
    </>
  )
}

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
        tile={<BetaMark />}
        title="This exam is in Beta"
        titleId="beta-exam-info-title"
        onClose={onClose}
      />
      <BetaExamDetails />
    </InfoSheet>
  )
}
