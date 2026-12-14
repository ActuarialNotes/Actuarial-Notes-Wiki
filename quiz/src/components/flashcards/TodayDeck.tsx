// Flashcards' two decks: Today's deck (the cards of today's session, read only)
// and My deck (everything collected or added). This file is the pieces only the
// two-deck screen draws: the menu between them (and My deck's exam), the list
// of today's cards and the screen once today's cards are done.
// The rules are `lib/todayDeck.ts`.

import { useId, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { LevelSquare } from '@/components/LevelSquare'
import { Button } from '@/components/ui/button'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import type { MasteryState } from '@/lib/mastery'
import { cn } from '@/lib/utils'

export type DeckChoice = 'today' | 'mine'

/** One view of the cards the deck menu offers: Today, or My deck for an exam or for all. */
export interface DeckView {
  id: string
  /** The row's words in the menu, and the trigger's when it is the one showing. */
  label: ReactNode
  /** The trigger's words when this view is showing, where they differ from the row's. */
  title?: ReactNode
  picked: boolean
  testId?: string
  /** Drawn under a "My deck" heading in the menu. */
  mine?: boolean
}

/**
 * Which cards are showing, as the screen's title: its words and a chevron,
 * opening the views (Today, the exam in focus's cards, all of them). It
 * replaced the Today / My deck switch and the exam chip under it, two rows
 * between the top row and the card.
 */
export function DeckMenu({ views, onPick }: { views: DeckView[]; onPick: (id: string) => void }) {
  const [open, setOpen] = useState(false)
  const titleId = useId()
  const current = views.find(v => v.picked) ?? views[0]
  const today = views.filter(v => !v.mine)
  const mine = views.filter(v => v.mine)
  const row = (v: DeckView, i: number) => (
    <button
      key={v.id}
      type="button"
      data-testid={v.testId}
      aria-pressed={v.picked}
      onClick={() => { onPick(v.id); setOpen(false) }}
      className={cn(
        'flex min-h-[52px] items-center gap-3 px-4 text-left text-[17px] font-semibold tabular-nums hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
        i > 0 && 'border-t border-border',
      )}
    >
      <span className="flex min-w-0 flex-1 items-center gap-2">{v.label}</span>
      {v.picked && <CheckMark className="h-5 w-5 shrink-0 text-foreground" label="Showing" />}
    </button>
  )
  if (views.length < 2) {
    return <h1 className="min-w-0 flex-1 truncate text-[20px] font-bold leading-tight tabular-nums" data-testid="deck-menu">{current?.title ?? current?.label}</h1>
  }
  return (
    <>
      <h1 className="min-w-0 flex-1">
        <button
          type="button"
          data-testid="deck-menu"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="-ml-1 flex h-11 max-w-full items-center gap-1.5 rounded-full px-1 text-[20px] font-bold leading-tight tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex min-w-0 items-center gap-2 truncate">{current?.title ?? current?.label}</span>
          <ChevronDown className="h-5 w-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
        </button>
      </h1>
      {open && (
        <Popup onClose={() => setOpen(false)} labelledBy={titleId} sound="menu">
          <PopupTitle id={titleId}>Show cards from</PopupTitle>
          <div className="flex flex-col gap-4">
            {today.length > 0 && (
              <div className="flex flex-col overflow-hidden rounded-2xl border border-border">{today.map(row)}</div>
            )}
            {mine.length > 0 && (
              <section aria-label="My deck" className="flex flex-col overflow-hidden rounded-2xl border border-border">
                <h3 className="px-4 pb-1.5 pt-3 text-[13px] font-semibold uppercase tracking-wide">My deck</h3>
                {mine.map((v, i) => row(v, i + 1))}
              </section>
            )}
          </div>
        </Popup>
      )}
    </>
  )
}

function TodayRows({
  title, names, got, levelOf, activeName, onSelect,
}: {
  title: string
  names: readonly string[]
  got: ReadonlySet<string>
  levelOf: (name: string) => MasteryState
  activeName: string | null
  onSelect: (name: string) => void
}) {
  if (names.length === 0) return null
  return (
    <section aria-label={title} className="flex flex-col overflow-hidden rounded-2xl border border-border">
      <h3 className="px-4 pb-1.5 pt-3 text-[13px] font-semibold uppercase tracking-wide">{title}</h3>
      {names.map(name => {
        const done = got.has(name.toLowerCase())
        return (
          <button
            key={name}
            type="button"
            data-testid="today-card"
            data-card-name={name}
            aria-current={name === activeName ? 'true' : undefined}
            onClick={() => onSelect(name)}
            className={cn(
              'flex min-h-[52px] items-center gap-3 border-t border-border px-4 text-left text-base hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
              name === activeName && 'font-bold',
            )}
          >
            <LevelSquare state={levelOf(name)} size="sm" today decorative />
            <span className={cn('min-w-0 flex-1 break-words', done && 'line-through')}>{name}</span>
            {done && <CheckMark className="h-5 w-5 shrink-0 text-foreground" label="Got it" />}
          </button>
        )
      })}
    </section>
  )
}

/** The list of today's cards: Learn, then Review, each marked once it's Got it. */
export function TodayDeckPopup({
  examLabel, learn, review, got, levelOf, activeName, onSelect, onClose,
}: {
  examLabel: string
  learn: readonly string[]
  review: readonly string[]
  got: ReadonlySet<string>
  levelOf: (name: string) => MasteryState
  activeName: string | null
  onSelect: (name: string) => void
  onClose: () => void
}) {
  const titleId = useId()
  const all = [...learn, ...review]
  const left = all.find(n => !got.has(n.toLowerCase())) ?? null
  const pick = (name: string) => { onSelect(name); onClose() }
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex items-baseline justify-between gap-3">
        <PopupTitle id={titleId}>Today's cards</PopupTitle>
        <span className="text-[15px] font-semibold tabular-nums">{all.length - all.filter(n => !got.has(n.toLowerCase())).length} of {all.length}</span>
      </div>
      <p className="-mt-2 text-[15px]">{examLabel}, from today's session</p>
      <TodayRows title="Learn" names={learn} got={got} levelOf={levelOf} activeName={activeName} onSelect={pick} />
      <TodayRows title="Review" names={review} got={got} levelOf={levelOf} activeName={activeName} onSelect={pick} />
      <p className="text-[15px] leading-normal">A card joins My deck when its concept reaches Level 1.</p>
      {left && (
        <Button size="main" onClick={() => pick(left)}>
          <span className="truncate">Continue at {left}</span>
        </Button>
      )}
    </Popup>
  )
}

