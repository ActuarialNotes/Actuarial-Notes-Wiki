import { SolutionSteps } from '@/components/SolutionSteps'
import { Component, lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react'
import { anyBlankFilled, blankKeys, isAnswerCorrect, isMultiPartAnswerComplete, type Question, type SelfGrade } from '@/lib/parser'
import { noAnswerText } from '@/lib/writtenAnswer'
import { pendingAnswerFor, tagPendingAnswer, type PendingAnswer } from '@/lib/pendingAnswer'
import { examDisplayName, wikiRoute } from '@/lib/wikiRoutes'
import { bankLabelFor } from '@/lib/examIds'
import { NOT_FOUND_HEAD, pageHead, type SeoCrumb } from '@/lib/seo'
import {
  buildQuestionSeoPages,
  questionConcepts,
  questionNeighbours,
  questionRoute,
  questionRuns,
  conceptQuizUrl,
} from '@/lib/seoQuestions'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { openConceptOverlay } from '@/hooks/useConceptPopup'
import { slugForLink } from '@/lib/conceptMatch'
import { mentionWalk } from '@/lib/conceptMentions'
import { useWikiPage } from '@/hooks/useWikiPage'
import { usePageHead } from '@/hooks/usePageHead'
import { backLabel, useBack, usePageLabel } from '@/hooks/useBack'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { STEP_NEXT, STEP_PREV } from '@/lib/viewTransition'
import { cn } from '@/lib/utils'
import { MarkdownText, READING_MD_CLASS } from '@/components/MarkdownText'
import { QuestionCard } from '@/components/QuestionCard'
import { SolutionCalculator } from '@/components/SolutionCalculator'
import { ExaminerReportCard, SampleAnswerCards } from '@/components/AnswerReference'
import { Button } from '@/components/ui/button'
import { StickyFoot } from '@/components/ui/StickyFoot'
import { PopupFoot } from '@/components/ui/Popup'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { recordReviewAnswers, type QuizResponse } from '@/stores/quizStore'
import { useAuth } from '@/hooks/useAuth'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useSoundEffects } from '@/hooks/useSoundEffects'
import { loadQuestions } from '@/lib/parsedQuestions'
import { trackQuestionPageAnswered } from '@/lib/analytics'
import type { ExamPage } from '@/lib/examFocus'

// Asked after the first answer; its add-exam code is a chunk of its own.
const ExamDateAsk = lazy(() => import('@/components/question/ExamDateAsk'))

/** A chunk that fails to load leaves the question as it was, with no card. */
class QuietBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

/**
 * One practice question as a page — what a search for "CAS Exam 5 Fall 2013
 * question 4" lands on — answered right here, the way a quiz answers it: pick,
 * confirm, and the solution opens in place. No setup screen and no pre-quiz
 * concept list stand between a reader from a search and the question they
 * searched for. The static file carries the question and never its answer;
 * the solution is the app's, after an answer (or a "Show solution", which
 * banks nothing). The record (name, head, neighbours) is `lib/seoQuestions.ts`,
 * the same one the build writes the page's static file from. See docs/seo.md.
 */
