// Questions to practise, over the page the reader is on
// (stores/practiceOverlay.ts): a search field, the filters starting on the
// exam and concepts the Practice button was for, a box on each question to pick it, and the button
// that starts a quiz on the picked ones or on so many drawn at random. The
// list is Practice's search panel (PracticeSearchPanel).

import { useCallback, useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import PracticeSearchPanel from '@/components/practice/PracticeSearchPanel'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { handleResultKeys } from '@/components/search/resultKeys'
import { useScopedQuestions } from '@/hooks/useAllQuestions'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { conceptLabel, type QuestionFacet } from '@/lib/questionFilters'
import type { PracticeTarget } from '@/stores/practiceOverlay'

const FACETS: readonly QuestionFacet[] = ['concept', 'difficulty', 'type', 'source', 'exam', 'sitting', 'attempt']
/** A past paper's questions are one exam's and one sitting's, so those filters have nothing to choose. */
const PAPER_FACETS: readonly QuestionFacet[] = ['concept', 'difficulty', 'type', 'attempt']

export default function PracticeOverlay({ target, onClose }: { target: PracticeTarget; onClose: () => void }) {
  const { questionIds, exam } = target
  const starting = useMemo(() => new Set(target.concepts.map(conceptLabel)), [target.concepts])
  // It opens on the banks the button was for: a paper's, an exam's, or those of
  // the exams that test a concept. Every bank is several megabytes, so the rest
  // come only once the reader's filters look past that: one concept's first
  // from the other exams that test it.
  const [widened, setWidened] = useState<'concept' | 'all' | null>(null)
  const near = useScopedQuestions(
    questionIds ? { ids: questionIds } : exam ? { exam } : { concept: target.concepts[0] },
  )
  const whole = useScopedQuestions(widened === 'concept' ? { concept: target.concepts[0] } : widened)
  const { questions, error } = whole.questions.length > 0 ? whole : near
  const onFacets = useCallback((facets: Record<string, string[]>) => {
    if (questionIds) return
    const pastExam = !exam || facets.exam.length !== 1 || facets.exam[0] !== exam
    const pastConcepts = facets.concept.length === 0 || facets.concept.some(c => !starting.has(c))
    if (!pastExam) return
    if (pastConcepts || starting.size !== 1) setWidened('all')
    else if (exam) setWidened(was => was ?? 'concept')
  }, [questionIds, exam, starting])
  const listed = useMemo(() => {
    if (!questionIds) return questions
    const byId = new Map(questions.map(q => [q.id, q]))
    return questionIds.flatMap(id => byId.get(id) ?? [])
  }, [questions, questionIds])
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const [facets] = useState(() => ({
    concept: [...new Set(target.concepts.map(conceptLabel))],
    exam: target.exam ? [target.exam] : [],
  }))

  return (
    <Popup
      onClose={onClose}
      labelledBy="practice-overlay-title"
      full
      className="gap-0 overflow-hidden !px-0 !pb-0 sm:h-[85dvh] sm:max-w-xl sm:!p-0"
    >
      <div data-testid="practice-overlay" className="flex min-h-0 flex-1 flex-col pb-[env(safe-area-inset-bottom)] sm:pb-0" onKeyDown={e => handleResultKeys(e, inputRef.current)}>
        <div className="flex shrink-0 items-center gap-2 px-5 pt-1 sm:pt-5">
          <PopupTitle id="practice-overlay-title" className="min-w-0 flex-1 truncate">
            {questionIds ? `${target.title} questions` : `Practice ${target.title}`}
          </PopupTitle>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
        <label className="mx-5 mt-3 flex h-12 shrink-0 items-center gap-3 rounded-full border border-border bg-ground px-4 text-base transition-colors focus-within:border-foreground hover:border-foreground">
          <Search className="h-[18px] w-[18px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            aria-label="Search questions"
            placeholder="Search questions"
            value={query}
            onChange={e => setQuery(e.target.value)}
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
            className="h-full w-0 min-w-0 flex-1 bg-transparent text-[16px] text-foreground outline-none placeholder:text-foreground [&::-webkit-search-cancel-button]:hidden"
          />
        </label>
        {error ? (
          <p className="px-5 py-6 text-[16px]">{error}</p>
        ) : (
          <PracticeSearchPanel
            query={query}
            exam=""
            practise={target.practise}
            questions={listed}
            initialFacets={facets}
            onFacets={onFacets}
            facetsShown={questionIds ? PAPER_FACETS : FACETS}
            onStart={() => {
              // Started from over a quiz, the address stays /quiz, so neither
              // this nor the reader under it is closed by the page change.
              onClose()
              useConceptPopup.getState().close()
            }}
          />
        )}
      </div>
    </Popup>
  )
}
