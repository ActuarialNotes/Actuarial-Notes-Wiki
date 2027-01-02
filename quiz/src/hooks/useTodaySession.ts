// Today's session for one exam (docs/redesign-spec.md §4.2, §4.3): this hook
// gathers what `lib/todaySession.ts` needs, builds the session once a day at
// the reader's chosen length, keeps it in the browser, and reads it back
// against what has been answered since.
//
// The session's *contents* live in localStorage, keyed by account and exam:
// they are a list for one day and are rebuilt tomorrow. The session *length*
// is one setting for every exam, kept in localStorage and, for "Use this every
// day", on the account (`user_metadata.session_minutes`), so another device
// opens at the same length.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { useRecentMistakes } from '@/hooks/useRecentMistakes'
import { useQuestionAttempts } from '@/hooks/useQuestionAttempts'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { buildMasteryLookup, lookupConceptRecord, resolveConceptState } from '@/lib/conceptMatch'
import type { ConceptMasteryRecord } from '@/lib/mastery'
import type { Question } from '@/lib/parser'
import type { DailyLevelUp } from '@/lib/dailyProgressStore'
import { fromStart, placedObjective, placementFirstQuestion } from '@/lib/placement'
import { planConceptsToday } from '@/lib/planCompletion'
import { linkedConcept, storeSessionMistakes } from '@/lib/quizBuilder'
import { paceForExam, pointsForPace } from '@/lib/quizTiming'
import { localDayKey } from '@/lib/streak'
import { todayISO, type StudyPlan } from '@/lib/studyPlan'
import {
  DEFAULT_SESSION_LENGTH,
  PLAN_LENGTH,
  SESSION_CHOICES,
  askableSession,
  buildCreditedSession,
  buildSession,
  isSessionChoice,
  learnCandidates,
  lengthFor,
  lengthFromStored,
  missesInBank,
  planBudget,
  readSession,
  reviewCandidates,
  secondsPerQuestion,
  sessionBudget,
  sessionMinutes,
  sessionFromStored,
  optionsWithKept,
  sessionIsCurrent,
  sessionIsEmpty,
  sessionRemaining,
  sessionWalk,
  withLength,
  type ConceptStanding,
  type SessionChoice,
  type SessionCredit,
  type SessionOption,
  type SessionSupply,
  type SessionView,
  type StoredLength,
  type StoredSession,
} from '@/lib/todaySession'
import type { WikiExamSyllabus } from '@/lib/wikiParser'
import type { WikiEntryRef } from '@/lib/wikiRoutes'
import { focusFirst } from '@/lib/analyticsInsights'
import { quizScreenPath } from '@/lib/practiceHome'
import { readTodayConcepts, todaySessionKey } from '@/lib/todayConcepts'
import type { SessionQuizPlan } from '@/lib/sessionIntro'
import { drawSessionQuiz, movableConcepts, questionsRightToday, rightToday, settledConcepts, type QuestionHistory } from '@/lib/sessionDraw'
import { useTodayResults } from '@/hooks/useTodayAnsweredQuestions'
import { creditedLinks, localAnsweredAt } from '@/lib/masteryCredit'
import { hasCriticalFinding } from '@/lib/verification'

export const SESSION_LENGTH_KEY = 'actuarial_session_length_v1'
/** Outstanding misses read for Fix: everything waiting, bounded. */
const MISTAKE_LIMIT = 500

export function readLength(accountMinutes: unknown): StoredLength {
  try {
    const raw = localStorage.getItem(SESSION_LENGTH_KEY)
    if (raw) return lengthFromStored(JSON.parse(raw))
  } catch { /* private window */ }
  return lengthFromStored(isSessionChoice(accountMinutes) ? { everyDay: accountMinutes } : null)
}

/** Keep the reader's session length: in the browser, and on the account when asked. */
export function saveSessionLength(userId: string | null, next: StoredLength, toAccount: boolean): void {
  try { localStorage.setItem(SESSION_LENGTH_KEY, JSON.stringify(next)) } catch { /* private window */ }
  if (toAccount && userId) {
    void supabase.auth.updateUser({ data: { session_minutes: next.everyDay } })
  }
}

