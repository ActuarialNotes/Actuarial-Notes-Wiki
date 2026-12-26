// What a search of Practice's questions found:
// questions only, the Exam filter starting on the exam the page shows, each
// with a box to pick it, ending in the button that starts a quiz on them.
// The matching, filters and draw are the one search's (lib/oneSearch.ts).

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play } from 'lucide-react'
import { QuestionFilterBar } from '@/components/QuestionFilterBar'
import { PracticeCount, QuestionRow, ROW_FOCUS, ShowAnswersSwitch } from '@/components/search/QuestionRow'
import { ShowMore } from '@/components/ShowMore'
import { Button } from '@/components/ui/button'
import { usePagedList } from '@/hooks/usePagedList'
import { useQuestionAttempts } from '@/hooks/useQuestionAttempts'
import { useQuizBuilderSettings } from '@/hooks/useQuizBuilderSettings'
import {
  PRACTICE_LIMIT,
  attemptDot,
  drawIds,
  drawable,
  matchQuestions,
  pickedIds,
  practiceCount,
  runSearch,
} from '@/lib/oneSearch'
import type { Question } from '@/lib/parser'
import { QUESTION_FACETS, emptyFacets, toggleFacet, type FacetSelection, type QuestionFacet } from '@/lib/questionFilters'
import { quizLaunchUrl, storeSelectedIds } from '@/lib/quizBuilder'
import { practiseQuery, practisedSet } from '@/lib/masteryCredit'
import { cn } from '@/lib/utils'
import { useFlipList } from '@/hooks/useFlipList'

const FACETS_SHOWN: readonly QuestionFacet[] = ['exam', 'difficulty', 'type', 'source', 'sitting', 'attempt']

/** The filters as they were left , or the exam the page shows. */
function startingFacets(exam: string, stored: Record<string, string[]> | undefined): FacetSelection {
  if (stored) {
    let facets = emptyFacets()
    for (const facet of QUESTION_FACETS) {
      for (const value of stored[facet] ?? []) facets = toggleFacet(facets, facet, value)
    }
    return facets
  }
  return exam ? toggleFacet(emptyFacets(), 'exam', exam) : emptyFacets()
}

