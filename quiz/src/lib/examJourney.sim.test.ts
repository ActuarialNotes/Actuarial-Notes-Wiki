// An exam's whole learning journey, simulated end to end (Exam FM and Exam 5).
//
// Unlike `studyPlanInvariants.test.ts`, whose learner answers each of today's
// plan concepts directly, this learner goes through what the app actually
// does: each morning the plan is generated (`generateStudyPlan`), Today builds
// its session from it the way `hooks/useTodaySession.ts` does (`buildSession`,
// sized by `planBudget` at the exam's pace), Start draws the quiz the way the
// hook does (`planSessionQuiz` over the real FM bank), and every answer reaches
// mastery the way `stores/quizStore.ts` writes it — one event per concept the
// question is tagged with (`slugForLink`), all at the quiz's end time. A written
// question counts as right only with full credit on every part
// (`questionCredit` ≥ 1, `effectiveIsCorrect`), so a part graded Partial or None
// records the whole question as wrong for every concept it is tagged with. Misses
// come back through `buildRecentMistakes`, and the card is read through
// `readSession`.
//
// It is a measurement, not a gate: run with EXAM_JOURNEY=fm or EXAM_JOURNEY=5. It
// writes a JSON report to EXAM_JOURNEY_OUT (default: the OS temp dir) and prints a
// summary. docs/study-plan-fm-journey.md and docs/study-plan-exam5-journey.md are
// the reviews written from it.

import { describe, it, vi } from 'vitest'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { addDays, daysBetween, generateStudyPlan, todayISO, type StudyPlan, type StudyPlanConfig } from './studyPlan'
import { applyAnswer, decayIfStale, emptyRecord, type ConceptMasteryRecord, type MasteryState } from './mastery'
import { buildMasteryLookup, lookupConceptRecord, resolveConceptState, slugForLink } from './conceptMatch'
import { filterQuestions, type Question } from './parser'
import { parseAllQuestions } from './questionParser'
import { parseExamMetadata, parseExamSyllabus, type WikiExamSyllabus } from './wikiParser'
import { questionExamLabel, EXAM_LABEL_TO_ID } from './examIds'
import { linkedConcept } from './quizBuilder'
import { planConceptsToday } from './planCompletion'
import { paceForExam, pointsForPace } from './quizTiming'
import { localDayKey } from './streak'
import { vacationTester } from './studyVacation'
import { computeExamReadiness } from './readiness'
import { buildRecentMistakes, type MistakeResponseRow } from './recentMistakes'
import { planSessionQuiz } from './sessionIntro'
import { askableSyllabus } from './bankConcepts'
import { buildUnaskableConcepts } from './bankConceptsBuild'
import {
  PLAN_LENGTH, buildSession, planTickPct, learnCandidates, planBudget, readSession, reviewCandidates,
  secondsPerQuestion, sessionBudget, sessionIsEmpty, sessionMinutes, sessionRemaining,
  type ConceptStanding, type SessionChoice, type SessionSupply, type StoredSession,
} from './todaySession'

const ROOT = join(__dirname, '../../..')

interface ExamInputs { page: string; bankDir: string }
const EXAMS: Record<string, ExamInputs> = {
  fm: { page: 'Exam FM-2 (SOA).md', bankDir: 'questions/exam-fm' },
  '5': { page: 'Exam 5 (CAS).md', bankDir: 'questions/exam-5' },
}
// FM_JOURNEY=1 was the first spelling, kept so the FM review's command still runs.
const WHICH = process.env.EXAM_JOURNEY ?? (process.env.FM_JOURNEY === '1' ? 'fm' : '')
const RUN = WHICH in EXAMS
const INPUTS: ExamInputs = EXAMS[WHICH] ?? EXAMS.fm!

// ── Inputs: the real syllabus and bank ─────────────────────────────────────────

function loadSyllabus(): WikiExamSyllabus {
  const md = readFileSync(join(ROOT, INPUTS.page), 'utf8')
  const meta = parseExamMetadata(md)
  return parseExamSyllabus(md, meta?.examId ?? '', meta?.examLabel ?? '', meta?.examTopic ?? '', INPUTS.page)
}

