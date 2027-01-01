// All exams: every exam, by society and credential, each a row that opens it
// without adding it (ExamScope.tsx). On Learn a row opens the exam's study
// guide; on Practice its questions, so Practice lists only the exams with a
// bank. The in-development exams are folded under one row per credential, as
// on Add an exam.

import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { ExamLogo } from '@/components/ExamLogo'
import { examRowName } from '@/components/switcher/AddExamFlow'
import { EXAM_ROW, EXAM_ROW_INSET, ExamCards, ExamRowText } from '@/components/switcher/SeriesList'
import { useExamProgress } from '@/contexts/examProgress'
import { TRACKS } from '@/data/tracks'
import { useFlipList } from '@/hooks/useFlipList'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { loadGuideBody, saveBody, type GuideBody } from '@/lib/bodyFilter'
import { bankLabelFor } from '@/lib/examIds'
import { addExamBody, addExamSections, type AddExamRow } from '@/lib/examFocus'
import { quizExamFor } from '@/lib/quizBuilder'
import { cn } from '@/lib/utils'
import { wikiRoute } from '@/lib/wikiRoutes'
import { quizScreenPath } from '@/lib/practiceHome'

const FOCUS_RING = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'
const BODIES: readonly GuideBody[] = ['SOA', 'CAS', 'CIA']

/** Where a row leads: the exam's study guide, or its questions on Practice (null: it has none). */
export function allExamsLink(row: AddExamRow, target: 'guide' | 'practice'): string | null {
  if (target === 'guide') return row.fileName ? wikiRoute({ kind: 'exam', name: row.fileName }) : null
  const label = bankLabelFor({ examId: row.examId })
  return label && quizExamFor(label) ? quizScreenPath(label) : null
}

function ExamLink({ row, to, muted = false, flip }: { row: AddExamRow; to: string; muted?: boolean; flip?: string }) {
  return (
    <li className={EXAM_ROW_INSET} data-flip={flip}>
      <Link to={to} className={cn(EXAM_ROW, FOCUS_RING)}>
        <ExamLogo examKey={row.key} size="md" muted={muted} />
        <ExamRowText name={row.name} beta={row.status === 'beta'} detail={row.topic} />
        <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </Link>
    </li>
  )
}

interface LinkedRow { row: AddExamRow; to: string }

export default function AllExamsList({ target }: { target: 'guide' | 'practice' }) {
  const { syllabi } = useWikiSyllabus()
  const { progress, examVariants, selectedTrack } = useExamProgress()
  const [body, setBody] = useState<GuideBody>(() => addExamBody(loadGuideBody(), selectedTrack))
  const sections = useMemo(() => {
    const linked = (rows: AddExamRow[]): LinkedRow[] => rows.flatMap(row => {
      const to = allExamsLink(row, target)
      return to ? [{ row, to }] : []
    })
    return addExamSections(body, TRACKS, syllabi, progress, examVariants, examRowName)
      .map(s => ({ track: s.track, rows: linked(s.rows), development: linked(s.development) }))
      .filter(s => s.rows.length + s.development.length > 0)
  }, [body, syllabi, progress, examVariants, target])
  // Switching society slides the exams both list (P and FM) to their new places.
  const listRef = useFlipList<HTMLDivElement>(body)
  // An exam on two tracks is two rows: the first keeps the exam's own key, so it is the one that slides.
  const seen = new Set<string>()
  const flipKey = (track: string, examId: string) => {
    if (seen.has(examId)) return `${track}:${examId}`
    seen.add(examId)
    return examId
  }

  return (
    <div className="flex flex-col gap-[18px]" data-testid="all-exams">
      <div role="group" aria-label="Society" className="grid grid-cols-3 gap-1 rounded-3xl border border-border p-1">
        {BODIES.map(b => (
          <button
            key={b}
            type="button"
            aria-pressed={b === body}
            onClick={() => { setBody(b); saveBody(b) }}
            className={cn('h-10 rounded-[20px] text-[15px]', b === body ? 'bg-foreground font-bold text-background' : 'font-semibold', FOCUS_RING)}
          >
            {b}
          </button>
        ))}
      </div>

      <div ref={listRef} className="flex flex-col gap-6">
        {sections.length === 0 && <p className="text-[15px]">No {body} exam has practice questions yet.</p>}
        {sections.map(section => (
          <section key={section.track} aria-label={section.track} className="flex flex-col gap-2">
            {section.rows.length > 0 && (
              <h3 data-flip={`track:${section.track}`} className="text-xl font-bold leading-tight tracking-tight">{section.track}</h3>
            )}
            <ExamCards
              track={section.track}
              items={section.rows}
              seriesOf={({ row }) => row.series}
              development={section.development}
              developmentSeriesOf={({ row }) => row.series}
              developmentRow={({ row, to }) => <ExamLink key={row.examId} row={row} to={to} muted />}
            >
              {({ row, to }) => <ExamLink key={row.examId} row={row} to={to} flip={flipKey(section.track, row.examId)} />}
            </ExamCards>
          </section>
        ))}
      </div>
    </div>
  )
}
