// The Quiz tab's builder, as data (pages/Landing.tsx is the page that draws
// it). What lives here is everything the builder decides rather than draws:
// which exams it offers and under which track, how an exam's concepts are
// ordered and grouped by its syllabus, which questions today's plan draws on,
// how big the draw is, and the `/quiz` address each kind of launch writes.
// Pure and tested (quizBuilder.test.ts), apart from the few storage helpers at
// the bottom, which wrap pure parsers in a try/catch.

import {
  getExamPdfLink,
  getExamSolutionsPdfLink,
  getSittingPdfLink,
  type ExamPdfLink,
} from '@/data/examPdfLinks'
import { matchesSelectedVariant } from '@/data/examSittings'
import type { GuideBody } from '@/lib/bodyFilter'
import { decayIfStale, type ConceptMasteryRecord, type MasteryState } from '@/lib/mastery'
import { filterQuestions, type Question, type QuestionFilter, type QuizMode } from '@/lib/parser'
import { planConceptsToday } from '@/lib/planCompletion'
import { fitsPaperFormat, practiceExamBlueprint } from '@/lib/practiceExam'
import type { RevealMode } from '@/lib/revealMode'
import { QUIZ_STEPS_KEY } from '@/lib/sessionSteps'
import type { StudyPlan } from '@/lib/studyPlan'
import type { WikiExamSyllabus } from '@/lib/wikiParser'

// ─── The exams ────────────────────────────────────────────────────────────────

export type QuizTrack = 'ASA' | 'ACAS' | 'FCAS' | 'FSA' | 'ACIA' | 'FCIA'

export interface QuizExam {
  /** The bank label a question's `exam` carries — what `?topic=` holds. */
  value: string
  /** The exam's name on its row and in the builder's strip. */
  label: string
  /** The credential tracks it is listed under. */
  tracks: readonly QuizTrack[]
  /** The exam_progress key (`lib/examStatus.ts`, `examAccentStyle`). */
  progressKey: string
  /** For an exam sat in variants sharing a progress key: whose syllabus this is. */
  examId?: string
}

/**
 * Every exam the builder offers — any exam with a question bank. Hand-kept:
 * an exam moved out of development (`lib/examStatus.ts`) with a bank to quiz
 * on is added here as well.
 */
