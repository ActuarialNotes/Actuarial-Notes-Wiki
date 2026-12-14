import { useEffect, useRef, useState, type ReactNode } from 'react'
import { List, Minus, Plus, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { PICK } from '@/components/ui/ink'
import { TRIED_FILTERS, type TriedFilter } from '@/lib/quizBuilder'
import { questionsWord } from '@/lib/quizSetup'
import type { PillSection, SettingPill } from '@/lib/practiceHome'
import { cn } from '@/lib/utils'

/**
 * Practice's quiz card (docs/redesign-spec.md §7a.1, canvas `Practice`): the
 * reader's own quiz as an outline. The count between a minus and a plus, the
 * time it should take under it, two buttons — **Topics**, saying the topics
 * picked, and **Settings**, marked with how many settings are changed — and
 * Start, the page's one filled button. Each button opens its own popup; the
 * count itself can be typed.
 */
export function QuizCard({
  count,
  maxCount,
  estimate,
  pills,
  onCountChange,
  onOpen,
  onStart,
  emptyNote,
}: {
  /** How many questions Start launches. */
  count: number
  /** What the pool holds; 0 while unknown, which caps nothing. */
  maxCount: number
  /** "~53 min", or null when the exam has no pace on file. */
  estimate: string | null
  pills: readonly SettingPill[]
  onCountChange: (next: number) => void
  /** Open the topics or the settings popup. */
  onOpen: (section: PillSection) => void
  onStart: () => void
  /** Said in place of the time when nothing matches. */
  emptyNote?: string
}) {
  const empty = count === 0
  const canLess = count > 1
  const canMore = count > 0 && (maxCount === 0 || count < maxCount)
  return (
    <section aria-label="Your quiz" className={cn(OUTLINE_CARD, 'flex flex-col gap-[18px] p-5')}>
      <div className="flex items-center justify-between gap-2">
        <StepButton label="One question fewer" sound="countDown" disabled={!canLess} onClick={() => onCountChange(count - 1)}>
          <Minus className="h-6 w-6" aria-hidden="true" />
        </StepButton>
        <div className="flex min-w-0 flex-col items-center gap-0.5">
          <CountField count={count} maxCount={maxCount} onChange={onCountChange} />
          {empty && emptyNote
            ? <span className="text-center text-[15px]">{emptyNote}</span>
            : estimate && <span className="text-[15px] tabular-nums">{estimate}</span>}
        </div>
        <StepButton label="One question more" sound="countUp" disabled={!canMore} onClick={() => onCountChange(count + 1)}>
          <Plus className="h-6 w-6" aria-hidden="true" />
        </StepButton>
      </div>

      <div role="group" aria-label="Settings" className="grid grid-cols-2 gap-2">
        {pills.map(pill => (
          <button
            key={pill.id}
            type="button"
            data-testid={pill.id === 'topics' ? 'quiz-pill' : `quiz-pill-${pill.id}`}
            aria-label={`${pill.name}. Change`}
            aria-haspopup="dialog"
            onClick={() => onOpen(pill.section)}
            className="flex h-12 min-w-0 items-center justify-center gap-[7px] rounded-full border-[1.5px] border-foreground px-[13px] text-[15px] font-semibold transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
          >
            {pill.id === 'topics'
              ? <List className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
              : <SlidersHorizontal className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />}
            <span className="truncate">{pill.value}</span>
            {pill.changed > 0 && (
              <span aria-hidden="true" className={cn(PICK, 'flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1.5 text-xs font-bold tabular-nums')}>
                {pill.changed}
              </span>
            )}
          </button>
        ))}
      </div>

      <Button
        size="main"
        data-tour="start-quiz"
        // The launch cue, not a button's press: this is what the page is for.
        data-sound="begin"
        onClick={onStart}
        disabled={empty}
        className="w-full rounded-full"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 fill-current">
          <path d="M7 4l13 8-13 8z" />
        </svg>
        Start
      </Button>
    </section>
  )
}

/**
 * The reader's record as a filter — All / Not tried / Tried, each with its
 * count — in the Settings popup. Not drawn for a visitor, who has no record.
 */
export function TriedChoices({
  value, counts, onChange,
}: {
  value: TriedFilter
  counts: Record<TriedFilter, number>
  onChange: (next: TriedFilter) => void
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Questions you have tried"
      data-testid="quiz-tried"
      className="mt-2 grid grid-cols-3 gap-1 rounded-2xl border-[1.5px] border-border p-1"
    >
      {TRIED_FILTERS.map(option => {
        const on = option.id === value
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={on}
            data-sound="tick"
            onClick={() => onChange(option.id)}
            className={cn(
              'flex min-h-11 flex-col items-center justify-center rounded-xl px-1 py-1 text-sm font-semibold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              on ? PICK : 'hover:bg-foreground/10',
            )}
          >
            <span className="whitespace-nowrap">{option.label}</span>
            <span className="text-xs font-medium tabular-nums opacity-80">{counts[option.id]}</span>
          </button>
        )
      })}
    </div>
  )
}

/** The round minus and plus either side of the count. */
function StepButton({
  label, sound, disabled, onClick, children,
}: {
  label: string
  /** The tally counter's click: up for the plus, back for the minus. */
  sound: 'countUp' | 'countDown'
  disabled: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      data-sound={sound}
      disabled={disabled}
      onClick={onClick}
      className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground transition-colors enabled:hover:bg-foreground/10 disabled:border-border disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
    >
      {children}
    </button>
  )
}

/**
 * The count: a big figure with its unit beside it. Pressing it turns the
 * figure into a field for any number, held to what the pool holds.
 */
function CountField({
  count, maxCount, onChange,
}: {
  count: number
  maxCount: number
  onChange: (next: number) => void
}) {
  const [draft, setDraft] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => { if (draft !== null) inputRef.current?.select() }, [draft === null]) // eslint-disable-line react-hooks/exhaustive-deps

  function type(raw: string) {
    const digits = raw.replace(/\D/g, '').slice(0, 4)
    setDraft(digits)
    const n = Number(digits)
    if (n >= 1) onChange(maxCount ? Math.min(n, maxCount) : n)
  }

  const figure = 'text-[56px] font-bold leading-none tracking-[-0.03em] tabular-nums'
  return (
    <div className="flex items-baseline gap-2">
      {draft === null ? (
        <button
          type="button"
          data-testid="quiz-count"
          aria-label={`${count} ${questionsWord(count)}. Type another number`}
          onClick={() => setDraft(String(count))}
          className={cn(figure, 'rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
        >
          {count}
        </button>
      ) : (
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          enterKeyHint="done"
          aria-label={maxCount ? `Number of questions, up to ${maxCount}` : 'Number of questions'}
          value={draft}
          onChange={e => type(e.target.value)}
          onBlur={() => setDraft(null)}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === 'Escape') e.currentTarget.blur() }}
          style={{ width: `${Math.max(1, draft.length)}ch` }}
          className={cn(figure, 'box-content border-b-2 border-foreground bg-transparent text-center outline-none')}
        />
      )}
      <span className="text-lg font-medium">{questionsWord(count)}</span>
    </div>
  )
}
