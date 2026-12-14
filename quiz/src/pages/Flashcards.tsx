import { createContext, forwardRef, useCallback, useContext, useEffect, useId, useImperativeHandle, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  Maximize2,
  Minimize2,
  MoreHorizontal,
  Plus,
  Repeat,
  RotateCcw,
  X,
} from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { useFlashcards, type FlashCard } from '@/hooks/useFlashcards'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { fetchWikiFile } from '@/lib/github'
import { entryRefToRepoPath } from '@/lib/wikiRoutes'
import type { WikiEntryRef } from '@/lib/wikiRoutes'
import { latestMasteryStates, type MasteryState } from '@/lib/mastery'
import {
  nextIncompleteIndex,
  resolveActiveIndex,
  shouldLockPageScroll,
  shuffled,
  summarizeSession,
  type StudyRating,
} from '@/lib/flashcardStudy'
import { QUIZ_EXAMS } from '@/lib/quizBuilder'
import { deckCountLabel, opensDeck, saveLastCard, toggleBackPart, type CardBackPart } from '@/lib/flashcardDeck'
import {
  bySyllabus,
  conceptExamIndex,
  deckSections,
  otherExamsLabel,
  reorderDeck,
  scopeCards,
  yourExamsFor,
  type ConceptExamIndex,
  type DeckScope,
  type DeckSection,
} from '@/lib/flashcardScope'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useAuth } from '@/hooks/useAuth'
import { localDayKey } from '@/lib/streak'
import { questionExamLabel } from '@/lib/examIds'
import {
  gotCount,
  openingDeck,
  readTodayDeck,
  todayDeckLabel,
  readTodayGot,
  saveTodayGot,
  todayDeckDone,
} from '@/lib/todayDeck'
import { DeckSwitch, ScopeChip, TodayDeckDone, TodayDeckPopup, type DeckChoice } from '@/components/flashcards/TodayDeck'
import { ExamScopeSwitch } from '@/components/switcher/ExamScope'
import { ExamLogo } from '@/components/ExamLogo'
import { AddCardsSheet } from '@/components/flashcards/AddCardsSheet'
import { wikiExamIdToProgressKey, type WikiExamSyllabus } from '@/lib/wikiParser'
import { Button } from '@/components/ui/button'
import { GROUND } from '@/components/ui/OutlineCard'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { WikiArticle } from '@/components/wiki/WikiArticle'
import { extractMathBlockquotes, extractImages, splitDefinition } from '@/lib/wikiMarkdown'
import { ConceptPopup } from '@/components/wiki/ConceptPopup'
import { DeckPopup } from '@/components/flashcards/DeckPopup'
import { FlashcardsMoreMenu } from '@/components/flashcards/FlashcardsMoreMenu'
import { usePracticeOverlay } from '@/stores/practiceOverlay'
import { PRACTICE_HEADER_BUTTON, PracticeHeader } from '@/components/practice/PracticeHeader'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { LevelSquare } from '@/components/LevelSquare'
import { useConceptQuestionCount } from '@/hooks/usePractice'
import { trackFlashcardReviewed } from '@/lib/analytics'
import { playSound, resetSoundCombo } from '@/lib/soundEngine'
import { usePageKeyboard } from '@/hooks/useKeyboard'
import { KeyboardShortcutsHelp } from '@/components/KeyboardShortcutsHelp'
import { NavProgressBar } from '@/components/NavProgressBar'
import { MASTERY_LABEL } from '@/lib/masteryBadge'
import { useTheme } from '@/hooks/useTheme'
import { themedFigureSrc } from '@/lib/figureTheme'
import { useActionBarHeight } from '@/hooks/useActionBarHeight'
import { cn } from '@/lib/utils'

// How the deck is ordered: by exam and syllabus, as the reader dragged it, or shuffled.
type GroupBy = 'exam' | 'custom' | 'shuffle'

// How long one card's "clear" animation (border ring → green flood + checkmark
// → the card collapsing into its own centre and puffing out a ring of little
// lines; see .flashcard-clearing and friends in index.css) runs.
const CLEAR_CARD_MS = 1050

// Gap between one card starting its clear and the next one starting. Shorter
// than the animation itself on purpose: several cards are mid-clear at once, so
// a finished deck reads as one wave rolling down it rather than a queue.
const CLEAR_STAGGER_MS = 230

// …but a twenty-card deck at that cadence outstays its welcome, so the stagger
// tightens as the deck grows: the starts always fit inside this budget.
const CLEAR_SWEEP_BUDGET_MS = 3000

/**
 * How far apart `count` cards should start their clear animations. Never
 * tighter than 90ms: past that the cards stop reading as separate events, and
 * the `fileAway` cue's own throttle would start swallowing them anyway.
 */
function clearStaggerFor(count: number): number {
  if (count <= 1) return CLEAR_STAGGER_MS
  return Math.max(90, Math.min(CLEAR_STAGGER_MS, Math.round(CLEAR_SWEEP_BUDGET_MS / count)))
}

function extractFirstParagraph(markdown: string): string {
  return splitDefinition(markdown).paragraph
}

// How the "+" reaches the Add cards sheet (components/flashcards/AddCardsSheet.tsx). The sheet is owned by the page
// (`AddFlashcardsSheetHost`, mounted by `Flashcards` at the bottom of this
// file), not by the button that opens it: the button is in the deck's top row
// (or the empty deck's middle), and that tree is torn down and rebuilt the
// moment the deck stops being empty. Holding the open state down there meant
// adding your *first* card slammed the sheet shut mid-browse; hoisting it
// above that switch keeps the sheet — and its search text, exam pill and
// scroll position — exactly where it was.
const AddFlashcardsSheetContext = createContext<{ openSheet: () => void }>({ openSheet: () => {} })

// Holds the Add cards sheet for the whole page: the "+" opens it through the
// context, and it stays open — with its search and scroll intact — however
// the deck below it changes shape.
function AddFlashcardsSheetHost({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const openSheet = useCallback(() => setOpen(true), [])
  const ctx = useMemo(() => ({ openSheet }), [openSheet])
  return (
    <AddFlashcardsSheetContext.Provider value={ctx}>
      {children}
      {open && <AddCardsSheet onClose={() => setOpen(false)} />}
    </AddFlashcardsSheetContext.Provider>
  )
}

// ─── Study Session Summary ───────────────────────────────────────────────────

// Shown when every card in the deck has been marked complete via the
// Again / Got it loop. Recaps the session (with the cards that needed extra
// passes) and offers the two natural next steps: clear the finished cards out
// of the deck, or reset the deck and run it again.
function StudySessionSummaryDialog({
  cardNames,
  againCounts,
  onClearCompleted,
  onStudyAgain,
  onClose,
}: {
  cardNames: string[]
  againCounts: Record<string, number>
  onClearCompleted: () => void
  onStudyAgain: () => void
  onClose: () => void
}) {
  const summary = useMemo(() => summarizeSession(cardNames, againCounts), [cardNames, againCounts])
  const titleId = useId()

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <PopupTitle id={titleId}>Deck complete</PopupTitle>
      <p className="text-[17px] leading-normal">
        {deckCountLabel(summary.total)} studied
        {summary.struggled.length > 0
          ? `, ${summary.firstTry} on the first try.`
          : ', all on the first try.'}
      </p>

      {summary.struggled.length > 0 && (
        <div>
          <h3 className="text-[15px] font-bold">Marked Again</h3>
          <ul>
            {summary.struggled.slice(0, 5).map(({ name, againCount }) => (
              <li key={name} className="flex min-h-11 items-center gap-3 border-b border-border text-base last:border-b-0">
                <span className="min-w-0 flex-1 truncate">{name}</span>
                <span className="shrink-0 font-semibold tabular-nums">{againCount}×</span>
              </li>
            ))}
          </ul>
          {summary.struggled.length > 5 && (
            <p className="pt-2 text-[15px]">and {summary.struggled.length - 5} more</p>
          )}
        </div>
      )}

      <div className="flex flex-col gap-2.5">
        <Button size="main" data-sound="study" onClick={onStudyAgain}>
          Study again
        </Button>
        <Button variant="edge" className="h-12 text-base" onClick={onClearCompleted}>
          Clear completed cards
        </Button>
        <button
          type="button"
          onClick={onClose}
          className="min-h-11 rounded-md text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Keep browsing
        </button>
      </div>
    </Popup>
  )
}

