import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { ChevronRight, List, Minus, Plus, Shuffle, SlidersHorizontal } from 'lucide-react'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { PICK } from '@/components/ui/ink'
import { TRIED_FILTERS, type TriedFilter } from '@/lib/quizBuilder'
import type { Difficulty } from '@/lib/parser'
import { examAccentStyle } from '@/lib/examColors'
import { questionsWord } from '@/lib/quizSetup'
import type { PillSection, SettingPill } from '@/lib/practiceHome'
import { drawSchedule } from '@/lib/drawRun'
import { playSound } from '@/lib/soundEngine'
import { cn } from '@/lib/utils'

/** The exam's hue mixed into the ground: pale in light, deep in dark, so the text and outlines on it keep their contrast. A wide screen's only: on a phone the cover above has the colour (`QuizCover`), and the card is filled as every other is. */
const EXAM_WASH =
  'lg:border-transparent lg:bg-[color-mix(in_srgb,var(--exam-accent-vivid)_10%,hsl(var(--ground)))] lg:dark:bg-[color-mix(in_srgb,var(--exam-accent-vivid)_30%,hsl(var(--ground)))]'

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

/** The card's round buttons: a soft disc of the text colour, no outline. */
const SOFT_ROUND = cn(
  'flex shrink-0 items-center justify-center rounded-full bg-foreground/10 transition-colors enabled:hover:bg-foreground/20 enabled:active:bg-foreground/20 disabled:opacity-40',
  FOCUS_RING,
)

/**
 * Practice's quiz card (docs/redesign-spec.md §7a.1, canvas `Practice`): the
 * reader's own quiz, on a wide screen on a pale wash of the exam's colour. The count between a minus and a plus, the
 * time it should take under it, two plain labels — **Topics**, saying the topics
 * picked, and **Settings** — and Shuffle as a round icon after them. Nothing on
 * it is outlined. Each label opens its own popup; the count itself can be
 * typed. Shuffle draws the questions now, shown as marks beside the time, and
 * Start (`QuizStart`, at the page's foot) then sits that draw.
 */