const sessionKey = todaySessionKey

function readStoredSession(key: string): StoredSession | null {
  try {
    const raw = localStorage.getItem(key)
    return raw ? sessionFromStored(JSON.parse(raw)) : null
  } catch { return null }
}

/**
 * The concepts of today's session for an exam, lower-cased, as the browser
 * holds it: what the exam page outlines. Empty until Today has built the day's
 * session.
 */
export function storedSessionConcepts(userId: string | null, examKey: string, today: string): ReadonlySet<string> {
  return readTodayConcepts(userId, examKey, today)
}

export interface TodaySessionInput {
  userId: string | null
  /** `user_metadata.session_minutes`, when the account carries one. */
  accountMinutes: unknown
  syllabus: WikiExamSyllabus | null
  examKey: string | null
  /** The question bank's label for this exam (`questionExamLabel`). */
  examLabel: string | null
  /** Mastery records for this exam only. */
  examRecords: ConceptMasteryRecord[]
  /** Today's study plan: a paid plan's, or null (a free session). */
  plan: StudyPlan | null
  /** Plan concepts already done today (`planDoneConceptSlugs`). */
  planDone: ReadonlySet<string>
  /** Today's level-ups on this exam: which concepts were New this morning. */
  levelUps: readonly DailyLevelUp[]
  questions: readonly Question[]
  todayAnsweredIds: ReadonlySet<string>
  /** Mastery, the plan or the bank is still loading: don't build yet. */
  loading: boolean
  /**
   * Analytics' Biggest win (`winConcept`, Pro): its misses go first in Fix
   * mistakes. Read when the day's session is built.
   */
  focusConcept?: string | null
}

export interface TodaySession {
  /** Everything the session is built and drawn from has loaded. */
  ready: boolean
  /** The reader's choice today. */
  choice: SessionChoice
  setMinutes: (minutes: SessionChoice, everyDay: boolean) => void
  /** Today's session read against the day; null until it is built, or when nothing is waiting. */
  view: SessionView | null
  /** Built, and nothing was waiting. */
  empty: boolean
  /** The sheet's rows: today's plan first when there is one, then the fixed lengths. */
  options: SessionOption[]
  /** Misses outstanding now, for "Fix" beside a length. */
  launching: boolean
  /**
   * Run what is left of the session as one quiz. With a draw to show, this
   * opens the session intro (`intro`) first; `finishIntro` then launches.
   */
  start: () => void
  /** The quiz Start drew, while its intro plays; null otherwise. */
  intro: SessionQuizPlan | null
  /** Minutes the quiz Start drew takes. */
  introMinutes: number
  /** The intro has played (or was skipped): launch the quiz it showed. */
  finishIntro: () => void
  /** Mark today done once everything has been tried, right or wrong. */
  wrapUp: () => void
  /**
   * Today's plan was finished with work done before it was built counted, all
   * of it right: the day's plan is done though some of its concepts weren't asked.
   */
  planCredited: boolean
  /** Questions missed today and not yet answered right. */
  missedToday: string[]
  fixMissed: () => void
  /** Open a concept of the session in the reader, walking the session's concepts. */
  openConcept: (name: string) => void
  /** Every concept on the syllabus, once each, in syllabus order: the reader's full walk. */
  conceptRefs: WikiEntryRef[]
}

