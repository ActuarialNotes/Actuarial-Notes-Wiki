import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { MarkdownText } from '@/components/MarkdownText'
import { SelfGradeButtons } from '@/components/SelfGradeButtons'
import { GradeSuggestion } from '@/components/GradeSuggestion'
import { stemPreview } from '@/lib/questionPreview'
import { useAnswerChecks } from '@/hooks/useAnswerChecks'
import { checklistKey, useChecklistStore } from '@/stores/checklistStore'
import type { Part, SelfGrade } from '@/lib/parser'

interface GradePartsDialogProps {
  /** The written parts left ungraded when the reader pressed Next. */
  parts: Part[]
  /** Grades given so far, by part label — including any given in here. */
  grades: Record<string, SelfGrade | undefined>
  onGrade: (partLabel: string, grade: SelfGrade) => void
  /** What the reader wrote for each part, by label — for the numeric check's suggested grade. */
  responses?: Record<string, string>
  /** The question: its id finds each part's checklist ticks, its stem stands in for a part with none. */
  questionId: string
  questionStem: string
  /** The question has this one part, so it is "your answer", not "Part A". */
  isOnlyPart: boolean
  /** What moving on means here: "Next Question", "Finish Quiz", … */
  continueLabel: string
  /** Move on — every part graded, or the grading skipped. */
  onContinue: () => void
  /** Stay on the question, to read the sample answer again. */
  onCancel: () => void
}

function pointsLabel(points: number): string {
  return `${points} pt${points !== 1 ? 's' : ''}`
}

/**
 * Asked when the reader leaves a question with written parts still ungraded:
 * the grade buttons for each, right here, so marking yourself doesn't mean
 * closing a dialog and scrolling back to find them. Moving on is held until
 * every part has a grade; "Skip grading" moves on without, and Esc or the
 * backdrop goes back to the answers.
 */
export function GradePartsDialog({
  parts,
  grades,
  onGrade,
  responses = {},
  questionId,
  questionStem,
  isOnlyPart,
  continueLabel,
  onContinue,
  onCancel,
}: GradePartsDialogProps) {
  const allTicks = useChecklistStore(state => state.ticks)
  const checks = useAnswerChecks(true)

  const remaining = parts.filter(p => grades[p.label] === undefined).length
  const title = parts.length > 1
    ? 'Grade your answers'
    : isOnlyPart ? 'Grade your answer' : `Grade Part ${parts[0]?.label.toUpperCase()}`

  return (
    <Popup onClose={onCancel} labelledBy="grade-parts-title" layer="z-50" className="sm:max-w-lg">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <PopupTitle id="grade-parts-title">{title}</PopupTitle>
          <p className="text-[15px]">Mark yourself against the sample answer before moving on.</p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Back to the answer"
          className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>

      <ul className="space-y-5">
        {parts.map(part => {
          const name = isOnlyPart ? 'Your answer' : `Part ${part.label.toUpperCase()}`
          const preview = part.stem ? stemPreview(part.stem, 140) : ''
          const asked = part.stem ? part : { ...part, stem: questionStem }
          const check = checks?.checkNumericAnswer(responses[part.label] ?? '', asked) ?? null
          const checklist = checks && !check ? checks.partChecklist(asked) : null
          const ticked = checks && checklist ? checks.checklistSuggestion(checklist, allTicks[checklistKey(questionId, part.label)] ?? {}) : null
          return (
            <li key={part.label} className="space-y-2.5">
              <div className="space-y-0.5">
                <p className="text-[17px] font-semibold">
                  {name}
                  {part.points > 0 && (
                    <span className="ml-1.5 text-[15px] font-normal">{pointsLabel(part.points)}</span>
                  )}
                </p>
                {preview && !isOnlyPart && (
                  <MarkdownText inline className="line-clamp-2 text-[15px]">
                    {preview}
                  </MarkdownText>
                )}
              </div>
              <SelfGradeButtons
                value={grades[part.label] ?? null}
                onChange={grade => onGrade(part.label, grade)}
                prompt={null}
                label={isOnlyPart ? 'Grade for your answer' : `Grade for ${name}`}
                suggested={check?.suggestion ?? ticked?.suggestion}
                hint={checks && (check
                  ? <GradeSuggestion {...checks.numericCheckMessage(check)} from="figure" />
                  : ticked && checklist && <GradeSuggestion {...checks.checklistMessage(ticked, checklist)} from="checklist" />)}
              />
            </li>
          )
        })}
      </ul>

      <div className="flex flex-col gap-2.5">
        <Button size="main" className="w-full" onClick={onContinue} disabled={remaining > 0}>
          {continueLabel}
        </Button>
        <Button variant="edge" size="lg" className="w-full text-[17px]" onClick={onContinue}>
          Skip grading
        </Button>
      </div>
    </Popup>
  )
}
