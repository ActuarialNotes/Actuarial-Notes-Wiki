import { X } from 'lucide-react'
import type { WikiExamSyllabus } from '@/lib/wikiParser'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'

interface ChooseSyllabusModalProps {
  conceptName: string
  syllabi: WikiExamSyllabus[]
  onChoose: (syllabus: WikiExamSyllabus) => void
  onClose: () => void
}

// Shown whenever a concept is referenced by more than one exam's study guide —
// rather than silently jumping to the first match, let the user pick which
// syllabus they meant. The redesign's popup (style guide §13.5), the exams an
// outlined list.
export function ChooseSyllabusModal({ conceptName, syllabi, onChoose, onClose }: ChooseSyllabusModalProps) {
  return (
    <Popup onClose={onClose} label={`Choose a study guide for ${conceptName}`} layer="z-[70]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <PopupTitle className="truncate">{conceptName}</PopupTitle>
          <p className="mt-1 text-[15px]">Which exam's study guide do you want to open?</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5"
          aria-label="Close"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <ListPanel>
        {syllabi.map(s => (
          <ListRow key={s.examId} title={s.examLabel} subtitle={s.examTopic} onClick={() => onChoose(s)} />
        ))}
      </ListPanel>
    </Popup>
  )
}