export const QUIZ_EXAMS: readonly QuizExam[] = [
  { value: 'Probability', label: 'Exam P-1', tracks: ['ASA', 'ACAS'], progressKey: 'P' },
  { value: 'Financial Mathematics', label: 'Exam FM-2', tracks: ['ASA', 'ACAS'], progressKey: 'FM' },
  { value: 'Exam FAM', label: 'Exam FAM', tracks: ['ASA'], progressKey: 'FAM' },
  { value: 'Exam SRM', label: 'Exam SRM', tracks: ['ASA'], progressKey: 'SRM' },
  { value: 'Exam PA', label: 'Exam PA', tracks: ['ASA'], progressKey: 'PA' },
  { value: 'Exam ALTAM', label: 'Exam ALTAM', tracks: ['ASA'], progressKey: 'ALTAM' },
  { value: 'Exam ASTAM', label: 'Exam ASTAM', tracks: ['ASA'], progressKey: 'ASTAM' },
  { value: 'Exam ATPA', label: 'ATPA', tracks: ['ASA'], progressKey: 'ATPA' },
  { value: 'Exam MAS-I', label: 'Exam MAS-I', tracks: ['ACAS'], progressKey: 'MAS-I' },
  { value: 'Exam MAS-II', label: 'Exam MAS-II', tracks: ['ACAS'], progressKey: 'MAS-II' },
  { value: 'Exam DISC-DA', label: 'DISC-DA', tracks: ['ACAS'], progressKey: 'CAS-DA' },
  { value: 'Exam DISC-RM', label: 'DISC-RM', tracks: ['ACAS'], progressKey: 'CAS-RM' },
  { value: 'Exam DISC-IA', label: 'DISC-IA', tracks: ['ACAS'], progressKey: 'CAS-IA' },
  { value: 'Exam 5', label: 'Exam 5', tracks: ['ACAS'], progressKey: 'CAS-5' },
  { value: 'Exam PCPA', label: 'Exam PCPA', tracks: ['ACAS'], progressKey: 'CAS-PCPA' },
  // Exam 6 is sat in regional variants sharing `CAS-6`; each card is one
  // variant's, so `examId` says which syllabus it answers to.
  { value: 'Exam 6C', label: 'Exam 6C', tracks: ['ACAS'], progressKey: 'CAS-6', examId: '6C' },
  { value: 'Exam 6U', label: 'Exam 6U', tracks: ['ACAS'], progressKey: 'CAS-6', examId: '6U' },
  { value: 'Exam 6I', label: 'Exam 6I', tracks: ['ACAS'], progressKey: 'CAS-6', examId: '6I' },
  { value: 'Exam 7', label: 'Exam 7', tracks: ['FCAS'], progressKey: 'CAS-7' },
  { value: 'Exam 8', label: 'Exam 8', tracks: ['FCAS'], progressKey: 'CAS-8' },
  { value: 'Exam 9', label: 'Exam 9', tracks: ['FCAS'], progressKey: 'CAS-9' },
  // The FSA courses. GH 201 and ILA 201 are sat in regional variants, as Exam 6 is.
  { value: 'Exam CFE-101', label: 'Exam CFE-101', tracks: ['FSA'], progressKey: 'FSA-CFE101' },
  { value: 'Exam CFE-201', label: 'Exam CFE-201', tracks: ['FSA'], progressKey: 'FSA-CFE201' },
  { value: 'Exam CP-311', label: 'Exam CP-311', tracks: ['FSA'], progressKey: 'FSA-CP311' },
  { value: 'Exam CP-312', label: 'Exam CP-312', tracks: ['FSA'], progressKey: 'FSA-CP312' },
  { value: 'Exam CP-321', label: 'Exam CP-321', tracks: ['FSA'], progressKey: 'FSA-CP321' },
  { value: 'Exam CP-341', label: 'Exam CP-341', tracks: ['FSA'], progressKey: 'FSA-CP341' },
  { value: 'Exam CP-351', label: 'Exam CP-351', tracks: ['FSA'], progressKey: 'FSA-CP351' },
  { value: 'Exam GH-101', label: 'Exam GH-101', tracks: ['FSA'], progressKey: 'FSA-GH101' },
  { value: 'Exam GH-201C', label: 'Exam GH-201C', tracks: ['FSA'], progressKey: 'FSA-GH201', examId: 'GH-201C' },
  { value: 'Exam GH-201U', label: 'Exam GH-201U', tracks: ['FSA'], progressKey: 'FSA-GH201', examId: 'GH-201U' },
  { value: 'Exam GH-301', label: 'Exam GH-301', tracks: ['FSA'], progressKey: 'FSA-GH301' },
  { value: 'Exam GI-101', label: 'Exam GI-101', tracks: ['FSA'], progressKey: 'FSA-GI101' },
  { value: 'Exam GI-201', label: 'Exam GI-201', tracks: ['FSA'], progressKey: 'FSA-GI201' },
  { value: 'Exam GI-301', label: 'Exam GI-301', tracks: ['FSA'], progressKey: 'FSA-GI301' },
  { value: 'Exam GI-302', label: 'Exam GI-302', tracks: ['FSA'], progressKey: 'FSA-GI302' },
  { value: 'Exam ILA-101', label: 'Exam ILA-101', tracks: ['FSA'], progressKey: 'FSA-ILA101' },
  { value: 'Exam ILA-201I', label: 'Exam ILA-201I', tracks: ['FSA'], progressKey: 'FSA-ILA201', examId: 'ILA-201I' },
  { value: 'Exam ILA-201U', label: 'Exam ILA-201U', tracks: ['FSA'], progressKey: 'FSA-ILA201', examId: 'ILA-201U' },
  { value: 'Exam INV-101', label: 'Exam INV-101', tracks: ['FSA'], progressKey: 'FSA-INV101' },
  { value: 'Exam INV-201', label: 'Exam INV-201', tracks: ['FSA'], progressKey: 'FSA-INV201' },
  { value: 'Exam RET-101', label: 'Exam RET-101', tracks: ['FSA'], progressKey: 'FSA-RET101' },
  { value: 'Exam RET-201', label: 'Exam RET-201', tracks: ['FSA'], progressKey: 'FSA-RET201' },
  { value: 'Exam RET-301', label: 'Exam RET-301', tracks: ['FSA'], progressKey: 'FSA-RET301' },
  { value: 'Exam ACIA-CAPSTONE', label: 'ACIA Capstone Exam', tracks: ['ACIA'], progressKey: 'CIA-ACIA-CAPSTONE' },
  { value: 'Exam F1PC', label: 'Exam F1PC', tracks: ['FCIA'], progressKey: 'CIA-F1PC' },
  { value: 'Exam F2PC', label: 'Exam F2PC', tracks: ['FCIA'], progressKey: 'CIA-F2PC' },
  { value: 'Exam F3PC', label: 'Exam F3PC', tracks: ['FCIA'], progressKey: 'CIA-F3PC' },
  { value: 'Exam F1FIE', label: 'Exam F1FIE', tracks: ['FCIA'], progressKey: 'CIA-F1FIE' },
  { value: 'Exam F2FIE', label: 'Exam F2FIE', tracks: ['FCIA'], progressKey: 'CIA-F2FIE' },
  { value: 'Exam F3FIE', label: 'Exam F3FIE', tracks: ['FCIA'], progressKey: 'CIA-F3FIE' },
  { value: 'Exam F1GB', label: 'Exam F1GB', tracks: ['FCIA'], progressKey: 'CIA-F1GB' },
  { value: 'Exam F2GB', label: 'Exam F2GB', tracks: ['FCIA'], progressKey: 'CIA-F2GB' },
  { value: 'Exam F3GB', label: 'Exam F3GB', tracks: ['FCIA'], progressKey: 'CIA-F3GB' },
  { value: 'Exam F1ILA', label: 'Exam F1ILA', tracks: ['FCIA'], progressKey: 'CIA-F1ILA' },
  { value: 'Exam F2ILA', label: 'Exam F2ILA', tracks: ['FCIA'], progressKey: 'CIA-F2ILA' },
  { value: 'Exam F3ILA', label: 'Exam F3ILA', tracks: ['FCIA'], progressKey: 'CIA-F3ILA' },
  { value: 'Exam F1RET', label: 'Exam F1RET', tracks: ['FCIA'], progressKey: 'CIA-F1RET' },
  { value: 'Exam F2RET', label: 'Exam F2RET', tracks: ['FCIA'], progressKey: 'CIA-F2RET' },
  { value: 'Exam F3RET', label: 'Exam F3RET', tracks: ['FCIA'], progressKey: 'CIA-F3RET' },
]

