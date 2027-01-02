// The list of questions behind the exam-history graph: every question the
// learner has actually attempted for this concept, newest attempt first. Each
// row is a search result's shape (components/search/QuestionRow.tsx): the
// answer dot, two lines of the question, and a line saying how it went; the
// chevron opens the whole question under it. Clicking a dot on the graph
// filters the list down to the single question that attempt answered.

import { useMemo, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { Question } from '@/lib/parser'
import type { AttemptedQuestionSummary } from '@/lib/learningHistory'
import { AnswerDot } from '@/components/AnswerDot'
import { MarkdownText } from '@/components/MarkdownText'
import { QuestionInfoButton } from '@/components/QuestionInfoButton'
import { ConceptPoints, FullQuestion, ROW_FOCUS, ROW_RULE } from '@/components/search/QuestionRow'
import { ATTEMPT_DOT_LABEL, attemptDot } from '@/lib/oneSearch'
import { questionPreview } from '@/lib/questionPreview'
import { Fold } from '@/components/ui/Fold'
import { cn } from '@/lib/utils'

interface AttemptedQuestionsListProps {
  /** Every question linked to the concept — the pool the attempts resolve against. */
  questions: Question[]
  /** Per-question attempt tallies, already ordered newest attempt first. */
  summaries: AttemptedQuestionSummary[]
  /** Question the graph selection has narrowed the list to, if any. */
  selectedQuestionId: string | null
  onClearSelection: () => void
  /** The concept the list is for: each row says what a right answer gives it. */
  conceptName?: string
}

const PREVIEW_CHARS = 72

/** "2 attempts · 1 right · Nov 1" */
function attemptLine(summary: AttemptedQuestionSummary): string {
  const n = summary.attempt_count
  const attempts = n === 1 ? '1 attempt' : `${n} attempts`
  const right = n === 1 ? (summary.correct_count === 1 ? 'Right' : 'Wrong') : `${summary.correct_count} right`
  const day = summary.lastAttemptAt.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  return [attempts, right, day].join(' · ')
}

function AttemptedRow({ question, summary, concepts }: { question: Question; summary: AttemptedQuestionSummary; concepts?: readonly string[] }) {
  const [expanded, setExpanded] = useState(false)
  const [infoOpen, setInfoOpen] = useState(false)
  const dot = attemptDot(summary)
  const Chevron = expanded ? ChevronUp : ChevronDown
  const preview = questionPreview(question, '', PREVIEW_CHARS) || question.id
  return (
    <li className={ROW_RULE} data-testid="attempted-question">
      <div className="flex items-start gap-0.5">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(v => !v)}
          className={cn('flex min-w-0 flex-1 items-start gap-3 rounded-lg py-3 text-left', ROW_FOCUS)}
        >
          {dot !== 'untried' && (
            <span role="img" aria-label={ATTEMPT_DOT_LABEL[dot]} className="mt-[7px] flex shrink-0">
              <AnswerDot state={dot} decorative />
            </span>
          )}
          <span className="flex min-w-0 flex-1 flex-col">
            <Fold as="span" open={!expanded}>
              <span className="block pb-[3px]">
                <span className="line-clamp-2 text-[16px] leading-[1.45]">
                  <MarkdownText inline>{preview}</MarkdownText>
                </span>
              </span>
            </Fold>
            <span className="flex min-w-0 items-baseline gap-2 text-[14px] tabular-nums">
              <span className="min-w-0 truncate">{attemptLine(summary)}</span>
              {concepts && <ConceptPoints question={question} concepts={concepts} />}
            </span>
          </span>
          <span className="mt-1 flex h-9 w-8 shrink-0 items-center justify-center" aria-hidden="true">
            <Chevron className="h-5 w-5" strokeWidth={2.2} />
          </span>
        </button>
        <QuestionInfoButton
          question={question}
          open={infoOpen}
          onOpenChange={setInfoOpen}
          className="mt-1 shrink-0 px-2 text-foreground sm:px-2"
        />
      </div>
      <Fold open={expanded}><FullQuestion question={question} /></Fold>
    </li>
  )
}

export function AttemptedQuestionsList({
  questions,
  summaries,
  selectedQuestionId,
  onClearSelection,
  conceptName,
}: AttemptedQuestionsListProps) {
  const concepts = useMemo(() => (conceptName ? [conceptName] : undefined), [conceptName])
  const questionById = useMemo(
    () => new Map(questions.map(q => [q.id, q])),
    [questions],
  )

  // A response can outlive its question (a question renamed or dropped from the
  // bank), so rows are only built for attempts we can still resolve.
  const rows = useMemo(
    () =>
      summaries
        .map(summary => ({ summary, question: questionById.get(summary.questionId) }))
        .filter((row): row is { summary: AttemptedQuestionSummary; question: Question } => !!row.question),
    [summaries, questionById],
  )

  if (rows.length === 0) return null

  const visibleRows = selectedQuestionId
    ? rows.filter(r => r.summary.questionId === selectedQuestionId)
    : rows

  return (
    <section className="space-y-1">
      <div className="flex min-h-11 items-center gap-2">
        <h3 className="text-[17px] font-bold">
          {selectedQuestionId
            ? `${visibleRows.length} of ${rows.length} questions`
            : rows.length === 1 ? '1 question' : `${rows.length} questions`}
        </h3>
        {selectedQuestionId && (
          <button
            type="button"
            onClick={onClearSelection}
            className={cn('ml-auto inline-flex h-10 items-center rounded-full border-[1.5px] border-foreground px-4 text-[14px] font-bold transition-colors hover:bg-foreground/10', ROW_FOCUS)}
          >
            Show all
          </button>
        )}
      </div>

      {visibleRows.length === 0 ? (
        <p className="py-2 text-[15px]">
          That attempt's question is no longer in the question bank.
        </p>
      ) : (
        <ul>
          {visibleRows.map(({ question, summary }) => (
            <AttemptedRow key={question.id} question={question} summary={summary} concepts={concepts} />
          ))}
        </ul>
      )}
    </section>
  )
}
