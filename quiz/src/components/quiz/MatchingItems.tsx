import { MarkdownText } from '@/components/MarkdownText'
import { ANSWER_SOLID } from '@/lib/answerState'
import { matchesMarked, matchesOneToOne, readMatches, withMatch, type AnswerOption } from '@/lib/parser'
import { cn } from '@/lib/utils'

// A Matching question's two columns (docs/question-formats.md §3.3): the
// matches listed once, lettered, then each item with the letters as a row of
// buttons to pick its match from. A second tap on the picked letter clears it.
// When the key uses each letter once (the stem then says each may be used
// once), a letter is a single-use token as in Pearson VUE's Enhanced Matching:
// picking one another item holds moves it here, and a letter held elsewhere is
// drawn dashed.
// One control at every width. After Check the picked letter is filled green
// or outlined red and struck through, the right one outlined green beside it.

interface Props {
  items: readonly string[]
  /** The matches, lettered. */
  options: readonly AnswerOption[]
  /** The key, "1C 2A 3C". */
  answerKey: string
  /** What was picked, the same shape; an item with no match is left out. */
  value: string | null
  onChange: (value: string) => void
  isLocked: boolean
  /** Whether the answers are shown: each item marked, and the right letter beside a wrong one. */
  reveal: boolean
  conceptNames?: readonly string[]
}

export function MatchingItems({ items, options, answerKey, value, onChange, isLocked, reveal, conceptNames }: Props) {
  const picked = readMatches(value)
  const keyed = readMatches(answerKey)
  const marks = matchesMarked(answerKey, value)
  const shown = isLocked && reveal
  const singleUse = matchesOneToOne(answerKey)

  return (
    <div data-matching="" className="space-y-5">
      <section aria-label="Matches" className="rounded-[14px] border-[1.5px] border-border px-4 py-3">
        <ul className="space-y-1.5">
          {options.map(o => (
            <li key={o.key} className="flex gap-3.5 text-[17px] sm:text-lg">
              <span aria-hidden="true" className="w-[26px] shrink-0 text-[15px] font-bold leading-[1.6]">{o.key}</span>
              <MarkdownText inline className="min-w-0 flex-1 [&_p]:my-0" conceptNames={conceptNames}>{o.text}</MarkdownText>
            </li>
          ))}
        </ul>
      </section>

      <ol className="space-y-4">
        {items.map((text, i) => {
          const n = i + 1
          const mine = picked[n]
          const right = marks[i]
          const label = `Item ${n}${shown ? (right ? ', correct' : ', incorrect') : ''}`
          return (
            <li key={n} className="space-y-2">
              <div className="flex gap-3.5 text-[17px] sm:text-lg">
                <span aria-hidden="true" className="w-[26px] shrink-0 text-[15px] font-bold leading-[1.6]">{n}</span>
                <MarkdownText inline className="min-w-0 flex-1 [&_p]:my-0" conceptNames={conceptNames}>{text}</MarkdownText>
              </div>
              <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2 pl-[40px]">
                {options.map(o => {
                  const isPicked = mine === o.key
                  const isKey = keyed[n] === o.key
                  const heldElsewhere = singleUse && !isPicked && Object.values(picked).includes(o.key)
                  return (
                    <button
                      key={o.key}
                      type="button"
                      role="radio"
                      aria-checked={isPicked}
                      aria-label={o.key}
                      disabled={isLocked}
                      data-sound="select"
                      onClick={() => onChange(withMatch(value, n, o.key, singleUse))}
                      className={cn(
                        'h-11 min-w-11 rounded-[12px] border-[1.5px] px-3 text-[16px] font-bold transition-colors',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default',
                        !shown && isPicked && 'border-foreground bg-foreground text-ground',
                        !shown && !isPicked && !heldElsewhere && 'border-border hover:border-foreground',
                        !shown && heldElsewhere && 'border-dashed border-border text-muted-foreground hover:border-foreground',
                        shown && isPicked && right && cn('border-transparent', ANSWER_SOLID.correct),
                        shown && isPicked && !right && 'border-answer-incorrect text-answer-incorrect line-through',
                        shown && !isPicked && isKey && 'border-answer-correct text-answer-correct',
                        shown && !isPicked && !isKey && 'border-border text-muted-foreground',
                      )}
                    >
                      {o.key}
                    </button>
                  )
                })}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