// ─── Study Area ───────────────────────────────────────────────────────────────

// Focus mode keeps only the words at full strength: every line, mark and
// control fades to this, and comes back while it is pointed at (on a device
// that can point) or reached by keyboard. A tap leaves no lingering focus
// lit, so a phone stays quiet after the Focus button is pressed.
const FOCUS_QUIET =
  'opacity-25 transition-opacity duration-300 [@media(hover:hover)]:hover:opacity-100 focus-visible:opacity-100 has-[:focus-visible]:opacity-100'

interface FlashcardStudyAreaHandle {
  flip: () => void
  isFlipped: () => boolean
}

const SWIPE_THRESHOLD = 80
const SWIPE_FLY_DISTANCE = 500

// A link on the back of a card opens in the concept reader.
function openInReader(ref: WikiEntryRef): boolean {
  const { open, jumpTo, openAt } = useConceptPopup.getState()
  if (open) jumpTo(ref); else openAt([ref], 0)
  return true
}

// The back of a card is the concept page's own words, set as the redesign sets
// reading text: 17px in the one text colour, each formula in a box outlined in
// the line colour that scrolls sideways.
const BACK_ARTICLE =
  'text-[17px] text-foreground prose-p:leading-normal prose-p:text-foreground prose-strong:text-foreground ' +
  '[&_blockquote[data-math-block]]:my-0 [&_blockquote[data-math-block]]:overflow-x-auto ' +
  '[&_blockquote[data-math-block]]:rounded-[14px] [&_blockquote[data-math-block]]:border ' +
  '[&_blockquote[data-math-block]]:border-border [&_blockquote[data-math-block]]:bg-ground ' +
  '[&_blockquote[data-math-block]]:px-4'

/**
 * One card (docs/redesign-spec.md §7a.3): an outline on the ground holding the
 * concept's name and its level square, and, once flipped, the definition, the
 * formulas and the figures the More menu has switched on. A tap anywhere on it
 * flips it; once flipped, the page's foot carries Again and Got it.
 */