export interface QuizTrackGroup {
  key: QuizTrack
  name: string
  org: GuideBody
}

/** The exam list's headings, in the order the list draws them. */
export const QUIZ_TRACK_GROUPS: readonly QuizTrackGroup[] = [
  { key: 'ACAS', name: 'ACAS | Associate of the Casualty Actuarial Society', org: 'CAS' },
  { key: 'FCAS', name: 'FCAS | Fellow of the Casualty Actuarial Society', org: 'CAS' },
  { key: 'ASA',  name: 'ASA | Associate of the Society of Actuaries', org: 'SOA' },
  { key: 'FSA',  name: 'FSA | Fellow of the Society of Actuaries', org: 'SOA' },
  { key: 'ACIA', name: 'ACIA | Associate of the Canadian Institute of Actuaries', org: 'CIA' },
  { key: 'FCIA', name: 'FCIA | Fellow of the Canadian Institute of Actuaries', org: 'CIA' },
]

/** One body's tracks, each with its exams; a track with none is left out. */
export function quizTrackGroups(
  body: GuideBody,
  exams: readonly QuizExam[] = QUIZ_EXAMS,
): (QuizTrackGroup & { exams: QuizExam[] })[] {
  return QUIZ_TRACK_GROUPS
    .filter(g => g.org === body)
    .map(g => ({ ...g, exams: exams.filter(e => e.tracks.includes(g.key)) }))
    .filter(g => g.exams.length > 0)
}

/** The builder's exam for a `?topic=`, if it is one of them. */
export function quizExamFor(topic: string, exams: readonly QuizExam[] = QUIZ_EXAMS): QuizExam | undefined {
  return exams.find(e => e.value === topic)
}

/**
 * The exams the reader is studying — in progress, on the variant they picked —
 * as their bank labels.
 */
export function activeQuizExamValues(
  progress: Readonly<Record<string, string | undefined>>,
  variants: Readonly<Record<string, string | null | undefined>>,
  exams: readonly QuizExam[] = QUIZ_EXAMS,
): string[] {
  return exams
    .filter(e => progress[e.progressKey] === 'in_progress'
      && (!e.examId || matchesSelectedVariant(e.progressKey, e.examId, variants[e.progressKey])))
    .map(e => e.value)
}

/** The study guide's id for an exam sat in variants (`6c-1`), for its info button. */
export function quizWikiExamId(exam: QuizExam): string | undefined {
  return exam.examId ? `${exam.examId.toLowerCase()}-1` : undefined
}

/** Bank size per exam, for the exam list's rows. */
export function quizQuestionCounts(
  questions: Question[],
  exams: readonly QuizExam[] = QUIZ_EXAMS,
): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const exam of exams) {
    counts[exam.value] = filterQuestions(questions, { exam: exam.value }).length
  }
  return counts
}

/** An exam row's date: "Sep 26". */
export function formatTargetDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
}

/**
 * Which questions the card's quiz draws from by the reader's own record: every
 * question, only those never answered, or only those answered before. Read
 * off the same attempt history as `newQuestionCount`, which is server-side,
 * so a reader who isn't signed in has no choice but `all`.
 */