export function useTodaySession(input: TodaySessionInput): TodaySession {
  const { userId, accountMinutes, syllabus, examKey, examLabel, examRecords, plan, planDone, levelUps, questions, todayAnsweredIds, loading, focusConcept = null } = input
  const navigate = useNavigate()
  const openDashboard = useConceptPopup(s => s.openDashboard)
  const today = todayISO()

  // ── Length ────────────────────────────────────────────────────────────────
  const [length, setLength] = useState<StoredLength>(() => readLength(accountMinutes))
  const choice = lengthFor(length, today)
  const saveLength = useCallback((next: StoredLength, toAccount: boolean) => {
    setLength(next)
    saveSessionLength(userId, next, toAccount)
  }, [userId])

  // ── What the session draws from ───────────────────────────────────────────
  const { mistakes, loading: mistakesLoading } = useRecentMistakes(examRecords, examLabel, MISTAKE_LIMIT)
  // Each question's last answer: a question answered right is asked again only
  // when nothing else covers its concept (`lib/sessionDraw.ts`).
  const { byQuestionId: attempts, loading: attemptsLoading, tracked } = useQuestionAttempts()
  // A visitor's answers are only in this browser's record (lib/masteryCredit.ts),
  // which also stands in for an account's while its history loads.
  const history = useMemo(() => {
    const map = new Map<string, QuestionHistory>()
    for (const [id, a] of attempts) map.set(id, { lastCorrect: a.last_correct, lastAnsweredAt: a.last_answered_at })
    for (const [id, at] of localAnsweredAt(userId ?? '')) {
      const known = map.get(id)
      if (!known || known.lastAnsweredAt < at) map.set(id, { lastCorrect: known?.lastCorrect ?? false, lastAnsweredAt: at })
    }
    return map
    // todayAnsweredIds: a quiz finished here has written to the browser's record.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempts, userId, todayAnsweredIds])

  const pace = paceForExam(examLabel)
  // Only questions a quiz can serve: one withheld for an open critical finding
  // is dropped when the quiz opens (`filterQuestions`), and a concept drawn on
  // it would never be asked.
  const examQuestions = useMemo(
    () => (examLabel ? questions.filter(q => q.exam === examLabel && !q.off_syllabus && !q.no_solution && !hasCriticalFinding(q.verification)) : []),
    [questions, examLabel],
  )
  const bankIds = useMemo(() => new Set(examQuestions.map(q => q.id)), [examQuestions])
  const secondsEach = useMemo(() => {
    if (!pace || pace.per !== 'point' || examQuestions.length === 0) return secondsPerQuestion(pace)
    const total = examQuestions.reduce((n, q) => n + pointsForPace(q.points, pace), 0)
    return secondsPerQuestion(pace, total / examQuestions.length)
  }, [pace, examQuestions])

  /** Lower-cased names of the concepts some question in this exam's bank is tagged with. */
  const quizzable = useMemo(() => {
    const set = new Set<string>()
    for (const q of examQuestions) for (const link of q.wiki_link) set.add(linkedConcept(link))
    return set
  }, [examQuestions])

  const now = useMemo(() => new Date(), [])
  const lookup = useMemo(() => buildMasteryLookup(examRecords), [examRecords])
  const standings = useMemo<ConceptStanding[]>(() => {
    if (!syllabus) return []
    const seen = new Set<string>()
    const out: ConceptStanding[] = []
    for (const topic of syllabus.topics) {
      for (const c of topic.concepts) {
        const key = c.name.toLowerCase()
        if (seen.has(key)) continue
        seen.add(key)
        out.push({
          name: c.name,
          state: resolveConceptState(lookup, c, now),
          lastCorrectAt: lookupConceptRecord(lookup, c)?.last_correct_at ?? null,
        })
      }
    }
    return out
  }, [syllabus, lookup, now])

  const achievedToday = useMemo(() => {
    const set = new Set<string>()
    for (const c of standings) {
      if (c.lastCorrectAt && localDayKey(new Date(c.lastCorrectAt)) === today) set.add(c.name.toLowerCase())
    }
    return set
  }, [standings, today])

  const attemptedToday = useMemo(() => {
    const set = new Set<string>()
    if (todayAnsweredIds.size === 0) return set
    for (const q of examQuestions) {
      if (!todayAnsweredIds.has(q.id)) continue
      // Only a concept the answer could move counts as tried: a question that
      // merely mentions Accumulated Value leaves it untried.
      for (const link of creditedLinks(q)) set.add(linkedConcept(link))
    }
    return set
  }, [examQuestions, todayAnsweredIds])

  const movable = useMemo(
    () => movableConcepts(examQuestions, standings, todayAnsweredIds),
    [examQuestions, standings, todayAnsweredIds],
  )

  // Got right today, and nothing left could move it today: done for the
  // session, though the answer moved no level (`settledConcepts`).
  const settledToday = useMemo(() => {
    const missed = new Set(mistakes.filter(m => localDayKey(new Date(m.answeredAt)) === today).map(m => m.question.id))
    return settledConcepts(examQuestions, todayAnsweredIds, missed, movable)
  }, [mistakes, today, examQuestions, todayAnsweredIds, movable])

  // Latest answer today right: done for the session, though one level a day
  // may have kept the concept where it was (`rightToday`). So getting every
  // question right always finishes what it covers.
  const todayResults = useTodayResults()
  const rightTodaySet = useMemo(() => rightToday(examQuestions, todayResults), [examQuestions, todayResults])
  // A miss put right today is fixed whether or not the account has it yet.
  const fixedToday = useMemo(() => questionsRightToday(todayResults), [todayResults])

  // What was got right on this exam before today's session was built. A session
  // already built today keeps the credit it was built with: work done since is
  // read against the session itself.
  const key = examKey ? sessionKey(userId, examKey) : null
  // The session is held with the exam it is for, and swapped during the render
  // that changes exam. In an effect it would be a commit late, and the build
  // effect below would save the last exam's session, misses and all, as this
  // one's whenever this exam's bank is already here.
  const [held, setHeld] = useState(() => ({ key, stored: key ? readStoredSession(key) : null, empty: false }))
  if (held.key !== key) setHeld({ key, stored: key ? readStoredSession(key) : null, empty: false })
  const { stored, empty } = held
  const setStored = useCallback((next: StoredSession | null) => setHeld(h => ({ ...h, stored: next })), [])
  const setEmpty = useCallback((next: boolean) => setHeld(h => ({ ...h, empty: next })), [])
  const credit = useMemo<SessionCredit | null>(() => {
    const kept = key ? readStoredSession(key) : null
    if (kept?.day === today) return kept.credit ?? null
    const wasNew = new Set(levelUps.filter(l => l.from === 'new').map(l => l.conceptSlug.toLowerCase()))
    // The question a placement test led to isn't the day's work: what it alone
    // covered is left out.
    const placed = placementFirstQuestion(examKey)
    const first = examQuestions.find(q => q.id === placed && fixedToday.has(q.id))
    const placedOnly = new Set(first ? creditedLinks(first).map(linkedConcept) : [])
    for (const name of rightToday(examQuestions, todayResults.filter(([id]) => id !== placed))) placedOnly.delete(name)
    const learn: string[] = []
    const review: string[] = []
    for (const c of standings) {
      const name = c.name.toLowerCase()
      if (placedOnly.has(name)) continue
      if (!achievedToday.has(name) && !rightTodaySet.has(name)) continue
      const slug = lookupConceptRecord(lookup, c)?.concept_slug.toLowerCase()
      const fresh = c.state === 'new' || wasNew.has(name) || (slug !== undefined && wasNew.has(slug))
      ;(fresh ? learn : review).push(c.name)
    }
    if (learn.length + review.length === 0) return null
    return { learn, review, questions: examQuestions.filter(q => q.id !== placed && fixedToday.has(q.id)).length }
    // stored: a session built or changed here is read back from the browser.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, stored, today, levelUps, standings, achievedToday, rightTodaySet, lookup, examQuestions, fixedToday, todayResults, examKey])

  const supply = useMemo<SessionSupply>(() => {
    // Oldest first (the hook hands the misses newest first), with the Biggest
    // win's misses ahead of the rest.
    const outstanding = focusFirst(
      [...mistakes].reverse().map(m => m.question.id),
      new Map(mistakes.map(m => [m.question.id, m.question])),
      focusConcept,
    )
    // The next New concepts in syllabus order, and the concepts closest to
    // stepping down a level. Where the exam has a bank, only concepts some
    // question would move today (`movableConcepts`), since the session is a
    // quiz: a concept whose questions were all answered too recently for its
    // level would stay first in Learn and hold up every concept after it.
    const pool = quizzable.size > 0 ? standings.filter(c => movable.has(c.name.toLowerCase())) : standings
    // A reader who took the placement test begins at the objective it found.
    const freeLearn = fromStart(learnCandidates(pool), syllabus?.topics ?? [], placedObjective(examKey))
    const freeReview = reviewCandidates(pool, now, today, iso => localDayKey(new Date(iso)))
    if (plan) {
      // A paid plan: what it introduces today, then what it brings back. A
      // longer session goes on to what the plan introduces next, then the
      // rest of the syllabus, and to what is due for review.
      // Only what the bank can ask: the plan is built that way (lib/bankConcepts.ts),
      // and a plan cached before it was is held to it here.
      // A concept no question would move today is left out, as for a free
      // session: its questions were all answered too recently, so asking
      // them again would move nothing and leave the session open.
      const askable = (n: string) => quizzable.size === 0 || (quizzable.has(n.toLowerCase()) && movable.has(n.toLowerCase()))
      const planConcepts = planConceptsToday(plan).filter(n => !planDone.has(n.toLowerCase()) && askable(n))
      const scheduledNew = new Set(
        plan.assignments
          .filter(a => a.scheduledDate === today && a.initialState === 'new')
          .map(a => a.conceptName.toLowerCase()),
      )
      const learn = plan.status === 'review_mode' ? [] : planConcepts.filter(n => scheduledNew.has(n.toLowerCase()))
      const learnKeys = new Set(learn.map(n => n.toLowerCase()))
      const newNow = new Set(freeLearn.map(n => n.toLowerCase()))
      const upcoming = plan.status === 'review_mode' ? [] : plan.assignments
        .filter(a => a.scheduledDate > today && newNow.has(a.conceptName.toLowerCase()) && askable(a.conceptName) && movable.has(a.conceptName.toLowerCase()))
        .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate))
        .map(a => a.conceptName)
      return {
        mistakes: outstanding,
        learn,
        review: planConcepts.filter(n => !learnKeys.has(n.toLowerCase())),
        more: {
          learn: plan.status === 'review_mode' ? [] : [...upcoming, ...freeLearn],
          review: freeReview,
        },
      }
    }
    return { mistakes: outstanding, learn: freeLearn, review: freeReview }
  }, [mistakes, focusConcept, plan, planDone, today, standings, quizzable, movable, now, syllabus, examKey])

  /**
   * Questions the quiz for these misses and concepts takes when it stops once
   * every concept is covered: the misses, then the fewest questions that
   * cover what they leave. A concept no question is tagged with counts one,
   * its reading.
   */
  const coveredSize = useCallback((items: { fix: readonly string[]; learn: readonly string[]; review: readonly string[] }): number => {
    const askable = (n: string) => quizzable.has(n.toLowerCase())
    const unaskable = [...items.learn, ...items.review].filter(n => !askable(n)).length
    if (examQuestions.length === 0) return items.fix.length + unaskable
    const draw = drawSessionQuiz({
      questions: examQuestions,
      fix: items.fix.map(id => ({ id, concept: null })),
      learn: items.learn.filter(askable),
      review: items.review.filter(askable),
      count: 0,
      fill: false,
      seenIds: todayAnsweredIds,
      history,
      standings,
    })
    return draw.ids.length + unaskable
  }, [quizzable, examQuestions, todayAnsweredIds, history, standings])

  /**
   * Today's plan: `planBudget` says which misses and concepts it holds (all of
   * the plan's, with Fix's share), and the quiz on them, covering each concept
   * once, says how many questions and minutes that is. Null with no plan, or
   * nothing left in it today.
   */
  const planQuestions = useMemo(() => planBudget(supply), [supply])
  const planAsked = useMemo(
    () => (planQuestions === null ? null : coveredSize(buildSession(today, PLAN_LENGTH, 1, planQuestions, supply))),
    [planQuestions, coveredSize, today, supply],
  )
  /**
   * Today's plan with the credit in it: the concepts of the plan already got
   * right are part of its size, since the credit fills them. Null as above.
   */
  const planTotal = useMemo(() => {
    if (!plan || !credit) return planQuestions
    const done = new Set([...credit.learn, ...credit.review].map(n => n.toLowerCase()))
    const waiting = new Set([...supply.learn, ...supply.review].map(n => n.toLowerCase()))
    const inPlan = planConceptsToday(plan).filter(n => done.has(n.toLowerCase()) && !waiting.has(n.toLowerCase())).length
    return (planQuestions ?? 0) + inPlan || null
  }, [plan, credit, planQuestions, supply])
  const planMinutes = planAsked === null ? null : sessionMinutes(planAsked, secondsEach)

  /**
   * A choice as minutes, the budget it draws its concepts with (`n`), and, for
   * today's plan, the questions its quiz asks. Today's plan with nothing to
   * size it by is the default length.
   */
  const sized = useCallback((c: SessionChoice): { minutes: number; n: number; questions?: number } => {
    if (c === PLAN_LENGTH) {
      if (credit && planTotal !== null) {
        const built = buildCreditedSession(today, PLAN_LENGTH, 1, planTotal, supply, credit)
        const done = new Set([...credit.learn, ...credit.review])
        const open = (names: string[]) => names.filter(name => !done.has(name))
        const asked = coveredSize({ fix: built.fix, learn: open(built.learn), review: open(built.review) })
        const questions = asked + built.learn.length + built.review.length - open(built.learn).length - open(built.review).length
        return { minutes: sessionMinutes(questions, secondsEach), n: planTotal, questions }
      }
      if (planQuestions !== null && planMinutes !== null && planAsked !== null) {
        return { minutes: planMinutes, n: planQuestions, questions: planAsked }
      }
      return { minutes: DEFAULT_SESSION_LENGTH, n: sessionBudget(DEFAULT_SESSION_LENGTH, secondsEach) }
    }
    return { minutes: c, n: sessionBudget(c, secondsEach) }
  }, [planQuestions, planMinutes, planAsked, secondsEach, credit, planTotal, today, supply, coveredSize])

  const options = useMemo<SessionOption[]>(() => SESSION_CHOICES
    .filter(c => c !== PLAN_LENGTH || planTotal !== null)
    .map(c => {
      const { minutes, n, questions } = sized(c)
      const built = buildCreditedSession(today, c, minutes, n, supply, credit)
      const counts = { fix: built.fix.length, learn: built.learn.length, review: built.review.length }
      return { choice: c, minutes, counts, ...(questions !== undefined ? { questions } : {}) }
    }), [sized, planTotal, supply, credit, today])

  // ── Today's session, frozen ───────────────────────────────────────────────
  const ready = !!key && !!syllabus && !loading && !mistakesLoading && !attemptsLoading
  const build = useCallback((forChoice: SessionChoice) => {
    if (!key) return
    const { minutes, n, questions } = sized(forChoice)
    const next = buildCreditedSession(today, forChoice, minutes, n, supply, credit)
    if (questions !== undefined) next.questions = questions
    if (forChoice === PLAN_LENGTH && planTotal === null) next.unsized = true
    if (sessionIsEmpty(next)) {
      setStored(null)
      setEmpty(true)
      try { localStorage.removeItem(key) } catch { /* private window */ }
      return
    }
    setEmpty(false)
    setStored(next)
    try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* private window */ }
  }, [key, today, sized, supply, credit, planTotal, setStored, setEmpty])

  useEffect(() => {
    if (!ready || empty) return
    if (!sessionIsCurrent(stored, today, choice, planTotal !== null)) { build(choice); return }
    if (!key || quizzable.size === 0) return
    if (!missesInBank(stored, bankIds)) {
      // Another exam's session, saved under this one: drop it, its credit
      // included, and the next pass builds this exam's own.
      try { localStorage.removeItem(key) } catch { /* private window */ }
      setStored(null)
      return
    }
    const kept = askableSession(stored, name => quizzable.has(name.toLowerCase()))
    if (kept === stored) return
    if (sessionIsEmpty(kept)) { build(choice); return }
    setStored(kept)
    try { localStorage.setItem(key, JSON.stringify(kept)) } catch { /* private window */ }
  }, [ready, empty, stored, today, choice, build, planTotal, key, quizzable, bankIds, setStored])

  const setMinutes = useCallback((next: SessionChoice, everyDay: boolean) => {
    setEmpty(false)
    saveLength(withLength(length, next, today, everyDay), everyDay)
  }, [length, today, saveLength, setEmpty])

  const planCredited = !!plan && choice === PLAN_LENGTH && !!stored?.credit

  const mistakeById = useMemo(() => new Map(mistakes.map(m => [m.question.id, m])), [mistakes])
  const keptView = useMemo(() => {
    if (!sessionIsCurrent(stored, today, choice, planTotal !== null)) return null
    return readSession(stored, {
      // Until the misses have loaded nothing reads as fixed.
      isOutstanding: id => !fixedToday.has(id) && (mistakesLoading || mistakeById.has(id)),
      answeredToday: id => todayAnsweredIds.has(id),
      conceptAttempted: name => attemptedToday.has(name.toLowerCase()),
      conceptAchieved: name => achievedToday.has(name.toLowerCase()) || settledToday.has(name.toLowerCase()) || rightTodaySet.has(name.toLowerCase()),
      conceptOfMistake: id => mistakeById.get(id)?.problemConcepts[0]?.name ?? null,
    })
  }, [stored, today, choice, planTotal, mistakesLoading, mistakeById, todayAnsweredIds, attemptedToday, achievedToday, settledToday, rightTodaySet, fixedToday])

  /**
   * What Start would draw now from what is left of the session: the same
   * inputs the quiz is launched with, so the card's minutes are the minutes
   * Start's quiz takes. Null with nothing askable (an exam with no bank).
   */
  const drawInput = useCallback((v: SessionView) => {
    const { fixIds, concepts } = sessionRemaining(v)
    const askable = concepts.filter(c => quizzable.has(c.toLowerCase()))
    const learn = new Set(
      v.steps.filter(s => s.kind === 'learn').flatMap(s => s.items.map(i => i.key.toLowerCase())),
    )
    // Today's plan covers each concept once, the misses counting for the
    // concepts they are on. A length in minutes wants one question for each
    // concept still to do, whether or not a question is tagged with its name,
    // so it tops up to that.
    const fill = choice !== PLAN_LENGTH
    const count = fill ? concepts.length : 0
    const learnAskable = askable.filter(c => learn.has(c.toLowerCase()))
    return {
      fixIds, concepts, askable, learnAskable, count, fill,
      input: {
        questions: examQuestions,
        fix: fixIds.map(id => ({ id, concept: mistakeById.get(id)?.problemConcepts[0]?.name ?? null })),
        learn: learnAskable,
        review: askable.filter(c => !learn.has(c.toLowerCase())),
        count,
        fill,
        seenIds: todayAnsweredIds,
        history,
        tracked,
        standings,
      },
    }
  }, [quizzable, choice, examQuestions, mistakeById, todayAnsweredIds, history, tracked, standings])

  /**
   * The minutes left: today's plan is sized by the quiz Start would draw now
   * (what is done drops out of it); a length in minutes is the length chosen.
   */
  const minutesLeft = useMemo(() => {
    if (!keptView || choice !== PLAN_LENGTH || keptView.finished || examQuestions.length === 0) return null
    const d = drawInput(keptView)
    if (d.fixIds.length === 0 && d.askable.length === 0) return null
    const ids = drawSessionQuiz(d.input).ids.length
    return ids > 0 ? sessionMinutes(ids, secondsEach) : null
  }, [keptView, choice, examQuestions.length, drawInput, secondsEach])

  const view = useMemo(
    () => (keptView && minutesLeft !== null && minutesLeft !== keptView.minutes ? { ...keptView, minutes: minutesLeft } : keptView),
    [keptView, minutesLeft],
  )

  const shownOptions = useMemo(() => {
    const kept = sessionIsCurrent(stored, today, choice, planTotal !== null) ? stored : null
    return optionsWithKept(options, kept && minutesLeft !== null ? { ...kept, minutes: minutesLeft } : kept)
  }, [options, stored, today, choice, planTotal, minutesLeft])

  // ── Launching ─────────────────────────────────────────────────────────────
  const [launching, setLaunching] = useState(false)
  const allConceptRefs = useMemo<WikiEntryRef[]>(
    () => standings.map(c => ({ kind: 'concept' as const, name: c.name })),
    [standings],
  )
  const openConcept = useCallback((name: string) => {
    if (!view) return
    const walk: WikiEntryRef[] = sessionWalk(view).map(n => ({ kind: 'concept' as const, name: n }))
    const idx = walk.findIndex(r => r.name.toLowerCase() === name.toLowerCase())
    openDashboard(allConceptRefs, walk, 'study-plan', idx === -1 ? 0 : idx, { studyPlanLabel: "Today's session" })
  }, [view, allConceptRefs, openDashboard])

  const launch = useCallback((ids: string[], concepts: string[], learn: string[] = [], count?: number, quiz?: SessionQuizPlan) => {
    if (!examLabel) return
    storeSessionMistakes({
      ids, plan: false, concepts, learn, count,
      ...(quiz && quiz.ids.length > 0 ? { quiz: { ids: quiz.ids, steps: quiz.steps } } : {}),
    })
    setLaunching(true)
    navigate(`${quizScreenPath(examLabel)}&mode=quiz&autostart=1`)
  }, [examLabel, navigate])

  const [intro, setIntro] = useState<{ plan: SessionQuizPlan; minutes: number; go: () => void } | null>(null)
  // Set before the draw's module is fetched: `launching` and `intro` are only
  // set once it arrives, so a second tap meanwhile would launch twice.
  const startingRef = useRef(false)
  // Start pressed while the bank or the record is still loading waits for them:
  // drawn without the bank, the quiz would hold the misses alone, and getting
  // all of it right would leave Learn and Review open.
  const [waiting, setWaiting] = useState(false)
  useEffect(() => { setWaiting(false) }, [key])
  const start = useCallback(() => {
    if (!view || launching || intro || startingRef.current) return
    if (!ready) { setWaiting(true); return }
    const { fixIds, concepts, askable, learnAskable, count, fill, input } = drawInput(view)
    if (fixIds.length === 0 && askable.length === 0) {
      // An exam with no question bank: the session is its reading.
      const first = concepts[0] ?? sessionWalk(view)[0]
      if (first) openConcept(first)
      return
    }
    if (examQuestions.length === 0) {
      // The bank didn't load here: the quiz screen loads it again and covers
      // every concept named, so none is left out.
      const learn = new Set(view.steps.filter(s => s.kind === 'learn').flatMap(s => s.items.map(i => i.key)))
      launch(fixIds, concepts, concepts.filter(c => learn.has(c)), count)
      return
    }
    // The quiz is drawn here, so the intro can show the draw that is then asked.
    // The draw's module is fetched on Start: it is not part of Today's first paint.
    startingRef.current = true
    void import('@/lib/sessionIntro').then(({ hasIntro, planSessionQuiz }) => {
      startingRef.current = false
      const plan = planSessionQuiz(input)
      const go = () => launch(fixIds, askable, learnAskable, count, plan)
      const minutes = fill ? view.minutes : sessionMinutes(plan.ids.length, secondsEach)
      if (hasIntro(plan)) setIntro({ plan, minutes, go })
      else go()
    }, () => { startingRef.current = false; launch(fixIds, askable, learnAskable, count) })
  }, [view, launching, intro, drawInput, launch, openConcept, secondsEach, ready, examQuestions.length])
  useEffect(() => {
    if (!waiting || !ready) return
    setWaiting(false)
    start()
  }, [waiting, ready, start])
  const finishIntro = useCallback(() => {
    if (!intro) return
    intro.go()
    setIntro(null)
  }, [intro])

  const wrapUp = useCallback(() => {
    if (!key || !stored || !view?.tried || view.finished) return
    const next: StoredSession = { ...stored, wrapped: true }
    setStored(next)
    try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* private window */ }
  }, [key, stored, view, setStored])

  const missedToday = useMemo(
    () => mistakes.filter(m => localDayKey(new Date(m.answeredAt)) === today).map(m => m.question.id),
    [mistakes, today],
  )
  const fixMissed = useCallback(() => {
    if (missedToday.length > 0 && !launching) launch(missedToday, [])
  }, [missedToday, launching, launch])

  return {
    choice, setMinutes, ready, view, empty, options: shownOptions, launching: launching || waiting, start,
    intro: intro?.plan ?? null, introMinutes: intro?.minutes ?? 0, finishIntro,
    wrapUp, planCredited: planCredited && !!view?.finished && !view.wrapped, missedToday, fixMissed, openConcept, conceptRefs: allConceptRefs,
  }
}