const FlashcardStudyArea = forwardRef<FlashcardStudyAreaHandle, {
  cards: FlashCard[]
  index: number
  level: MasteryState
  isFlashing?: boolean
  reverseCardModes: ReadonlySet<CardBackPart>
  defaultFlipped: boolean
  onNext: () => void
  onPrev: () => void
  hasNext: boolean
  hasPrev: boolean
  // Tells the page which face is up, so the foot can offer Again / Got it.
  onFlippedChange?: (flipped: boolean) => void
  isCompleted: boolean
  // Focus mode: the outline and the marks fade, the words stay.
  quiet?: boolean
  // A card of Today's deck: outlined in today's plan's colour.
  tinted?: boolean
}>(function FlashcardStudyArea({
  cards,
  index,
  level,
  isFlashing,
  reverseCardModes,
  defaultFlipped,
  onNext,
  onPrev,
  hasNext,
  hasPrev,
  onFlippedChange,
  isCompleted,
  quiet = false,
  tinted = false,
}, ref) {
  const inPlan = useInTodaysPlan()
  const [flipped, setFlipped] = useState(defaultFlipped)
  const { theme } = useTheme()
  const [markdown, setMarkdown] = useState<string | null>(null)
  const [loadStatus, setLoadStatus] = useState<'idle' | 'loading' | 'error'>('idle')

  // Swipe-to-navigate (mobile touch only — desktop keeps click-to-flip + Prev/Next buttons)
  const [dragX, setDragX] = useState(0)
  const [swiping, setSwiping] = useState(false)
  const [settling, setSettling] = useState(false)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const horizontalLockRef = useRef(false)
  const dragXRef = useRef(0)

  const current = cards[index]
  // The card on screen. A back that loads after the reader has moved on is
  // dropped, or it would show on the next card (`markdown` is not cleared again).
  const shownRef = useRef<string | null>(null)
  shownRef.current = current ? entryRefToRepoPath(current) : null

  function loadBack(card: typeof current) {
    const path = entryRefToRepoPath(card)
    setLoadStatus('loading')
    fetchWikiFile(path)
      .then(raw => { if (shownRef.current === path) { setMarkdown(raw); setLoadStatus('idle') } })
      .catch(() => { if (shownRef.current === path) setLoadStatus('error') })
  }

  useEffect(() => {
    setFlipped(defaultFlipped)
    setMarkdown(null)
    if (defaultFlipped) {
      loadBack(cards[index])
    } else {
      setLoadStatus('idle')
    }
  }, [index, defaultFlipped]) // eslint-disable-line react-hooks/exhaustive-deps

  // Reset any in-flight swipe state when the displayed card changes
  useEffect(() => {
    touchStartRef.current = null
    horizontalLockRef.current = false
    dragXRef.current = 0
    setDragX(0)
    setSwiping(false)
    setSettling(false)
  }, [index])

  useImperativeHandle(ref, () => ({ flip: handleFlip, isFlipped: () => flipped }))

  useEffect(() => { onFlippedChange?.(flipped) }, [flipped, onFlippedChange])

  function handleFlip() {
    // Turning a card over is the paper flick, not a button press — the card
    // itself carries data-sound="none" so this is the only cue.
    playSound('page')
    if (!flipped) {
      setFlipped(true)
      trackFlashcardReviewed({ concept: current.name, kind: current.kind })
      if (markdown === null && loadStatus === 'idle') loadBack(current)
    } else {
      setFlipped(false)
    }
  }

  function handleTouchStart(e: React.TouchEvent) {
    if (settling) return
    // Only the flipped (back) face has nested interactive elements (links,
    // buttons) — mirrors the onClick guard below so taps on those don't
    // also start a swipe.
    if (flipped) {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [role="button"], input, select, textarea')) {
        touchStartRef.current = null
        return
      }
    }
    const t = e.touches[0]
    touchStartRef.current = { x: t.clientX, y: t.clientY }
    horizontalLockRef.current = false
  }

  function handleTouchMove(e: React.TouchEvent) {
    const start = touchStartRef.current
    if (!start || settling) return
    const t = e.touches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (!horizontalLockRef.current) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return
      if (Math.abs(dx) <= Math.abs(dy)) {
        // Vertical intent — let the page scroll, abandon swipe tracking
        touchStartRef.current = null
        return
      }
      horizontalLockRef.current = true
      setSwiping(true)
    }
    e.preventDefault()
    dragXRef.current = dx
    setDragX(dx)
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (!horizontalLockRef.current) {
      touchStartRef.current = null
      return
    }
    e.preventDefault()
    touchStartRef.current = null
    horizontalLockRef.current = false
    setSwiping(false)

    const dx = dragXRef.current
    if ((dx <= -SWIPE_THRESHOLD && hasNext) || (dx >= SWIPE_THRESHOLD && hasPrev)) {
      // The card flies off — same cue as the Prev/Next buttons.
      playSound('ruffle')
    }
    if (dx <= -SWIPE_THRESHOLD && hasNext) {
      setSettling(true)
      dragXRef.current = -SWIPE_FLY_DISTANCE
      setDragX(-SWIPE_FLY_DISTANCE)
      setTimeout(() => { onNext(); }, 200)
    } else if (dx >= SWIPE_THRESHOLD && hasPrev) {
      setSettling(true)
      dragXRef.current = SWIPE_FLY_DISTANCE
      setDragX(SWIPE_FLY_DISTANCE)
      setTimeout(() => { onPrev(); }, 200)
    } else {
      setSettling(true)
      dragXRef.current = 0
      setDragX(0)
      setTimeout(() => setSettling(false), 200)
    }
  }

  const definition = markdown ? extractFirstParagraph(markdown) : null
  const allEquations = markdown ? extractMathBlockquotes(markdown) : []
  const cardImages = markdown ? extractImages(markdown) : []

  return (
    <div className="flex flex-col gap-4">
      {/* Flip card */}
      <div
        data-tour="flip-card"
        data-testid="flashcard"
        data-face={flipped ? 'back' : 'front'}
        data-sound="none"
        className={cn(
          'relative flex min-h-[min(50dvh,28rem)] w-full cursor-pointer flex-col gap-[18px] rounded-[26px] border-[1.5px] bg-ground p-6 text-foreground transition-colors duration-300',
          quiet ? 'border-foreground/15' : tinted ? 'border-tint' : 'border-foreground',
          quiet && '[&_blockquote[data-math-block]]:border-transparent',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground',
          !flipped && 'select-none',
          isFlashing && 'flashcard-highlight',
        )}
        style={{
          transform: `translateX(${dragX}px) rotate(${dragX / 20}deg)`,
          opacity: 1 - Math.min(Math.abs(dragX) / SWIPE_FLY_DISTANCE, 1),
          transition: settling ? 'transform 200ms ease, opacity 200ms ease' : 'none',
          touchAction: 'pan-y',
        }}
        onClick={(e) => {
          if (!flipped) { handleFlip(); return }
          // When showing back: flip only if click wasn't on an interactive element
          const target = e.target as HTMLElement
          if (!target.closest('a, button, [role="button"], input, select, textarea')) {
            handleFlip()
          }
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        role={flipped ? undefined : 'button'}
        tabIndex={flipped ? undefined : 0}
        aria-label={flipped ? undefined : `${current.name}, ${MASTERY_LABEL[level]}. Showing the front. Flip`}
        onKeyDown={e => { if (!flipped && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); handleFlip() } }}
      >
        {swiping && Math.abs(dragX) > 20 && (
          <div
            className={`pointer-events-none absolute inset-y-0 z-10 flex items-center ${dragX < 0 ? 'right-3' : 'left-3'}`}
            style={{ opacity: Math.min(Math.abs(dragX) / SWIPE_THRESHOLD, 1) }}
          >
            <div className="rounded-full border-[1.5px] border-foreground bg-ground p-2">
              {dragX < 0
                ? (hasNext ? <ChevronRight className="h-6 w-6" /> : null)
                : (hasPrev ? <ChevronLeft className="h-6 w-6" /> : null)}
            </div>
          </div>
        )}

        {/* The same row on both faces, so the card doesn't jump as it turns. */}
        <div className="flex items-center gap-2.5">
          <span className="min-w-0 flex-1 break-words text-2xl font-bold leading-tight">{current.name}</span>
          <span className={cn('flex shrink-0 items-center gap-2.5', quiet && 'opacity-25 transition-opacity duration-300')}>
            {isCompleted && <CheckMark className="h-6 w-6 shrink-0 text-foreground" label="Completed" />}
            <LevelSquare state={level} size="md" today={inPlan(current.name)} />
          </span>
        </div>

        {flipped && (
          // data-math-scope: the revealed face is one math-focus set (see
          // lib/mathFocus.ts) — each equation is its own article, and
          // Previous/Next should run through all of them.
          <div className="flex flex-col gap-[18px]" data-math-scope="">
            {loadStatus === 'loading' && (
              <div className="flex items-center gap-2 text-base">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Loading…
              </div>
            )}
            {loadStatus === 'error' && (
              <p className="text-base">This card's page didn't load. Check your connection and flip it again.</p>
            )}
            {reverseCardModes.has('definition') && definition && (
              <WikiArticle markdown={definition} onWikiLink={openInReader} className={BACK_ARTICLE} />
            )}
            {reverseCardModes.has('math') && allEquations.map((eq, i) => (
              <WikiArticle key={i} markdown={eq} onWikiLink={openInReader} className={BACK_ARTICLE} />
            ))}
            {reverseCardModes.has('images') && cardImages.map((img, i) => (
              <figure key={i} className="flex flex-col items-center gap-1.5">
                {/* Figures are the point of the card, not a thumbnail: fill the
                    card's width and only clamp on height so a tall one still fits
                    above the foot. */}
                <img src={themedFigureSrc(img.src, theme)} alt={img.alt} className="max-h-[60vh] w-full rounded object-contain" onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }} />
                {img.caption && <figcaption className="text-center text-[13px]">{img.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        <Repeat className={cn('mt-auto h-[26px] w-[26px] shrink-0 self-center', quiet && 'opacity-25')} aria-hidden="true" />
      </div>

    </div>
  )
})

// ─── Main Page ────────────────────────────────────────────────────────────────

// Flashcards, a screen under Practice (docs/redesign-spec.md §7a.3, R17): one
// card at a time between a top row (back, Deck, +, More) and a foot of
// Previous, Focus and Next.
//
// The page proper is `FlashcardsDeck` below; this shell exists only so the
// add-cards sheet outlives it. `FlashcardsDeck` returns two different trees
// either side of "is the deck empty?", so everything it renders is torn down
// the instant the first card lands. Owning the sheet up here keeps it open
// across that switch, so adding your first card leaves you where you were,
// free to add a second.
export default function Flashcards() {
  return (
    <AddFlashcardsSheetHost>
      <FlashcardsDeck />
    </AddFlashcardsSheetHost>
  )
}

/**
 * Which exam the card on screen is from, above it: the exam in focus's logo
 * and the learning objective it sits under, or with all exams, the reader's
 * exams it is on (or, on none of them, the exam it is from in plain text).
 */
function CardContext({
  card, viewScope, focusExamId, yourExams, index, quiet = false, step,
}: {
  card: FlashCard
  viewScope: DeckScope
  focusExamId: string | null
  yourExams: readonly WikiExamSyllabus[]
  index: ConceptExamIndex
  quiet?: boolean
  /** On Today's deck: the session step the card is from. */
  step?: 'Learn' | 'Review'
}) {
  const places = index.get(card.name.toLowerCase()) ?? []
  const focusPlace = focusExamId ? places.find(p => p.examId === focusExamId) : undefined
  let body: ReactNode = null
  if (viewScope === 'exam' && focusExamId) {
    body = (
      <>
        <ExamLogo examKey={wikiExamIdToProgressKey(focusExamId)} size="xs" />
        {step && <span className="shrink-0">{step}</span>}
        {step && focusPlace && <span aria-hidden="true">·</span>}
        {focusPlace && <span className="min-w-0 truncate">{focusPlace.objective}</span>}
      </>
    )
  } else {
    const mine = yourExamsFor(card, yourExams, index)
    body = mine.length > 0 ? (
      <>
        {mine.map(e => <ExamLogo key={e.examId} examKey={wikiExamIdToProgressKey(e.examId)} size="xs" />)}
        <span className="min-w-0 truncate">{mine.map(e => e.examLabel).join(', ')}</span>
      </>
    ) : <span className="min-w-0 truncate">{otherExamsLabel(card, index)}</span>
  }
  return (
    <div className={cn('mb-3 flex min-h-5 items-center gap-2 text-[13px] font-semibold', quiet && 'opacity-25 transition-opacity duration-300')} data-testid="flashcard-exam">
      {body}
    </div>
  )
}

// The most cards the bar draws as a segment each; past it, one plain bar.
const MAX_CARD_SEGMENTS = 24

const FOOT_ARROW =
  'flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground text-foreground ' +
  'transition-colors hover:bg-foreground/10 disabled:opacity-40 disabled:hover:bg-transparent ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

function FlashcardsDeck() {
  const {
    cards, removeCard, clearCards, customOrder, setCustomOrder,
    toggleCompleted, clearCompleted, resetCompleted,
  } = useFlashcards()
  const { openSheet } = useContext(AddFlashcardsSheetContext)
  const { syllabi, exams: yourExams, active: focusExam } = useExamInFocus()
  const { records: masteryRecords } = useConceptMastery()
  const { user } = useAuth()
  // The exam in focus, or every card (docs/redesign-spec.md §7a.3).
  const [scope, setScope] = useState<DeckScope>('exam')
  const popupOpen = useConceptPopup(s => s.open)
  const popupCurrentName = useConceptPopup(s => s.open ? (s.list[s.index]?.name ?? null) : null)
  const [searchParams, setSearchParams] = useSearchParams()
  const highlightName = searchParams.get('highlight')
  const viewParam = searchParams.get('view')
  const navigate = useNavigate()

  // Today's deck (the cards of today's session, read only) or My deck
  // (lib/todayDeck.ts). Until the reader picks, the page opens on Today while
  // today's session has cards; a link to a card or to the Deck opens My deck.
  const [deckPick, setDeckPick] = useState<DeckChoice | null>(null)
  const day = localDayKey(new Date())
  const userId = user?.id ?? null
  const focusExamKey = focusExam ? wikiExamIdToProgressKey(focusExam.examId) : null
  const todayNames = useMemo(
    () => (focusExamKey ? readTodayDeck(userId, focusExamKey, day) : { learn: [], review: [] }),
    [userId, focusExamKey, day],
  )
  const todayAll = useMemo(() => [...todayNames.learn, ...todayNames.review], [todayNames])
  const todayTotal = todayAll.length
  const [todayGot, setTodayGot] = useState<Set<string>>(() => new Set())
  useEffect(() => {
    setTodayGot(focusExamKey ? readTodayGot(userId, focusExamKey, day) : new Set())
  }, [userId, focusExamKey, day])
  function updateTodayGot(next: Set<string>) {
    setTodayGot(next)
    if (focusExamKey) saveTodayGot(userId, focusExamKey, day, next)
  }
  const deck: DeckChoice = focusExamKey
    ? (deckPick ?? openingDeck(todayNames, !!highlightName || opensDeck(viewParam)))
    : 'mine'
  const isToday = deck === 'today'
  const deckSize = isToday ? todayTotal : cards.length
  useEffect(() => {
    if (highlightName || opensDeck(viewParam)) setDeckPick('mine')
  }, [highlightName, viewParam])
  // The list of today's cards, opened from Deck on Today's deck.
  const [todayListOpen, setTodayListOpen] = useState(false)

  const [flashingCard, setFlashingCard] = useState<string | null>(null)
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Names (lowercased) of completed cards currently animating out of the deck
  // before "Clear completed" sweeps them out of the deck.
  const [clearingNames, setClearingNames] = useState<Set<string>>(() => new Set())
  const clearTimersRef = useRef<ReturnType<typeof setTimeout>[]>([])
  const orderedCardsRef = useRef<FlashCard[]>([])
  const prevPopupNameRef = useRef<string | null>(null)
  const studyAreaRef = useRef<FlashcardStudyAreaHandle>(null)

  // The active card is tracked by *name*, never by position. `orderedCards` is
  // rebuilt every time the async data it sorts by lands (syllabus positions,
  // mastery records), and a stored index would quietly follow the slot rather
  // than the card — how "collect Calculus, open the deck" used to leave you
  // looking at Discrete Mathematics. `activeIndex` is derived below, once
  // `orderedCards` exists; `lastIndexRef` keeps the position for the one case
  // the name can't answer (the active card left the deck).
  const [activeName, setActiveName] = useState<string | null>(null)
  const lastIndexRef = useRef(0)

  // Index-shaped setter kept for every caller that thinks in positions ("next
  // card", "the card you tapped"): it resolves against the current order and
  // stores the card's name.
  const setActiveIndex = useCallback((value: number | ((prev: number) => number)) => {
    const list = orderedCardsRef.current
    setActiveName(prev => {
      const names = list.map(c => c.name)
      const prevIndex = resolveActiveIndex(names, prev, lastIndexRef.current)
      const raw = typeof value === 'function' ? value(prevIndex) : value
      const next = Math.min(Math.max(0, raw), Math.max(0, names.length - 1))
      return list[next]?.name ?? prev
    })
  }, [])

  // "Start at the top of whatever the order is now" — shuffling or clearing
  // completed cards rebuilds the deck, so pinning a name would be wrong.
  const resetActiveIndex = useCallback(() => {
    lastIndexRef.current = 0
    setActiveName(null)
  }, [])

  // The Deck popup and the More menu, both opened from the top row.
  const [deckOpen, setDeckOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [focusMode, setFocusMode] = useState(false)
  const [showShortcutsHelp, setShowShortcutsHelp] = useState(false)
  const [groupBy, setGroupBy] = useState<GroupBy>('exam')
  // The order to go back to when Shuffle is switched off.
  const beforeShuffleRef = useRef<GroupBy>('exam')
  // The shuffled deck order (card names) while groupBy === 'shuffle'. Freshly
  // drawn each time shuffle is chosen; newly added cards append at the end.
  const [shuffleOrder, setShuffleOrder] = useState<string[]>([])
  // Per-card "Again" tallies for the current study session (feeds the summary).
  const [againCounts, setAgainCounts] = useState<Record<string, number>>({})
  const [showSessionSummary, setShowSessionSummary] = useState(false)
  // The back of a card shows the definition *and* its formulas out of the box —
  // a concept's equations are half of what a card is for, and a learner who
  // never opens the More menu should still see them. Figures stay opt-in: many
  // concepts carry none, and a figure is the one section that can push the
  // definition off a phone screen.
  const [reverseCardModes, setReverseCardModes] = useState<Set<CardBackPart>>(
    new Set<CardBackPart>(['definition', 'math']),
  )
  const [globalFlip, setGlobalFlip] = useState(false)

  // Lock the page behind focus mode — but only while it is on screen. It
  // unmounts when the deck empties, so a clear/remove that takes the last card
  // has to release the lock too. (The popups lock the page themselves.)
  const lockPageScroll = shouldLockPageScroll({
    deckSize,
    galleryExpanded: false,
    focusMode,
  })
  useEffect(() => {
    if (!lockPageScroll) return
    const before = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = before }
  }, [lockPageScroll])

  // …and drop the overlay state itself, so re-adding a card doesn't drop the
  // reader straight back into a popup or focus mode they never reopened.
  useEffect(() => {
    if (deckSize === 0) {
      setDeckOpen(false)
      setMoreOpen(false)
      setFocusMode(false)
      setTodayListOpen(false)
    }
  }, [deckSize])

  // Focus mode is the desk lamp: its pull chain clicks on the way in and out,
  // however it was toggled (the button, F, Esc, the ground). Not on mount.
  const focusSeen = useRef(focusMode)
  useEffect(() => {
    if (focusSeen.current === focusMode) return
    focusSeen.current = focusMode
    playSound(focusMode ? 'focusOn' : 'focusOff')
  }, [focusMode])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && focusMode) setFocusMode(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [focusMode])

  // Keyboard navigation for the card (off while a popup is open)
  usePageKeyboard({
    ' ': () => { studyAreaRef.current?.flip() },
    'ArrowRight': () => {
      setActiveIndex(i => Math.min(i + 1, orderedCardsRef.current.length - 1))
    },
    'ArrowLeft': () => {
      setActiveIndex(i => Math.max(i - 1, 0))
    },
    '1': () => { if (studyAreaRef.current?.isFlipped()) handleRate('again') },
    '2': () => { if (studyAreaRef.current?.isFlipped()) handleRate('got') },
    's': () => { handleShuffle() },
    'f': () => { setFocusMode(v => !v) },
    '?': () => setShowShortcutsHelp(v => !v),
  }, !deckOpen && !todayListOpen && !moreOpen && !popupOpen && !showShortcutsHelp && !showSessionSummary && deckSize > 0)

  // Reset tracked popup name when popup closes
  useEffect(() => {
    if (!popupOpen) prevPopupNameRef.current = null
  }, [popupOpen])

  // Cancel any in-flight "Clear completed" animation timer on unmount.
  // The ?highlight= flash's timer too: it rewrites the address, so left running
  // past a move to another page it would bring the reader back here.
  useEffect(() => () => {
    clearTimersRef.current.forEach(clearTimeout)
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current)
  }, [])

  // Follow the concept reader: when it moves to a concept in the deck, the
  // card behind it moves too.
  useEffect(() => {
    if (!popupCurrentName || popupCurrentName === prevPopupNameRef.current) return
    prevPopupNameRef.current = popupCurrentName
    const latest = orderedCardsRef.current
    const idx = latest.findIndex(c => c.name.toLowerCase() === popupCurrentName.toLowerCase())
    if (idx >= 0) setActiveIndex(idx)
    setFlashingCard(popupCurrentName)
    const clearId = setTimeout(() => setFlashingCard(null), 1700)
    return () => clearTimeout(clearId)
  }, [popupCurrentName, setActiveIndex])

  // concept name → best mastery state
  const conceptMasteryMap = useMemo(() => latestMasteryStates(masteryRecords, new Date()), [masteryRecords])

  // Sync customOrder when new cards are added
  useEffect(() => {
    const inOrder = new Set(customOrder.map(n => n.toLowerCase()))
    const missing = cards.filter(c => !inOrder.has(c.name.toLowerCase())).map(c => c.name)
    if (missing.length > 0) setCustomOrder([...customOrder, ...missing])
  }, [cards, customOrder, setCustomOrder])

  // The whole deck, in the order chosen: the reader's, a shuffle, or as
  // added (the syllabus order is laid over it below, per heading).
  const deckOrder = useMemo((): FlashCard[] => {
    if (groupBy === 'shuffle' || groupBy === 'custom') {
      const order = groupBy === 'shuffle' ? shuffleOrder : customOrder
      const nameToCard = new Map(cards.map(c => [c.name.toLowerCase(), c]))
      const ordered: FlashCard[] = []
      for (const name of order) {
        const card = nameToCard.get(name.toLowerCase())
        if (card) ordered.push(card)
      }
      for (const card of cards) {
        if (!ordered.some(c => c.name.toLowerCase() === card.name.toLowerCase())) ordered.push(card)
      }
      return ordered
    }
    return [...cards]
  }, [cards, customOrder, groupBy, shuffleOrder])

  // The deck in view (lib/flashcardScope.ts): the exam in focus's cards under
  // its learning objectives, or every card under the reader's exams and then
  // Not on your exams. A reader with no exam in focus sees the whole deck.
  const focusExamId = focusExam?.examId ?? null
  const viewScope: DeckScope = focusExamId ? scope : 'all'
  const examIndex = useMemo(() => conceptExamIndex(syllabi), [syllabi])
  const sections = useMemo((): DeckSection<FlashCard>[] => {
    const inView = scopeCards(deckOrder, viewScope, focusExamId, examIndex)
    if (groupBy !== 'exam') {
      return inView.length > 0 ? [{ id: 'order', title: groupBy === 'shuffle' ? 'Shuffled' : 'Your order', cards: inView }] : []
    }
    const ordered = viewScope === 'exam' && focusExamId ? bySyllabus(inView, focusExamId, examIndex) : inView
    return deckSections(ordered, { scope: viewScope, examId: focusExamId, yourExams, index: examIndex })
      .map(section => (section.examId ? { ...section, cards: bySyllabus(section.cards, section.examId, examIndex) } : section))
  }, [deckOrder, viewScope, focusExamId, examIndex, groupBy, yourExams])

  // The order My deck is studied in: down the headings, each card once.
  const mineCards = useMemo((): FlashCard[] => {
    const seen = new Set<string>()
    const out: FlashCard[] = []
    for (const section of sections) {
      for (const card of section.cards) {
        const key = card.name.toLowerCase()
        if (seen.has(key)) continue
        seen.add(key)
        out.push(card)
      }
    }
    return out
  }, [sections])

  // Today's deck: Learn, then Review (or shuffled). A concept already in My
  // deck is that card; one that isn't yet is drawn all the same. Got it marks
  // it for today only, never in My deck.
  const todayCards = useMemo((): FlashCard[] => {
    const byName = new Map(cards.map(c => [c.name.toLowerCase(), c]))
    let list = todayAll
    if (groupBy === 'shuffle') {
      const pos = new Map(shuffleOrder.map((n, i) => [n.toLowerCase(), i]))
      list = [...list].sort((a, b) => (pos.get(a.toLowerCase()) ?? 1e9) - (pos.get(b.toLowerCase()) ?? 1e9))
    }
    return list.map(name => {
      const base: FlashCard = byName.get(name.toLowerCase()) ?? { kind: 'concept', name, addedAt: 0, exam: focusExamId ?? undefined }
      return { ...base, completedAt: todayGot.has(name.toLowerCase()) ? 1 : undefined }
    })
  }, [cards, todayAll, todayGot, groupBy, shuffleOrder, focusExamId])

  const orderedCards = isToday ? todayCards : mineCards
  orderedCardsRef.current = orderedCards

  // Derived, not stored: re-point at the named active card on every re-sort so
  // the deck can be reordered under the reader without swapping their card.
  const activeIndex = resolveActiveIndex(
    orderedCards.map(c => c.name),
    activeName,
    lastIndexRef.current,
  )
  lastIndexRef.current = activeIndex
  const activeCard: FlashCard | undefined = orderedCards[activeIndex]

  // Focus mode's scroller outlives the card on it, so a new card would open
  // wherever the last one was left — start each one at its top.
  const focusScrollRef = useRef<HTMLDivElement>(null)
  const activeCardName = activeCard?.name
  // Out of focus mode the page itself scrolls, and the same holds: a long back
  // left the next card opening halfway down. The first card is left to the
  // router, which opens a visit at the top and Back where it was left.
  const shownCardRef = useRef<string | undefined>(undefined)
  useEffect(() => {
    focusScrollRef.current?.scrollTo({ top: 0 })
    const previous = shownCardRef.current
    shownCardRef.current = activeCardName
    if (previous !== undefined && activeCardName !== previous) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [activeCardName])

  // Practice's Flashcards card offers to continue where the reader left off.
  useEffect(() => {
    if (activeCardName) saveLastCard(activeCardName)
  }, [activeCardName])

  const completedCount = useMemo(() => cards.filter(c => c.completedAt).length, [cards])

  // Practice, a row of More: a quiz on the card's concept, when the bank has
  // questions on it, opened over the page.
  const practiceConcept = activeCard?.kind === 'concept' ? activeCard.name : null
  const practiceCount = useConceptQuestionCount(practiceConcept)
  const openPractice = usePracticeOverlay(st => st.open)

  // Shuffle is a switch: on draws a fresh order, off goes back to the order
  // the deck was in.
  // Every card either deck can show, once: what a shuffle orders.
  function allNames(): string[] {
    const seen = new Set<string>()
    return [...cards.map(c => c.name), ...todayAll].filter(n => {
      const key = n.toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
  }

  function handleShuffle() {
    if (groupBy === 'shuffle') {
      // Shuffle off is an undo: the deck back in the order it had before.
      playSound('unerase')
      setGroupBy(beforeShuffleRef.current)
      resetActiveIndex()
      return
    }
    beforeShuffleRef.current = groupBy
    playSound('shuffle')
    setShuffleOrder(shuffled(allNames()))
    setGroupBy('shuffle')
    resetActiveIndex()
  }

  // Rate a card and advance to the next unfinished one, wrapping around the
  // deck. "Got it" marks it complete; "Again" tallies a lapse (and
  // un-completes a previously finished card that has slipped). Once nothing is
  // left unfinished, the session summary takes over.
  function applyRating(rating: StudyRating, card: FlashCard, index: number) {
    if (isToday) {
      const key = card.name.toLowerCase()
      const nextGot = new Set(todayGot)
      if (rating === 'got') {
        playSound('correct')
        nextGot.add(key)
      } else {
        resetSoundCombo('correct')
        setAgainCounts(m => ({ ...m, [card.name]: (m[card.name] ?? 0) + 1 }))
        nextGot.delete(key)
      }
      updateTodayGot(nextGot)
      const flags = orderedCards.map(c => nextGot.has(c.name.toLowerCase()))
      const next = nextIncompleteIndex(flags, index)
      // Every card Got it: the page shows today's deck as done, and the deck
      // is squared on the desk (tap, tap, tap) once the last Got it has rung.
      if (next === -1) window.setTimeout(() => playSound('deckSquare'), 380)
      else if (next === index) studyAreaRef.current?.flip()
      else setActiveIndex(next)
      return
    }
    // "Got it" is a right answer like any other — and a run of them climbs in
    // pitch. "Again" is not a mistake, so it keeps the plain press cue the
    // delegated listener already gives it, but it does end the run.
    if (rating === 'got') playSound('correct')
    if (rating === 'again') {
      resetSoundCombo('correct')
      setAgainCounts(m => ({ ...m, [card.name]: (m[card.name] ?? 0) + 1 }))
      if (card.completedAt) toggleCompleted(card.name)
    } else if (!card.completedAt) {
      toggleCompleted(card.name)
    }
    const completedFlags = orderedCards.map((c, i) =>
      i === index ? rating === 'got' : !!c.completedAt)
    const next = nextIncompleteIndex(completedFlags, index)
    if (next === -1) {
      setShowSessionSummary(true)
      // Let the arpeggio for this last card ring before the session fanfare.
      window.setTimeout(() => playSound('complete'), 380)
    } else if (next === index) {
      // Sole unfinished card: the index can't change, so flip it back over for
      // another pass instead.
      studyAreaRef.current?.flip()
    } else {
      setActiveIndex(next)
    }
  }

  function handleRate(rating: StudyRating) {
    const card = orderedCards[activeIndex]
    if (!card) return
    applyRating(rating, card, activeIndex)
  }

  // Navigate to and flash a card when arriving via the ?highlight= URL param.
  // Must be after orderedCards so the dep array re-fires when sort order changes
  // (e.g. conceptToExam populates after syllabi load, reordering cards by exam).
  useEffect(() => {
    if (!highlightName) return
    const idx = orderedCards.findIndex(c => c.name.toLowerCase() === highlightName.toLowerCase())
    if (idx < 0) return
    setActiveIndex(idx)
    const timerId = setTimeout(() => {
      setFlashingCard(highlightName)
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current)
      flashTimerRef.current = setTimeout(() => {
        setFlashingCard(null)
        setSearchParams(prev => {
          const next = new URLSearchParams(prev)
          next.delete('highlight')
          return next
        }, { replace: true })
      }, 1700)
    }, 100)
    return () => clearTimeout(timerId)
  }, [highlightName, orderedCards, setSearchParams, setActiveIndex])

  // Arriving with ?view=deck — from tapping the "Added to Deck" confirmation —
  // opens the Deck popup so the cards just added are what you land on. The
  // param is consumed immediately so a later Back/refresh doesn't reopen it.
  useEffect(() => {
    if (!opensDeck(viewParam)) return
    if (cards.length > 0) setDeckOpen(true)
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      next.delete('view')
      return next
    }, { replace: true })
  }, [viewParam, cards.length, setSearchParams])

  // A card dragged onto another's place in the Deck popup: the cards in view
  // take the new order, the rest keep theirs, and the deck is in the
  // reader's order from then on. The active card is tracked by name, so it
  // follows itself into its new slot.
  function handleReorder(name: string, onto: string) {
    setCustomOrder(reorderDeck(deckOrder.map(c => c.name), orderedCards.map(c => c.name), name, onto))
    setGroupBy('custom')
  }

  // Take out every card in view: the exam's, or the whole deck.
  function removeInView() {
    if (viewScope === 'all') clearCards()
    else for (const card of orderedCards) removeCard(card.name)
    setDeckOpen(false)
  }

  // Go to a card by name — how the Deck popup reaches one. The deck is
  // addressed by name everywhere else too (the `?highlight=` param, the active
  // card), because a position follows the slot and not the card.
  function goToCardByName(name: string) {
    const idx = orderedCards.findIndex(c => c.name.toLowerCase() === name.toLowerCase())
    if (idx < 0) return
    setActiveIndex(idx)
    setFlashingCard(name)
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current)
    flashTimerRef.current = setTimeout(() => setFlashingCard(null), 1700)
  }

  // The foot, measured for whatever else is parked on the bottom edge — the
  // "Return to quiz" pill rides above it (style guide §5.1).
  const footerRef = useRef<HTMLDivElement>(null)
  // Which face the card shows: a flipped card puts Again / Got it in the foot.
  const [cardFlipped, setCardFlipped] = useState(false)
  useActionBarHeight(footerRef, cards.length > 0)

  // The exam in focus or every card, in the Deck popup.
  const scopeSwitch = focusExam && cards.length > 0 ? (
    <ExamScopeSwitch
      value={viewScope === 'exam' ? 'yours' : 'all'}
      onChange={next => { setScope(next === 'yours' ? 'exam' : 'all'); resetActiveIndex() }}
      yoursLabel={(
        <>
          <ExamLogo examKey={wikiExamIdToProgressKey(focusExam.examId)} size="xs" />
          <span className="truncate">{focusExam.examLabel} · {scopeCards(cards, 'exam', focusExam.examId, examIndex).length}</span>
        </>
      )}
      allLabel={`All exams · ${cards.length}`}
      className="mt-4"
    />
  ) : null

  // My deck's exam, a chip under the switch: the exam in focus's cards or all of them.
  const examCardCount = focusExam ? scopeCards(cards, 'exam', focusExam.examId, examIndex).length : 0
  const scopeChip = !isToday && focusExam && cards.length > 0 ? (
    <ScopeChip
      label={viewScope === 'exam'
        ? <><ExamLogo examKey={wikiExamIdToProgressKey(focusExam.examId)} size="xs" /><span className="truncate">{focusExam.examLabel} · {examCardCount}</span></>
        : <span className="truncate">All exams · {cards.length}</span>}
      options={[
        {
          id: 'exam',
          label: <><ExamLogo examKey={wikiExamIdToProgressKey(focusExam.examId)} size="xs" /><span className="truncate">{focusExam.examLabel} · {examCardCount}</span></>,
          picked: viewScope === 'exam',
        },
        { id: 'all', label: <span>All exams · {cards.length}</span>, picked: viewScope === 'all' },
      ]}
      onPick={id => { setScope(id === 'all' ? 'all' : 'exam'); resetActiveIndex() }}
    />
  ) : null

  const todayGotN = gotCount(todayAll, todayGot)
  const todayIsDone = todayDeckDone(todayNames, todayGot)
  const deckSwitch = focusExam ? (
    <DeckSwitch
      value={deck}
      onChange={next => { setDeckPick(next); resetActiveIndex() }}
      todayLabel={todayDeckLabel(todayNames, todayGot)}
      // The count of the deck in view, as Practice's Flashcards card counts it:
      // the exam in focus's cards, or every card when All exams is chosen.
      mineLabel={`My deck · ${viewScope === 'exam' && focusExam ? examCardCount : cards.length}`}
    />
  ) : null

  const levelOf = (name: string): MasteryState => conceptMasteryMap.get(name.toLowerCase()) ?? 'new'

  // A quiz on today's concepts, as the daily email's link draws one: the
  // fewest questions that cover them. Only for an exam with a question bank.
  const practiceToday = focusExam && QUIZ_EXAMS.some(e => e.progressKey === focusExamKey)
    ? () => {
      const names = todayAll.filter(n => !n.includes(','))
      const params = new URLSearchParams({
        exam: questionExamLabel(focusExam), concepts: names.join(','), plan: '1', mode: 'quiz',
      })
      navigate(`/quiz?${params.toString()}`)
    }
    : undefined

  // Today's deck finished, Today's deck with no session yet, or My deck with
  // no cards (or none for the exam in focus): the same top row, then the way on.
  if (!activeCard || (isToday && todayIsDone)) {
    return (
      <>
        <div className={cn(GROUND, 'min-h-dvh')}>
          <div className="mx-auto w-full max-w-xl px-5 pb-16 pt-3">
            <PracticeHeader title="Flashcards" />
            {deckSwitch}
            {isToday && todayIsDone ? (
              <TodayDeckDone
                names={todayAll}
                levelOf={levelOf}
                onPractice={practiceToday}
                onMine={() => { setDeckPick('mine'); resetActiveIndex() }}
                onAgain={handleStudyAgain}
              />
            ) : isToday ? (
              <div className="flex flex-col items-center gap-6 pt-24 text-center" data-testid="today-empty">
                <p className="text-[17px]">Today's cards come from today's session. Open Today to build it.</p>
                <Link
                  to="/dashboard"
                  className="flex h-[52px] items-center justify-center rounded-full bg-primary px-8 text-base font-bold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Open Today
                </Link>
              </div>
            ) : (
              <>
                {scopeChip}
                <div className="flex flex-col items-center gap-6 pt-24 text-center">
                  <p className="text-[17px]">
                    {cards.length === 0 || !focusExam ? 'Your deck is empty.' : `No ${focusExam.examLabel} cards in your deck yet.`}
                  </p>
                  <Button size="main" data-tour="add-flashcards-btn" onClick={openSheet}>
                    <Plus className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                    Add cards
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
        <ConceptPopup />
      </>
    )
  }

  // "Clear completed" — open the deck and play a brief disappear animation on
  // the finished cards, then take them out. Shared by the end-of-session
  // summary, the More menu and the Deck popup's own button so the clear always
  // reads as a deliberate, visible action.
  function handleClearCompleted() {
    // Visual order (not insertion order) so the sweep reads top-to-bottom the
    // same way the deck is laid out on screen.
    const names = orderedCards.filter(c => c.completedAt).map(c => c.name.toLowerCase())
    if (names.length === 0) return
    setShowSessionSummary(false)
    setDeckOpen(true)
    clearTimersRef.current.forEach(clearTimeout)
    clearTimersRef.current = []
    // Each sweep starts its own climb, so the first card off a deck of two
    // sounds the same as the first card off a deck of twenty.
    resetSoundCombo('fileAway')
    // Start the cards in turn — faster than they finish, so their animations
    // overlap into a cascade. Each name is added (never removed) so a card
    // that's finished its own animation stays gone (`.flashcard-clearing` and
    // friends are all fill-mode `both`) while the wave rolls on behind it.
    const stagger = clearStaggerFor(names.length)
    names.forEach((name, i) => {
      const timer = setTimeout(() => {
        playSound('fileAway')
        setClearingNames(prev => new Set(prev).add(name))
      }, i * stagger)
      clearTimersRef.current.push(timer)
    })
    const finalTimer = setTimeout(() => {
      clearCompleted()
      setClearingNames(new Set())
      setAgainCounts({})
      resetActiveIndex()
    }, (names.length - 1) * stagger + CLEAR_CARD_MS)
    clearTimersRef.current.push(finalTimer)
  }

  function handleStudyAgain() {
    if (isToday) updateTodayGot(new Set())
    else resetCompleted()
    if (groupBy === 'shuffle') setShuffleOrder(shuffled(allNames()))
    setAgainCounts({})
    setShowSessionSummary(false)
    resetActiveIndex()
  }

  function closeFocusFromBackdrop(e: React.MouseEvent) {
    if (e.target === e.currentTarget) setFocusMode(false)
  }

  const position = `${activeIndex + 1} of ${orderedCards.length}`
  const cardSegments = orderedCards.length <= MAX_CARD_SEGMENTS
    ? orderedCards.map((c, i) => ({ start: i + 1, label: c.name }))
    : undefined
  // Today's deck in session order is cut into its two steps; shuffled, it isn't.
  const todaySegments = groupBy === 'shuffle'
    ? undefined
    : [
      ...(todayNames.learn.length > 0 ? [{ start: 1, label: 'Learn' }] : []),
      ...(todayNames.review.length > 0 ? [{ start: todayNames.learn.length + 1, label: 'Review' }] : []),
    ]
  const activeStep = isToday
    ? (todayNames.learn.some(n => n.toLowerCase() === activeCard.name.toLowerCase()) ? 'Learn' as const : 'Review' as const)
    : undefined

  return (
    <div className={cn(GROUND, 'min-h-dvh')}>
      {/* The top row and the bar under it. Focus mode covers both. */}
      {!focusMode && (
        <div className="mx-auto w-full max-w-xl px-5 pt-3">
          <PracticeHeader title="Flashcards">
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                data-testid="flashcards-deck"
                aria-haspopup="dialog"
                aria-label={isToday ? `Deck, ${deckCountLabel(orderedCards.length)} today` : `Deck, ${deckCountLabel(orderedCards.length)}`}
                onClick={() => (isToday ? setTodayListOpen(true) : setDeckOpen(true))}
                className={cn(PRACTICE_HEADER_BUTTON, 'w-auto px-4 text-[15px] font-semibold')}
              >
                Deck
              </button>
              {!isToday && (
                <button
                  type="button"
                  data-tour="add-flashcards-btn"
                  aria-label="Add cards"
                  title="Add cards"
                  onClick={openSheet}
                  className={PRACTICE_HEADER_BUTTON}
                >
                  <Plus className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                aria-label="More"
                title="More"
                aria-haspopup="dialog"
                onClick={() => setMoreOpen(true)}
                className={PRACTICE_HEADER_BUTTON}
              >
                <MoreHorizontal className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>
          </PracticeHeader>
          {deckSwitch}
          {scopeChip}
          <NavProgressBar
            className="mt-[18px]"
            current={activeIndex + 1}
            total={orderedCards.length}
            label={`Card ${position}`}
            onScrub={next => setActiveIndex(next - 1)}
            formatValue={n => orderedCards[n - 1]?.name ?? `${n} of ${orderedCards.length}`}
            segments={isToday ? todaySegments : cardSegments}
            trackClassName="rounded-full bg-border"
            fillClassName={isToday ? 'rounded-full bg-tint' : 'rounded-full bg-foreground dark:bg-foreground'}
            segmentClassName="rounded-full bg-border"
          />
        </div>
      )}

      {/* Focus mode: the card alone on the ground. Clicking the ground leaves it. */}
      {focusMode && (
        <div
          className="fixed inset-0 z-[55] bg-ground"
          onClick={() => setFocusMode(false)}
        />
      )}
      {focusMode && (
        <button
          type="button"
          onClick={() => setFocusMode(false)}
          data-sound="none"
          className={cn(PRACTICE_HEADER_BUTTON, 'fixed right-4 top-3 z-[60] bg-ground', FOCUS_QUIET)}
          title="Exit focus mode (Esc)"
          aria-label="Exit focus mode"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      {/* Focus mode locks the page (the backdrop covers it), so the card brings
          its own scroller: a revealed card is often taller than a phone
          screen, and in normal flow under a locked body it could never be
          scrolled to its end. A tap on the scroller's empty space — not on
          the card, and not on anything the card portals out — still closes
          focus mode, as the backdrop beneath it does. */}
      <div
        ref={focusScrollRef}
        className={focusMode ? 'fixed inset-0 z-[56] overflow-y-auto overscroll-contain' : undefined}
        onClick={focusMode ? closeFocusFromBackdrop : undefined}
      >
        <div
          className={cn('mx-auto w-full max-w-xl px-5', cardFlipped ? 'pb-60' : 'pb-40', focusMode ? 'pt-[68px]' : 'pt-[18px]')}
          style={popupOpen ? { paddingBottom: 'calc(var(--concept-split-height, 50vh) + 1.5rem)' } : undefined}
          onClick={focusMode ? closeFocusFromBackdrop : undefined}
        >
          <CardContext card={activeCard} viewScope={isToday ? 'exam' : viewScope} focusExamId={focusExamId} yourExams={yourExams} index={examIndex} quiet={focusMode} step={activeStep} />
          <FlashcardStudyArea
            ref={studyAreaRef}
            cards={orderedCards}
            index={activeIndex}
            level={conceptMasteryMap.get(activeCard.name.toLowerCase()) ?? 'new'}
            isFlashing={flashingCard?.toLowerCase() === activeCard.name.toLowerCase()}
            reverseCardModes={reverseCardModes}
            defaultFlipped={globalFlip}
            onNext={() => setActiveIndex(i => Math.min(i + 1, orderedCards.length - 1))}
            onPrev={() => setActiveIndex(i => Math.max(i - 1, 0))}
            hasNext={activeIndex < orderedCards.length - 1}
            hasPrev={activeIndex > 0}
            onFlippedChange={setCardFlipped}
            isCompleted={!!activeCard.completedAt}
            quiet={focusMode}
            tinted={isToday}
          />
        </div>
      </div>

      <ConceptPopup />

      {showShortcutsHelp && (
        <KeyboardShortcutsHelp
          context="flashcards"
          onClose={() => setShowShortcutsHelp(false)}
        />
      )}

      {showSessionSummary && (
        <StudySessionSummaryDialog
          cardNames={orderedCards.map(c => c.name)}
          againCounts={againCounts}
          onClearCompleted={handleClearCompleted}
          onStudyAgain={handleStudyAgain}
          onClose={() => setShowSessionSummary(false)}
        />
      )}

      {/* The foot: once the card is flipped, Again and Got it — the
          self-assessment loop ("Got it" marks the card complete and jumps to
          the next unfinished card; "Again" keeps it cycling until it sticks),
          both outlined since the screen's filled button is Focus. Under them,
          Previous, Focus, Next. Focus turns focus mode on and off; Practice is
          a row of More. In focus mode both rows fade, Exit focus is an
          outline, and only the card's words stay at full strength. */}
      <div
        ref={footerRef}
        data-testid="flashcards-foot"
        className={cn(
          'fixed bottom-0 left-0 right-0 bg-ground lg:left-[var(--sidebar-width)]',
          focusMode ? 'z-[57]' : 'z-[46]',
        )}
      >
        {cardFlipped && (
          <div className={cn('mx-auto flex w-full max-w-xl items-stretch gap-2.5 px-5 pt-3', focusMode && FOCUS_QUIET)}>
            <Button
              variant="edge"
              className="h-[52px] flex-1 gap-2 text-base"
              onClick={() => handleRate('again')}
              title="Keep this card in rotation (1)"
            >
              <RotateCcw className="h-[18px] w-[18px]" aria-hidden="true" /> Again
            </Button>
            <Button
              variant="edge"
              className="h-[52px] flex-1 gap-2 text-base"
              data-sound="none"
              onClick={() => handleRate('got')}
              title="Mark complete and continue (2)"
            >
              <CheckMark className="h-[18px] w-[18px] text-foreground" /> Got it
            </Button>
          </div>
        )}
        <div className={cn(
          'mx-auto flex w-full max-w-xl items-center gap-2.5 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3',
          focusMode && FOCUS_QUIET,
        )}>
          <button
            type="button"
            disabled={activeIndex === 0}
            data-sound="ruffle"
            aria-label="Previous card"
            title="Previous card"
            onClick={() => setActiveIndex(activeIndex - 1)}
            className={FOOT_ARROW}
          >
            <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            data-testid="flashcards-focus"
            data-sound="none"
            aria-pressed={focusMode}
            title={focusMode ? 'Exit focus (Esc)' : 'Focus mode (F)'}
            onClick={() => setFocusMode(v => !v)}
            className={cn(
              'flex h-[52px] min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-5 text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground',
              focusMode
                ? 'border-[1.5px] border-foreground text-foreground hover:bg-foreground/10'
                : 'bg-primary text-primary-foreground hover:bg-primary/90',
            )}
          >
            {focusMode
              ? <Minimize2 className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              : <Maximize2 className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
            <span className="truncate">{focusMode ? 'Exit focus' : 'Focus'}</span>
          </button>
          <button
            type="button"
            disabled={activeIndex === orderedCards.length - 1}
            data-sound="ruffle"
            aria-label="Next card"
            title="Next card"
            onClick={() => setActiveIndex(activeIndex + 1)}
            className={FOOT_ARROW}
          >
            <ChevronRight className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {todayListOpen && focusExam && (
        <TodayDeckPopup
          examLabel={focusExam.examLabel}
          learn={todayNames.learn}
          review={todayNames.review}
          got={todayGot}
          levelOf={levelOf}
          activeName={activeCard.name}
          onSelect={goToCardByName}
          onClose={() => setTodayListOpen(false)}
        />
      )}

      {deckOpen && !isToday && (
        <DeckPopup
          sections={sections}
          total={orderedCards.length}
          scopeSwitch={scopeSwitch}
          noteFor={card => otherExamsLabel(card, examIndex) || undefined}
          activeName={activeCard.name}
          levels={conceptMasteryMap}
          clearingNames={clearingNames}
          onSelect={goToCardByName}
          onRemove={removeCard}
          onReorder={handleReorder}
          onClearCompleted={handleClearCompleted}
          onRemoveAll={removeInView}
          onRemoveSection={names => { for (const name of names) removeCard(name) }}
          onAdd={() => { setDeckOpen(false); openSheet() }}
          onClose={() => setDeckOpen(false)}
        />
      )}

      {moreOpen && (
        <FlashcardsMoreMenu
          onClose={() => setMoreOpen(false)}
          conceptName={activeCard.name}
          onRead={() => useConceptPopup.getState().openAt(orderedCards, activeIndex)}
          shuffled={groupBy === 'shuffle'}
          onShuffle={handleShuffle}
          backFirst={globalFlip}
          onBackFirst={() => setGlobalFlip(v => !v)}
          backParts={reverseCardModes}
          onBackPart={part => setReverseCardModes(prev => toggleBackPart(prev, part))}
          onPractice={practiceConcept && practiceCount ? () => openPractice(practiceConcept) : undefined}
          completedCount={isToday ? todayGotN : completedCount}
          onClearCompleted={isToday ? undefined : handleClearCompleted}
          onStudyAgain={handleStudyAgain}
          onRemove={isToday ? undefined : () => removeCard(activeCard.name)}
          onShortcuts={() => setShowShortcutsHelp(true)}
        />
      )}
    </div>
  )
}