export default function WikiQuestion() {
  const { id = '' } = useParams()
  const { setPageRefs, setExamId, setHeaderBack } = useWikiPage()
  const { syllabi } = useWikiSyllabus()
  const [questions, setQuestions] = useState<Question[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    // The bank it is in, which holds the rest of its paper too.
    loadQuestions({ ids: [id], papers: true })
      .then(all => { if (!cancelled) setQuestions(all) })
      .catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true }
  }, [id])

  // The study guide of the exam whose bank a question is in.
  const guideByBank = useMemo(() => {
    const map = new Map<string, SeoCrumb>()
    for (const s of syllabi) {
      const label = bankLabelFor(s)
      if (!label || map.has(label) || !s.fileName) continue
      map.set(label, { name: examDisplayName(s.fileName), path: wikiRoute({ kind: 'exam', name: s.fileName }) })
    }
    return map
  }, [syllabi])

  // The study guide's page itself, for the exam-date question.
  const examPageByBank = useMemo(() => {
    const map = new Map<string, ExamPage>()
    for (const s of syllabi) {
      const label = bankLabelFor(s)
      if (label && !map.has(label)) map.set(label, s)
    }
    return map
  }, [syllabi])

  const pages = useMemo(
    () => (questions ? buildQuestionSeoPages(questions, q => guideByBank.get(q.exam)) : []),
    [questions, guideByBank],
  )
  const runs = useMemo(() => questionRuns(questions ?? []), [questions])
  const entry = pages.find(p => p.question.id === id)
  const question = entry?.question
  const page = entry?.page
  const missing = failed || (questions !== null && !entry)

  usePageHead(useMemo(() => (missing ? NOT_FOUND_HEAD : page ? pageHead(page) : null), [missing, page]))

  usePageLabel(page?.name)
  const back = useBack({ to: page?.parent?.path ?? '/wiki', label: page?.parent?.name ?? 'Study Guides' })
  // On a phone it stands in the top row; on a wide screen, above the question.
  useEffect(() => { setHeaderBack(back) }, [back, setHeaderBack])
  const concepts = useMemo(() => (question ? questionConcepts(question) : []), [question])
  const { previous, next, position, total } = question ? questionNeighbours(runs, question) : {}
  const nameOf = (q: Question) => pages.find(p => p.question.id === q.id)?.page.name ?? q.id

  useEffect(() => {
    setExamId(null)
    setPageRefs(concepts.map(name => ({ kind: 'concept' as const, name })))
  }, [concepts, setExamId, setPageRefs])

  return (
    <div className="calculator-page flex min-h-full max-w-3xl flex-col">
      <Link to={back.to} state={RESTORE_SCROLL} onClick={back.onLinkClick} aria-label={backLabel(back)} className="mb-5 inline-flex items-center gap-1 self-start max-lg:hidden text-xs text-muted-foreground hover:text-foreground">
        <ChevronLeft className="h-4 w-4" /> {back.label}
      </Link>

      {!questions && !failed && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading question…
        </div>
      )}
      {missing && <p className="text-sm text-muted-foreground">There's no question {id}.</p>}

      {question && page && (
        <>
          <header className="mb-6 space-y-3">
            <div className="space-y-1">
              <h1 className="text-xl font-bold tracking-tight sm:text-2xl">{page.name}</h1>
              {question.no_solution && (
                <p className="text-sm text-muted-foreground">{noAnswerText(question)}</p>
              )}
              {question.off_syllabus && (
                <p className="text-sm text-muted-foreground">Not on a current syllabus. Kept for the record.</p>
              )}
            </div>
          </header>

          <QuestionPractice
            key={question.id}
            question={question}
            next={next}
            stepper={total !== undefined && total > 1
              ? { previous, next, position: position!, total, nameOf }
              : undefined}
            concepts={concepts}
            examPage={examPageByBank.get(question.exam)}
          />
        </>
      )}
    </div>
  )
}

interface Stepper {
  previous?: Question
  next?: Question
  position: number
  total: number
  nameOf: (q: Question) => string
}

/**
 * One step along the question's paper or set, either side of the foot's
 * button: "‹ Check ›". Moving along the paper never needs an answer first,
 * and each step slides the way it goes (`STEP_NEXT` / `STEP_PREV`).
 */
function StepLink({ to, dir, nameOf }: { to?: Question; dir: 'prev' | 'next'; nameOf: (q: Question) => string }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  // 44px steps, outlined as the redesign's controls are (style guide §13.4).
  const shape = 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px]'
  if (!to) return <span aria-hidden className={cn(shape, 'border-border text-muted-foreground/40')}><Icon className="h-5 w-5" /></span>
  return (
    <Link
      to={questionRoute(to.id)}
      state={dir === 'prev' ? STEP_PREV : STEP_NEXT}
      aria-label={`${dir === 'prev' ? 'Previous' : 'Next'}: ${nameOf(to)}`}
      className={cn(shape, 'border-foreground text-foreground transition-colors hover:bg-foreground/10')}
    >
      <Icon className="h-5 w-5" />
    </Link>
  )
}