export type TriedFilter = 'all' | 'new' | 'tried'

export const TRIED_FILTERS: readonly { id: TriedFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'new', label: 'Not tried' },
  { id: 'tried', label: 'Tried' },
]

/** Whether a question stays in a pool under `filter`. */
export function keepsTried(
  filter: TriedFilter,
  attempted: { has(id: string): boolean },
): (q: { id: string }) => boolean {
  if (filter === 'new') return q => !attempted.has(q.id)
  if (filter === 'tried') return q => attempted.has(q.id)
  return () => true
}

/** How many of a pool each choice of `TriedFilter` leaves. */
export function triedCounts(
  pool: readonly { id: string }[],
  attempted: { has(id: string): boolean },
): Record<TriedFilter, number> {
  const tried = pool.reduce((n, q) => n + (attempted.has(q.id) ? 1 : 0), 0)
  return { all: pool.length, new: pool.length - tried, tried }
}

/** Where the card's choice is remembered. */
export const TRIED_FILTER_KEY = 'actuarial_quiz_tried_v1'

/** A stored choice, or `all` for anything that isn't one. */
export function triedFromStored(raw: string | null): TriedFilter {
  return raw === 'new' || raw === 'tried' ? raw : 'all'
}

/**
 * `count` questions picked at random from `pool`, every question equally
 * likely and none twice (a partial Fisher–Yates). The **Shuffle** button's
 * draw: the ids the quiz is then sat on, in the order drawn.
 */
export function drawIdsAtRandom(
  pool: readonly { id: string }[],
  count: number,
  random: () => number = Math.random,
): string[] {
  const ids = pool.map(q => q.id)
  const n = Math.max(0, Math.min(count, ids.length))
  for (let i = 0; i < n; i++) {
    const j = i + Math.floor(random() * (ids.length - i))
    ;[ids[i], ids[j]] = [ids[j], ids[i]]
  }
  return ids.slice(0, n)
}

// ─── The builder's choices ────────────────────────────────────────────────────

/**
 * Where the builder's questions come from: today's plan, a hand-picked set of
 * topics, or the exam's past papers. *How* they are sat is a second, separate
 * choice — the format, Quiz or Practice Exam (`QuizMode`) — and any source can
 * be sat either way: a past paper as a quiz with the answers as you go, a set
 * of topics as a full-length practice exam. The two used to be one control,
 * whose "Past Papers" tab silently meant "practice exam" too, so the questions'
 * source and the way of sitting them couldn't be told apart.
 */
export type QuizSource = 'today' | 'custom' | 'papers'

/** A past paper picked on the shelf; `null` is the Mix. */
export type QuizSitting = { year: number; session?: string } | null

/** How many of a pool the learner has never attempted. */
export function newQuestionCount(
  pool: readonly Question[],
  attempted: { has(id: string): boolean },
): number {
  return pool.reduce((n, q) => n + (attempted.has(q.id) ? 0 : 1), 0)
}

/**
 * How many questions the quiz will pull. A practice exam is the paper's
 * length — a sitting whole — and a quiz the count picked, either capped at
 * what the source holds.
 */
export function quizQuestionCount(input: {
  mode: QuizMode
  source: QuizSource
  sitting: QuizSitting
  poolCount: number
  practiceExamCount: number
  count: number
}): number {
  const { mode, source, sitting, poolCount, practiceExamCount, count } = input
  return mode === 'mock-exam'
    ? (source === 'papers' && sitting ? poolCount : Math.min(practiceExamCount, poolCount))
    : Math.min(count, poolCount)
}

/** The questions a past-paper source covers: the picked sitting, or the whole exam for the Mix. */
export function papersFilter(topic: string, sitting: QuizSitting): QuestionFilter {
  return {
    exam: topic,
    ...(sitting && { year: sitting.year, session: sitting.session }),
  }
}

/**
 * The documents the past-paper shelf offers for its selection. The report is a
 * sitting's examiner's report, or — for an exam with no dated papers at all
 * (Exam P / FM draw on the SOA's rolling sample set) — the exam-level question
 * PDF. The worked solutions only where they're a separate download: the SOA
 * splits P and FM's sample set in two, so the shelf shows both halves. A CAS
 * sitting has none: its examiner's report already carries the sample answers.
 */
export function shelfPdfLinks(
  topic: string,
  sitting: QuizSitting,
  /** How many sittings the shelf lists. */
  rowCount: number,
): { reportLink: ExamPdfLink | null; solutionsLink: ExamPdfLink | null } {
  const reportLink = sitting
    ? getSittingPdfLink(topic, sitting.year, sitting.session)
    : rowCount === 0
    ? getExamPdfLink(topic)
    : null
  const solutionsLink = !sitting && rowCount === 0 ? getExamSolutionsPdfLink(topic) : null
  return { reportLink, solutionsLink }
}

