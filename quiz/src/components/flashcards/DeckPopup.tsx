// The deck, as a popup over the card being studied (docs/redesign-spec.md
// §7a.3): the cards of the exam in focus under its learning objectives, or
// every card under the reader's exams and then **Not on your exams**
// (lib/flashcardScope.ts). A tile goes to its card; its level square sits
// after the name, so a New card's empty square never reads as a checkbox.
// **Edit** turns the tiles into handles and crosses: a tile is dragged to
// another place or taken out, a heading's **Remove all** empties that heading,
// and the foot empties the deck in view. Outside Edit, **Add today's N** puts
// the concepts of today's session that aren't in the deck into it.

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { GripVertical, Plus, X } from 'lucide-react'
import {
  DndContext,
  closestCenter,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import { SortableContext, rectSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { CheckMark } from '@/components/CheckMark'
import { ExamLogo } from '@/components/ExamLogo'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { LevelSquare } from '@/components/LevelSquare'
import { Button } from '@/components/ui/button'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import type { FlashCard } from '@/hooks/useFlashcards'
import type { DeckSection } from '@/lib/flashcardScope'
import type { MasteryState } from '@/lib/mastery'
import { MASTERY_LABEL } from '@/lib/masteryBadge'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { playSound } from '@/lib/soundEngine'
import { cn } from '@/lib/utils'

// The layers of a card's clear animation: the line racing round the border,
// the disc flooding out from the middle, the halo, and the checkmark stroked
// over the top. The shared timeline lives in index.css (`.flashcard-clearing`
// and friends). The four are gathered under one `.flashcard-clear-body`
// because that wrapper is what implodes at the end; the burst of little lines
// is outside it, so it is still full size when the card has shrunk away.
const CLEAR_OVERLAY = (
  <>
    <span className="flashcard-clear-body" aria-hidden="true">
      <svg className="flashcard-clear-ring" width="100%" height="100%" aria-hidden="true">
        <rect width="100%" height="100%" rx="11" pathLength="100" />
      </svg>
      <span className="flashcard-clear-glow" />
      <span className="flashcard-clear-wash"><span /></span>
      <svg className="flashcard-clear-check" viewBox="0 0 24 24">
        <path d="M4 12.5 L9.5 18 L20 6.5" />
      </svg>
    </span>
    <svg className="flashcard-clear-burst" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M34 24 H44 M14 24 H4 M24 14 V4 M24 34 V44" />
      <path
        className="flashcard-clear-burst-short"
        d="M30.4 17.6 L34.6 13.4 M17.6 17.6 L13.4 13.4 M30.4 30.4 L34.6 34.6 M17.6 30.4 L13.4 34.6"
      />
    </svg>
  </>
)

const SEP = '::'
const sortId = (sectionId: string, name: string) => `${sectionId}${SEP}${name}`
const nameOf = (id: string | number) => String(id).split(SEP).slice(1).join(SEP)

function DeckTile({
  id,
  card,
  level,
  note,
  current,
  clearing,
  editing,
  onSelect,
  onRemove,
}: {
  id: string
  card: FlashCard
  level: MasteryState
  note?: string
  current: boolean
  clearing: boolean
  editing: boolean
  onSelect: () => void
  onRemove: () => void
}) {
  const inPlan = useInTodaysPlan()
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id, disabled: !editing })
  const name = (
    <span className="min-w-0 flex-1 break-words">
      {card.name}
      {note && <span className="mt-0.5 block text-[13px] font-medium">{note}</span>}
    </span>
  )
  return (
    <li
      ref={setNodeRef}
      data-card-name={card.name}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
        zIndex: isDragging ? 50 : undefined,
      }}
      className={cn(
        OUTLINE_TILE,
        'relative flex min-h-[60px] items-stretch',
        current && !editing && 'border-2 border-foreground',
        clearing && 'flashcard-clearing',
      )}
    >
      {clearing && CLEAR_OVERLAY}
      {editing ? (
        <>
          <span
            {...attributes}
            {...listeners}
            data-testid="deck-card"
            aria-label={`Move ${card.name}`}
            className="flex min-w-0 flex-1 cursor-grab touch-none select-none items-center gap-2 py-2 pl-2.5 text-[15px] font-semibold leading-snug"
          >
            <GripVertical className="h-4 w-4 shrink-0" aria-hidden="true" />
            {name}
          </span>
          <button
            type="button"
            aria-label={`Remove ${card.name}`}
            title="Remove"
            onClick={onRemove}
            data-sound="discard"
            className="flex w-11 shrink-0 items-center justify-center rounded-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </>
      ) : (
        <button
          type="button"
          data-testid="deck-card"
          data-sound="study"
          aria-current={current || undefined}
          onClick={onSelect}
          className="flex min-w-0 flex-1 cursor-pointer select-none items-center gap-2.5 rounded-[18px] py-2 pl-3.5 pr-3.5 text-left text-[15px] font-semibold leading-snug focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {name}
          {card.completedAt && <CheckMark className="h-5 w-5 shrink-0 text-foreground" label="Completed" />}
          <LevelSquare state={level} size="sm" today={inPlan(card.name)} decorative />
          <span className="sr-only">{MASTERY_LABEL[level]}</span>
        </button>
      )}
    </li>
  )
}