function loadQuestions(label: string): Question[] {
  const dir = join(ROOT, INPUTS.bankDir)
  const raw = readdirSync(dir).filter(f => f.endsWith('.md')).map(f => readFileSync(join(dir, f), 'utf8'))
  // filterQuestions drops off-syllabus questions and any with an open critical finding.
  return filterQuestions(parseAllQuestions(raw), { exam: label }).filter(q => q.exam === label && !q.off_syllabus)
}

// ── Learner ───────────────────────────────────────────────────────────────────

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface Learner {
  /** P(correct) by the weakest syllabus concept the question tests, at its level before the quiz. */
  accuracy: Record<MasteryState, number>
  /** P(skipping a day entirely). */
  skipDay: number
  /** How many times a day Start is pressed while the card isn't done. */
  launchesPerDay: number
  /** Days (offset from start) the learner is away. */
  away?: (day: number) => boolean
  /** Of a written part not answered in full, the share graded Partial rather than None. */
  partialShare?: number
}

const PERFECT: Learner = { accuracy: { new: 1, forgotten: 1, level1: 1, level2: 1, level3: 1 }, skipDay: 0, launchesPerDay: 3 }
const REALISTIC: Learner = { accuracy: { new: 0.55, forgotten: 0.6, level1: 0.7, level2: 0.8, level3: 0.88 }, skipDay: 0.08, launchesPerDay: 2 }
const STRUGGLING: Learner = { accuracy: { new: 0.4, forgotten: 0.45, level1: 0.55, level2: 0.65, level3: 0.75 }, skipDay: 0.15, launchesPerDay: 1 }

interface Scenario {
  name: string
  learner: Learner
  start: string
  examDate: string
  readyDate: string | null
  /** null: a free reader, no plan. */
  paid: boolean
  choice: SessionChoice
  strategy?: StudyPlanConfig['targetStrengthLevel']
  vacation?: Pick<StudyPlanConfig, 'restWeekdays' | 'vacationDays'>
  seed: number
  /**
   * What credit a question needs to count as right. 'app' is what the quiz store
   * does (full credit on every part); 'half' is a counterfactual (half credit or
   * more), measured to show what the rule costs.
   */
  creditRule?: 'app' | 'half'
}

/**
 * The credit one question earns: a multiple-choice question is right or wrong;
 * a written question's parts are each Full with the learner's chance, else
 * Partial or None, weighted by their points as `questionCredit` weights them.
 */
function answerCredit(q: Question, p: number, partialShare: number, r: () => number): { credit: number; parts: number } {
  const parts = q.type === 'multi-part' ? (q.parts ?? []) : []
  if (parts.length === 0) return { credit: r() < p ? 1 : 0, parts: 1 }
  const weighted = parts.every(pt => pt.points > 0)
  let earned = 0
  let total = 0
  for (const pt of parts) {
    const w = weighted ? pt.points : 1
    total += w
    if (r() < p) earned += w
    else if (r() < partialShare) earned += w * 0.5
  }
  return { credit: total > 0 ? earned / total : 0, parts: parts.length }
}

// ── One day, as the app runs it ───────────────────────────────────────────────

const RANK: Record<MasteryState, number> = { new: 0, forgotten: 0, level1: 1, level2: 2, level3: 3 }

interface DayLog {
  day: string
  offset: number
  status: StudyPlan['status'] | 'free'
  studied: boolean
  vacation: boolean
  planToday: number
  planLearn: number
  planReview: number
  planUnaskable: string[]
  sessionMinutes: number
  sessionQuestions: number
  fix: number
  fixOf: number
  launches: number
  answered: number
  correct: number
  finished: boolean
  tried: boolean
  /** Plan concepts that ended the day not at the plan's target. */
  missedTargets: string[]
  /** New concepts that reached Level 1 today without being one of today's Learn. */
  offPlanIntros: string[]
  /** Answers the ladder refused to advance (already advanced today). */
  wastedCorrect: number
  /** Questions answered with some credit but not full credit: recorded wrong under the app's rule. */
  partialCredit: number
  l3: number
  l2: number
  l1: number
  forgotten: number
  newC: number
  readinessPct: number
  /** planTickPct: where the plan expects the syllabus percentage today. */
  planTick: number | null
}