/** The questions a topic source covers: the exam, narrowed to the concepts picked. */
export function conceptsFilter(topic: string, concepts: readonly string[]): QuestionFilter {
  return {
    exam: topic,
    ...(concepts.length > 0 && { concepts: [...concepts] }),
  }
}

/** A concept's questions in the exam on screen, or every exam's when it has none on the concept. */
export function conceptFilter(questions: Question[], concept: string, topic: string): QuestionFilter {
  const inExam = { concept, exam: topic }
  return topic && filterQuestions(questions, inExam).length > 0 ? inExam : { concept }
}

/**
 * The questions the current configuration covers before the difficulty
 * choice — what the menu's per-level counts are read from, and (filtered by
 * level) what the deck card counts and the shuffle draws from.
 */
export function builderPool(input: {
  questions: Question[]
  topic: string
  source: QuizSource
  sitting: QuizSitting
  concept: string
  concepts: readonly string[]
  /** Today's plan's pool when it is the source, else null. */
  todaysPlanPool: Question[] | null
  /**
   * The format. A practice exam of no one sitting holds only the question
   * formats its paper sets (lib/practiceExam.ts); a sitting is sat whole.
   */
  mode?: QuizMode
}): Question[] {
  const { questions, topic, source, sitting, concept, concepts, todaysPlanPool, mode } = input
  if (source === 'papers') {
    if (!topic) return []
    const paper = filterQuestions(questions, papersFilter(topic, sitting))
    return mode === 'mock-exam' && !sitting ? paperFormatsOnly(paper, topic) : paper
  }
  if (concept) return filterQuestions(questions, conceptFilter(questions, concept, topic))
  if (todaysPlanPool) return todaysPlanPool
  if (!topic) return []
  const pool = filterQuestions(questions, conceptsFilter(topic, concepts))
  return mode === 'mock-exam' ? paperFormatsOnly(pool, topic) : pool
}

function paperFormatsOnly(pool: Question[], topic: string): Question[] {
  const blueprint = practiceExamBlueprint(topic)
  return blueprint.types ? pool.filter(q => fitsPaperFormat(blueprint, q)) : pool
}

/**
 * Everything a draw depends on, as one string. A shuffled draw is cleared
 * whenever it changes, so Start can never launch a draw that no longer matches
 * the filters on screen.
 */
export function drawSignature(input: {
  mode: QuizMode
  source: QuizSource
  topic: string
  concept: string
  conceptMode: 'today' | 'custom'
  count: number
  sitting: QuizSitting
  concepts: readonly string[]
  levelsParam: string | null
}): string {
  return [
    input.mode,
    input.source,
    input.topic,
    input.concept,
    input.conceptMode,
    input.count,
    input.sitting ? `${input.sitting.year}|${input.sitting.session ?? ''}` : '',
    [...input.concepts].sort().join(','),
    input.levelsParam ?? '',
  ].join('§')
}

// ─── The syllabus ─────────────────────────────────────────────────────────────

/** An exam's concepts, sorted by their position in its syllabus. */
export function orderConceptsBySyllabus(
  concepts: readonly string[],
  syllabus: WikiExamSyllabus | null,
): string[] {
  if (!syllabus) return [...concepts]

  const conceptToIdx = new Map<string, number>()
  syllabus.topics.forEach((t, idx) => {
    conceptToIdx.set(t.name.toLowerCase(), idx)
    t.concepts.forEach(c => {
      conceptToIdx.set(c.name.toLowerCase(), idx)
      if (c.target) conceptToIdx.set(c.target.toLowerCase().replace(/\+/g, ' '), idx)
    })
  })

  const getIdx = (c: string): number => {
    const exact = conceptToIdx.get(c.toLowerCase())
    if (exact !== undefined) return exact
    const cLower = c.toLowerCase()
    for (const [key, idx] of conceptToIdx) {
      if (cLower.includes(key) || key.includes(cLower)) return idx
    }
    return Number.MAX_SAFE_INTEGER
  }

  return [...concepts].sort((a, b) => {
    const diff = getIdx(a) - getIdx(b)
    return diff !== 0 ? diff : a.localeCompare(b)
  })
}

/** A learning objective and the concepts the builder lists under it. */
export interface ConceptGroup {
  name: string
  weight?: string
  subtopics: string[]
}

/**
 * Ordered concepts grouped under their parent learning objectives from the
 * syllabus. A concept no objective names goes under "Other"; with no
 * syllabus at all, everything is one "All Concepts" group.
 */
