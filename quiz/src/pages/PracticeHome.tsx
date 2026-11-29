// Practice's home (`/`, docs/redesign-spec.md §7a.1; roadmap X12): the exam in
// focus, the question search, and the ways to practise as cards in Apply's
// shape (`PlaceCard`): **Quiz** (the Quiz screen, `/practice/quiz`: the quiz
// card, Practice Exam and Past papers), **Flashcards** (the deck for the exam
// in focus) and **Projects**: the exam's briefs when it has a project, and
// otherwise a card marked Coming soon whose popup previews the projects being
// built for every exam (`ProjectPreview`, roadmap X13). Each card says what
// the reader last did there.
//
// An old address of this page that asked the quiz builder for something
// (`/?topic=…`, a dashboard autostart, `?concept=`) opens the Quiz screen with
// the same query (`quizScreenRedirect`).

import { useMemo, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { Copy, FlaskConical, ListChecks } from 'lucide-react'
import { CARD_LINK_FOCUS as FOCUS, PlaceCard, StepBar } from '@/components/apply/ApplyParts'
import { LevelSquares } from '@/components/LevelSquare'
import { PlaceTopRow } from '@/components/nav/Places'
import { PracticeSearch } from '@/components/practice/PracticeSearch'
import { AddExamPanel } from '@/components/switcher/ExamScope'
import { ComingSoonTag, ProjectPreview } from '@/components/practice/ProjectPreview'
import { GROUND } from '@/components/ui/OutlineCard'
import { PROJECT_PROGRAMMES } from '@/data/projects'
import { projectCase } from '@/data/pcpaProjects'
import { useAllQuestions } from '@/hooks/useAllQuestions'
import { useAuth } from '@/hooks/useAuth'
import { usePageLabel } from '@/hooks/useBack'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useFlashcards } from '@/hooks/useFlashcards'
import { usePcpaAttempts } from '@/hooks/usePcpaAttempts'
import { useProjectSync } from '@/hooks/useProjectSync'
import { useQuizExamScreen } from '@/hooks/useQuizExamScreen'
import { useSubscription } from '@/hooks/useSubscription'
import { ANSWER_SOLID } from '@/lib/answerState'
import { openAttempts, projectsCount } from '@/lib/apply'
import { attemptOverview, recordTally } from '@/lib/attemptOverview'
import { deckCountLabel, readLastCard } from '@/lib/flashcardDeck'
import { bySyllabus, conceptExamIndex, scopeCards } from '@/lib/flashcardScope'
import { filterQuestions } from '@/lib/parser'
import { attemptRoute, visibleTo } from '@/lib/pcpaAttempt'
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
  const last = lastName ? deck.find(c => c.name.toLowerCase() === lastName.toLowerCase()) : undefined

  return (
    <PlaceCard to="/flashcards" icon={Copy} title="Flashcards" count={deckCountLabel(deck.length)} testId="practice-flashcards">
      {deck.length > 0 && (
        <div className="flex flex-col gap-2.5">
          <LevelSquares states={deck.map(c => levelOf(c.name))} size="sm" className="gap-1" />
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

function ProjectsCard({ examKey }: { examKey: string }) {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const { isPro } = useSubscription()
  // An attempt started on another device shows here once the account has answered.
  useProjectSync(isPro ? userId : null)
  const attempts = usePcpaAttempts(s => s.attempts)
  // Attempts are Pro's: a reader without it has briefs to read, and nothing in progress.
  const open = useMemo(() => (isPro ? openAttempts(attempts.filter(a => visibleTo(a, userId))) : []), [attempts, userId, isPro])
  const briefs = PROJECT_PROGRAMMES.filter(p => p.examKey === examKey).reduce((n, p) => n + p.briefs.length, 0)
  const latest = open[0]
  const brief = latest ? projectCase(latest.caseId) : undefined

  return (
    <PlaceCard to="/project" icon={FlaskConical} title="Projects" count={projectsCount(open.length, briefs)} testId="practice-projects">
      {latest && brief && (
        <Link to={attemptRoute(latest.id)} className={cn('flex flex-col gap-2.5 rounded-lg', FOCUS)} data-testid="practice-attempt">
          <span className="truncate text-base font-semibold">{brief.title}</span>
          <StepBar overview={attemptOverview(latest, brief.questions, recordTally(latest))} size="sm" />
        </Link>
      )}
    </PlaceCard>
  )
}

function ProjectsComingSoon({ examKey, examLabel }: { examKey: string; examLabel: string }) {
  const { isPro } = useSubscription()
  const [open, setOpen] = useState(false)
  return (
    <>
      <PlaceCard
        onOpen={() => setOpen(true)}
        icon={FlaskConical}
        title="Projects"
        tag={<ComingSoonTag />}
        count=""
        testId="practice-projects-soon"
      />
      {open && <ProjectPreview examKey={examKey} examLabel={examLabel} isPro={isPro} onClose={() => setOpen(false)} />}
    </>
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
  const hasProject = !!activeKey && PROJECT_PROGRAMMES.some(p => p.examKey === activeKey)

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
              {activeKey && (hasProject
                ? <ProjectsCard examKey={activeKey} />
                : <ProjectsComingSoon examKey={activeKey} examLabel={active?.examLabel ?? 'this exam'} />)}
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
