import { useEffect, useId, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Loader2, X } from 'lucide-react'
import type { Question } from '@/lib/parser'
import { loadQuestions } from '@/lib/parsedQuestions'
import { questionConcepts, questionRoute } from '@/lib/seoQuestions'
import { bankLabelFor } from '@/lib/examIds'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { QuestionPractice } from '@/pages/wiki/WikiQuestion'

/**
 * One practice question in a popup over the page it was opened from (the
 * knowledge graph), answered in place exactly as on its own page
 * (`QuestionPractice`). Its page is a link at the top, for a new tab.
 */
export default function QuestionOverlay({ id, title, onClose }: { id: string; title: string; onClose: () => void }) {
  const titleId = useId()
  const { syllabi } = useWikiSyllabus()
  const [questions, setQuestions] = useState<Question[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    loadQuestions({ ids: [id] })
      .then(all => { if (!cancelled) setQuestions(all) })
      .catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true }
  }, [id])

  const question = useMemo(() => questions?.find(q => q.id === id), [questions, id])
  const concepts = useMemo(() => (question ? questionConcepts(question) : []), [question])
  const examPage = useMemo(
    () => (question ? syllabi.find(s => bankLabelFor(s) === question.exam) : undefined),
    [question, syllabi],
  )
  const missing = failed || (questions !== null && !question)

  return (
    <Popup onClose={onClose} labelledBy={titleId} aboveReader className="sm:max-w-2xl">
      <div className="flex flex-col gap-4" data-testid="question-overlay">
        <div className="flex items-start gap-2">
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <PopupTitle id={titleId}>{title}</PopupTitle>
          <Link
            to={questionRoute(id)}
            className="inline-flex items-center gap-1 self-start text-sm font-semibold underline underline-offset-4"
          >
            Open as a page <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
          <button type="button" aria-label="Close" onClick={onClose} className="-mr-2.5 -mt-1.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/[0.06]">
            <X className="h-5 w-5" />
          </button>
        </div>
        {!questions && !failed && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading question…
          </div>
        )}
        {missing && <p className="text-sm text-muted-foreground">There's no question {id}.</p>}
        {question && (
          <QuestionPractice key={question.id} question={question} concepts={concepts} examPage={examPage} inPopup />
        )}
      </div>
    </Popup>
  )
}