interface ScenarioResult {
  scenario: string
  days: DayLog[]
  levelsOnReady: Record<string, number>
  levelsOnExam: Record<string, number>
  notL3OnReady: string[]
  notL3OnExam: string[]
  readinessOnReady: number
  readinessOnExam: number
  totalAnswered: number
  totalMinutesBudgeted: number
  daysStudied: number
  statusCounts: Record<string, number>
  firstBehind: string | null
  maxSessionMinutes: number
  maxPlanToday: number
  unfinishedDays: number
  offPlanIntros: number
  partialCredit: number
  /** Per concept: the day-one plan's intro date, and the days it first reached Level 1 and Level 3. */
  concepts: Record<string, { plannedIntro: string | null; inPlanDays: number; firstL1: string | null; firstL3: string | null }>
}

function simulate(sc: Scenario, syllabus: WikiExamSyllabus, bank: Question[], label: string): ScenarioResult {
  const r = mulberry32(sc.seed)
  const examId = EXAM_LABEL_TO_ID[label]!
  const pace = paceForExam(label)
  // As useTodaySession sizes it: an exam paced by the point prices a question at the bank's average.
  const secondsEach = pace?.per === 'point' && bank.length
    ? secondsPerQuestion(pace, bank.reduce((n, q) => n + pointsForPace(q.points, pace), 0) / bank.length)
    : secondsPerQuestion(pace)
  const records = new Map<string, ConceptMasteryRecord>()
  const responses: MistakeResponseRow[] = []
  const days: DayLog[] = []
  const config: StudyPlanConfig = {
    targetReadyDate: sc.readyDate,
    targetStrengthLevel: sc.strategy ?? 'strong_all',
    planStartDate: sc.start,
    ...sc.vacation,
  }
  const isVacation = vacationTester(config)

  // The syllabus's concepts, once each, as the session hook walks them.
  const syllabusConcepts: { name: string; target?: string | null }[] = []
  {
    const seen = new Set<string>()
    for (const t of syllabus.topics) for (const c of t.concepts) {
      if (seen.has(c.name.toLowerCase())) continue
      seen.add(c.name.toLowerCase())
      syllabusConcepts.push(c)
    }
  }
  const quizzable = new Set<string>()
  for (const q of bank) for (const l of q.wiki_link) quizzable.add(linkedConcept(l))
  const byName = new Map(syllabusConcepts.map(c => [c.name.toLowerCase(), c]))
  // The plan books only what the bank can ask, as useStudyPlan does.
  const plannable = askableSyllabus(syllabus, buildUnaskableConcepts([syllabus], bank))

  const recs = () => [...records.values()]
  const stateOfConcept = (c: { name: string; target?: string | null }, at: Date) =>
    resolveConceptState(buildMasteryLookup(recs()), c, at)

  const timeline: ScenarioResult['concepts'] = {}
  for (const c of syllabusConcepts) timeline[c.name] = { plannedIntro: null, inPlanDays: 0, firstL1: null, firstL3: null }
  const totalDays = daysBetween(sc.start, sc.examDate)
  for (let offset = 0; offset < totalDays; offset++) {
    const today = addDays(sc.start, offset)
    const [y, m, d] = today.split('-').map(Number)
    vi.setSystemTime(new Date(y!, m! - 1, d!, 8, 0))
    const morning = new Date()

    // 1. The plan, generated on the morning's first load (frozen for the day).
    const plan = sc.paid
      ? generateStudyPlan({ examId, syllabus: plannable, masteryRecords: recs(), config, examDate: sc.examDate, todaysLevelUps: [] })
      : null

    if (plan && offset === 0) for (const a of plan.assignments) {
      const t = timeline[a.conceptName]
      if (t && (a.initialState === 'new') && !t.plannedIntro) t.plannedIntro = a.scheduledDate
    }
    if (plan) for (const n of planConceptsToday(plan)) if (timeline[n]) timeline[n].inPlanDays++

    // 2. The session's supply, as useTodaySession builds it.
    const lookup = buildMasteryLookup(recs())
    const standings: ConceptStanding[] = syllabusConcepts.map(c => ({
      name: c.name,
      state: resolveConceptState(lookup, c, morning),
      lastCorrectAt: lookupConceptRecord(lookup, c)?.last_correct_at ?? null,
    }))
    const mistakes = buildRecentMistakes(responses, bank, recs(), morning, 500)
    const outstanding = [...mistakes].reverse().map(mm => mm.question.id)
    const pool = standings.filter(c => quizzable.has(c.name.toLowerCase()))
    const freeLearn = learnCandidates(pool)
    const freeReview = reviewCandidates(pool, morning, today, iso => localDayKey(new Date(iso)))
    let supply: SessionSupply
    if (plan) {
      const planConcepts = planConceptsToday(plan).filter(n => quizzable.has(n.toLowerCase()))
      const scheduledNew = new Set(plan.assignments.filter(a => a.scheduledDate === today && a.initialState === 'new').map(a => a.conceptName.toLowerCase()))
      const learn = plan.status === 'review_mode' ? [] : planConcepts.filter(n => scheduledNew.has(n.toLowerCase()))
      const learnKeys = new Set(learn.map(n => n.toLowerCase()))
      const newNow = new Set(freeLearn.map(n => n.toLowerCase()))
      const upcoming = plan.status === 'review_mode' ? [] : plan.assignments
        .filter(a => a.scheduledDate > today && newNow.has(a.conceptName.toLowerCase()))
        .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate)).map(a => a.conceptName)
      supply = {
        mistakes: outstanding, learn, review: planConcepts.filter(n => !learnKeys.has(n.toLowerCase())),
        more: { learn: plan.status === 'review_mode' ? [] : [...upcoming, ...freeLearn], review: freeReview },
      }
    } else {
      supply = { mistakes: outstanding, learn: freeLearn, review: freeReview }
    }
    const planQ = planBudget(supply)
    const sized = sc.choice === PLAN_LENGTH
      ? (planQ !== null ? { minutes: sessionMinutes(planQ, secondsEach), n: planQ } : { minutes: 25, n: sessionBudget(25, secondsEach) })
      : { minutes: sc.choice, n: sessionBudget(sc.choice, secondsEach) }
    const session: StoredSession = buildSession(today, sc.choice, sized.minutes, sized.n, supply)

    const planToday = plan ? planConceptsToday(plan) : []
    const log: DayLog = {
      day: today, offset, status: plan?.status ?? 'free', studied: false, vacation: isVacation(today),
      planToday: planToday.length, planLearn: supply.learn.length, planReview: supply.review.length,
      planUnaskable: plan ? planToday.filter(n => !quizzable.has(n.toLowerCase())) : [],
      sessionMinutes: sized.minutes, sessionQuestions: session.fix.length + session.learn.length + session.review.length,
      fix: session.fix.length, fixOf: session.fixOf, launches: 0, answered: 0, correct: 0,
      finished: false, tried: false, missedTargets: [], offPlanIntros: [], wastedCorrect: 0, partialCredit: 0,
      l3: 0, l2: 0, l1: 0, forgotten: 0, newC: 0, readinessPct: 0, planTick: null,
    }
    const newBefore = new Set(standings.filter(s => s.state === 'new').map(s => s.name.toLowerCase()))

    const skip = sc.learner.away?.(offset) || (isVacation(today) && sc.paid) || r() < sc.learner.skipDay
    const answeredToday = new Set<string>()
    const responseOfDay: { id: string; ok: boolean }[] = []

    const facts = () => {
      const lk = buildMasteryLookup(recs())
      const achieved = new Set<string>()
      for (const c of syllabusConcepts) {
        const rec = lookupConceptRecord(lk, c)
        if (rec?.last_correct_at && localDayKey(new Date(rec.last_correct_at)) === today) achieved.add(c.name.toLowerCase())
      }
      const attempted = new Set<string>()
      for (const q of bank) if (answeredToday.has(q.id)) for (const l of q.wiki_link) attempted.add(linkedConcept(l))
      const mk = new Set(buildRecentMistakes(responses, bank, recs(), new Date(), 500).map(mm => mm.question.id))
      return {
        isOutstanding: (id: string) => mk.has(id),
        answeredToday: (id: string) => answeredToday.has(id),
        conceptAttempted: (n: string) => attempted.has(n.toLowerCase()),
        conceptAchieved: (n: string) => achieved.has(n.toLowerCase()),
        conceptOfMistake: () => null,
      }
    }

    if (!skip && !sessionIsEmpty(session)) {
      log.studied = true
      for (let launch = 0; launch < sc.learner.launchesPerDay; launch++) {
        const view = readSession(session, facts())
        if (view.finished) break
        const { fixIds, concepts } = sessionRemaining(view)
        const askable = concepts.filter(c => quizzable.has(c.toLowerCase()))
        if (fixIds.length === 0 && askable.length === 0) break
        const learnSet = new Set(view.steps.filter(s => s.kind === 'learn').flatMap(s => s.items.map(i => i.key.toLowerCase())))
        const quizPlan = planSessionQuiz({
          questions: bank,
          fix: fixIds.map(id => ({ id, concept: null })),
          learn: askable.filter(c => learnSet.has(c.toLowerCase())),
          review: askable.filter(c => !learnSet.has(c.toLowerCase())),
          count: concepts.length,
          seenIds: answeredToday,
          standings: standings.map(s => ({ name: s.name, state: stateOfConcept(byName.get(s.name.toLowerCase())!, new Date()) })),
        })
        log.launches++
        // Answer the quiz at the exam's pace; mastery is written at the end.
        vi.setSystemTime(new Date(Date.now() + quizPlan.ids.length * secondsEach * 1000 + 60_000))
        const at = new Date()
        const qById = new Map(bank.map(q => [q.id, q]))
        const events: { slug: string; ok: boolean; hard: boolean }[] = []
        for (const id of quizPlan.ids) {
          const q = qById.get(id)!
          const onSyl = q.wiki_link.map(linkedConcept).map(k => byName.get(k)).filter(Boolean) as { name: string; target?: string | null }[]
          const weakest = onSyl.length ? Math.min(...onSyl.map(c => RANK[stateOfConcept(c, at)])) : 3
          const weakestState: MasteryState = (['new', 'level1', 'level2', 'level3'] as const)[weakest]!
          const { credit } = answerCredit(q, sc.learner.accuracy[weakestState], sc.learner.partialShare ?? 0.5, r)
          const ok = sc.creditRule === 'half' ? credit >= 0.5 : credit >= 1
          if (credit > 0 && credit < 1) log.partialCredit++
          answeredToday.add(id)
          responseOfDay.push({ id, ok })
          responses.unshift({ question_id: id, is_correct: ok, answered_at: at.toISOString() })
          log.answered++
          if (ok) log.correct++
          const slugs = new Set<string>()
          for (const l of q.wiki_link) { const s = slugForLink(l); if (s) slugs.add(s) }
          for (const slug of slugs) events.push({ slug, ok, hard: q.difficulty === 'hard' })
        }
        for (const ev of events) {
          const key = ev.slug.toLowerCase()
          const prev = records.get(key) ?? emptyRecord('u', examId, ev.slug)
          const before = decayIfStale(prev, at).state
          const next = applyAnswer(prev, { isCorrect: ev.ok, isHard: ev.hard, at })
          if (ev.ok && before !== 'level3' && RANK[next.state] <= RANK[before] && before !== 'new' && before !== 'forgotten') log.wastedCorrect++
          records.set(key, next)
        }
      }
      const view = readSession(session, facts())
      log.finished = view.finished
      log.tried = view.tried
    }

    // End of day: what the plan wanted vs where each concept stands.
    const evening = new Date(y!, m! - 1, d!, 23, 59)
    if (plan && log.studied) {
      for (const a of plan.assignments.filter(a => a.scheduledDate === today)) {
        const c = byName.get(a.conceptName.toLowerCase())
        if (!c) continue
        const want = a.initialState === 'level3' ? 3 : Math.min(3, RANK[a.initialState] + 1)
        if (RANK[stateOfConcept(c, evening)] < want) log.missedTargets.push(a.conceptName)
      }
    }
    if (plan) {
      const learnKeys = new Set(supply.learn.map(n => n.toLowerCase()))
      for (const c of syllabusConcepts) {
        const k = c.name.toLowerCase()
        if (newBefore.has(k) && !learnKeys.has(k) && RANK[stateOfConcept(c, evening)] >= 1) log.offPlanIntros.push(c.name)
      }
    }
    for (const c of syllabusConcepts) {
      const s = stateOfConcept(c, evening)
      if (s === 'level3') log.l3++
      else if (s === 'level2') log.l2++
      else if (s === 'level1') log.l1++
      else if (s === 'forgotten') log.forgotten++
      else log.newC++
      const t = timeline[c.name]!
      if (RANK[s] >= 1 && !t.firstL1) t.firstL1 = today
      if (s === 'level3' && !t.firstL3) t.firstL3 = today
    }
    log.planTick = plan ? planTickPct(plan) : null
    log.readinessPct = computeExamReadiness(syllabus, recs(), evening).overallPct
    days.push(log)
  }

  const levelsAt = (day: string) => {
    const [y, m, d] = day.split('-').map(Number)
    const at = new Date(y!, m! - 1, d!, 7, 0)
    const counts: Record<string, number> = { new: 0, forgotten: 0, level1: 0, level2: 0, level3: 0 }
    const notL3: string[] = []
    for (const c of syllabusConcepts) {
      const s = stateOfConcept(c, at)
      counts[s]++
      if (s !== 'level3') notL3.push(`${c.name} (${s})`)
    }
    return { counts, notL3, readiness: computeExamReadiness(syllabus, recs(), at).overallPct }
  }
  const readyDay = sc.readyDate ?? sc.examDate
  const onReady = levelsAt(readyDay)
  const onExam = levelsAt(sc.examDate)
  const statusCounts: Record<string, number> = {}
  for (const dl of days) statusCounts[dl.status] = (statusCounts[dl.status] ?? 0) + 1
  return {
    scenario: sc.name,
    days,
    levelsOnReady: onReady.counts,
    levelsOnExam: onExam.counts,
    notL3OnReady: onReady.notL3,
    notL3OnExam: onExam.notL3,
    readinessOnReady: onReady.readiness,
    readinessOnExam: onExam.readiness,
    totalAnswered: days.reduce((n, dl) => n + dl.answered, 0),
    totalMinutesBudgeted: days.filter(dl => dl.studied).reduce((n, dl) => n + dl.sessionMinutes, 0),
    daysStudied: days.filter(dl => dl.studied).length,
    statusCounts,
    firstBehind: days.find(dl => dl.status === 'behind')?.day ?? null,
    maxSessionMinutes: Math.max(...days.map(dl => dl.sessionMinutes)),
    maxPlanToday: Math.max(...days.map(dl => dl.planToday)),
    unfinishedDays: days.filter(dl => dl.studied && !dl.finished).length,
    offPlanIntros: days.reduce((n, dl) => n + dl.offPlanIntros.length, 0),
    partialCredit: days.reduce((n, dl) => n + dl.partialCredit, 0),
    concepts: timeline,
  }
}