/**
 * The question, answerable in place — the quiz's own QuestionCard on local
 * state, so answering here never touches a quiz the reader has open elsewhere
 * (`quizStore`) or puts up its Return pill. Pick an answer and confirm it (a
 * second tap on the picked option confirms too, as in a quiz), and the
 * solution opens under it; a written part is graded against the sample answer.
 *
 * The answer is banked once, when the reader leaves the question — another
 * page, the next question, or the tab closing — through recordReviewAnswers,
 * the writes a finished quiz performs: mastery, the attempt history, the day's
 * stats. Leaving is what lets a written part's self-grade, given after the
 * answer, count with it. "Show solution" without an answer banks nothing: a
 * skip is not a miss.
 */
export function QuestionPractice({ question, next, stepper, concepts, examPage, inPopup = false }: {
  question: Question
  next?: Question
  /** Where the question stands in its paper or set: the foot's steps either way. */
  stepper?: Stepper
  /** The concepts the question is tagged with; the first is the "Practice" quiz. The solution lists them all. */
  concepts: string[]
  /** The study guide whose bank holds the question: whose date is asked after an answer. */
  examPage?: ExamPage
  /** Drawn in a popup over another page (the knowledge graph): the foot is the popup's. */
  inPopup?: boolean
}) {
  const { user } = useAuth()
  const { records: masteryRecords } = useConceptMastery()
  const { play, resetCombo } = useSoundEffects()
  const location = useLocation()
  const [pending, setPending] = useState<PendingAnswer | null>(null)
  const [response, setResponse] = useState<QuizResponse | null>(null)
  const [manualGrades, setManualGrades] = useState<Record<string, SelfGrade>>({})
  const [revealed, setRevealed] = useState(false)
  const shownAt = useRef(Date.now())

  const pendingAnswer = pendingAnswerFor(pending, question)
  const answered = response !== null
  const done = answered || revealed
  const isMultiPart = question.type === 'multi-part'
  const canConfirm = isMultiPart
    ? pendingAnswer !== null && isMultiPartAnswerComplete(question, pendingAnswer)
    : pendingAnswer !== null

  // Bank the answer on the way out — every exit path, exactly once.
  const saveRef = useRef<() => void>(() => {})
  const savedRef = useRef(false)
  saveRef.current = () => {
    if (savedRef.current || !response) return
    savedRef.current = true
    void recordReviewAnswers(user?.id ?? null, [question], { [question.id]: response }, masteryRecords, manualGrades, { source: 'page' })
  }
  useEffect(() => {
    const onHide = () => saveRef.current()
    window.addEventListener('pagehide', onHide)
    return () => {
      window.removeEventListener('pagehide', onHide)
      saveRef.current()
    }
  }, [])

  function commit(answer: string) {
    if (answered) return
    const correct = isAnswerCorrect(question, answer)
    if (correct) play('correct')
    else resetCombo('correct')
    trackQuestionPageAnswered({ question_id: question.id, exam: question.exam, is_correct: correct })
    setResponse({ chosen: answer, timeSpent: Math.round((Date.now() - shownAt.current) / 1000) })
    setPending(null)
  }

  function handleAnswer(answer: string) {
    if (done) return
    // A multiple selection arrives as the whole set ticked; nothing ticked is
    // no answer. Like a multi-part answer, it waits for Confirm Answer.
    if (question.type === 'multiple-select' || question.type === 'matching') setPending(tagPendingAnswer(question, answer || null))
    // Fill in the blank waits for Confirm Answer too; every blank empty is no answer.
    else if (question.type === 'fill-in') setPending(tagPendingAnswer(question, anyBlankFilled(answer) ? answer : null))
    // A multi-part answer arrives part by part; it waits for Confirm Answer.
    else if (!isMultiPart && answer === pendingAnswer) commit(answer)
    else setPending(tagPendingAnswer(question, answer))
  }

  const setGrade = (key: string, grade: SelfGrade) => setManualGrades(prev => ({ ...prev, [key]: grade }))
  const partGrade = (label: string, grade: SelfGrade) => setGrade(`${question.id}__${label}`, grade)

  const concept = concepts[0]

  // The question's concepts as the reader names them — what the quiz marks
  // where the text writes one out (its "Tap concepts to read them", on).
  const conceptNames = useMemo(() => {
    const names = question.wiki_link.map(slugForLink).filter((n): n is string => !!n)
    return names.length > 0 ? [...new Set(names)] : undefined
  }, [question])

  // A concept named in the text opens in the reader over the page, walking
  // every mention on the card, as in a quiz.
  function handleMentionClick(e: React.MouseEvent<HTMLDivElement>) {
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-concept-mention]')
    if (!target) return
    e.preventDefault()
    const mentions = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[data-concept-mention]'))
    const { list } = mentionWalk(mentions.map(el => el.dataset.conceptMention ?? ''))
    const name = (target.dataset.conceptMention ?? '').toLowerCase()
    openConceptOverlay(list.map(r => r.name), Math.max(0, list.findIndex(r => r.name.toLowerCase() === name)))
  }

  // The concept rows under the solution open the reader over the page.
  const openTagged = (links: string[], index: number) =>
    openConceptOverlay(links.map(link => slugForLink(link) ?? link), index)
  // The foot keeps one shape from question to question (‹ one button ›), so
  // stepping along a paper never moves it: Check until the question is
  // answered (or its solution shown), then the next question, or the
  // concept's quiz where there is no next. With a next, the concept's quiz is
  // a row under the solution rather than a second button in the foot.
  const practiceTo = concept ? conceptQuizUrl(concept, question.exam) : null
  return (
    <>
      <div className="space-y-4">
        {/* The quiz's card, drawn the quiz's way: concepts the text names
            tappable, and once answered, the session's feedback layout (the
            question folded, your answer and the right one, the solution, the
            concepts to read). Show solution alone locks the card and leaves
            the solution to the panel under it, as no answer was given. */}
        <div onClick={handleMentionClick}>
        <QuestionCard
          question={question}
          selectedAnswer={response?.chosen ?? pendingAnswer}
          onAnswer={handleAnswer}
          showExplanation={answered}
          isLocked={done}
          feedback
          onOpenConcept={openTagged}
          conceptNames={conceptNames}
          selfGrade={question.type === 'free-entry' ? manualGrades[question.id] : undefined}
          onSelfGrade={question.type === 'free-entry' && answered ? grade => setGrade(question.id, grade) : undefined}
          partManualGrades={isMultiPart ? manualGrades : undefined}
          onPartManualGrade={isMultiPart && answered ? partGrade : undefined}
          essaySelfGrades={isMultiPart ? manualGrades : undefined}
          onEssaySelfGrade={isMultiPart && answered ? partGrade : undefined}
        />
        </div>

        {!done && !question.no_solution && (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Show solution
          </button>
        )}

        {revealed && !answered && <SolutionPanel question={question} />}

        {done && (
          <div className="space-y-6 pt-2">
            {answered && examPage && (
              <QuietBoundary>
                <Suspense fallback={null}>
                  <ExamDateAsk page={examPage} />
                </Suspense>
              </QuietBoundary>
            )}
            {next && practiceTo && (
              <Link to={practiceTo} className={buttonVariants({ variant: 'edge', size: 'lg', className: 'w-full min-w-0' })}>
                <span className="truncate">Practice {concept}</span>
              </Link>
            )}
            {answered && !user && (
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                Your answers are only saved in this browser.
                <Link to="/auth" state={{ from: location.pathname }} className="font-semibold text-foreground underline-offset-4 hover:underline">
                  Create account
                </Link>
              </p>
            )}
          </div>
        )}
      </div>

      {(!done || next || practiceTo || stepper) && (
        <Foot inPopup={inPopup}>
          {stepper && (
            <p className="-mb-1 text-center text-xs font-semibold tabular-nums">
              {stepper.position}<span className="font-normal text-muted-foreground"> of {stepper.total}</span>
            </p>
          )}
          <nav aria-label={stepper ? 'More questions from this set' : undefined} className="flex items-center gap-2.5">
            {stepper && <StepLink to={stepper.previous} dir="prev" nameOf={stepper.nameOf} />}
            <div className="flex h-[58px] min-w-0 flex-1 flex-col">
              {!done ? (
                <Button
                  size="main"
                  disabled={!canConfirm}
                  onClick={() => pendingAnswer !== null && commit(pendingAnswer)}
                >
                  Check
                </Button>
              ) : next ? (
                <Link to={questionRoute(next.id)} state={STEP_NEXT} className={buttonVariants({ size: 'main', className: 'min-w-0' })}>
                  Next question <ChevronRight className="h-4 w-4 shrink-0" />
                </Link>
              ) : practiceTo ? (
                <Link to={practiceTo} className={buttonVariants({ size: 'main', className: 'min-w-0' })}>
                  <span className="truncate">Practice {concept}</span>
                </Link>
              ) : null}
            </div>
            {stepper && <StepLink to={stepper.next} dir="next" nameOf={stepper.nameOf} />}
          </nav>
        </Foot>
      )}
    </>
  )
}

