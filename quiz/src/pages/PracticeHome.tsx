// Practice's home (`/`, docs/redesign-spec.md §7a.1; roadmap X12): the exam in
// focus, the question search, and the ways to practise as cards in Apply's
// shape (`PlaceCard`): **Quiz** (the Quiz screen, `/practice/quiz`: the quiz
// card and Past papers), **Practice Exam** (a popup: a paper drawn from the
// whole bank) and **Flashcards** (the deck for the
// exam in focus), then **Sprints** (docs/sprints.md) for an exam that has
// them. Each card says what the reader last did there. A reader with no exams
// sees a card for the placement quiz (components/practice/PlacementPopup.tsx)
// and Add an exam instead. Projects is
// Apply's (pages/Apply.tsx).
//
// An old address of this page that asked the quiz builder for something
// (`/?topic=…`, a dashboard autostart, `?concept=`) opens the Quiz screen with
// the same query (`quizScreenRedirect`).

import { lazy, Suspense, useMemo, useState } from 'react'
import questionCounts from 'virtual:question-counts'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { Compass, Copy, FileText, ListChecks, Timer } from 'lucide-react'
import { CARD_LINK_FOCUS as FOCUS, PlaceCard } from '@/components/apply/ApplyParts'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { LevelSquares } from '@/components/LevelSquare'
import { MarksBar } from '@/components/sprint/MarksBar'
import { PracticeExamPopup } from '@/components/practice/PracticeExamPopup'
import { PlaceCover, useExamFamily } from '@/components/nav/PlaceCover'
import { ScrollUpBar } from '@/components/wiki/ScrollUpBar'
import { AddExamPanel } from '@/components/switcher/ExamScope'
import { GROUND } from '@/components/ui/OutlineCard'
import { usePageLabel } from '@/hooks/useBack'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useFlashcards } from '@/hooks/useFlashcards'
import { useAuth } from '@/hooks/useAuth'
import { useQuizExamScreen } from '@/hooks/useQuizExamScreen'
import { ANSWER_SOLID } from '@/lib/answerState'
import { deckCountLabel, readLastCard } from '@/lib/flashcardDeck'
import { bySyllabus, conceptExamIndex, scopeCards } from '@/lib/flashcardScope'
import { PRACTICE_EXAM_LABEL, practiceExamQuestions } from '@/lib/pastExams'
import { dayWord, practiceExamDetail, QUIZ_SCREEN, rowDuration, quizCardCount, quizScreenRedirect } from '@/lib/practiceHome'
import { quizExamFor } from '@/lib/quizBuilder'
import { practiceExamSeconds } from '@/lib/quizTiming'
import { finalSegments } from '@/lib/sessionProgress'
import { lastSprint, loadSprints, SPRINT_EXAMS, SPRINTS_PATH } from '@/lib/sprintStore'
import { readLastSession } from '@/stores/quizStore'
import { cn } from '@/lib/utils'
import { localDayKey } from '@/lib/streak'
import { readTodayDeck, readTodayGot, todayDeckLabel } from '@/lib/todayDeck'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'

// Lazy: it reads the questions, the exam list and the markdown renderer, which
// stay out of first paint.
const PlacementPopup = lazy(() => import('@/components/practice/PlacementPopup'))

/** For a reader with no exams: two or three questions that find where to start (lib/placement.ts). */
function PlacementCard() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <PlaceCard onOpen={() => setOpen(true)} icon={Compass} title="Take a placement quiz" count="" testId="practice-placement">
        <p className="text-[15px]">Two or three easy questions find where you should start.</p>
      </PlaceCard>
      {open && (
        <Suspense fallback={null}>
          <PlacementPopup onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  )
}

function QuizCard({ topic, count }: { topic: string; count: number }) {
  // The last quiz finished on this exam's bank, as the results bar draws it.
  const [last] = useState(readLastSession)
  const states = useMemo(() => {
    if (!last || !topic || last.questions.length === 0) return null
    if (!last.questions.every(q => q.exam === topic)) return null
    return finalSegments(last.questions, last.responses, last.manualGrades ?? {})
  }, [last, topic])
  const right = states?.filter(s => s === 'correct').length ?? 0

  return (
    <PlaceCard to={QUIZ_SCREEN} icon={ListChecks} title="Quiz" count={quizCardCount(count)} testId="practice-quiz">
      {states && last && (
        <div className="flex flex-col gap-2" data-testid="practice-last-quiz">
          <div className="flex justify-between gap-3 text-[15px]">
            <span className="font-semibold">Last quiz · {dayWord(last.completedAt, new Date())}</span>
            <span className="tabular-nums">{right} of {states.length}</span>
          </div>
          <div className="flex gap-[3px]" role="img" aria-label={`${right} of ${states.length} right`}>
            {states.map((s, i) => <span key={i} className={cn('h-1.5 flex-1 rounded-full', ANSWER_SOLID[s])} />)}
          </div>
        </div>
      )}
    </PlaceCard>
  )
}

/**
 * A whole paper drawn from the exam's bank. The card says the real paper's
 * time (its length, with no pace on file) from the build-time count; its
 * popup loads the bank.
 */
function PracticeExamCard({ topic, examLabel, bankCount }: { topic: string; examLabel: string; bankCount: number }) {
  const [open, setOpen] = useState(false)
  const count = Math.min(practiceExamQuestions(topic), bankCount)
  // The time alone where the paper has one: with the count beside it the
  // title is cut short on a phone. The popup says both.
  const seconds = practiceExamSeconds(topic, count)
  return (
    <>
      <PlaceCard
        onOpen={() => setOpen(true)}
        icon={FileText}
        title={PRACTICE_EXAM_LABEL}
        count={seconds === null ? practiceExamDetail(count, null) : rowDuration(seconds)}
        testId="practice-exam-card"
      />
      {open && <PracticeExamPopup topic={topic} examLabel={examLabel} expected={count} onClose={() => setOpen(false)} />}
    </>
  )
}

