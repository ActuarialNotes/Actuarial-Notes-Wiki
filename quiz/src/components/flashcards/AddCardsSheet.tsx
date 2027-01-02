// Add cards (docs/redesign-spec.md §7a.3): one search, drawn like the Deck
// popup — the same tiles, the same switch between the exam in focus and all
// exams. A tile's + puts its card in the deck and its tick takes it back out.
//
// Before anything is typed, the exam in focus offers what the day points at:
// the concepts of today's session, the concepts already levelled up that
// aren't in the deck, and its learning objectives, each opening to its
// concepts. Typed, every result names the reader's exams it is on, the exam in
// focus first; a concept on none of them sits under **Not on your exams** with
// the exam it is from (lib/flashcardScope.ts).

import { useId, useMemo, useState, type ReactNode } from 'react'
import { ChevronDown, Plus, Search, X } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { ExamLogo } from '@/components/ExamLogo'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { LevelSquare } from '@/components/LevelSquare'
import { ExamScopeSwitch } from '@/components/switcher/ExamScope'
import { Button } from '@/components/ui/button'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { useAuth } from '@/hooks/useAuth'
import { useCollectedCards } from '@/hooks/useCollectedCards'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useFlashcards } from '@/hooks/useFlashcards'
import { storedSessionConcepts } from '@/hooks/useTodaySession'
import { showAddedToDeck } from '@/hooks/useToast'
import { searchBy } from '@/lib/appSearch'
import {
  conceptExamIndex,
  otherExamsLabel,
  splitAddResults,
  yourExamsFor,
  type DeckScope,
} from '@/lib/flashcardScope'
import type { MasteryState } from '@/lib/mastery'
import { MASTERY_LABEL } from '@/lib/masteryBadge'
import { playSound } from '@/lib/soundEngine'
import { todayISO } from '@/lib/studyPlan'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { cn } from '@/lib/utils'
import { Fold } from '@/components/ui/Fold'
import { holdInPlace } from '@/lib/scrollAnchor'

const RESULTS = 60

const LINK =
  'min-h-11 shrink-0 rounded-md text-[15px] font-semibold underline underline-offset-4 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** One concept: its name, what it is on, its level, and + or a tick. */
function AddTile({
  name,
  level,
  inDeck,
  doneToday,
  tags,
  onToggle,
}: {
  name: string
  level: MasteryState
  inDeck: boolean
  /** Answered right today: struck through and marked, as on Today's session card. */
  doneToday: boolean
  tags?: ReactNode
  onToggle: () => void
}) {
  const inPlan = useInTodaysPlan()
  return (
    <li className={cn(OUTLINE_TILE, 'flex min-h-[60px]')}>
      <button
        type="button"
        data-sound="click"
        data-testid="add-card"
        data-in-deck={inDeck || undefined}
        data-done-today={doneToday || undefined}
        aria-pressed={inDeck}
        aria-label={`${inDeck ? `${name}, in your deck. Take it out` : `Add ${name}`}${doneToday ? '. Done today' : ''}`}
        onClick={onToggle}
        className="flex min-w-0 flex-1 items-center gap-2.5 rounded-[18px] py-2 pl-3.5 pr-3 text-left text-[15px] font-semibold leading-snug focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className={cn('break-words', doneToday && 'line-through')}>{name}</span>
          {doneToday && (
            <span className="flex items-center gap-1.5 text-[13px] font-medium" data-testid="add-card-done-today">
              <CheckMark className="h-3.5 w-3.5 shrink-0 text-foreground" />
              Done today
            </span>
          )}
          {tags && <span className="flex min-w-0 items-center gap-1.5 text-[13px] font-medium">{tags}</span>}
        </span>
        <LevelSquare state={level} size="sm" today={inPlan(name)} decorative />
        <span className="sr-only">{MASTERY_LABEL[level]}</span>
        {inDeck ? (
          <CheckMark className="h-7 w-7 shrink-0 text-foreground" />
        ) : (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground" aria-hidden="true">
            <Plus className="h-4 w-4" strokeWidth={3} />
          </span>
        )}
      </button>
    </li>
  )
}

/** A heading over tiles, with Add all for the ones not in the deck. */
function Group({
  title,
  missing,
  onAddAll,
  children,
}: {
  title: string
  missing: number
  onAddAll: () => void
  children: ReactNode
}) {
  return (
    <section aria-label={title} className="flex flex-col gap-2" data-testid="add-group">
      <div className="flex items-center gap-3 px-1">
        <h3 className="min-w-0 flex-1 text-[15px] font-bold">{title}</h3>
        {missing > 0 && <button type="button" onClick={onAddAll} className={LINK}>Add all {missing}</button>}
      </div>
      {children}
    </section>
  )
}