// ── Static checks on the inputs ───────────────────────────────────────────────

function staticReport(syllabus: WikiExamSyllabus, bank: Question[]) {
  const concepts: { name: string; target?: string | null; topic: string }[] = []
  const seen = new Set<string>()
  for (const t of syllabus.topics) for (const c of t.concepts) {
    const k = c.name.toLowerCase()
    if (seen.has(k)) continue
    seen.add(k)
    concepts.push({ ...c, topic: t.name })
  }
  const linkCount = new Map<string, number>()
  for (const q of bank) for (const l of new Set(q.wiki_link.map(linkedConcept))) linkCount.set(l, (linkCount.get(l) ?? 0) + 1)
  const targetOf = (c: { name: string; target?: string | null }) => c.target?.split('/').pop()?.replace(/\.md$/i, '').trim().toLowerCase() ?? null
  const aliased = concepts.filter(c => targetOf(c) && targetOf(c) !== c.name.toLowerCase())
  const noQuestion = concepts.filter(c => !linkCount.has(c.name.toLowerCase()))
  const reachableByTarget = noQuestion.filter(c => targetOf(c) && linkCount.has(targetOf(c)!))
  const syllabusKeys = new Set(concepts.flatMap(c => [c.name.toLowerCase(), targetOf(c)].filter(Boolean) as string[]))
  const offSyllabusTags = [...linkCount].filter(([k]) => !syllabusKeys.has(k)).sort((a, b) => b[1] - a[1])
  const tagsPerQ = bank.map(q => new Set(q.wiki_link.map(linkedConcept)).size)
  const histogram: Record<string, number> = {}
  for (const n of tagsPerQ) histogram[n] = (histogram[n] ?? 0) + 1
  const partsPerQ: Record<string, number> = {}
  for (const q of bank) { const n = q.type === 'multi-part' ? Math.max(1, q.parts?.length ?? 0) : 1; partsPerQ[n] = (partsPerQ[n] ?? 0) + 1 }
  const conceptsNoTag = concepts.filter(c => !linkCount.has(c.name.toLowerCase()) && !(targetOf(c) && linkCount.has(targetOf(c)!)))
  const thin = concepts.filter(c => (linkCount.get(c.name.toLowerCase()) ?? 0) > 0 && (linkCount.get(c.name.toLowerCase()) ?? 0) < 3)
    .map(c => `${c.name} (${linkCount.get(c.name.toLowerCase())})`)
  return {
    topics: syllabus.topics.map(t => ({ name: t.name, weight: t.weight, concepts: t.concepts.length })),
    conceptCount: concepts.length,
    questionCount: bank.length,
    aliased: aliased.map(c => `${c.name} → ${c.target}`),
    noQuestion: noQuestion.map(c => `${c.name} [${c.topic}]`),
    noQuestionButTargetTagged: reachableByTarget.map(c => `${c.name} → ${c.target}`),
    offSyllabusTags: offSyllabusTags.map(([k, n]) => `${k} (${n})`),
    tagsPerQuestion: histogram,
    thinConcepts: thin,
    partsPerQuestion: partsPerQ,
    unaskable: conceptsNoTag.map(c => `${c.name} [${c.topic}]`),
    averagePoints: bank.length ? bank.reduce((n, q) => n + q.points, 0) / bank.length : 0,
  }
}