export function groupConceptsBySyllabus(
  ordered: readonly string[],
  syllabus: WikiExamSyllabus | null,
): ConceptGroup[] {
  if (!syllabus) {
    return [{ name: 'All Concepts', weight: undefined, subtopics: [...ordered] }]
  }
  const conceptToGroupIdx = new Map<string, number>()
  syllabus.topics.forEach((wt, idx) => {
    for (const c of ordered) {
      if (conceptToGroupIdx.has(c)) continue
      const cL = c.toLowerCase()
      for (const sylConcept of wt.concepts) {
        const sL = sylConcept.name.toLowerCase()
        const tL = sylConcept.target?.toLowerCase().replace(/\+/g, ' ') ?? ''
        if (cL === sL || cL === tL || sL.includes(cL) || cL.includes(sL)) {
          conceptToGroupIdx.set(c, idx)
          break
        }
      }
    }
  })
  const groups: ConceptGroup[] = syllabus.topics.map(t => ({
    name: t.name, weight: t.weight, subtopics: [],
  }))
  const ungrouped: string[] = []
  for (const c of ordered) {
    const idx = conceptToGroupIdx.get(c)
    if (idx !== undefined) groups[idx].subtopics.push(c)
    else ungrouped.push(c)
  }
  const result = groups.filter(g => g.subtopics.length > 0)
  if (ungrouped.length > 0) result.push({ name: 'Other', weight: undefined, subtopics: ungrouped })
  return result
}

/** Ticks or unticks one concept under By Topic. */
export function toggleConcept(selected: readonly string[], concept: string): string[] {
  return selected.includes(concept) ? selected.filter(s => s !== concept) : [...selected, concept]
}

/**
 * Ticks every concept of a learning objective (`select`), or unticks them
 * all — what the group's own checkbox does. Ticking keeps the order things
 * were picked in and adds nothing twice.
 */
export function selectGroup(selected: readonly string[], group: readonly string[], select: boolean): string[] {
  return select
    ? [...new Set([...selected, ...group])]
    : selected.filter(s => !group.includes(s))
}

/**
 * Each concept's decay-adjusted mastery on one exam, `new` where the reader
 * has no record — the badges the builder shows a Pro reader.
 */
export function conceptLevels(
  examId: string | null,
  records: readonly ConceptMasteryRecord[],
  concepts: readonly string[],
  now: Date,
): Map<string, MasteryState> {
  if (!examId) return new Map<string, MasteryState>()
  const examRecords = records.filter(r => r.exam_id === examId)
  const recordsBySlug = new Map(examRecords.map(r => [r.concept_slug.toLowerCase(), r]))

  const result = new Map<string, MasteryState>()
  for (const c of concepts) {
    const rec = recordsBySlug.get(c.toLowerCase())
    result.set(c, rec ? decayIfStale(rec, now).state : 'new')
  }
  return result
}

// ─── Today's plan ─────────────────────────────────────────────────────────────

/**
 * The plan's concepts, lower-cased, for the "Today" chips on the concept
 * list. A plan scheduling nothing new today marks nothing, review mode or not.
 */
export function todayConceptChips(plan: StudyPlan | null): Set<string> {
  if (!plan?.todaysConcepts?.length) return new Set<string>()
  return new Set(planConceptsToday(plan).map(c => c.toLowerCase()))
}

/** The concept a question's `wiki_link` entry names, lower-cased. */
export function linkedConcept(link: string): string {
  const clean = link.replace(/\+/g, ' ').replace(/\.md$/i, '')
  return clean.split('/').filter(Boolean).pop()?.toLowerCase() ?? ''
}

/**
 * The questions on `topic` tagged with any of `concepts` (matched on the
 * concept's name, case-blind), and passing `keep`.
 */
export function questionsOnConcepts(
  questions: Question[],
  topic: string,
  concepts: readonly string[],
  keep: (q: Question) => boolean = () => true,
): Question[] {
  const conceptSet = new Set(concepts.map(c => c.toLowerCase()))
  return questions.filter(q => {
    if (q.exam !== topic || !keep(q)) return false
    return q.wiki_link.some(link => conceptSet.has(linkedConcept(link)))
  })
}

/**
 * Today's plan resolved into the concepts still to be completed and the
 * question pool that can cover them, so a re-launch after some wrong answers
 * only re-tests what's left. When everything is already done it falls back to
 * the full plan for extra practice. `null` when there is nothing to draw.
 */
