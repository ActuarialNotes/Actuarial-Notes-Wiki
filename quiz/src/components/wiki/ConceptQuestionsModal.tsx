import { useEffect, useMemo, useRef, useState } from 'react'
import { ClosesForConcept } from '@/hooks/useConceptPopup'
import { useNavigate } from 'react-router-dom'
import { Loader2, Play, X } from 'lucide-react'
import type { Question } from '@/lib/parser'
import { hrefToEntryRef } from '@/lib/wikiRoutes'
import { QuestionSearchRow } from '@/components/QuestionSearchRow'
import { QuestionFilterBar } from '@/components/QuestionFilterBar'
import {
  emptyFacets,
  hasFacetFilters,
  matchesFacets,
  toggleFacet,
  type FacetSelection,
} from '@/lib/questionFilters'
import { useQuestionAttempts } from '@/hooks/useQuestionAttempts'
import { tallyAttempts } from '@/lib/questionAttempts'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { dialogOpenOver } from '@/lib/layeredDialog'
import { useDragToClose } from '@/hooks/useDragToClose'
import { SheetHandle } from '@/components/ui/SheetHandle'
import { PopupTitle } from '@/components/ui/Popup'
import { TickBox } from '@/components/ui/TickBox'
import { Button } from '@/components/ui/button'
import { loadQuestions } from '@/lib/parsedQuestions'

// Matches a raw wiki_link value against a concept name. Handles two formats:
//   "Concepts/Fund+Accumulation"  (hrefToEntryRef resolves the name directly)
//   "/probability/combinatorics"  (slug path — last segment, hyphens → spaces)
function linkMatchesConcept(link: string, conceptName: string): boolean {
  const lower = conceptName.toLowerCase()
  const ref = hrefToEntryRef(link)
  if (ref?.name.toLowerCase() === lower) return true
  const lastSegment = link.split('/').filter(Boolean).pop()
  return !!lastSegment && lastSegment.replace(/-/g, ' ').toLowerCase() === lower
}

interface ConceptQuestionsModalProps {
  conceptName: string
  /** The bank label the Exam filter starts on (`useConceptPractice`). */
  exam?: string | null
  onClose: () => void
  /** Called (in addition to onClose) when the user actually starts a quiz from here —
   *  lets callers that nest this modal inside another dialog
   *  dismiss that outer dialog too, instead of leaving it stuck open behind the quiz. */
  onQuizStart?: () => void
}

