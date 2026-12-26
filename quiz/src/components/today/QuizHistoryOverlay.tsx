// Quiz history as an overlay on Today (docs/quiz-history.md), the way
// Analytics opens: the list with its filters, and a quiz's results opened in
// place over it, with the way back to the list. A sheet like Analytics:
// the handle on a phone (drag to resize, pull down to close) and the same
// title row and close button. Lazy: it carries the history
// page's body and the results screen.

import { useId, useState, type CSSProperties } from 'react'
import { Popup } from '@/components/ui/Popup'
import { CloseButton } from './SyllabusPanel'
import { QuizHistoryBody } from '@/pages/QuizHistory'
import { PastQuizResults } from '@/pages/QuizHistoryResult'
import { DEFAULT_FILTERS, type HistoryFilters } from '@/lib/quizHistory'

export function QuizHistoryOverlay({ entryId, onClose, accent }: {
  /** Open on this quiz's results (a recent row on Today); its back arrow leads to the list. */
  entryId?: string | null
  onClose: () => void
  /** The exam's `examAccentStyle`: the popup portals out of Today's scope. */
  accent?: CSSProperties
}) {
  const titleId = useId()
  const [filters, setFilters] = useState<HistoryFilters>(DEFAULT_FILTERS)
  const [open, setOpen] = useState<string | null>(entryId ?? null)

  return (
    <Popup onClose={onClose} labelledBy={titleId} aboveReader className="sm:max-w-[960px]">
      <div className="contents" style={accent} data-testid="quiz-history-overlay">
        {open ? (
          <>
            <h2 id={titleId} className="sr-only">Quiz results</h2>
            <PastQuizResults
              key={open}
              id={open}
              onLeave={() => setOpen(null)}
            />
          </>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <h2 id={titleId} className="min-w-0 flex-1 text-xl font-bold">Quiz history</h2>
              <CloseButton onClose={onClose} />
            </div>
            <div className="-mt-5 flex flex-col pb-2" data-testid="quiz-history">
              <QuizHistoryBody
                filters={filters}
                onFilters={setFilters}
                pageKey={`today-quiz-history:${filters.kind}:${filters.span}:${filters.allExams}`}
                onOpen={setOpen}
              />
            </div>
          </>
        )}
      </div>
    </Popup>
  )
}