export function todaysPlanSelection(
  plan: StudyPlan | null,
  topic: string,
  questions: Question[],
  doneConceptSlugs: ReadonlySet<string>,
  keep?: (q: Question) => boolean,
): { todayQs: Question[]; concepts: string[] } | null {
  if (!plan || !topic) return null
  const displayConcepts = planConceptsToday(plan)
  if (displayConcepts.length === 0) return null

  const remaining = displayConcepts.filter(n => !doneConceptSlugs.has(n.toLowerCase()))
  const concepts = remaining.length > 0 ? remaining : displayConcepts

  const todayQs = questionsOnConcepts(questions, topic, concepts, keep)
  if (todayQs.length === 0) return null
  return { todayQs, concepts }
}

// ─── Launching ────────────────────────────────────────────────────────────────

/** The settings every launch carries: the menu's choices. */
export interface LaunchSettings {
  mode: QuizMode
  reveal: RevealMode
  /** `links=` — whether a question's concepts are tappable. */
  links: '1' | '0'
  timed: boolean
}

/**
 * What Start (or today's plan) launches. Each kind writes its keys in the
 * order it always has, so a quiz's address — which `lib/quizResume.ts`
 * resumes by — is the one it was.
 */
export type QuizLaunch =
  /** Today's plan's coverage set, stored under `actuarial_selected_ids`. */
  | { kind: 'plan'; count: number }
  /** A shuffled draw, stored the same way. */
  | { kind: 'draw'; count: number }
  /** One concept, in one exam's bank where `exam` names it; `count` only when it cuts the pool. */
  | { kind: 'concept'; concept: string; exam?: string; levels: string | null; count?: number }
  /** The source's filter plus the format's size. */
  | {
      kind: 'exam'
      exam: string
      sitting?: QuizSitting
      /** A sitting's questions still on the syllabus only (`syllabus=current`). */
      syllabusOnly?: boolean
      concepts?: readonly string[]
      levels: string | null
      count: number
    }

/** The `/quiz` address a launch navigates to. */
export function quizLaunchUrl(launch: QuizLaunch, s: LaunchSettings): string {
  let params: URLSearchParams
  switch (launch.kind) {
    case 'plan':
      params = new URLSearchParams({
        selection: 'stored', mode: s.mode, reveal: s.reveal,
        count: String(launch.count), from: 'home', links: s.links,
      })
      if (s.timed) params.set('timed', '1')
      break
    case 'draw':
      params = new URLSearchParams({
        selection: 'stored', mode: s.mode, count: String(launch.count),
        reveal: s.reveal, from: 'home', links: s.links,
      })
      if (s.timed) params.set('timed', '1')
      break
    case 'concept':
      params = new URLSearchParams({
        concept: launch.concept, mode: s.mode, reveal: s.reveal, from: 'home', links: s.links,
      })
      if (launch.exam) params.set('exam', launch.exam)
      if (launch.levels) params.set('levels', launch.levels)
      if (s.timed) params.set('timed', '1')
      if (launch.count !== undefined) params.set('count', String(launch.count))
      break
    case 'exam':
      params = new URLSearchParams({ exam: launch.exam, mode: s.mode, reveal: s.reveal, links: s.links })
      if (s.timed) params.set('timed', '1')
      if (launch.sitting !== undefined) {
        if (launch.sitting !== null) {
          params.set('year', String(launch.sitting.year))
          if (launch.sitting.session) params.set('session', launch.sitting.session)
        }
        if (launch.syllabusOnly) params.set('syllabus', 'current')
      } else if (launch.concepts && launch.concepts.length > 0) {
        params.set('concepts', launch.concepts.join(','))
      }
      if (launch.levels) params.set('levels', launch.levels)
      params.set('count', String(launch.count))
      break
  }
  return `/quiz?${params.toString()}`
}

// ─── Storage ──────────────────────────────────────────────────────────────────

/** Where a stored launch's question ids wait for `/quiz?selection=stored`. */
export const SELECTED_IDS_KEY = 'actuarial_selected_ids'

/** Concepts the dashboard handed over when some of today's plan was deselected. */
export const CONCEPT_OVERRIDE_KEY = 'actuarial_quiz_concept_override'

/** An exam's hand-picked topics, remembered for the next visit. */
export function savedConceptsKey(topic: string): string {
  return `actuarial_quiz_concepts_v1_${topic}`
}

