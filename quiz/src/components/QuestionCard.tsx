import { useState, useEffect, useRef, useMemo } from 'react'
import { AnswerOption, AnswerList } from '@/components/AnswerOption'
import { ExplanationPanel } from '@/components/ExplanationPanel'
import { TopicBadge } from '@/components/TopicBadge'
import { SolutionCalculator } from '@/components/SolutionCalculator'
import { MarkdownText, MARKDOWN_LIST_CLASS, READING_MD_CLASS } from '@/components/MarkdownText'
import { SelfGradeButtons } from '@/components/SelfGradeButtons'
import { GradeSuggestion } from '@/components/GradeSuggestion'
import { SampleAnswerCards, ExaminerReportCard } from '@/components/AnswerReference'
import { Button } from '@/components/ui/button'
import { InsertCellButton } from '@/components/quiz/InsertCellButton'
import { insertAtCaret, partWantsSheet } from '@/lib/questionSheetPart'
import { SpreadsheetPartButton } from '@/components/quiz/SpreadsheetButton'
import { cn } from '@/lib/utils'
import { ANSWER_TEXT } from '@/lib/answerState'
import { AnswerRow, ConceptRows, FoldedQuestion, Solution } from '@/components/session/AnswerFeedback'
import { anyBlankFilled, blankKeys, blanksMarked, isAnswerCorrect, keyedAnswerIsRight, matchesMarked, normalizeAnswerText, readBlanks, readMatches, selectionKey, toggleSelection, estimateEssayScore } from '@/lib/parser'
import { FillInStem } from '@/components/quiz/FillInStem'
import { MatchingItems } from '@/components/quiz/MatchingItems'
import { useAnswerChecks } from '@/hooks/useAnswerChecks'
import { RUBRIC } from '@/lib/checklistKeys'
import { checklistKey, useChecklistStore, usePartTicks } from '@/stores/checklistStore'
import type { Question, Part, SelfGrade } from '@/lib/parser'
import { noAnswerText } from '@/lib/writtenAnswer'

export type { SelfGrade }

// A part's question reads at the size of the question's own stem — the
// reading class a size up, so a part is the thing the eye lands on.
const PART_STEM_CLASS = cn(READING_MD_CLASS, 'text-[17px] sm:text-lg')

// The question's own stem: 18px at 1.5, on the page.
const STEM_CLASS = `text-[17px] sm:text-lg leading-normal [&_p]:my-3.5 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_table]:text-sm [&_th]:text-left [&_td]:pr-4 [&_table]:border-collapse [&_td]:border [&_td]:border-border [&_th]:border [&_th]:border-border [&_th]:px-2 [&_td]:px-2 [&_th]:py-1 [&_td]:py-1 ${MARKDOWN_LIST_CLASS}`

const PART_HEADING = 'text-sm font-bold text-foreground'

/** "Part b · 1 point": a part's label and what it is worth. */
function PartLabel({ part }: { part: Part }) {
  return (
    <span className={PART_HEADING}>
      Part {part.label}
      {part.points > 0 && <> · {part.points} {part.points === 1 ? 'point' : 'points'}</>}
    </span>
  )
}

interface QuestionCardProps {
  question: Question
  selectedAnswer: string | null
  onAnswer: (key: string) => void
  showExplanation: boolean
  isLocked?: boolean   // true once the answer is confirmed and cannot be changed
  showMeta?: boolean   // show exam/topic/difficulty badges; false during live quiz
  /**
   * The session's feedback layout (docs/redesign-spec.md §5.2): once the answer
   * is shown, the question folds to one line and the reader's answer and the
   * right one are two rows over the solution. Without it the question stays
   * open with the explanation panel under it.
   */
  feedback?: boolean
  /** Open one of the question's concepts in the reader; `links` are its `wiki_link` tags. */
  onOpenConcept?: (links: string[], index: number) => void
  essaySelfGrades?: Record<string, SelfGrade>  // keyed by part label (for essay self-grading)
  onEssaySelfGrade?: (partLabel: string, grade: SelfGrade) => void
  // Manual grade override for free-entry (top-level) and multi-part free-entry parts
  selfGrade?: SelfGrade  // for free-entry questions
  onSelfGrade?: (grade: SelfGrade) => void
  partManualGrades?: Record<string, SelfGrade>  // keyed by part.label for multi-part
  onPartManualGrade?: (partLabel: string, grade: SelfGrade) => void
  /**
   * Concept names to underline wherever the question's text writes them, so
   * a tap opens the concept (lib/conceptMentions.ts). The quiz handles the tap.
   */
  conceptNames?: readonly string[]
  /**
   * The exam is sat with a spreadsheet (data/examSpreadsheets.ts): a part that
   * asks for numbers gets a **Use spreadsheet** button beside its label.
   */
  spreadsheet?: boolean
  /** The reader hasn't Pro: the button opens the Pro popup instead of the sheet. */
  spreadsheetLocked?: boolean
}

