// Practice's home (`/`, docs/redesign-spec.md §7a.1; roadmap X12): the exam in
// focus, the question search, and the ways to practise as cards in Apply's
// shape (`PlaceCard`): **Quiz** (the Quiz screen, `/practice/quiz`: the quiz
// card, Practice Exam and Past papers) and **Flashcards** (the deck for the
// exam in focus). Each card says what the reader last did there. Projects is
// Apply's (pages/Apply.tsx).
//
// An old address of this page that asked the quiz builder for something
// (`/?topic=…`, a dashboard autostart, `?concept=`) opens the Quiz screen with
// the same query (`quizScreenRedirect`).

import { useMemo, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { Copy, ListChecks } from 'lucide-react'
import { CARD_LINK_FOCUS as FOCUS, PlaceCard } from '@/components/apply/ApplyParts'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { LevelSquares } from '@/components/LevelSquare'
import { PlaceTopRow } from '@/components/nav/Places'
import { PracticeSearch } from '@/components/practice/PracticeSearch'
import { AddExamPanel } from '@/components/switcher/ExamScope'
import { GROUND } from '@/components/ui/OutlineCard'
import { useAllQuestions } from '@/hooks/useAllQuestions'
import { usePageLabel } from '@/hooks/useBack'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useFlashcards } from '@/hooks/useFlashcards'
import { useQuizExamScreen } from '@/hooks/useQuizExamScreen'
import { ANSWER_SOLID } from '@/lib/answerState'
import { deckCountLabel, readLastCard } from '@/lib/flashcardDeck'
import { bySyllabus, conceptExamIndex, scopeCards } from '@/lib/flashcardScope'
import { filterQuestions } from '@/lib/parser'
import { dayWord, QUIZ_SCREEN, quizCardCount, quizScreenRedirect } from '@/lib/practiceHome'
import { quizExamFor } from '@/lib/quizBuilder'
import { finalSegments } from '@/lib/sessionProgress'
import { readLastSession } from '@/stores/quizStore'
import { cn } from '@/lib/utils'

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

  return (
    <PlaceCard to="/flashcards" icon={Copy} title="Flashcards" count={deckCountLabel(deck.length)} testId="practice-flashcards">
      {deck.length > 0 && (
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

function Home() {
  const { active, activeKey, exams, loading } = useExamInFocus()
  const { topic } = useQuizExamScreen()
  const { questions } = useAllQuestions()
  usePageLabel('Practice')

  const bankCount = useMemo(
    () => (topic ? filterQuestions(questions, { exam: topic }).length : 0),
    [questions, topic],
  )
  const exam = topic ? quizExamFor(topic) : undefined

  return (
    <div className={cn(GROUND, 'min-h-full')} data-testid="practice">
      <div className="mx-auto flex w-full max-w-xl flex-col px-5 pb-24 pt-3 lg:pt-8">
        <PlaceTopRow examKey={activeKey} label={active?.examLabel} testId="practice-exam" desk />
        <h1 className="mt-5 text-[28px] font-bold tracking-tight">Practice</h1>

        {!loading && exams.length === 0 ? (
          <div className="mt-6"><AddExamPanel testId="practice-add-exam" /></div>
        ) : (
          <>
            {topic && <PracticeSearch exam={topic} questions={questions} className="mt-4" />}
            <div className="-mx-2 mt-5 flex flex-col gap-2.5">
              <QuizCard topic={exam ? topic : ''} count={bankCount} />
              <FlashcardsCard examId={active?.examId ?? null} />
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