function FlashcardsCard({ examId }: { examId: string | null }) {
  const cards = useFlashcards(s => s.cards)
  const { syllabi } = useExamInFocus()
  const { levelOf } = useConceptLevels()
  const index = useMemo(() => conceptExamIndex(syllabi), [syllabi])
  const deck = useMemo(() => {
    const scoped = scopeCards(cards, 'exam', examId, index)
    return examId ? bySyllabus(scoped, examId, index) : scoped
  }, [cards, examId, index])
  const [lastName] = useState(readLastCard)
  const inPlan = useInTodaysPlan()
  const planned = useMemo(() => new Set(deck.flatMap((c, i) => (inPlan(c.name) ? [i] : []))), [deck, inPlan])
  const last = lastName ? deck.find(c => c.name.toLowerCase() === lastName.toLowerCase()) : undefined

  // Today's deck (lib/todayDeck.ts): the Flashcards screen opens on it while
  // today's session has cards, so the card shows it then, as that screen's
  // switch counts it. Otherwise My deck, the exam in focus's cards.
  const { user } = useAuth()
  const examKey = examId ? wikiExamIdToProgressKey(examId) : null
  const day = localDayKey(new Date())
  const todayNames = useMemo(
    () => (examKey ? readTodayDeck(user?.id ?? null, examKey, day) : { learn: [], review: [] }),
    [user?.id, examKey, day],
  )
  const todayAll = [...todayNames.learn, ...todayNames.review]
  const showToday = todayAll.length > 0
  const todayGot = useMemo(
    () => (examKey ? readTodayGot(user?.id ?? null, examKey, day) : new Set<string>()),
    [user?.id, examKey, day],
  )
  const count = showToday ? todayDeckLabel(todayNames, todayGot) : deckCountLabel(deck.length)

  return (
    <PlaceCard to="/flashcards" icon={Copy} title="Flashcards" count={count} testId="practice-flashcards">
      {showToday ? (
        <LevelSquares
          states={todayAll.map(name => levelOf(name))}
          today={new Set(todayAll.map((_, i) => i))}
          size="sm"
          className="gap-1"
        />
      ) : deck.length > 0 && (
        <div className="flex flex-col gap-2.5">
          <LevelSquares states={deck.map(c => levelOf(c.name))} today={planned} size="sm" className="gap-1" />
          {last && (
            <Link
              to={`/flashcards?highlight=${encodeURIComponent(last.name)}`}
              className={cn('truncate rounded-md text-[15px]', FOCUS)}
              data-testid="practice-flashcards-continue"
            >
              <span className="font-semibold">Continue at</span> {last.name}
            </Link>
          )}
        </div>
      )}
    </PlaceCard>
  )
}

function SprintsCard({ examKey }: { examKey: string }) {
  const last = useMemo(() => lastSprint(loadSprints(examKey)), [examKey])
  const right = last?.marks.filter(Boolean).length ?? 0
  return (
    <PlaceCard to={SPRINTS_PATH} icon={Timer} title="Sprints" count="90 seconds" testId="practice-sprints">
      {last && (
        <div className="flex flex-col gap-2" data-testid="practice-last-sprint">
          <div className="flex justify-between gap-3 text-[15px]">
            <span className="font-semibold">Last sprint · {dayWord(last.at, new Date())}</span>
            <span className="tabular-nums">{right} right</span>
          </div>
          <MarksBar marks={last.marks} />
        </div>
      )}
    </PlaceCard>
  )
}

function Home() {
  const { active, exams, loading } = useExamInFocus()
  const { topic } = useQuizExamScreen()
  usePageLabel('Practice')
  const family = useExamFamily()

  // Counted at build time (`filterQuestions` with the exam alone): the bank
  // itself is many megabytes, and this page needs only the number.
  const bankCount = topic ? questionCounts[topic.toLowerCase()] ?? 0 : 0
  const exam = topic ? quizExamFor(topic) : undefined

  return (
    <div className={cn(GROUND, family.className, 'min-h-full')} style={family.style} data-testid="practice">
      <ScrollUpBar title="Practice" />
      <div className="mx-auto flex w-full max-w-xl flex-col px-5 pb-24 lg:pt-8" data-arrive="cascade">
        <PlaceCover title="Practice" testId="practice-exam" className="lg:-mx-2" />

        {!loading && exams.length === 0 ? (
          <div className="-mx-2 mt-5 flex flex-col gap-2.5">
            <PlacementCard />
            <AddExamPanel testId="practice-add-exam" browseTo={`${QUIZ_SCREEN}?exams=all`} />
          </div>
        ) : (
          <>
            <div className="-mx-2 mt-5 flex flex-col gap-2.5" data-arrive="cascade">
              <QuizCard topic={exam ? topic : ''} count={bankCount} />
              {exam && bankCount > 0 && <PracticeExamCard topic={topic} examLabel={exam.label} bankCount={bankCount} />}
              <FlashcardsCard examId={active?.examId ?? null} />
              {exam && SPRINT_EXAMS.includes(exam.progressKey) && <SprintsCard examKey={exam.progressKey} />}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default function PracticeHome() {
  const { search } = useLocation()
  const redirect = quizScreenRedirect(search)
  if (redirect) return <Navigate to={redirect} replace />
  return <Home />
}