/** A stored topic list, or none for anything that isn't one. */
export function conceptsFromStored(raw: string | null): string[] {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function loadSavedConcepts(topic: string): string[] {
  try {
    return conceptsFromStored(localStorage.getItem(savedConceptsKey(topic)))
  } catch {
    return []
  }
}

export function saveConcepts(topic: string, concepts: readonly string[]): void {
  try {
    localStorage.setItem(savedConceptsKey(topic), JSON.stringify(concepts))
  } catch { /* ignore */ }
}

/** Hands a launch's question ids to the quiz page. */
export function storeSelectedIds(ids: readonly string[]): void {
  try {
    sessionStorage.setItem(SELECTED_IDS_KEY, JSON.stringify(ids))
    // A new id list is a new quiz: the last session's steps aren't its.
    sessionStorage.removeItem(QUIZ_STEPS_KEY)
  } catch { /* ignore */ }
}

/**
 * What Today's **Start** hands the quiz builder (`lib/todaySession.ts`): the
 * missed questions the session fixes, and what follows them. `concepts` names
 * the session's Learn and Review concepts, and the quiz is then the fewest
 * questions that cover them; without it, `plan` says whether today's whole
 * study plan follows (the older hand-off, kept for a link that still uses it).
 */
export const SESSION_MISTAKES_KEY = 'actuarial_session_mistakes'

export interface SessionMistakes {
  ids: string[]
  plan: boolean
  concepts?: string[]
  /** The ones among `concepts` that are the session's Learn step; the rest are Review. */
  learn?: string[]
  /** Questions the session wants on `concepts`: one per concept it lists, askable or not. */
  count?: number
  /**
   * The quiz itself, already drawn on Today (`planSessionQuiz`, the one the
   * session intro shows): the ids in step order and each one's step. The
   * builder launches it as it is.
   */
  quiz?: { ids: string[]; steps: Record<string, 'fix' | 'learn' | 'review'> }
}

function readStoredQuiz(raw: unknown): SessionMistakes['quiz'] | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const { ids, steps } = raw as { ids?: unknown; steps?: unknown }
  if (!Array.isArray(ids) || !steps || typeof steps !== 'object') return undefined
  const list = ids.filter((id): id is string => typeof id === 'string')
  const kinds: Record<string, 'fix' | 'learn' | 'review'> = {}
  for (const [id, k] of Object.entries(steps as Record<string, unknown>)) {
    if (k === 'fix' || k === 'learn' || k === 'review') kinds[id] = k
  }
  return list.length > 0 ? { ids: list, steps: kinds } : undefined
}

/** Hands Start's session to the quiz builder; null clears it. */
export function storeSessionMistakes(value: SessionMistakes | null): void {
  try {
    if (value && (value.ids.length > 0 || (value.concepts?.length ?? 0) > 0 || (value.quiz?.ids.length ?? 0) > 0)) {
      sessionStorage.setItem(SESSION_MISTAKES_KEY, JSON.stringify(value))
    } else sessionStorage.removeItem(SESSION_MISTAKES_KEY)
  } catch { /* ignore */ }
}

/** Start's session, read without removing it; null when there is none. */
export function peekSessionMistakes(): SessionMistakes | null {
  try {
    const raw = sessionStorage.getItem(SESSION_MISTAKES_KEY)
    if (!raw) return null
    const v = JSON.parse(raw) as Partial<SessionMistakes>
    if (!Array.isArray(v.ids)) return null
    const ids = v.ids.filter((id): id is string => typeof id === 'string')
    const concepts = Array.isArray(v.concepts)
      ? v.concepts.filter((c): c is string => typeof c === 'string')
      : []
    const quiz = readStoredQuiz(v.quiz)
    if (ids.length === 0 && concepts.length === 0 && !quiz) return null
    const learn = Array.isArray(v.learn)
      ? v.learn.filter((c): c is string => typeof c === 'string')
      : []
    const count = typeof v.count === 'number' && v.count > 0 ? Math.floor(v.count) : undefined
    if (quiz) return { ids, plan: false, concepts, learn, ...(count ? { count } : {}), quiz }
    return concepts.length > 0
      ? { ids, plan: false, concepts, learn, ...(count ? { count } : {}) }
      : { ids, plan: v.plan !== false }
  } catch { return null }
}

/** Clears Start session's missed questions once a quiz has taken them. */
export function clearSessionMistakes(): void {
  storeSessionMistakes(null)
}

/**
 * One session's questions: the missed ones first, then the plan's, each id
 * once — the quiz Start session launches.
 */
export function sessionQuizIds(mistakeIds: readonly string[], planIds: readonly string[]): string[] {
  return [...new Set([...mistakeIds, ...planIds])]
}

/** The dashboard's concept override, read once and removed; null when there is none. */
export function takeConceptOverride(): string[] | null {
  try {
    const raw = sessionStorage.getItem(CONCEPT_OVERRIDE_KEY)
    if (raw) {
      sessionStorage.removeItem(CONCEPT_OVERRIDE_KEY)
      return JSON.parse(raw) as string[]
    }
  } catch { /* ignore */ }
  return null
}