// ── Free-entry input ────────────────────────────────────────────────────────

interface FreeEntryInputProps {
  answer: string
  isLocked: boolean
  correctAnswer: string
  showExplanation: boolean
  onSubmit: (value: string) => void
  autoSubmit?: boolean
  selfGrade?: SelfGrade
  onSelfGrade?: (grade: SelfGrade) => void
  /** The question whose spreadsheet's selected cell this box can take (Insert). */
  sheetQuestionId?: string
  /** The stem and explanation the answer belongs to, for the numeric check's suggested grade. */
  checkSource?: { stem: string; explanation: string }
  /** Once the answer is shown, draw it and the right one as two rows in place of the box. */
  rows?: boolean
  /** What the answer is worth, for the grade buttons. */
  points?: number
}

function FreeEntryInput({ answer, isLocked, correctAnswer, showExplanation, onSubmit, autoSubmit = false, selfGrade, onSelfGrade, sheetQuestionId, checkSource, rows = false, points }: FreeEntryInputProps) {
  const [text, setText] = useState(answer)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setText(answer)
  }, [answer])

  const isAnswered = isLocked && answer !== ''
  const autoIsRight = isAnswered && normalizeAnswerText(answer) === normalizeAnswerText(correctAnswer)
  // If user has manually graded, use that; otherwise use auto-grade
  const isRight = selfGrade !== undefined ? selfGrade === 'correct' : autoIsRight
  // A key the exact match can't read ("Approximately \$17,735 (thousands)"):
  // the figures, compared, suggest the grade the reader then gives.
  const checks = useAnswerChecks(isAnswered && !autoIsRight && !!checkSource)
  const check = useMemo(
    () => (checks && isAnswered && !autoIsRight && checkSource
      ? checks.checkNumericAnswer(answer, { ...checkSource, answer: correctAnswer })
      : null),
    [checks, isAnswered, autoIsRight, checkSource, answer, correctAnswer],
  )
  // Not red while the figures say it matches and the reader hasn't graded it.
  const looksWrong = !isRight && !(selfGrade === undefined && check?.verdict === 'match')

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value
    setText(val)
    if (autoSubmit) onSubmit(val)
  }

  function insertCell(value: string) {
    const el = inputRef.current
    const { text: next, caret } = insertAtCaret(text, el?.selectionStart ?? text.length, el?.selectionEnd ?? text.length, value)
    setText(next)
    if (autoSubmit) onSubmit(next)
    requestAnimationFrame(() => {
      el?.focus()
      el?.setSelectionRange(caret, caret)
    })
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !autoSubmit && text.trim()) {
      onSubmit(text.trim())
    }
  }

  const asRows = rows && showExplanation && isAnswered
  return (
    <div className="space-y-3">
      {asRows ? (
        <div className="flex flex-col gap-2">
          <p role="status" className="sr-only">{isRight ? 'Correct' : selfGrade === 'partial' ? 'Partial' : looksWrong ? 'Incorrect' : 'Check your answer'}</p>
          <AnswerRow
            state={isRight || !looksWrong ? 'correct' : selfGrade === 'partial' ? 'partial' : 'incorrect'}
            solid={autoIsRight}
            yours
          >
            {answer}
          </AnswerRow>
          {!autoIsRight && (
            <AnswerRow state="correct" solid>
              <MarkdownText inline className="[&_p]:my-0">{correctAnswer}</MarkdownText>
            </AnswerRow>
          )}
        </div>
      ) : (
      <div className="flex gap-2 items-center">
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={isLocked}
          placeholder="Enter your answer…"
          className={[
            'min-h-[54px] min-w-0 flex-1 rounded-[14px] border-[1.5px] border-border bg-ground px-4 py-2 text-[17px]',
            'focus:outline-none focus:border-foreground',
            isLocked ? 'cursor-not-allowed' : '',
            showExplanation && isAnswered && isRight ? 'border-answer-correct' : '',
            showExplanation && isAnswered && looksWrong ? 'border-answer-incorrect' : '',
          ].join(' ')}
        />
        {!isLocked && !autoSubmit && (
          <Button
            variant="edge"
            disabled={!text.trim()}
            onClick={() => text.trim() && onSubmit(text.trim())}
          >
            Submit
          </Button>
        )}
      </div>
      )}
      {!isLocked && sheetQuestionId && <InsertCellButton questionId={sheetQuestionId} onInsert={insertCell} />}

      {showExplanation && isAnswered && (
        <div className="space-y-3 text-base">
          {!autoIsRight && !asRows && (
            <p>
              Correct answer: <span className="font-semibold">{correctAnswer}</span>
            </p>
          )}
          {!autoIsRight && onSelfGrade && (
            <SelfGradeButtons
              value={selfGrade ?? null}
              onChange={onSelfGrade}
              prompt={null}
              points={points}
              suggested={check?.suggestion}
              hint={check && checks && <GradeSuggestion {...checks.numericCheckMessage(check)} from="figure" />}
            />
          )}
          {!autoIsRight && !onSelfGrade && selfGrade && (
            <p className={cn('text-sm font-semibold', ANSWER_TEXT[selfGrade === 'correct' ? 'correct' : selfGrade === 'partial' ? 'partial' : 'incorrect'])}>
              {selfGrade === 'correct' ? 'Marked Full' : selfGrade === 'partial' ? 'Marked Partial' : 'Marked None'}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

// ── Single part of a multi-part question ────────────────────────────────────

/**
 * What stands where a solution would, for a question published without one:
 * the sentence its file carries ("No answer yet. The CIA published this paper
 * without solutions."), said once however many parts there are.
 */
export function NoAnswerYet({ question }: { question: Pick<Question, 'parts'> }) {
  return (
    <p className="border-t border-border pt-5 text-base leading-normal" data-testid="no-answer-yet">
      {noAnswerText(question)}
    </p>
  )
}

interface PartCardProps {
  part: Part
  partAnswer: string
  isLocked: boolean
  showExplanation: boolean
  onPartAnswer: (label: string, value: string) => void
  selfGrade?: SelfGrade
  onSelfGrade?: (grade: SelfGrade) => void
  /** The question's one part — asked about as the question, not "this part". */
  isOnlyPart?: boolean
  conceptNames?: readonly string[]
  /** The question this part belongs to — whose spreadsheet's selected cell Insert drops in. */
  questionId: string
  /** The part asks for numbers and the exam is sat with a spreadsheet. */
  wantsSheet?: boolean
  /** Its Use spreadsheet button opens the Pro popup. */
  sheetLocked?: boolean
  /** The question's own stem: a question with no lettered parts asks its question there, not in the part. */
  questionStem?: string
  /** The question has no answer yet: nothing to show under the reader's own, and nothing to grade against. */
  noSolution?: boolean
}

function PartCard({ part, partAnswer, isLocked, showExplanation, onPartAnswer, selfGrade: externalSelfGrade, onSelfGrade, isOnlyPart = false, conceptNames, questionId, wantsSheet = false, sheetLocked = false, questionStem = '', noSolution = false }: PartCardProps) {
  // What the answer checks read: the part, asking its question in the
  // question's stem when it has none of its own.
  const asked = useMemo(() => (part.stem ? part : { ...part, stem: questionStem }), [part, questionStem])
  const checks = useAnswerChecks(isLocked && part.answer === '' && !noSolution)
  const checklist = useMemo(
    () => (checks && part.answer === '' ? checks.partChecklist(asked) : null),
    [checks, part.answer, asked],
  )
  const ticksKey = checklistKey(questionId, part.label)
  const ticks = usePartTicks(ticksKey)
  const toggleTick = useChecklistStore(state => state.toggle)
  const clearTicks = useChecklistStore(state => state.clear)
  // A part open for answering again starts with no ticks.
  useEffect(() => {
    if (!isLocked) clearTicks(ticksKey)
  }, [isLocked, ticksKey, clearTicks])
  const isEssay = part.answer === ''
  const isAnswered = isLocked && (isEssay || partAnswer !== '')
  const autoIsRight = !isEssay && isAnswered && keyedAnswerIsRight(part.type, part.answer, partAnswer)

  const [internalSelfGrade, setInternalSelfGrade] = useState<SelfGrade | null>(null)
  const responseRef = useRef<HTMLTextAreaElement>(null)

  function insertCell(value: string) {
    const el = responseRef.current
    const { text, caret } = insertAtCaret(partAnswer, el?.selectionStart ?? partAnswer.length, el?.selectionEnd ?? partAnswer.length, value)
    onPartAnswer(part.label, text)
    requestAnimationFrame(() => {
      el?.focus()
      el?.setSelectionRange(caret, caret)
    })
  }
  const effectiveSelfGrade = externalSelfGrade ?? internalSelfGrade

  // For free-entry parts, if user manually graded, use that for display
  const isRight = (!isEssay && part.type === 'free-entry' && effectiveSelfGrade !== null)
    ? effectiveSelfGrade === 'correct'
    : autoIsRight

  function handleSelfGradeClick(grade: SelfGrade) {
    setInternalSelfGrade(grade)
    onSelfGrade?.(grade)
  }

  // ── Essay part ─────────────────────────────────────────────────────────────
  if (isEssay) {
    // A calculation part is checked on its final figure, an essay against its
    // checklist; the keyword count is left for a part with neither.
    const check = isLocked && checks ? checks.checkNumericAnswer(partAnswer, asked) : null
    const ticked = checklist && checks ? checks.checklistSuggestion(checklist, ticks) : null
    const keywordScore =
      isLocked && checks && partAnswer.trim() && !check && !checklist
        ? estimateEssayScore(partAnswer, part.explanation ?? '')
        : null
    const reveal = showExplanation && !noSolution
    const grading = isLocked && reveal

    // No surface of its own: the question sits on the page, and a hairline
    // above each part is all that sets it off from the one before
    // (docs/redesign-spec.md §5.2, canvas `Written`).
    return (
      <div className="border-t border-border pt-5 space-y-5">
        <div className="space-y-2.5">
          <div className="flex min-h-8 items-center justify-between gap-2">
            <PartLabel part={part} />
            {!isLocked && wantsSheet && <SpreadsheetPartButton locked={sheetLocked} />}
          </div>
          {/* While it is graded the part folds to one line, so the reader's
              answer and the sample answer lead rather than the question. */}
          {part.stem && (grading ? (
            <FoldedQuestion question={{ stem: part.stem }} openLabel="The part" muted>
              <MarkdownText className={cn(PART_STEM_CLASS, 'font-semibold')} conceptNames={conceptNames}>{part.stem}</MarkdownText>
            </FoldedQuestion>
          ) : (
            <MarkdownText className={cn(PART_STEM_CLASS, 'font-semibold')} conceptNames={conceptNames}>{part.stem}</MarkdownText>
          ))}
        </div>

        {!isLocked ? (
          <div className="space-y-2">
          <textarea
            ref={responseRef}
            value={partAnswer}
            onChange={e => onPartAnswer(part.label, e.target.value)}
            placeholder="Write your response here…"
            aria-label={isOnlyPart ? 'Your answer' : `Your answer to part ${part.label}`}
            rows={5}
            className="w-full resize-y rounded-[14px] border-[1.5px] border-border bg-ground px-4 py-3.5 text-base leading-normal focus:border-foreground focus:outline-none"
          />
          <InsertCellButton questionId={questionId} onInsert={insertCell} />
          </div>
        ) : (
          <>
            <section aria-label="Your answer" className="space-y-2">
              <h4 className={PART_HEADING}>Your answer</h4>
              <p className="whitespace-pre-wrap rounded-[14px] border border-border px-4 py-3.5 text-base leading-normal">
                {partAnswer.trim() ? partAnswer : 'No answer written'}
              </p>
            </section>

            {keywordScore !== null && keywordScore.total > 0 && (
              <p className="text-sm">
                Keyword match: <span className="font-semibold tabular-nums">{keywordScore.matched}/{keywordScore.total} ({keywordScore.pct}%)</span>
              </p>
            )}

            {/* The reference first, then the grade: a reader marks themselves
                against the sample answer, so they read it before being asked. */}
            {reveal && part.explanation && (
              <SampleAnswerCards
                markdown={part.explanation}
                checklist={checklist ? { list: checklist, ticks, onToggle: (sample, point) => toggleTick(ticksKey, sample, point) } : undefined}
              />
            )}
            {reveal && part.examiner_report && (
              <ExaminerReportCard
                markdown={part.examiner_report}
                rubric={checklist?.rubric ? { list: checklist.rubric, ticked: ticks[RUBRIC] ?? [], onToggle: point => toggleTick(ticksKey, RUBRIC, point) } : undefined}
              />
            )}

            {reveal && (
              <SelfGradeButtons
                value={effectiveSelfGrade}
                onChange={handleSelfGradeClick}
                prompt={null}
                label={isOnlyPart ? 'Grade your answer' : `Grade your answer to part ${part.label}`}
                points={part.points}
                suggested={check?.suggestion ?? ticked?.suggestion}
                hint={checks && (check
                  ? <GradeSuggestion {...checks.numericCheckMessage(check)} from="figure" />
                  : ticked && checklist && <GradeSuggestion {...checks.checklistMessage(ticked, checklist)} from="checklist" />)}
              />
            )}
          </>
        )}
      </div>
    )
  }

  // ── Graded part (MC or free-entry) ─────────────────────────────────────────
  return (
    <div className="border-t border-border pt-5 space-y-3">
      <div className="flex min-h-8 items-center justify-between gap-2">
        <PartLabel part={part} />
        {!isLocked && wantsSheet && <SpreadsheetPartButton locked={sheetLocked} />}
        {showExplanation && isAnswered && (
          <span className={cn('text-sm font-bold', ANSWER_TEXT[isRight ? 'correct' : effectiveSelfGrade === 'partial' ? 'partial' : 'incorrect'])}>
            {isRight ? 'Correct' : effectiveSelfGrade === 'partial' ? 'Partial' : 'Incorrect'}
          </span>
        )}
      </div>

      {part.type === 'fill-in' ? (
        <FillInStem
          stem={part.stem}
          answerKey={part.answer}
          value={partAnswer || null}
          onChange={val => !isLocked && onPartAnswer(part.label, val)}
          isLocked={isLocked}
          reveal={showExplanation && isAnswered}
          className={PART_STEM_CLASS}
          conceptNames={conceptNames}
        />
      ) : part.stem && <MarkdownText className={cn(PART_STEM_CLASS, 'font-semibold')} conceptNames={conceptNames}>{part.stem}</MarkdownText>}

      {part.type === 'fill-in' ? null : part.type === 'matching' ? (
        <MatchingItems
          items={part.items ?? []}
          options={part.options}
          answerKey={part.answer}
          value={partAnswer || null}
          onChange={val => !isLocked && onPartAnswer(part.label, val)}
          isLocked={isLocked}
          reveal={showExplanation && isAnswered}
          conceptNames={conceptNames}
        />
      ) : part.type === 'multiple-choice' ? (
        <AnswerList>
          {part.options.map(option => (
            <AnswerOption
              key={option.key}
              optionKey={option.key}
              text={option.text}
              isSelected={partAnswer === option.key}
              isCorrect={part.answer === option.key}
              isDisabled={isLocked}
              revealAnswer={showExplanation && isAnswered}
              onClick={key => !isLocked && onPartAnswer(part.label, key)}
            />
          ))}
        </AnswerList>
      ) : part.type === 'multiple-select' ? (
        <AnswerList role="group" aria-label="Options: select all that apply">
          {part.options.map(option => (
            <AnswerOption
              key={option.key}
              multiple
              optionKey={option.key}
              text={option.text}
              isSelected={selectionKey(partAnswer).includes(option.key)}
              isCorrect={part.answer.includes(option.key)}
              isDisabled={isLocked}
              revealAnswer={showExplanation && isAnswered}
              onClick={key => !isLocked && onPartAnswer(part.label, toggleSelection(partAnswer, key))}
            />
          ))}
        </AnswerList>
      ) : (
        <FreeEntryInput
          answer={partAnswer}
          isLocked={isLocked}
          correctAnswer={part.answer}
          showExplanation={showExplanation && isAnswered}
          onSubmit={val => onPartAnswer(part.label, val)}
          autoSubmit={true}
          selfGrade={effectiveSelfGrade ?? undefined}
          onSelfGrade={onSelfGrade ? handleSelfGradeClick : undefined}
          sheetQuestionId={questionId}
          checkSource={asked}
          rows
          points={part.points}
        />
      )}

      {showExplanation && isAnswered && (part.type === 'multiple-choice' || part.type === 'multiple-select') && !autoIsRight && part.answer && (
        <p className="text-base">
          {part.type === 'multiple-select' ? 'Correct answers' : 'Correct answer'}: <span className="font-semibold">{letterList(part.answer)}</span>
        </p>
      )}
      {showExplanation && isAnswered && part.explanation && <Solution markdown={part.explanation} />}
      {showExplanation && isAnswered && part.examiner_report && (
        <ExaminerReportCard markdown={part.examiner_report} />
      )}
    </div>
  )
}

/** A key's letters as words: "A", "A and C", "A, C and E". */
function letterList(key: string): string {
  const letters = [...key]
  return letters.length < 2 ? key : `${letters.slice(0, -1).join(', ')} and ${letters[letters.length - 1]}`
}

// ── Main QuestionCard ────────────────────────────────────────────────────────

export function QuestionCard({
  question,
  selectedAnswer,
  onAnswer,
  showExplanation,
  isLocked = false,
  showMeta = false,
  feedback = false,
  onOpenConcept,
  essaySelfGrades,
  onEssaySelfGrade,
  selfGrade,
  onSelfGrade,
  partManualGrades,
  onPartManualGrade,
  conceptNames,
  spreadsheet = false,
  spreadsheetLocked = false,
}: QuestionCardProps) {
  // Per-part answer state for multi-part questions
  const [partAnswers, setPartAnswers] = useState<Record<string, string>>({})

  // Sync part answers from selectedAnswer (JSON) when question changes
  useEffect(() => {
    if (question.type === 'multi-part') {
      if (selectedAnswer) {
        try {
          setPartAnswers(JSON.parse(selectedAnswer) as Record<string, string>)
        } catch {
          setPartAnswers({})
        }
      } else {
        setPartAnswers({})
      }
    }
  }, [question.id, question.type]) // eslint-disable-line react-hooks/exhaustive-deps

  function handlePartAnswer(label: string, value: string) {
    const updated = { ...partAnswers, [label]: value }
    setPartAnswers(updated)
    onAnswer(JSON.stringify(updated))
  }

  const meta = showMeta && (
    <div className="flex flex-wrap gap-2 mb-3">
      <TopicBadge label={question.exam} variant="topic" />
      <TopicBadge label={question.topic} variant="tag" />
      <TopicBadge label={question.difficulty} variant="difficulty" />
      {question.originally_exam && (
        <TopicBadge label={`Formerly ${question.originally_exam}`} variant="tag" />
      )}
      {question.off_syllabus && (
        <TopicBadge label="Not on a current syllabus" variant="tag" />
      )}
      {question.no_solution && <TopicBadge label="No answer yet" variant="tag" />}
    </div>
  )
  const stem = question.stem && (
    <MarkdownText conceptNames={conceptNames} className={STEM_CLASS}>
      {question.stem}
    </MarkdownText>
  )
  // What follows the answer rows in the feedback layout: the solution, the
  // examiner's report folded, and the concepts to read.
  const lesson = (
    <>
      <Solution markdown={question.explanation} />
      <SolutionCalculator question={question} />
      {question.examiner_report && <ExaminerReportCard markdown={question.examiner_report} />}
      {onOpenConcept && <ConceptRows links={question.wiki_link} onOpen={onOpenConcept} />}
    </>
  )

  // ── fill in the blank ────────────────────────────────────────────────────
  // A box in the text where each `{{n}}` sits; Check marks every blank or
  // nothing (docs/question-formats.md §3.2).
  if (question.type === 'fill-in') {
    const reveal = isLocked && showExplanation
    const correct = selectedAnswer !== null && isAnswerCorrect(question, selectedAnswer)
    const text = (
      <FillInStem
        stem={question.stem}
        answerKey={question.answer}
        value={selectedAnswer}
        onChange={onAnswer}
        isLocked={isLocked}
        reveal={showExplanation}
        className={STEM_CLASS}
        conceptNames={conceptNames}
      />
    )

    if (feedback && reveal) {
      // Folded, a row for each blank: what was typed, and the answer under a wrong one.
      const keys = blankKeys(question.answer)
      const typed = readBlanks(selectedAnswer)
      const marks = blanksMarked(question.answer, selectedAnswer)
      return (
        <div className="w-full space-y-[26px]">
          <div className="space-y-3.5">
            <p role="status" className="sr-only">{correct ? 'Correct' : anyBlankFilled(selectedAnswer) ? 'Incorrect' : 'Unanswered'}</p>
            <FoldedQuestion
              question={question}
              folded={(
                <div className="flex flex-col gap-2">
                  {keys.map((key, i) => (
                    marks[i] ? (
                      <AnswerRow key={i} state="correct" solid yours letter={String(i + 1)}>{typed[i]}</AnswerRow>
                    ) : (
                      <div key={i} className="flex flex-col gap-2">
                        {(typed[i] ?? '').trim() !== '' && (
                          <AnswerRow state="incorrect" solid={false} yours letter={String(i + 1)}>{typed[i]}</AnswerRow>
                        )}
                        <AnswerRow state="correct" solid letter={String(i + 1)}>{key}</AnswerRow>
                      </div>
                    )
                  ))}
                </div>
              )}
            >
              <div>{meta}{text}</div>
            </FoldedQuestion>
          </div>
          {lesson}
        </div>
      )
    }

    return (
      <div className="w-full">
        <div className="pb-6">
          {meta}
          {text}
        </div>

        {reveal && selectedAnswer !== null && (
          <ExplanationPanel
            explanation={question.explanation}
            wikiLinks={question.wiki_link}
            verification={question.verification}
            questionId={question.id}
            isCorrect={correct}
            examinerReport={question.examiner_report}
          />
        )}
      </div>
    )
  }

  // ── matching ─────────────────────────────────────────────────────────────
  // Each item picks one lettered match; Check marks every item or nothing
  // (docs/question-formats.md §3.3).
  if (question.type === 'matching') {
    const items = question.items ?? []
    const correct = selectedAnswer !== null && isAnswerCorrect(question, selectedAnswer)
    const grid = (
      <MatchingItems
        items={items}
        options={question.options}
        answerKey={question.answer}
        value={selectedAnswer}
        onChange={onAnswer}
        isLocked={isLocked}
        reveal={showExplanation}
        conceptNames={conceptNames}
      />
    )

    if (feedback && isLocked && showExplanation) {
      // Folded, a row for each item: the match picked, and the right one under a wrong one.
      const picked = readMatches(selectedAnswer)
      const keyed = readMatches(question.answer)
      const marks = matchesMarked(question.answer, selectedAnswer)
      const matchText = (letter: string) => {
        const option = question.options.find(o => o.key === letter)
        return <MarkdownText inline className="[&_p]:my-0">{`${letter}. ${option?.text ?? ''}`}</MarkdownText>
      }
      return (
        <div className="w-full space-y-[26px]">
          <div className="space-y-3.5">
            <p role="status" className="sr-only">{correct ? 'Correct' : Object.keys(picked).length > 0 ? 'Incorrect' : 'Unanswered'}</p>
            <FoldedQuestion
              question={question}
              folded={(
                <div className="flex flex-col gap-2">
                  {items.map((_, i) => {
                    const n = i + 1
                    return marks[i] ? (
                      <AnswerRow key={n} state="correct" solid yours letter={String(n)}>{matchText(picked[n])}</AnswerRow>
                    ) : (
                      <div key={n} className="flex flex-col gap-2">
                        {picked[n] && <AnswerRow state="incorrect" solid={false} yours letter={String(n)}>{matchText(picked[n])}</AnswerRow>}
                        <AnswerRow state="correct" solid letter={String(n)}>{matchText(keyed[n])}</AnswerRow>
                      </div>
                    )
                  })}
                </div>
              )}
            >
              <div className="space-y-6">
                <div>{meta}{stem}</div>
                {grid}
              </div>
            </FoldedQuestion>
          </div>
          {lesson}
        </div>
      )
    }

    return (
      <div className="w-full">
        <div className="pb-6">
          {meta}
          {stem}
        </div>
        <div className="space-y-3">
          {grid}
          {isLocked && showExplanation && selectedAnswer !== null && (
            <ExplanationPanel
              explanation={question.explanation}
              wikiLinks={question.wiki_link}
              verification={question.verification}
              questionId={question.id}
              isCorrect={correct}
              examinerReport={question.examiner_report}
            />
          )}
        </div>
      </div>
    )
  }

  // ── multiple-select ──────────────────────────────────────────────────────
  // The options as checkboxes: a tap ticks or unticks one, and Check marks the
  // set all or nothing (docs/question-formats.md §3.1).
  if (question.type === 'multiple-select') {
    const ticked = selectionKey(selectedAnswer)
    const options = (
      <AnswerList data-tour="answer-options" role="group" aria-label="Options: select all that apply">
        {question.options.map((option, idx) => (
          <AnswerOption
            key={option.key}
            multiple
            optionKey={option.key}
            text={option.text}
            isSelected={ticked.includes(option.key)}
            isCorrect={question.answer.includes(option.key)}
            isDisabled={isLocked}
            revealAnswer={showExplanation}
            onClick={key => onAnswer(toggleSelection(selectedAnswer, key))}
            keyHint={String(idx + 1)}
          />
        ))}
      </AnswerList>
    )
    const correct = selectedAnswer !== null && isAnswerCorrect(question, selectedAnswer)

    if (feedback && showExplanation) {
      // Folded, a row for each option that was ticked or should have been.
      const shown = question.options.filter(o => ticked.includes(o.key) || question.answer.includes(o.key))
      return (
        <div className="w-full space-y-[26px]">
          <div className="space-y-3.5">
            <p role="status" className="sr-only">{correct ? 'Correct' : ticked ? 'Incorrect' : 'Unanswered'}</p>
            <FoldedQuestion
              question={question}
              folded={(
                <div className="flex flex-col gap-2">
                  {shown.map(o => {
                    const mine = ticked.includes(o.key)
                    const right = question.answer.includes(o.key)
                    return (
                      <AnswerRow key={o.key} state={right ? 'correct' : 'incorrect'} solid={right} yours={mine} letter={o.key}>
                        <MarkdownText inline className="[&_p]:my-0">{o.text}</MarkdownText>
                      </AnswerRow>
                    )
                  })}
                </div>
              )}
            >
              <div className="space-y-6">
                <div>{meta}{stem}</div>
                {options}
              </div>
            </FoldedQuestion>
          </div>
          {lesson}
        </div>
      )
    }

    return (
      <div className="w-full">
        <div className="pb-6">
          {meta}
          {stem}
        </div>

        <div className="space-y-3">
          {options}

          {showExplanation && selectedAnswer !== null && (
            <ExplanationPanel
              explanation={question.explanation}
              wikiLinks={question.wiki_link}
              verification={question.verification}
              questionId={question.id}
              isCorrect={correct}
              examinerReport={question.examiner_report}
            />
          )}
        </div>
      </div>
    )
  }

  // ── multiple-choice ──────────────────────────────────────────────────────
  if (question.type === 'multiple-choice') {
    const options = (
      <AnswerList data-tour="answer-options">
        {question.options.map((option, idx) => (
          <AnswerOption
            key={option.key}
            optionKey={option.key}
            text={option.text}
            isSelected={selectedAnswer === option.key}
            isCorrect={question.answer === option.key}
            isDisabled={isLocked}
            revealAnswer={showExplanation}
            onClick={onAnswer}
            keyHint={String(idx + 1)}
          />
        ))}
      </AnswerList>
    )

    if (feedback && showExplanation) {
      const mine = question.options.find(o => o.key === selectedAnswer)
      const right = question.options.find(o => o.key === question.answer)
      const correct = !!mine && mine.key === question.answer
      return (
        <div className="w-full space-y-[26px]">
          <div className="space-y-3.5">
            <p role="status" className="sr-only">{correct ? 'Correct' : mine ? 'Incorrect' : 'Unanswered'}</p>
            <FoldedQuestion
              question={question}
              // Opened, the options mark the reader's answer and the right one
              // themselves, so the two rows below are drawn only while folded.
              folded={(
                <div className="flex flex-col gap-2">
                  {mine && !correct && (
                    <AnswerRow state="incorrect" solid={false} yours>
                      <MarkdownText inline className="[&_p]:my-0">{mine.text}</MarkdownText>
                    </AnswerRow>
                  )}
                  {right && (
                    <AnswerRow state="correct" solid yours={correct}>
                      <MarkdownText inline className="[&_p]:my-0">{right.text}</MarkdownText>
                    </AnswerRow>
                  )}
                </div>
              )}
            >
              <div className="space-y-6">
                <div>{meta}{stem}</div>
                {options}
              </div>
            </FoldedQuestion>
          </div>
          {lesson}
        </div>
      )
    }

    return (
      <div className="w-full">
        <div className="pb-6">
          {meta}
          {stem}
        </div>

        <div className="space-y-3">
          {options}

          {showExplanation && selectedAnswer !== null && (
            <ExplanationPanel
              explanation={question.explanation}
              wikiLinks={question.wiki_link}
              verification={question.verification}
              questionId={question.id}
              isCorrect={selectedAnswer === question.answer}
              examinerReport={question.examiner_report}
            />
          )}
        </div>
      </div>
    )
  }

  // ── free-entry ───────────────────────────────────────────────────────────
  if (question.type === 'free-entry') {
    const answered = isLocked && selectedAnswer !== null
    const autoCorrect = answered && isAnswerCorrect(question, selectedAnswer!)
    const correct = selfGrade !== undefined ? selfGrade === 'correct' : autoCorrect
    const input = (
      <FreeEntryInput
        // A free-entry answer that was typed but never submitted lives only
        // in the input's own state, where no prop change would clear it —
        // so tie the input's identity to the question.
        key={question.id}
        answer={selectedAnswer ?? ''}
        isLocked={isLocked}
        correctAnswer={question.answer}
        showExplanation={showExplanation}
        onSubmit={onAnswer}
        selfGrade={selfGrade}
        onSelfGrade={onSelfGrade}
        sheetQuestionId={question.id}
        checkSource={question}
        rows={feedback}
        points={question.points}
      />
    )

    if (feedback && showExplanation && answered) {
      return (
        <div className="w-full space-y-[26px]">
          <div className="space-y-3.5">
            <FoldedQuestion question={question}>
              <div>{meta}{stem}</div>
            </FoldedQuestion>
            {input}
          </div>
          {lesson}
        </div>
      )
    }

    return (
      <div className="w-full">
        <div className="pb-6">
          {meta}
          {stem}
        </div>

        <div className="space-y-3">
          {input}

          {showExplanation && answered && (
            <ExplanationPanel
              explanation={question.explanation}
              wikiLinks={question.wiki_link}
              verification={question.verification}
              questionId={question.id}
              isCorrect={correct}
              examinerReport={question.examiner_report}
            />
          )}
        </div>
      </div>
    )
  }

  // ── multi-part ───────────────────────────────────────────────────────────
  const parts = question.parts ?? []
  // Once the parts are graded, the question folds to one line: the answers
  // and sample answers are what the reader is reading now.
  const foldStem = isLocked && showExplanation && !question.no_solution && !!question.stem.trim()

  return (
    <div className="w-full">
      <div className="pb-6">
        {foldStem ? (
          <FoldedQuestion question={{ stem: question.stem }} muted>
            <div>{meta}{stem}</div>
          </FoldedQuestion>
        ) : (
          <>
            {meta}
            {stem}
          </>
        )}
      </div>

      <div className="space-y-6">
        {parts.map(part => (
          <PartCard
            // Part labels repeat across questions ("a", "b", …), so keying on
            // the label alone would hand the next question's part A the
            // previous one's self-grade and typed answer.
            key={`${question.id}__${part.label}`}
            part={part}
            questionStem={question.stem}
            partAnswer={isLocked && selectedAnswer
              ? (() => { try { return (JSON.parse(selectedAnswer) as Record<string, string>)[part.label] ?? '' } catch { return '' } })()
              : (partAnswers[part.label] ?? '')
            }
            isLocked={isLocked}
            showExplanation={showExplanation}
            onPartAnswer={handlePartAnswer}
            selfGrade={
              part.answer === ''
                ? essaySelfGrades?.[part.label]
                : partManualGrades?.[part.label]
            }
            onSelfGrade={
              part.answer === ''
                ? (onEssaySelfGrade ? (grade) => onEssaySelfGrade(part.label, grade) : undefined)
                : (onPartManualGrade ? (grade) => onPartManualGrade(part.label, grade) : undefined)
            }
            isOnlyPart={parts.length === 1}
            conceptNames={conceptNames}
            questionId={question.id}
            wantsSheet={spreadsheet && part.type === 'free-entry' && partWantsSheet(part.stem, question.stem)}
            sheetLocked={spreadsheetLocked}
            noSolution={question.no_solution}
          />
        ))}
        {isLocked && question.no_solution && <NoAnswerYet question={question} />}
        {feedback && showExplanation && onOpenConcept && (
          <ConceptRows links={question.wiki_link} onOpen={onOpenConcept} />
        )}
      </div>
    </div>
  )
}
