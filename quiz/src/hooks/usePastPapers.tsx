// The More menu's **On past papers** row and the overlay it opens
// (components/learn/PastPapers.tsx, lib/conceptPapers.ts).
//
// One exam at a time: the exam the concept is being read for (the page that
// says so, else the exam page the reader was opened over, else the exam in
// focus, else the first whose syllabus names it), the rule Learning Progress
// uses. Everything is read off the question bank the concept's Practice button
// has already loaded. With nothing to show, there is no row.

import { useMemo, useState, type ReactNode } from 'react'
import { ScrollText } from 'lucide-react'
import { MoreRow } from '@/components/learn/ConceptMoreButton'
import { PastPapersSheet } from '@/components/learn/PastPapers'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useQuestionBank } from '@/hooks/usePractice'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { conceptExam } from '@/lib/conceptMatch'
import { conceptExaminerNotes, conceptPaperSeries } from '@/lib/conceptPapers'
import { bankLabelFor } from '@/lib/examIds'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'

/**
 * The More menu's **On past papers** row and the overlay it opens. `row` goes
 * in the menu's own rows (null when the concept has nothing to show); `sheet`
 * is rendered beside the menu, so it outlives the menu closing.
 */
export function usePastPapers(concept: string | null, examFile?: string | null): {
  row: (close: () => void) => ReactNode
  sheet: ReactNode
} {
  const { syllabi } = useWikiSyllabus()
  const { active } = useExamInFocus()
  const popupSource = useConceptPopup(s => (s.open ? s.sourcePath : null))
  const syllabus = useMemo(
    () => (concept ? conceptExam(syllabi, concept, [examFile, popupSource, active?.fileName]) : null),
    [syllabi, concept, examFile, popupSource, active?.fileName],
  )
  // A concept on no syllabus is read for no exam, and every bank counts.
  // One on a syllabus with no bank has no papers to count.
  const bankLabel = syllabus ? bankLabelFor(syllabus) ?? null : undefined
  const bank = useQuestionBank(
    concept === null || bankLabel === null ? null : { ...(bankLabel ? { exam: bankLabel } : { concept }), papers: true },
  )
  const series = useMemo(
    () => (bank && concept && bankLabel !== null ? conceptPaperSeries(bank, concept, bankLabel) : []),
    [bank, concept, bankLabel],
  )
  const notes = useMemo(
    () => (bank && concept && bankLabel !== null ? conceptExaminerNotes(bank, concept, bankLabel) : []),
    [bank, concept, bankLabel],
  )

  const [openFor, setOpenFor] = useState<string | null>(null)
  const has = concept !== null && (series.length > 0 || notes.length > 0)
  const open = has && openFor === concept

  return {
    row: close => (has ? (
      <MoreRow icon={<ScrollText />} onClick={() => { setOpenFor(concept); close() }}>
        On past papers
      </MoreRow>
    ) : null),
    sheet: open ? (
      <PastPapersSheet
        concept={concept}
        examKey={syllabus ? wikiExamIdToProgressKey(syllabus.examId) : null}
        examLabel={syllabus?.examLabel ?? null}
        series={series}
        notes={notes}
        onClose={() => setOpenFor(null)}
      />
    ) : null,
  }
}