/** The question's held foot: the page's, or the popup's when it is drawn over another page. */
function Foot({ inPopup, children }: { inPopup: boolean; children: React.ReactNode }) {
  if (inPopup) return <PopupFoot className="mt-6"><div data-testid="question-foot" className="flex flex-col gap-2.5">{children}</div></PopupFoot>
  return (
    <StickyFoot className="paper-chrome-foot -mx-4 -mb-8 mt-8 px-4 sm:mx-0 sm:px-0" testId="question-foot">
      {children}
    </StickyFoot>
  )
}

/**
 * The solution for a reader who asked to see it without answering: the key,
 * the worked solution and the examiners' report, part by part. Neutral — there
 * is no verdict, because nothing was answered.
 */
function SolutionPanel({ question }: { question: Question }) {
  const parts = question.parts ?? []
  return (
    <section aria-label="Solution" className="min-w-0 space-y-4 overflow-x-auto rounded-lg bg-muted/40 p-4">
      {parts.length === 0 ? (
        <>
          {question.answer && <AnswerKey answer={question.type === 'fill-in' ? blankKeys(question.answer).map((key, i) => `(${i + 1}) ${key}`).join(', ') : question.answer} />}
          {question.explanation && <div data-math-scope><SolutionSteps markdown={question.explanation} className={READING_MD_CLASS} /></div>}
          <SolutionCalculator question={question} />
          {question.examiner_report && <ExaminerReportCard markdown={question.examiner_report} />}
        </>
      ) : parts.map(part => (
        <div key={part.label} className="space-y-2">
          <h2 className="text-sm font-semibold">Part {part.label}</h2>
          {part.answer && <AnswerKey answer={part.answer} />}
          {part.explanation && (part.answer
            ? <div data-math-scope><SolutionSteps markdown={part.explanation} className={READING_MD_CLASS} /></div>
            : <SampleAnswerCards markdown={part.explanation} />)}
          {part.examiner_report && <ExaminerReportCard markdown={part.examiner_report} />}
        </div>
      ))}
    </section>
  )
}

/**
 * A part's key: a figure or a letter on one line, or — when the bank keeps a
 * written part's sample answer in its key, as CAS parts do — the sample answer
 * in the cards the quiz shows it in.
 */
function AnswerKey({ answer }: { answer: string }) {
  if (answer.length > 40 || answer.includes('\n')) return <SampleAnswerCards markdown={answer} />
  return (
    <p className="text-sm text-muted-foreground">
      Answer: <MarkdownText inline className="font-semibold text-foreground">{answer}</MarkdownText>
    </p>
  )
}
