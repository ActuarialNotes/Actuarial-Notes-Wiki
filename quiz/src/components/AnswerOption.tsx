import { useRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { MarkdownText } from '@/components/MarkdownText'
import { ANSWER_SOLID } from '@/lib/answerState'

interface AnswerOptionProps {
  optionKey: string    // "A", "B", "C", "D"
  text: string
  isSelected: boolean
  isCorrect: boolean
  isDisabled: boolean  // true after answer is confirmed
  revealAnswer: boolean
  onClick: (key: string) => void
  keyHint?: string     // keyboard shortcut hint, e.g. "1"
  /**
   * One of several the reader may tick (a multiple-selection question): drawn
   * with a checkbox, and marked per row once revealed — a ticked right option
   * filled green, a ticked wrong one outlined red and struck, a right one left
   * unticked outlined green and labelled Missed (docs/question-formats.md §3.1).
   */
  multiple?: boolean
}

export function AnswerOption({
  optionKey,
  text,
  isSelected,
  isCorrect,
  isDisabled,
  revealAnswer,
  onClick,
  keyHint,
  multiple = false,
}: AnswerOptionProps) {
  // Prevent accidental selection when the user is scrolling over an option.
  // We track movement either way: if the pointer/touch moves more than 8px
  // between pointerdown and click, we treat it as a scroll gesture and ignore it.
  // Sideways counts too, since a formula wider than the row scrolls inside it.
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const scrolling = useRef(false)

  // The options are outlined rows (docs/redesign-spec.md §5.1): a 1.5px edge
  // in the line colour, the letter at the left. The picked row is filled with
  // the text colour. Once the answer is revealed the right row is filled green
  // and the reader's wrong one is outlined red and struck through
  // (lib/answerState.ts); nothing else on a screen takes those colours.
  const baseClasses =
    'w-full text-left px-4 py-3 min-h-[54px] text-[17px] sm:text-lg transition-colors flex items-center gap-3.5 rounded-[14px] border-[1.5px]'

  // A multiple selection fills only the right options the reader ticked: a
  // right one they left is outlined instead, so the two read apart.
  const revealedRight = isDisabled && revealAnswer && isCorrect && (!multiple || isSelected)
  const revealedMissed = multiple && isDisabled && revealAnswer && isCorrect && !isSelected
  const revealedWrong = isDisabled && revealAnswer && isSelected && !isCorrect
  // Chosen and not (yet) marked: before Check, or locked in with the answers
  // held back for the end.
  const picked = isSelected && !(isDisabled && revealAnswer)

  const stateClasses = cn({
    'border-foreground bg-foreground font-semibold text-ground': picked,
    'border-border hover:border-foreground cursor-pointer': !isDisabled && !isSelected,
    [`border-transparent font-bold ${ANSWER_SOLID.correct}`]: revealedRight,
    'border-answer-incorrect': revealedWrong,
    'border-answer-correct': revealedMissed,
    'border-border': isDisabled && !picked && !revealedRight && !revealedWrong && !revealedMissed,
    'cursor-pointer': !isDisabled,
    'cursor-default': isDisabled,
  })

  const letterClasses = 'w-[26px] shrink-0 text-[15px] font-bold'

  function handlePointerDown(e: React.PointerEvent) {
    touchStart.current = { x: e.clientX, y: e.clientY }
    scrolling.current = false
  }

  function handlePointerMove(e: React.PointerEvent) {
    const start = touchStart.current
    if (start && Math.max(Math.abs(e.clientX - start.x), Math.abs(e.clientY - start.y)) > 8) {
      scrolling.current = true
    }
  }

  function handleClick() {
    if (scrolling.current || isDisabled) return
    onClick(optionKey)
  }

  return (
    // div+role instead of button so block-level markdown (tables, paragraphs) is valid HTML
    <div
      role={multiple ? 'checkbox' : 'button'}
      tabIndex={isDisabled ? -1 : 0}
      aria-disabled={isDisabled}
      aria-pressed={multiple ? undefined : isSelected}
      aria-checked={multiple ? isSelected : undefined}
      aria-label={`Option ${optionKey}${revealedMissed ? ', missed' : ''}`}
      data-sound="select"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onClick={handleClick}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          if (!isDisabled) onClick(optionKey)
        }
      }}
      className={cn(baseClasses, stateClasses)}
    >
      {multiple && (
        <span aria-hidden="true" className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[6px] border-[1.5px] border-current">
          {isSelected && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
          )}
        </span>
      )}
      <span aria-hidden="true" className={letterClasses}>
        {optionKey}
      </span>
      {/* min-w-0 lets the text shrink below its content's width, so a formula
          wider than the row (one KaTeX can't break, like a bracket raised to a
          power) scrolls inside the option instead of widening the page. */}
      <MarkdownText
        inline
        className={cn(
          'flex-1 min-w-0 overflow-x-auto overflow-y-hidden py-0.5 [&_p]:my-0 [&_table]:text-sm [&_th]:text-left [&_td]:pr-3',
          revealedWrong && 'line-through',
        )}
      >
        {text}
      </MarkdownText>
      {revealedMissed && (
        <span aria-hidden="true" className="shrink-0 text-sm font-bold text-answer-correct">Missed</span>
      )}
      {keyHint && !isDisabled && (
        <kbd
          aria-hidden="true"
          className="hidden sm:flex shrink-0 h-6 min-w-[1.5rem] items-center justify-center rounded-md border border-border text-[13px] font-semibold px-1"
        >
          {keyHint}
        </kbd>
      )}
    </div>
  )
}

/** The run of answer options: outlined rows, 8px apart. */
export function AnswerList({ children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...rest} className={cn('flex flex-col gap-2', rest.className)}>
      {children}
    </div>
  )
}
