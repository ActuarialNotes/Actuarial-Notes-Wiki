import { useCallback, type KeyboardEvent } from 'react'
import { MarkdownText } from '@/components/MarkdownText'
import { blankKeys, blanksMarked, readBlanks, withBlank } from '@/lib/parser'
import { cn } from '@/lib/utils'

// A Fill in the Blank question's text, with a box to type in where each
// `{{n}}` sits (docs/question-formats.md §3.2). Before Check the boxes take
// the answers; after it they are locked, and once the answers are shown each
// is outlined green or red, a wrong one followed by the right answer.

interface Props {
  stem: string
  /** The key, each blank's answer separated by `|`. */
  answerKey: string
  /** What was typed, a JSON array of strings (`writeBlanks`). */
  value: string | null
  onChange: (value: string) => void
  isLocked: boolean
  /** Whether the answers are shown: each box marked, and the right answer beside a wrong one. */
  reveal: boolean
  className?: string
  conceptNames?: readonly string[]
}

export function FillInStem({ stem, answerKey, value, onChange, isLocked, reveal, className, conceptNames }: Props) {
  const keys = blankKeys(answerKey)
  const typed = readBlanks(value)
  const marks = blanksMarked(answerKey, value)

  // Enter goes to the next blank, and leaves the last one, so the next Enter
  // is the page's: Check.
  const onKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>, n: number) => {
    if (e.key !== 'Enter') return
    e.preventDefault()
    const scope = e.currentTarget.closest('[data-blanks]')
    const next = scope?.querySelector<HTMLInputElement>(`input[data-blank-input="${n + 1}"]`)
    if (next) next.focus()
    else e.currentTarget.blur()
  }, [])

  const blank = (n: number) => {
    const i = n - 1
    if (i < 0 || i >= keys.length) return null
    const right = marks[i]
    const shown = isLocked && reveal
    return (
      <span className="mx-0.5 inline-flex flex-wrap items-baseline gap-1.5 align-baseline">
        <input
          type="text"
          data-blank-input={n}
          aria-label={`Blank ${n}${shown ? (right ? ', correct' : ', incorrect') : ''}`}
          autoComplete="off"
          spellCheck={false}
          value={typed[i] ?? ''}
          disabled={isLocked}
          onChange={e => onChange(withBlank(value, keys.length, i, e.target.value))}
          onKeyDown={e => onKeyDown(e, n)}
          className={cn(
            'h-9 w-[7.5em] rounded-lg border-[1.5px] bg-transparent px-2 text-center font-semibold text-foreground',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-100',
            !shown && 'border-foreground/40',
            shown && right && 'border-answer-correct text-answer-correct',
            shown && !right && 'border-answer-incorrect text-answer-incorrect line-through',
          )}
        />
        {shown && !right && (
          <span className="font-bold text-answer-correct" aria-label={`Answer to blank ${n}: ${keys[i]}`}>
            {keys[i]}
          </span>
        )}
      </span>
    )
  }

  return (
    <div data-blanks="">
      <MarkdownText className={className} conceptNames={conceptNames} blank={blank}>
        {stem}
      </MarkdownText>
    </div>
  )
}