export function DeckPopup({
  sections,
  total,
  scopeSwitch,
  noteFor,
  activeName,
  levels,
  clearingNames,
  onSelect,
  onRemove,
  onReorder,
  onClearCompleted,
  onRemoveAll,
  onRemoveSection,
  todayMissing = 0,
  onAddToday,
  onAdd,
  onClose,
}: {
  /** The deck in view, under its headings, in the order it is studied. */
  sections: readonly DeckSection<FlashCard>[]
  /** How many cards are in view (a card under two headings counts once). */
  total: number
  /** The exam in focus or all exams, above the cards. */
  scopeSwitch?: ReactNode
  /** The line under a card's name: the exam it is from, under Not on your exams. */
  noteFor?: (card: FlashCard) => string | undefined
  /** The card on screen behind the popup. */
  activeName: string | undefined
  /** Each concept's level, by lower-cased name. */
  levels: ReadonlyMap<string, MasteryState>
  /** Lower-cased names of the cards playing their clear animation. */
  clearingNames: ReadonlySet<string>
  onSelect: (name: string) => void
  onRemove: (name: string) => void
  /** A card dragged onto another's place. */
  onReorder: (name: string, ontoName: string) => void
  onClearCompleted: () => void
  /** Take out every card in view. */
  onRemoveAll: () => void
  /** Take out every card under one heading. */
  onRemoveSection?: (names: string[]) => void
  /** How many of today's session's concepts aren't in the deck. */
  todayMissing?: number
  /** Put them in. */
  onAddToday?: () => void
  onAdd: () => void
  onClose: () => void
}) {
  const titleId = useId()
  const [editing, setEditing] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } }),
  )
  const inView = new Map<string, FlashCard>()
  for (const s of sections) for (const c of s.cards) inView.set(c.name.toLowerCase(), c)
  const completed = [...inView.values()].filter(c => c.completedAt).length

  // Open on the card being studied.
  useEffect(() => {
    if (!activeName) return
    for (const el of listRef.current?.querySelectorAll<HTMLElement>('[data-card-name]') ?? []) {
      if (el.dataset.cardName === activeName) {
        el.scrollIntoView({ block: 'center', behavior: 'instant' })
        break
      }
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Follow the clear sweep down the deck: the card that started last, when it
  // has drifted out of view.
  const clearingNow = clearingNames.size > 0 ? [...clearingNames].at(-1) : undefined
  useEffect(() => {
    if (!clearingNow) return
    for (const el of listRef.current?.querySelectorAll<HTMLElement>('[data-card-name]') ?? []) {
      if (el.dataset.cardName?.toLowerCase() !== clearingNow) continue
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      break
    }
  }, [clearingNow])

  // A card picked up off the desk and set down where it lands
  // (docs/sound-design.md, "Dragging"); nothing sounds while it travels.
  function handleDragEnd(event: DragEndEvent) {
    playSound('putDown')
    const { active, over } = event
    if (!over || active.id === over.id) return
    const from = nameOf(active.id)
    const to = nameOf(over.id)
    if (from && to && from !== to) onReorder(from, to)
  }

  return (
    <Popup onClose={onClose} labelledBy={titleId} className="sm:max-w-2xl">
      <div className="flex items-baseline justify-between gap-3">
        <PopupTitle id={titleId}>Deck</PopupTitle>
        {total > 0 && (
          <button
            type="button"
            onClick={() => { setEditing(v => !v); setConfirming(false) }}
            aria-pressed={editing}
            data-testid="deck-edit"
            className={cn(
              'min-h-11 rounded-md text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              !editing && 'underline underline-offset-4',
            )}
          >
            {editing ? 'Done' : 'Edit'}
          </button>
        )}
      </div>

      {scopeSwitch}

      <div ref={listRef} className="flex flex-col gap-5" data-testid="deck-count" data-count={total}>
        {total === 0 && <p className="text-base">No cards here yet.</p>}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={() => playSound('pickUp')}
          onDragEnd={handleDragEnd}
          onDragCancel={() => playSound('putDown')}
        >
          {sections.map(section => (
            <section key={section.id} aria-label={section.title} data-testid="deck-section">
              <h3 className="mb-2 flex items-center gap-2 px-1 text-[15px] font-bold">
                {section.examId && <ExamLogo examKey={wikiExamIdToProgressKey(section.examId)} size="xs" />}
                <span className="min-w-0 flex-1">{section.title}</span>
                <span className="shrink-0 text-sm font-semibold tabular-nums">{section.cards.length}</span>
                {editing && onRemoveSection && section.cards.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onRemoveSection(section.cards.map(c => c.name))}
                    data-sound="discard"
                    data-testid="deck-section-remove-all"
                    aria-label={`Remove all ${section.cards.length} under ${section.title}`}
                    className="-my-2 min-h-11 shrink-0 rounded-md pl-2 text-sm font-semibold text-answer-incorrect focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Remove all
                  </button>
                )}
              </h3>
              <SortableContext items={section.cards.map(c => sortId(section.id, c.name))} strategy={rectSortingStrategy}>
                <ul className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:grid-cols-3">
                  {section.cards.map(card => (
                    <DeckTile
                      key={card.name}
                      id={sortId(section.id, card.name)}
                      card={card}
                      level={levels.get(card.name.toLowerCase()) ?? 'new'}
                      note={section.elsewhere ? noteFor?.(card) : undefined}
                      current={card.name === activeName}
                      clearing={clearingNames.has(card.name.toLowerCase())}
                      editing={editing}
                      onSelect={() => { onSelect(card.name); onClose() }}
                      onRemove={() => onRemove(card.name)}
                    />
                  ))}
                </ul>
              </SortableContext>
            </section>
          ))}
        </DndContext>
      </div>

      <div className="flex flex-col gap-3">
        {!editing ? (
          <>
            <Button size="main" onClick={onAdd} data-testid="deck-add">
              <Plus className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
              Add cards
            </Button>
            {todayMissing > 0 && onAddToday && (
              <Button variant="edge" className="h-12 rounded-full text-base" onClick={onAddToday} data-testid="deck-add-today">
                Add today's {todayMissing}
              </Button>
            )}
            {completed > 0 && (
              <Button variant="edge" className="h-12 rounded-full text-base" onClick={onClearCompleted}>
                Clear {completed} completed
              </Button>
            )}
          </>
        ) : confirming ? (
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1" role="group" aria-label="Remove all cards">
            <span className="text-base font-semibold">Remove all {total}?</span>
            <span className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="min-h-11 rounded-md px-2 text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Keep them
              </button>
              <button
                type="button"
                onClick={() => { setConfirming(false); setEditing(false); onRemoveAll() }}
                data-sound="discard"
                className="min-h-11 rounded-md px-2 text-base font-semibold text-answer-incorrect focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Remove all
              </button>
            </span>
          </div>
        ) : total > 0 && (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="min-h-11 self-start rounded-md text-base font-semibold text-answer-incorrect focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Remove all {total}
          </button>
        )}
      </div>
    </Popup>
  )
}