// ── Run ───────────────────────────────────────────────────────────────────────

function scenarios(): { start: string; list: Scenario[] } {
  const oneWeekBefore = (d: string) => addDays(d, -7)
  if (WHICH === '5') {
    // CAS Exam 5's next window opens 13 April 2027 (data/examSittings.ts).
    const START = '2026-12-07'
    const APRIL = '2027-04-13'
    const OCT = '2027-10-18'
    const ready = oneWeekBefore(APRIL)
    return { start: START, list: [
      { name: 'A. Perfect learner, Pro, April sitting, ready 1 week before, Today\'s plan length', learner: PERFECT, start: START, examDate: APRIL, readyDate: ready, paid: true, choice: PLAN_LENGTH, seed: 1 },
      { name: 'B. Realistic learner, Pro, April, Today\'s plan length', learner: REALISTIC, start: START, examDate: APRIL, readyDate: ready, paid: true, choice: PLAN_LENGTH, seed: 2 },
      { name: 'C. Realistic learner, Pro, April, fixed 45 minutes', learner: REALISTIC, start: START, examDate: APRIL, readyDate: ready, paid: true, choice: 45, seed: 2 },
      { name: 'D. Realistic learner, Pro, April, weekends off + a week away at New Year', learner: REALISTIC, start: START, examDate: APRIL, readyDate: ready, paid: true, choice: PLAN_LENGTH, seed: 3,
        vacation: { restWeekdays: [0, 6], vacationDays: Array.from({ length: 7 }, (_, i) => addDays('2026-12-26', i)) } },
      { name: 'E. Realistic learner, Pro, heaviest topics first', learner: REALISTIC, start: START, examDate: APRIL, readyDate: ready, paid: true, choice: PLAN_LENGTH, strategy: 'strong_key', seed: 2 },
      { name: 'F. Realistic learner, Pro, October sitting (10 months), ready 1 week before', learner: REALISTIC, start: START, examDate: OCT, readyDate: oneWeekBefore(OCT), paid: true, choice: PLAN_LENGTH, seed: 4 },
      { name: 'G. Struggling learner, Pro, April', learner: STRUGGLING, start: START, examDate: APRIL, readyDate: ready, paid: true, choice: PLAN_LENGTH, seed: 5 },
      { name: 'H. Free reader, realistic, 25 minutes, April', learner: REALISTIC, start: START, examDate: APRIL, readyDate: null, paid: false, choice: 25, seed: 2 },
      { name: 'I. Free reader, perfect, 25 minutes, April', learner: PERFECT, start: START, examDate: APRIL, readyDate: null, paid: false, choice: 25, seed: 1 },
      { name: 'J. Realistic learner, Pro, April, half credit counts (counterfactual)', learner: REALISTIC, start: START, examDate: APRIL, readyDate: ready, paid: true, choice: PLAN_LENGTH, seed: 2, creditRule: 'half' },
      { name: 'K. Struggling learner, Pro, April, half credit counts (counterfactual)', learner: STRUGGLING, start: START, examDate: APRIL, readyDate: ready, paid: true, choice: PLAN_LENGTH, seed: 5, creditRule: 'half' },
    ] }
  }
  const START = '2026-12-03'
  const APRIL = '2027-04-01'
  const FEB = '2027-02-04'
  return { start: START, list: [
    { name: 'A. Perfect learner, Pro, April sitting, ready 1 week before, Today\'s plan length', learner: PERFECT, start: START, examDate: APRIL, readyDate: oneWeekBefore(APRIL), paid: true, choice: PLAN_LENGTH, seed: 1 },
    { name: 'B. Realistic learner, Pro, April, Today\'s plan length', learner: REALISTIC, start: START, examDate: APRIL, readyDate: oneWeekBefore(APRIL), paid: true, choice: PLAN_LENGTH, seed: 2 },
    { name: 'C. Realistic learner, Pro, April, fixed 25 minutes', learner: REALISTIC, start: START, examDate: APRIL, readyDate: oneWeekBefore(APRIL), paid: true, choice: 25, seed: 2 },
    { name: 'D. Realistic learner, Pro, April, weekends off + a week away at New Year', learner: REALISTIC, start: START, examDate: APRIL, readyDate: oneWeekBefore(APRIL), paid: true, choice: PLAN_LENGTH, seed: 3,
      vacation: { restWeekdays: [0, 6], vacationDays: Array.from({ length: 7 }, (_, i) => addDays('2026-12-26', i)) } },
    { name: 'E. Realistic learner, Pro, heaviest topics first', learner: REALISTIC, start: START, examDate: APRIL, readyDate: oneWeekBefore(APRIL), paid: true, choice: PLAN_LENGTH, strategy: 'strong_key', seed: 2 },
    { name: 'F. Realistic learner, Pro, February sitting (9 weeks), ready the day before', learner: REALISTIC, start: START, examDate: FEB, readyDate: addDays(FEB, -1), paid: true, choice: PLAN_LENGTH, seed: 4 },
    { name: 'G. Struggling learner, Pro, April', learner: STRUGGLING, start: START, examDate: APRIL, readyDate: oneWeekBefore(APRIL), paid: true, choice: PLAN_LENGTH, seed: 5 },
    { name: 'H. Free reader, realistic, 25 minutes, April', learner: REALISTIC, start: START, examDate: APRIL, readyDate: null, paid: false, choice: 25, seed: 2 },
    { name: 'I. Free reader, perfect, 25 minutes, April', learner: PERFECT, start: START, examDate: APRIL, readyDate: null, paid: false, choice: 25, seed: 1 },
  ] }
}

describe.runIf(RUN)(`Exam ${WHICH} journey simulation`, () => {
  it('runs every scenario and writes the report', () => {
    vi.useFakeTimers()
    const syllabus = loadSyllabus()
    const label = questionExamLabel(syllabus)
    const bank = loadQuestions(label)
    const stat = staticReport(syllabus, bank)
    const { list: sc } = scenarios()
    const results = sc.map(s => simulate(s, syllabus, bank, label))
    const out = process.env.EXAM_JOURNEY_OUT ?? process.env.FM_JOURNEY_OUT ?? join(tmpdir(), `exam-${WHICH}-journey.json`)
    writeFileSync(out, JSON.stringify({ static: stat, results }, null, 1))
    console.log(JSON.stringify(stat, null, 1))
    for (const res of results) {
      const { days, notL3OnReady, notL3OnExam, concepts, ...summary } = res
      console.log(JSON.stringify({ ...summary, notL3OnReady: notL3OnReady.length, notL3OnExam: notL3OnExam.length, sampleNotL3: notL3OnReady.slice(0, 12) }, null, 1))
      void days; void concepts
    }
    console.log('report:', out, todayISO())
  }, 1_800_000)
})