const GRID = 'grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2'

export function AddCardsSheet({ onClose }: { onClose: () => void }) {
  const titleId = useId()
  const { user } = useAuth()
  const { syllabi, exams: yourExams, active } = useExamInFocus()
  const { addCard, removeCard, hasCard } = useFlashcards()
  const collected = useCollectedCards(s => s.cards)
  const { levelOf, doneToday } = useConceptLevels()
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState<DeckScope>('exam')
  const [openObjective, setOpenObjective] = useState<number | null>(null)

  const focusId = active?.examId ?? null
  const viewScope: DeckScope = focusId ? scope : 'all'
  const index = useMemo(() => conceptExamIndex(syllabi), [syllabi])

  // Every concept a card can be made for: the syllabi's, and anything collected.
  const allNames = useMemo(() => {
    const byKey = new Map<string, string>()
    for (const s of syllabi) for (const t of s.topics) for (const c of t.concepts) {
      if (!byKey.has(c.name.toLowerCase())) byKey.set(c.name.toLowerCase(), c.name)
    }
    for (const c of collected) if (!byKey.has(c.name.toLowerCase())) byKey.set(c.name.toLowerCase(), c.name)
    return [...byKey.values()].sort((a, b) => a.localeCompare(b))
  }, [syllabi, collected])

  // The exam in focus's own syllabus: its objectives and their concepts.
  const focusSyllabus = active ? syllabi.find(s => s.examId === active.examId) ?? active : null
  const focusConcepts = useMemo(
    () => (focusSyllabus ? focusSyllabus.topics.flatMap(t => t.concepts.map(c => c.name)) : []),
    [focusSyllabus],
  )
  const onFocus = (name: string) => !!focusId && (index.get(name.toLowerCase()) ?? []).some(p => p.examId === focusId)

  function toggle(name: string) {
    if (hasCard(name)) {
      removeCard(name)
      return
    }
    playSound('addToDeck')
    addCard({ kind: 'concept', name }, onFocus(name) ? focusId ?? undefined : undefined)
    showAddedToDeck(1)
  }
  function addAll(names: readonly string[]) {
    const missing = names.filter(n => !hasCard(n))
    if (missing.length === 0) return
    for (const name of missing) addCard({ kind: 'concept', name }, onFocus(name) ? focusId ?? undefined : undefined)
    playSound('addToDeck')
    showAddedToDeck(missing.length)
  }
  const missingOf = (names: readonly string[]) => names.filter(n => !hasCard(n)).length

  const tile = (name: string, tags?: ReactNode) => (
    <AddTile key={name} name={name} level={levelOf(name)} inDeck={hasCard(name)} doneToday={doneToday(name)} tags={tags} onToggle={() => toggle(name)} />
  )

  // ── Before typing ──
  const sessionConcepts = useMemo(() => {
    if (!active) return []
    const keys = storedSessionConcepts(user?.id ?? null, wikiExamIdToProgressKey(active.examId), todayISO())
    return focusConcepts.filter(n => keys.has(n.toLowerCase()))
  }, [active, user?.id, focusConcepts])
  const levelledUp = useMemo(() => {
    const names = collected.map(c => c.name).filter(n => !hasCard(n))
    return viewScope === 'exam' ? names.filter(onFocus) : names
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collected, hasCard, viewScope, focusId, index])

  // ── Typed ──
  const ranked = useMemo(() => (query.trim() ? searchBy(allNames, query, n => [n], RESULTS) : null), [query, allNames])
  const results = useMemo(
    () => (ranked ? splitAddResults(ranked, { scope: viewScope, examId: focusId, yourExams, index }) : null),
    [ranked, viewScope, focusId, yourExams, index],
  )
  // The switch's counts while searching: the exam in focus's matches, and every match.
  const examMatches = useMemo(
    () => (ranked ? splitAddResults(ranked, { scope: 'exam', examId: focusId, yourExams, index }).yours.length : 0),
    [ranked, focusId, yourExams, index],
  )

  const tagsFor = (name: string) => {
    const mine = yourExamsFor({ name }, yourExams, index)
    if (mine.length === 0) return undefined
    return (
      <>
        {mine.map(e => <ExamLogo key={e.examId} examKey={wikiExamIdToProgressKey(e.examId)} size="xs" />)}
        <span className="min-w-0 truncate">{mine.map(e => e.examLabel).join(', ')}</span>
      </>
    )
  }

  return (
    <Popup onClose={onClose} labelledBy={titleId} className="sm:max-w-2xl">
      <div className="flex items-baseline justify-between gap-3">
        <PopupTitle id={titleId}>Add cards</PopupTitle>
        <button
          type="button"
          onClick={onClose}
          data-testid="add-cards-done"
          className="min-h-11 rounded-md text-base font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Done
        </button>
      </div>

      <label className="flex h-12 shrink-0 items-center gap-2.5 rounded-full border-[1.5px] border-border px-4 focus-within:border-foreground">
        <Search className="h-[18px] w-[18px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search concepts"
          aria-label="Search concepts"
          autoComplete="off"
          spellCheck={false}
          data-testid="add-cards-search"
          className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-foreground/60"
        />
        {query && (
          <button type="button" aria-label="Clear the search" onClick={() => setQuery('')} className="flex h-9 w-9 items-center justify-center rounded-full">
            <X className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
          </button>
        )}
      </label>

      {active && (
        <ExamScopeSwitch
          value={viewScope === 'exam' ? 'yours' : 'all'}
          onChange={next => setScope(next === 'yours' ? 'exam' : 'all')}
          yoursLabel={(
            <>
              <ExamLogo examKey={wikiExamIdToProgressKey(active.examId)} size="xs" />
              <span className="truncate">{active.examLabel}{ranked ? ` · ${examMatches}` : ''}</span>
            </>
          )}
          allLabel={ranked ? `All exams · ${ranked.length}` : 'All exams'}
        />
      )}

      {results ? (
        <div className="flex flex-col gap-5" data-testid="add-results">
          {results.yours.length + results.elsewhere.length === 0 && (
            <p className="px-1 text-base">No concepts match “{query.trim()}”.</p>
          )}
          {results.yours.length > 0 && (
            <ul className="flex flex-col gap-2.5">{results.yours.map(n => tile(n, tagsFor(n)))}</ul>
          )}
          {results.elsewhere.length > 0 && (
            <section aria-label="Not on your exams" className="flex flex-col gap-2">
              <h3 className="px-1 text-[15px] font-bold">Not on your exams</h3>
              <ul className="flex flex-col gap-2.5">
                {results.elsewhere.map(n => tile(n, <span className="truncate">{otherExamsLabel({ name: n }, index)}</span>))}
              </ul>
            </section>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {viewScope === 'exam' && sessionConcepts.length > 0 && (
            <Group title="In today's session" missing={missingOf(sessionConcepts)} onAddAll={() => addAll(sessionConcepts)}>
              <ul className={GRID}>{sessionConcepts.map(n => tile(n))}</ul>
            </Group>
          )}
          {levelledUp.length > 0 && (
            <Group title="Levelled up, not in your deck" missing={levelledUp.length} onAddAll={() => addAll(levelledUp)}>
              <ul className={GRID}>{levelledUp.map(n => tile(n, viewScope === 'all' ? tagsFor(n) : undefined))}</ul>
            </Group>
          )}
          {viewScope === 'exam' && focusSyllabus && (
            <section aria-label="By learning objective" className="flex flex-col">
              <h3 className="px-1 pb-1 text-[15px] font-bold">By learning objective</h3>
              {focusSyllabus.topics.filter(t => t.concepts.length > 0).map((topic, i) => {
                const names = topic.concepts.map(c => c.name)
                const open = openObjective === i
                const inDeck = names.length - missingOf(names)
                return (
                  <div key={topic.name} className="border-b border-border last:border-b-0">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={e => { holdInPlace(e.currentTarget); setOpenObjective(open ? null : i) }}
                      data-testid="add-objective"
                      className="flex min-h-14 w-full items-center gap-3 px-1 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      <span className="min-w-0 flex-1 text-base font-semibold leading-snug">{topic.name}</span>
                      <span className="shrink-0 text-[15px] tabular-nums">{inDeck} of {names.length}</span>
                      <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', open && 'rotate-180')} strokeWidth={2.5} aria-hidden="true" />
                    </button>
                    <Fold open={open}>
                      <div className="flex flex-col gap-3 pb-4">
                        {inDeck < names.length && (
                          // The sheet's one filled button: only one objective is open at a time.
                          <Button size="lg" onClick={() => addAll(names)} data-testid="add-objective-all" className="w-full">
                            Add all {names.length - inDeck}
                          </Button>
                        )}
                        <ul className={GRID}>{names.map(n => tile(n))}</ul>
                      </div>
                    </Fold>
                  </div>
                )
              })}
            </section>
          )}
          {viewScope === 'all' && levelledUp.length === 0 && (
            <p className="px-1 text-base">Search every exam’s concepts above.</p>
          )}
        </div>
      )}
    </Popup>
  )
}