/** Today's cards are all Got it: say so, and the two ways on. */
export function TodayDeckDone({
  names, levelOf, onPractice, onMine, onAgain,
}: {
  names: readonly string[]
  levelOf: (name: string) => MasteryState
  /** A quiz on today's concepts; absent when the exam has no question bank. */
  onPractice?: () => void
  onMine: () => void
  onAgain: () => void
}) {
  return (
    <div data-testid="today-done" className="flex flex-col gap-4 pt-[18px]">
      <div className="flex min-h-[min(50dvh,28rem)] flex-col items-center justify-center gap-[18px] rounded-[26px] border-[1.5px] border-tint p-6 text-center">
        <CheckMark className="h-14 w-14 text-foreground" />
        <h2 className="text-[26px] font-bold leading-tight">
          {names.length === 1 ? "Today's card is done" : `Today's ${names.length} cards are done`}
        </h2>
        <div className="flex flex-wrap justify-center gap-3" aria-hidden="true">
          {names.map(n => <LevelSquare key={n} state={levelOf(n)} size="md" today decorative />)}
        </div>
        <p className="max-w-[18rem] text-base leading-normal">Tomorrow's cards come from tomorrow's session.</p>
      </div>
      <div className="flex flex-col gap-2.5">
        {onPractice && <Button size="main" onClick={onPractice}>Practice today's concepts</Button>}
        <Button variant="edge" className="h-12 text-base" onClick={onMine}>Keep going in My deck</Button>
        <button
          type="button"
          data-sound="study"
          onClick={onAgain}
          className="min-h-11 rounded-md text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Study them again
        </button>
      </div>
    </div>
  )
}