export function ConceptQuestionsModal({ conceptName, exam, onClose, onQuizStart }: ConceptQuestionsModalProps) {
  const { byQuestionId: attemptsByQuestionId, tracked: attemptsTracked } = useQuestionAttempts()
  // The Attempts filter reads the history; a signed-out reader has none.
  const attemptLookup = attemptsTracked ? attemptsByQuestionId : undefined
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [facets, setFacets] = useState<FacetSelection>(() => (exam ? toggleFacet(emptyFacets(), 'exam', exam) : emptyFacets()))

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    loadQuestions({ concept: conceptName })
      .then(all => {
        if (cancelled) return
        const filtered = all.filter(q =>
          q.wiki_link.some(link => linkMatchesConcept(link, conceptName))
        )
        setQuestions(filtered)
        // Nothing starts picked — the reader chooses what to quiz on.
        setSelectedIds(new Set())
      })
      .catch(() => {
        if (cancelled) return
        setError("Couldn't load the questions. Check your connection and try again.")
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [conceptName])

  const dialogRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  // Below `sm` the sheet is resized by its handle, and pulled down to close it.
  useDragToClose(panelRef, onClose, { backdrop: backdropRef })
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      // A question's Info dialog, open over this one, takes its own Escape.
      if (e.key === 'Escape' && !dialogOpenOver(dialogRef.current)) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const navigate = useNavigate()

  const visibleQuestions = useMemo(
    () => questions.filter(q => matchesFacets(q, facets, undefined, attemptLookup)),
    [questions, facets, attemptLookup],
  )

  const filteredOutQuestions = useMemo(() => {
    if (!hasFacetFilters(facets)) return []
    const visibleIds = new Set(visibleQuestions.map(q => q.id))
    return questions.filter(q => !visibleIds.has(q.id))
  }, [questions, visibleQuestions, facets])

  // Roll-up of the visible set, so the header answers "how much of this concept
  // have I actually done?" without reading every row.
  const attemptTotals = useMemo(
    () => tallyAttempts(visibleQuestions.map(q => attemptsByQuestionId.get(q.id))),
    [visibleQuestions, attemptsByQuestionId],
  )

  const allSelected = visibleQuestions.length > 0 && visibleQuestions.every(q => selectedIds.has(q.id))
  const someSelected = visibleQuestions.some(q => selectedIds.has(q.id)) && !allSelected

  const toggleSelectAll = () => {
    if (allSelected || someSelected) {
      setSelectedIds(prev => {
        const next = new Set(prev)
        visibleQuestions.forEach(q => next.delete(q.id))
        return next
      })
    } else {
      setSelectedIds(prev => new Set([...prev, ...visibleQuestions.map(q => q.id)]))
    }
  }

  const toggleQuestion = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectedQuestions = useMemo(
    () => questions.filter(q => selectedIds.has(q.id)),
    [questions, selectedIds],
  )

  // Quizzing is never gated: a right answer on a New concept is what levels it
  // to Level 1 and collects its card (docs/flashcard-collection.md).
  function handleStartQuiz() {
    if (selectedQuestions.length === 0) return
    try {
      sessionStorage.setItem('actuarial_selected_ids', JSON.stringify(selectedQuestions.map(q => q.id)))
    } catch { /* ignore */ }
    onQuizStart?.()
    onClose()
    navigate('/quiz?selection=stored')
  }

  return (
    <ClosesForConcept.Provider value={onClose}>
    <OverlayPortal>
    {/* The redesign's popup (style guide §13.5), drawn here rather than with
        `Popup` because a question's Info dialog opens over it and must keep
        its own Escape (`dialogOpenOver`), which Popup's key trap would take. */}
    <div
      ref={dialogRef}
      // z-[130]: openable from the concept popup, a flashcard and the collect
      // dialog (z-[120]) alike, so it sits above every host that can open it.
      className="fixed inset-0 z-[130] flex items-end justify-center sm:items-center sm:p-4 paper-scrim"
      data-overlay-sound="sheet"
    >
      <div ref={backdropRef} className="absolute inset-0 bg-ground/70" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Questions for ${conceptName}`}
        className="relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[22px] border border-b-0 border-border bg-ground text-foreground sm:max-w-2xl sm:rounded-[22px] sm:border-b"
      >
        <SheetHandle className="sm:hidden" />
        {/* Header */}
        <div className="flex items-center gap-3 px-5 pb-2 shrink-0 sm:pt-5">
          <PopupTitle className="min-w-0 flex-1 truncate">{conceptName}</PopupTitle>
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5"
            title="Close"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-3 space-y-3 min-h-0">
          {loading && (
            <div className="flex items-center gap-2 text-[15px] py-4 justify-center">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading questions…
            </div>
          )}
          {error && (
            <div className="rounded-[18px] border border-destructive px-4 py-3 text-[15px] text-destructive">
              {error}
            </div>
          )}
          {!loading && !error && questions.length === 0 && (
            <div className="text-center py-8 text-[15px]">
              No questions found for this concept.
            </div>
          )}
          {!loading && questions.length > 0 && (
            <>
              {/* Filter controls — the row every question list carries. The
                  concept itself is left out of Concepts: every question here
                  is tagged with it. */}
              <QuestionFilterBar
                pool={questions}
                selection={facets}
                onToggle={(facet, value) => setFacets(prev => toggleFacet(prev, facet, value))}
                omitConcept={conceptName}
                attempts={attemptLookup}
              />

              {/* Toolbar: select-all + count */}
              <div className="flex items-center gap-3 py-1">
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <div
                    role="checkbox"
                    aria-checked={allSelected ? true : someSelected ? 'mixed' : false}
                    tabIndex={0}
                    onClick={toggleSelectAll}
                    onKeyDown={e => { if (e.key === ' ' || e.key === 'Enter') toggleSelectAll() }}
                    className="cursor-pointer rounded-[7px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <TickBox state={allSelected ? 'all' : someSelected ? 'some' : 'none'} />
                  </div>
                  <span className="text-[15px] tabular-nums">
                    {visibleQuestions.filter(q => selectedIds.has(q.id)).length} / {visibleQuestions.length} selected
                    {(() => {
                      const hiddenSelected = filteredOutQuestions.filter(q => selectedIds.has(q.id)).length
                      return hiddenSelected > 0
                        ? <span className="ml-1">(+{hiddenSelected} filtered)</span>
                        : null
                    })()}
                  </span>
                </label>
                {attemptTotals.attempted > 0 && (
                  <span className="ml-auto text-[13px] tabular-nums shrink-0">
                    {attemptTotals.attempted}/{attemptTotals.total} attempted ·{' '}
                    <span className="text-green-600 dark:text-green-400">{attemptTotals.correct} correct</span>
                    {attemptTotals.incorrect > 0 && (
                      <>
                        {' · '}
                        <span className="text-red-600 dark:text-red-400">{attemptTotals.incorrect} incorrect</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              {visibleQuestions.length === 0 && (
                <div className="text-center py-6 text-[15px]">
                  No questions match the selected filters.
                </div>
              )}
              {visibleQuestions.map(q => (
                <QuestionSearchRow
                  key={q.id}
                  question={q}
                  query=""
                  selected={selectedIds.has(q.id)}
                  onToggleSelect={toggleQuestion}
                  attemptSummary={attemptsByQuestionId.get(q.id)}
                  attemptsTracked={attemptsTracked}
                />
              ))}
              {filteredOutQuestions.length > 0 && (
                <div className="opacity-30 pointer-events-none select-none space-y-3 pt-1">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-[13px] shrink-0">
                      {filteredOutQuestions.length} filtered out
                    </span>
                  </div>
                  {filteredOutQuestions.map(q => (
                    <QuestionSearchRow
                      key={q.id}
                      question={q}
                      query=""
                      selected={false}
                      onToggleSelect={() => {}}
                      attemptSummary={attemptsByQuestionId.get(q.id)}
                      attemptsTracked={attemptsTracked}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Floating Start Quiz button. */}
        {!loading && questions.length > 0 && (
          <div className="shrink-0 border-t border-border px-5 pb-7 pt-3 sm:pb-5">
            <Button
              size="main"
              data-sound="begin"
              onClick={handleStartQuiz}
              disabled={selectedIds.size === 0}
              className="w-full"
            >
              <Play className="h-5 w-5" />
              Start Quiz ({selectedQuestions.length})
            </Button>
          </div>
        )}
      </div>
    </div>
    </OverlayPortal>
    </ClosesForConcept.Provider>
  )
}