export function QuizCard({
  examKey,
  count,
  maxCount,
  estimate,
  pills,
  onCountChange,
  onOpen,
  onStart,
  onShuffle,
  drawn,
  emptyNote,
}: {
  /** The exam whose colour the card wears; one with no hue keeps the outline. */
  examKey: string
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
  /** Draw the questions at random now. */
  onShuffle: () => void
  /** The questions Shuffle drew, in order; null before a shuffle. */
  drawn: readonly DrawnQuestion[] | null
  /** Said in place of the time when nothing matches. */
  emptyNote?: string
}) {
  const empty = count === 0
  const canLess = count > 1
  const canMore = count > 0 && (maxCount === 0 || count < maxCount)
  const accent = examAccentStyle(examKey)
  const hasDraw = !!drawn && drawn.length > 0
  const time = empty && emptyNote ? emptyNote : estimate
  return (
    <section aria-label="Your quiz" style={accent} className={cn(OUTLINE_CARD, accent && EXAM_WASH, 'flex flex-col gap-3 p-5')}>
      <div className="flex flex-col">
        <div className="flex items-center justify-between gap-2">
          <StepButton label="One question fewer" sound="countDown" disabled={!canLess} onClick={() => onCountChange(count - 1)}>
            <Minus className="h-6 w-6" aria-hidden="true" />
          </StepButton>
          <CountField count={count} maxCount={maxCount} onChange={onCountChange} />
          <StepButton label="One question more" sound="countUp" disabled={!canMore} onClick={() => onCountChange(count + 1)}>
            <Plus className="h-6 w-6" aria-hidden="true" />
          </StepButton>
        </div>
        {/* What the count comes to: the time, and the questions once Shuffle has
            drawn them. The row keeps its height, so nothing below it moves. */}
        <div className="flex min-h-11 items-center justify-center gap-1">
          {time && <span className="text-center text-[15px] tabular-nums">{time}</span>}
          {hasDraw && <DrawnButton drawn={drawn} onStart={onStart} />}
        </div>
      </div>

      <div className="flex items-center justify-center gap-2">
        <div role="group" aria-label="Settings" className="flex min-w-0 items-center gap-2">
          {pills.map(pill => (
            <button
              key={pill.id}
              type="button"
              data-testid={pill.id === 'topics' ? 'quiz-pill' : `quiz-pill-${pill.id}`}
              aria-label={`${pill.name}. Change`}
              aria-haspopup="dialog"
              onClick={() => onOpen(pill.section)}
              className={cn('flex h-11 min-w-0 items-center justify-center gap-[7px] rounded-full px-4 text-[15px] font-semibold transition-colors hover:bg-foreground/10 active:bg-foreground/10', FOCUS_RING)}
            >
              {pill.id === 'topics'
                ? <List className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
                : <SlidersHorizontal className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />}
              <span className="truncate">{pill.value}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          data-testid="quiz-shuffle"
          data-sound="shuffle"
          aria-label={hasDraw ? 'Shuffle again' : 'Shuffle'}
          title={hasDraw ? 'Shuffle again' : 'Shuffle'}
          onClick={onShuffle}
          disabled={empty}
          className={cn(SOFT_ROUND, 'h-11 w-11')}
        >
          <Shuffle className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}

/** The page's one filled button, held at its foot (`StickyFoot`) as a study guide's Practice is. */
export function QuizStart({ onStart, disabled }: { onStart: () => void; disabled: boolean }) {
  return (
    <Button
      size="main"
      data-tour="start-quiz"
      // The launch cue, not a button's press: this is what the page is for.
      data-sound="begin"
      onClick={onStart}
      disabled={disabled}
      className="w-full rounded-full"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 fill-current">
        <path d="M7 4l13 8-13 8z" />
      </svg>
      Start
    </Button>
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

/** One question Shuffle drew. */
export interface DrawnQuestion {
  id: string
  preview: string
  difficulty: Difficulty
}

const DIFFICULTY_WORD: Record<Difficulty, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' }
/**
 * The draw, beside the time: a mark for each question, which opens the list.
 * Each question is dealt in with its own `draw` cue, so what is heard is the
 * size of the draw, and the count climbs with it (`lib/drawRun.ts`).
 */
function DrawnButton({ drawn, onStart }: { drawn: readonly DrawnQuestion[]; onStart: () => void }) {
  const key = drawn.map(d => d.id).join(',')
  const dealt = useDealt(key, drawn.length)
  const [open, setOpen] = useState(false)
  return (
    <div data-testid="quiz-drawn" aria-live="polite" aria-busy={dealt < drawn.length}>
      <button
        type="button"
        data-testid="quiz-drawn-open"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={cn('flex h-11 items-center gap-1.5 rounded-full px-3 transition-colors hover:bg-foreground/10 active:bg-foreground/10', FOCUS_RING)}
      >
        <span className="sr-only">{dealt} {questionsWord(dealt)} drawn: {difficultyTally(drawn.slice(0, dealt))}</span>
        <span aria-hidden="true" className="flex items-center gap-1">
          {drawn.slice(0, Math.min(dealt, MARKS_SHOWN)).map(d => <DifficultyMark key={d.id} difficulty={d.difficulty} />)}
          {dealt > MARKS_SHOWN && <span className="pl-0.5 text-sm font-semibold leading-none tabular-nums">+{dealt - MARKS_SHOWN}</span>}
        </span>
        <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>
      {open && (
        <Popup onClose={() => setOpen(false)} labelledBy="quiz-drawn-title" className="sm:max-w-lg">
          <PopupTitle id="quiz-drawn-title">Your {drawn.length} {questionsWord(drawn.length)}</PopupTitle>
          <ol data-testid="quiz-drawn-list" className="flex flex-col divide-y divide-border">
            {drawn.map((d, i) => (
              <li key={d.id} className="flex items-start gap-3 py-2.5">
                <span className="w-6 shrink-0 pt-px text-sm font-semibold tabular-nums">{i + 1}</span>
                <span className="min-w-0 flex-1 text-[15px] leading-snug line-clamp-2">{d.preview || d.id}</span>
                <span className="shrink-0 pt-px text-xs font-medium">{DIFFICULTY_WORD[d.difficulty]}</span>
              </li>
            ))}
          </ol>
          <Button
            size="main"
            data-sound="begin"
            onClick={() => { setOpen(false); onStart() }}
            className="w-full shrink-0 rounded-full"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 fill-current">
              <path d="M7 4l13 8-13 8z" />
            </svg>
            Start
          </Button>
        </Popup>
      )}
    </div>
  )
}

/** How many marks fit beside the time on a phone before the rest is a count. */
const MARKS_SHOWN = 6
/** A difficulty's share of the card, in thirds. */
const BARS: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 }

/** "3 easy, 4 medium, 1 hard", what the row of marks says aloud. */
function difficultyTally(drawn: readonly DrawnQuestion[]): string {
  return (['easy', 'medium', 'hard'] as const)
    .map(level => [drawn.filter(d => d.difficulty === level).length, level] as const)
    .filter(([n]) => n > 0)
    .map(([n, level]) => `${n} ${level}`)
    .join(', ')
}

/**
 * One question of the draw, as a small card filled to its difficulty: a third
 * for Easy, two thirds for Medium, the whole card for Hard. A row of them reads
 * as the draw's mix at a glance, the solid cards the hard ones.
 */
function DifficultyMark({ difficulty }: { difficulty: Difficulty }) {
  const fill = (BARS[difficulty] / 3) * 18
  const id = useId()
  return (
    <svg viewBox="0 0 16 22" className="h-[22px] w-4 shrink-0" data-difficulty={difficulty}>
      <clipPath id={id}><rect x="2" y="2" width="12" height="18" rx="2" /></clipPath>
      <rect x="2" y={20 - fill} width="12" height={fill} clipPath={`url(#${id})`} className="fill-current" />
      <rect x="0.75" y="0.75" width="14.5" height="20.5" rx="3.25" strokeWidth="1.5" className="fill-none stroke-current" />
    </svg>
  )
}

/**
 * How many of a new draw have been dealt: one `draw` cue per question, on the
 * schedule `drawSchedule` sets. With reduced motion the whole draw is there at
 * once, unheard, as the session intro does.
 */
function useDealt(key: string, count: number): number {
  const reduce = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [dealt, setDealt] = useState(reduce ? count : 0)
  useEffect(() => {
    if (reduce) { setDealt(count); return }
    setDealt(0)
    // One timer a card, each against the press rather than the one before, so
    // every question drawn is heard once and a late timer doesn't drag the rest.
    const timers = drawSchedule(count).map((at, i) => window.setTimeout(() => {
      playSound('draw')
      setDealt(d => Math.max(d, i + 1))
    }, at))
    return () => timers.forEach(t => window.clearTimeout(t))
  }, [key, count, reduce])
  return dealt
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
      className={cn(SOFT_ROUND, 'h-[52px] w-[52px]')}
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