export default function PracticeSearchPanel({ query: typed, exam, questions, initialFacets, onFacets, facetsShown = FACETS_SHOWN, practise = true, onStart }: {
  query: string
  exam: string
  questions: Question[]
  /** The filters this history entry was left with, when it is come back to. */
  initialFacets?: Record<string, string[]>
  /** Told each change of the filters, so they can be kept for the way back. */
  onFacets?: (facets: Record<string, string[]>) => void
  /** The filters drawn, when not the usual ones (a concept's practice adds Concepts). */
  facetsShown?: readonly QuestionFacet[]
  /**
   * Whether the concepts filtered on are being practised, each taking a full
   * point (a concept's Practice), or only narrow the list (an objective's).
   */
  practise?: boolean
  /** Told when a quiz is started, before the page changes (an overlay closes). */
  onStart?: () => void
}) {
  const navigate = useNavigate()
  const quizSettings = useQuizBuilderSettings('quiz')
  const { byQuestionId: attempts, tracked } = useQuestionAttempts()
  // The Attempts filter reads the history; a signed-out reader has none.
  const attemptLookup = tracked ? attempts : undefined
  // The field is drawn at once; the results follow when the browser has a moment.
  const query = useDeferredValue(typed)

  // The Exam filter opens on the exam the page shows; the reader can widen it.
  const [facets, setFacets] = useState<FacetSelection>(() => startingFacets(exam, initialFacets))
  const facetKey = facetsShown.map(f => [...facets[f]].sort().join(',')).join('|')
  useEffect(() => {
    onFacets?.(Object.fromEntries(QUESTION_FACETS.map(f => [f, [...facets[f]]])))
    // `facetKey` is the filters' content.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [facetKey, onFacets])

  // Filtered on concepts (a concept's Practice), each row says what a right
  // answer gives them, as the quiz started here counts it.
  const pointConcepts = useMemo(() => (practise ? [...facets.concept] : []), [practise, facets.concept])
  const practised = useMemo(() => practisedSet(pointConcepts), [pointConcepts])

  const pool = useMemo(() => matchQuestions(questions, query), [questions, query])
  // The questions that stay through a change of query or filter slide to their new places.
  const flipRef = useFlipList<HTMLUListElement>(`${query}|${facetKey}`)
  const results = useMemo(
    () => runSearch({
      query,
      index: [],
      questions,
      syllabi: [],
      focus: exam ? { examId: '', bank: exam, resourceLabel: '' } : null,
      facets,
      matched: pool,
      attempts: attemptLookup,
    }).questions,
    [query, questions, exam, facets, pool, attemptLookup],
  )
  const paged = usePagedList(results, `practice-search:${query}:${facetKey}`)

  // New results start at their top.
  const listRef = useRef<HTMLDivElement>(null)
  useEffect(() => { listRef.current?.scrollTo(0, 0) }, [query, facetKey])

  const [picked, setPicked] = useState<ReadonlySet<string>>(() => new Set())
  // Reading the list with its answers, without sitting a quiz.
  const [showAnswers, setShowAnswers] = useState(false)
  const [chosenCount, setChosenCount] = useState<number | null>(null)
  const pickedList = useMemo(() => pickedIds(results, picked), [results, picked])
  const found = drawable(results).length
  const count = practiceCount(chosenCount, found)
  const togglePick = useCallback((id: string) => {
    setPicked(prev => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })
  }, [])

  function startPractice(ids: readonly string[]) {
    if (ids.length === 0) return
    storeSelectedIds(ids)
    onStart?.()
    // The picked ids wait in storage, so the address alone doesn't say which
    // questions it is. A launch of its own (`run`) keeps it from resuming a
    // quiz in progress at the same address (lib/quizResume.ts) — the one a
    // reader left to open this concept, say.
    const url = quizLaunchUrl(
      { kind: 'plan', count: ids.length },
      {
        mode: 'quiz',
        reveal: quizSettings.reveal,
        links: quizSettings.conceptLinks ? '1' : '0',
        timed: quizSettings.timed,
      },
    )
    // The concepts filtered on are the ones being practised: each takes a full
    // point from every question tagged with it (lib/masteryCredit.ts).
    navigate(`${url}${practiseQuery(pointConcepts)}&run=${Date.now().toString(36)}`)
  }

  return (
    <>
      <div className="flex shrink-0 flex-col px-4 pb-1 pt-3">
        <QuestionFilterBar
          pool={pool}
          selection={facets}
          onToggle={(facet, value) => setFacets(prev => toggleFacet(prev, facet, value))}
          facets={facetsShown}
          attempts={attemptLookup}
        />
        {found > 0 && <ShowAnswersSwitch on={showAnswers} onToggle={() => setShowAnswers(v => !v)} />}
      </div>

      <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4">
        {questions.length === 0 ? (
          <p className="py-6 text-[16px]" aria-live="polite">Loading the questions…</p>
        ) : found === 0 ? (
          <p className="py-6 text-[16px]">
            {query.trim() ? `No questions match “${query.trim()}” with these filters.` : 'No questions match these filters.'}
          </p>
        ) : (
          <>
            <ul ref={flipRef} className="flex flex-col">
              {paged.shown.map(r => (
                <QuestionRow
                  key={r.question.id}
                  result={r}
                  query={query}
                  dot={tracked ? attemptDot(attempts.get(r.question.id)) : null}
                  picked={picked.has(r.question.id)}
                  onTogglePick={togglePick}
                  pointConcepts={pointConcepts}
                  practised={practised}
                  showAnswers={showAnswers}
                />
              ))}
            </ul>
            <ShowMore auto nextSize={paged.nextSize} remaining={paged.remaining} noun="questions" onShowMore={paged.showMore} />
          </>
        )}
      </div>

      {found > 0 && (
        <div className="flex shrink-0 items-center gap-2.5 border-t border-border p-3" data-testid="practice-search-start">
          {pickedList.length > 0 ? (
            <>
              <button
                type="button"
                data-sound="untickAll"
                onClick={() => setPicked(new Set())}
                className={cn('h-[58px] shrink-0 rounded-full border-[1.5px] border-foreground px-5 text-base font-bold transition-colors hover:bg-foreground/10', ROW_FOCUS)}
              >
                Clear
              </button>
              <Button size="main" data-sound="cardsBanded" onClick={() => startPractice(pickedList)} className="min-w-0 flex-1 rounded-full">
                <Play className="h-[18px] w-[18px] shrink-0 fill-current" aria-hidden="true" />
                <span className="truncate">Practice {pickedList.length} picked</span>
              </Button>
            </>
          ) : (
            <>
              {found > 1 && (
                <PracticeCount count={count} most={Math.min(found, PRACTICE_LIMIT)} onChange={setChosenCount} />
              )}
              <Button size="main" data-sound={count < found ? 'diceDraw' : 'begin'} onClick={() => startPractice(drawIds(results, count))} className="min-w-0 flex-1 rounded-full">
                <Play className="h-[18px] w-[18px] shrink-0 fill-current" aria-hidden="true" />
                <span className="truncate">
                  {found === 1
                    ? 'Practice this question'
                    : count === found ? `Practice all ${count}` : `Practice ${count}`}
                </span>
              </Button>
            </>
          )}
        </div>
      )}
    </>
  )
}
