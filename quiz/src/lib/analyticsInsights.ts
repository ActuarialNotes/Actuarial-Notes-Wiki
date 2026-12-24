// What Today's **Analytics** overlay offers to *do* about the answers it reads
// (components/today/AnalyticsScreen.tsx): the figures behind each of its
// tappable rows. `performanceAnalytics.ts` says how much each section costs;
// this says which concept inside it costs the most, which questions keep being
// missed, which took longest, and how a section's learning objectives stand.
//
// - **Biggest win** (`biggestWin`): a section's marks lost, shared out among
//   the concepts its misses were tagged with. A section worth 50% answered at
//   60% loses 20 marks in a hundred; if half its misses were on Loss Trend,
//   Loss Trend is costing about 10. Only the reader's own rate and the
//   syllabus's own weights: nothing beyond "at this rate". The same concept
//   puts its misses first in Today's Fix mistakes (`focusFirst`).
// - **The focus question** (`focusQuestion`): the one question to do next, off
//   the Biggest win's concept, and why that concept (`focusReason`).
// - **Missed more than once** (`repeatMisses`): questions missed at least twice
//   and still missed on the last try.
// - **Slowest** (`slowestAnswers`): the answers furthest over the exam's
//   allowance, per question or per point.
// - **A section's learning objectives** (`objectiveGroups`,
//   `objectiveStandings`): the exam page's numbered lines under the section,
//   each with the concepts it names and how the reader did on them.
//
// Pure and tested (`analyticsInsights.test.ts`).

import type { Question } from './parser'
import type { WikiExamSyllabus, WikiTopic } from './wikiParser'
import type { ExamObjective, ObjectiveLine } from './examPage'
import type { AnswerRow, Tally } from './accuracyTrend'
import { MIN_TOPIC_ANSWERS } from './accuracyTrend'
import { MAX_TIMING_SECONDS, linkConceptKey, rowsInSpan, sectionLeaks, type SectionLeak } from './performanceAnalytics'
import { pointsForPace, type ExamPace } from './quizTiming'
import { formatMarks } from './analyticsSummary'
import { hasCriticalFinding } from './verification'
import { conceptCredits, linkKey, mainConceptLink } from './masteryCredit'

type Tagged = Pick<Question, 'wiki_link'>

const emptyTally = (): Tally => ({ answered: 0, correct: 0 })

function byTime(a: AnswerRow, b: AnswerRow): number {
  return a.answered_at < b.answered_at ? -1 : a.answered_at > b.answered_at ? 1 : 0
}

/** Lower-cased concept keys a question is tagged with, each once. */
function conceptKeys(q: Tagged): Set<string> {
  return new Set(q.wiki_link.map(linkConceptKey).filter(Boolean))
}

/** A question the quiz may serve: on the syllabus, no open critical finding. */
export function servable(q: Pick<Question, 'off_syllabus' | 'verification'>): boolean {
  return !q.off_syllabus && !hasCriticalFinding(q.verification)
}

// ── Biggest win ─────────────────────────────────────────────────────────────

/** Fewest misses on a concept before it can be named the biggest win. */
export const MIN_WIN_MISSES = 2

/** How many questions the Biggest win's Practice button draws. */
export const WIN_QUESTIONS = 6

export interface ConceptCost extends Tally {
  /** The concept's name as the syllabus writes it. */
  name: string
  /** The section it is listed under (the first, for a concept under two). */
  section: string
  /** Marks in a hundred its misses cost, at this rate; null while its section has too few answers. */
  marks: number | null
}

/**
 * Every syllabus concept answered in `rows`, with the marks its misses cost:
 * its section's share of the paper times its misses over every answer in the
 * section. Summed over a section's concepts this is the section's marks lost,
 * or a little more where a question is tagged with several of them. Costliest
 * first.
 */
export function conceptCosts(
  rows: readonly AnswerRow[],
  questionsById: ReadonlyMap<string, Tagged>,
  syllabus: Pick<WikiExamSyllabus, 'topics'>,
  leaks: readonly SectionLeak[] = sectionLeaks(rows, questionsById, syllabus),
): ConceptCost[] {
  const leakByName = new Map(leaks.map(l => [l.name, l]))
  const home = new Map<string, { name: string; section: string }>()
  for (const t of syllabus.topics) {
    for (const c of t.concepts) {
      const key = c.name.toLowerCase()
      if (!home.has(key)) home.set(key, { name: c.name, section: t.name })
    }
  }
  const tallies = new Map<string, Tally>()
  for (const row of rows) {
    const q = questionsById.get(row.question_id)
    if (!q) continue
    for (const key of conceptKeys(q)) {
      if (!home.has(key)) continue
      const t = tallies.get(key) ?? emptyTally()
      t.answered++
      if (row.is_correct) t.correct++
      tallies.set(key, t)
    }
  }
  const out: ConceptCost[] = []
  for (const [key, t] of tallies) {
    const { name, section } = home.get(key)!
    const leak = leakByName.get(section)
    const judged = leak && leak.answered >= MIN_TOPIC_ANSWERS
    out.push({
      name, section, ...t,
      marks: judged ? (leak.share * (t.answered - t.correct)) / leak.answered : null,
    })
  }
  return out.sort((a, b) =>
    (b.marks ?? -1) - (a.marks ?? -1)
    || (b.answered - b.correct) - (a.answered - a.correct)
    || a.name.localeCompare(b.name))
}

export interface BiggestWin extends ConceptCost {
  marks: number
  /** Up to `WIN_QUESTIONS` question ids on it to practise, those last missed first. */
  practice: string[]
  /** Servable questions in the bank tagged with it. */
  inBank: number
}

/**
 * Questions on any of `concepts` to practise, in this order: the ones whose
 * last answer in `rows` was wrong (most recent miss first), then the ones not
 * answered in `rows`, then the rest. Only questions the quiz may serve.
 */
export function practiceFor(
  concepts: string | readonly string[],
  questions: readonly Pick<Question, 'id' | 'wiki_link' | 'off_syllabus' | 'verification'>[],
  rows: readonly AnswerRow[],
  limit = WIN_QUESTIONS,
): { ids: string[]; inBank: number } {
  const keys = new Set((typeof concepts === 'string' ? [concepts] : concepts).map(c => c.toLowerCase()))
  const pool = questions.filter(q => servable(q) && [...conceptKeys(q)].some(k => keys.has(k)))
  const last = new Map<string, AnswerRow>()
  for (const r of [...rows].sort(byTime)) last.set(r.question_id, r)
  const missed = pool
    .filter(q => last.get(q.id)?.is_correct === false)
    .sort((a, b) => byTime(last.get(b.id)!, last.get(a.id)!))
  const fresh = pool.filter(q => !last.has(q.id))
  const rest = pool.filter(q => last.get(q.id)?.is_correct === true)
  return { ids: [...missed, ...fresh, ...rest].slice(0, limit).map(q => q.id), inBank: pool.length }
}

/**
 * The concept costing the most marks, with questions to practise on it — null
 * until one has at least `MIN_WIN_MISSES` misses in a section with enough
 * answers to judge, or when the bank has nothing on it to serve.
 */
export function biggestWin(
  rows: readonly AnswerRow[],
  questions: readonly Question[],
  syllabus: Pick<WikiExamSyllabus, 'topics'>,
  costs?: readonly ConceptCost[],
): BiggestWin | null {
  const list = costs ?? conceptCosts(rows, new Map(questions.map(q => [q.id, q])), syllabus)
  for (const c of list) {
    if (c.marks === null || c.marks <= 0 || c.answered - c.correct < MIN_WIN_MISSES) continue
    const { ids, inBank } = practiceFor(c.name, questions, rows)
    if (ids.length === 0) continue
    return { ...c, marks: c.marks, practice: ids, inBank }
  }
  return null
}

// ── The focus question ──────────────────────────────────────────────────────

export interface FocusQuestion {
  questionId: string
  /** The concept it is for, as the syllabus writes it. */
  concept: string
  /** The answers in the rows on questions tagged with the concept. */
  standing: Tally & {
    /** How many different questions those answers were on. */
    questions: number
    /** Marks in a hundred the misses cost, at this rate; null while its section has too few answers. */
    marks: number | null
    /** Whether no other concept costs as many marks, as printed. */
    costliest: boolean
  }
  /** `cost`: the concept is the Biggest win. `miss`: this is the latest question still missed. */
  why: 'cost' | 'miss'
}

/**
 * Why the card names this concept: the reader's answers on it over the past
 * `days`, then what they cost, or that this very question was missed. Says so
 * when every answer was on one question, since a retry counts again.
 */
export function focusReason({ standing: s, why }: Pick<FocusQuestion, 'standing' | 'why'>, days: number): string {
  const oneQuestion = s.answered > 1 && s.questions === 1 ? ', all on one question' : ''
  const record = `${s.correct} of ${s.answered} ${s.answered === 1 ? 'answer' : 'answers'} right in the past ${days} days${oneQuestion}.`
  if (why === 'miss') return `${record} You missed this question last time.`
  if (s.marks === null) return record
  const marks = formatMarks(s.marks)
  return `${record} At this rate it costs you ${marks} ${marks === '1' ? 'mark' : 'marks'} in 100${s.costliest ? ', more than any other concept' : ''}.`
}

/**
 * The one question to do next. On the Biggest win's concept: a question still
 * missed before one not tried, and one not tried before one last answered
 * right; among those, the one whose concepts cost the most marks together,
 * each weighed by the points the question gives it (`conceptCredits`), then
 * the latest miss. With no Biggest win yet, the latest question still missed.
 * Null when there is neither. A syllabus of one section answers for that section.
 */
export function focusQuestion(
  rows: readonly AnswerRow[],
  questions: readonly Question[],
  syllabus: Pick<WikiExamSyllabus, 'topics'>,
): FocusQuestion | null {
  const costs = conceptCosts(rows, new Map(questions.map(q => [q.id, q])), syllabus)
  const last = new Map<string, AnswerRow>()
  for (const r of [...rows].sort(byTime)) last.set(r.question_id, r)
  const byId = new Map(questions.map(q => [q.id, q]))
  const standingOf = (name: string): FocusQuestion['standing'] => {
    const { answered, correct, marks } = costs.find(c => c.name === name)!
    const key = name.toLowerCase()
    const on = new Set(rows.map(r => r.question_id).filter(id => byId.has(id) && conceptKeys(byId.get(id)!).has(key)))
    const costliest = marks !== null
      && costs.every(c => c.name === name || c.marks === null || (c.marks < marks && formatMarks(c.marks) !== formatMarks(marks)))
    return { answered, correct, questions: on.size, marks, costliest }
  }
  const missed = (q: Question) => last.get(q.id)?.is_correct === false
  const latestFirst = (a: Question, b: Question) => {
    const [x, y] = [last.get(a.id), last.get(b.id)]
    return x && y ? byTime(y, x) : 0
  }

  const win = biggestWin(rows, questions, syllabus, costs)
  if (win) {
    const key = win.name.toLowerCase()
    const marks = new Map(costs.map(c => [c.name.toLowerCase(), c.marks ?? 0]))
    const worth = new Map<string, number>()
    const pool = questions.filter(q => servable(q) && conceptKeys(q).has(key))
    for (const q of pool) {
      worth.set(q.id, conceptCredits(q).reduce((sum, c) => sum + c.credit * (marks.get(linkConceptKey(c.link)) ?? 0), 0))
    }
    const tier = (q: Question) => (missed(q) ? 0 : last.has(q.id) ? 2 : 1)
    const [best] = pool.sort((a, b) => tier(a) - tier(b) || worth.get(b.id)! - worth.get(a.id)! || latestFirst(a, b))
    if (best) return { questionId: best.id, concept: win.name, standing: standingOf(win.name), why: 'cost' }
  }

  const names = new Map(syllabus.topics.flatMap(t => t.concepts.map(c => [c.name.toLowerCase(), c.name] as const)))
  for (const q of questions.filter(x => servable(x) && missed(x)).sort(latestFirst)) {
    const main = mainConceptLink(q)
    const concept = [main ? linkKey(main) : '', ...conceptKeys(q)].map(k => names.get(k)).find(Boolean)
    if (concept) return { questionId: q.id, concept, standing: standingOf(concept), why: 'miss' }
  }
  return null
}

/**
 * The Biggest win's concept over the last `span` days of one exam's answers:
 * what Today's Fix mistakes puts first. Null when there is none.
 */
export function winConcept(
  rows: readonly AnswerRow[],
  bank: readonly Question[],
  syllabus: Pick<WikiExamSyllabus, 'topics'>,
  today: string,
  span: number,
  dayOf?: (iso: string) => string,
): string | null {
  const ids = new Set(bank.map(q => q.id))
  const inSpan = rowsInSpan(rows, today, { span, dayOf }).filter(r => ids.has(r.question_id))
  return biggestWin(inSpan, bank, syllabus)?.name ?? null
}

/**
 * Today's Fix mistakes with the misses on `concept` moved to the front, the
 * order kept within each half. Unchanged with no concept.
 */
export function focusFirst(
  mistakeIds: readonly string[],
  questionsById: ReadonlyMap<string, Tagged>,
  concept: string | null | undefined,
): string[] {
  if (!concept) return [...mistakeIds]
  const key = concept.toLowerCase()
  const on = (id: string) => {
    const q = questionsById.get(id)
    return !!q && conceptKeys(q).has(key)
  }
  return [...mistakeIds.filter(on), ...mistakeIds.filter(id => !on(id))]
}

// ── Missed more than once ───────────────────────────────────────────────────

export interface RepeatMiss {
  questionId: string
  /** Every try in the rows, oldest first: true for right. */
  tries: boolean[]
}

/** Most repeat misses listed. */
export const REPEAT_MISSES_SHOWN = 5

/**
 * Questions missed at least twice whose last try was still wrong: the ones a
 * retry alone hasn't fixed. Most misses first, then the most recent.
 */
export function repeatMisses(
  rows: readonly AnswerRow[],
  questionsById: ReadonlyMap<string, unknown>,
  limit = REPEAT_MISSES_SHOWN,
): RepeatMiss[] {
  const tries = new Map<string, { tries: boolean[]; at: string }>()
  for (const r of [...rows].sort(byTime)) {
    if (!questionsById.has(r.question_id)) continue
    const entry = tries.get(r.question_id) ?? { tries: [], at: r.answered_at }
    entry.tries.push(r.is_correct)
    entry.at = r.answered_at
    tries.set(r.question_id, entry)
  }
  const misses = (t: boolean[]) => t.filter(x => !x).length
  return [...tries.entries()]
    .filter(([, e]) => misses(e.tries) >= 2 && e.tries[e.tries.length - 1] === false)
    .sort(([, a], [, b]) => misses(b.tries) - misses(a.tries) || (a.at < b.at ? 1 : a.at > b.at ? -1 : 0))
    .slice(0, limit)
    .map(([questionId, e]) => ({ questionId, tries: e.tries }))
}

// ── Slowest ─────────────────────────────────────────────────────────────────

export interface SlowAnswer {
  questionId: string
  /** Seconds the question took. */
  seconds: number
  /** Seconds per question or per point, the pace's unit. */
  perUnit: number
  correct: boolean
}

/** Most slow answers listed. */
export const SLOWEST_SHOWN = 5

/**
 * The answers that took longest for their size (per point on a paper paced by
 * the point), each question once at its slowest. Timings over an hour are a
 * reader who left, not a pace, and are skipped (`MAX_TIMING_SECONDS`).
 */
export function slowestAnswers(
  rows: readonly AnswerRow[],
  questionsById: ReadonlyMap<string, Pick<Question, 'points'>>,
  pace: ExamPace | null,
  limit = SLOWEST_SHOWN,
): SlowAnswer[] {
  const best = new Map<string, SlowAnswer>()
  for (const r of rows) {
    const q = questionsById.get(r.question_id)
    const t = r.time_spent_seconds
    if (!q || t == null || t <= 0 || t > MAX_TIMING_SECONDS) continue
    const perUnit = pace?.per === 'point' ? t / pointsForPace(q.points, pace) : t
    const prev = best.get(r.question_id)
    if (!prev || perUnit > prev.perUnit) best.set(r.question_id, { questionId: r.question_id, seconds: t, perUnit, correct: r.is_correct })
  }
  return [...best.values()].sort((a, b) => b.perUnit - a.perUnit).slice(0, limit)
}

// ── A section's learning objectives ─────────────────────────────────────────

export interface ObjectiveGroup {
  /** "A8": the section's letter, when it has one, and the line's number; null for an unnumbered group. */
  code: string | null
  /** The objective's words, links reduced to their text. */
  text: string
  /** The section's concepts it names, its nested lines' included. */
  concepts: string[]
}

/** The last group's label: the section's concepts no numbered objective names. */
export const OTHER_CONCEPTS = 'Other concepts in this section'

/** "A. Ratemaking" → "A". */
function sectionLetter(name: string): string | null {
  return name.match(/^([A-Z])[.)]\s/)?.[1] ?? null
}

/** Markdown emphasis and stray markup off a line, for a plain label. */
function plain(text: string): string {
  return text.replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim()
}

/**
 * The section's learning objectives as the exam page numbers them: one group
 * per top-level numbered line, with every concept of the section it names
 * (its `*Key concepts:*` line and the lines under it included), then one group
 * for the section's concepts no numbered line names. A section that numbers
 * no lines is one group holding all its concepts.
 */
export function objectiveGroups(objective: ExamObjective | null, topic: Pick<WikiTopic, 'name' | 'concepts'>): ObjectiveGroup[] {
  const groups: ObjectiveGroup[] = []
  const letter = sectionLetter(topic.name)
  // Only the section's own concepts: a line may also link a reading or a page
  // the syllabus doesn't list under it.
  const listed = new Map(topic.concepts.map(c => [c.name.toLowerCase(), c.name]))
  const names = (line: ObjectiveLine) => (line.names ?? line.pills.map(p => p.name))
    .map(n => listed.get(n.toLowerCase()))
    .filter((n): n is string => !!n)
  for (const line of objective?.lines ?? []) {
    if (line.kind === 'item' && line.depth === 0 && line.marker && /^\d+\.$/.test(line.marker)) {
      const n = line.marker.slice(0, -1)
      groups.push({ code: `${letter ?? ''}${n}`, text: plain(line.text), concepts: names(line) })
      continue
    }
    // Every line after a numbered one belongs to it, whatever its indent (a
    // tab reads as none). Concepts the lead names before the first numbered
    // line are left to the last group.
    if (groups.length > 0) {
      const g = groups[groups.length - 1]
      for (const n of names(line)) if (!g.concepts.includes(n)) g.concepts.push(n)
    }
  }
  if (groups.length === 0) return [{ code: null, text: topic.name, concepts: topic.concepts.map(c => c.name) }]
  const named = new Set(groups.flatMap(g => g.concepts.map(c => c.toLowerCase())))
  const rest = topic.concepts.map(c => c.name).filter(n => !named.has(n.toLowerCase()))
  if (rest.length > 0) groups.push({ code: null, text: OTHER_CONCEPTS, concepts: rest })
  return groups
}

export interface ConceptStanding extends Tally {
  name: string
}

export interface ObjectiveStanding extends Tally {
  code: string | null
  text: string
  /** Marks in a hundred its misses cost, at the section's rate; null until its section can be judged. */
  marks: number | null
  concepts: ConceptStanding[]
}

/**
 * Each objective of a section with the answers on its concepts (a question on
 * two of its concepts counts once) and the marks those misses cost, costliest
 * first; objectives not yet tried last, in the page's order.
 */
export function objectiveStandings(
  groups: readonly ObjectiveGroup[],
  rows: readonly AnswerRow[],
  questionsById: ReadonlyMap<string, Tagged>,
  leak: Pick<SectionLeak, 'share' | 'answered'> | null,
): ObjectiveStanding[] {
  const judged = !!leak && leak.answered >= MIN_TOPIC_ANSWERS
  const tagged = rows
    .map(r => ({ r, keys: questionsById.has(r.question_id) ? conceptKeys(questionsById.get(r.question_id)!) : null }))
    .filter((x): x is { r: AnswerRow; keys: Set<string> } => x.keys !== null)
  const standings = groups.map((g, index) => {
    const total = emptyTally()
    const concepts: ConceptStanding[] = g.concepts.map(name => ({ name, ...emptyTally() }))
    for (const { r, keys: qKeys } of tagged) {
      let hit = false
      for (const c of concepts) {
        if (!qKeys.has(c.name.toLowerCase())) continue
        c.answered++
        if (r.is_correct) c.correct++
        hit = true
      }
      if (!hit) continue
      total.answered++
      if (r.is_correct) total.correct++
    }
    const marks = judged && total.answered > 0 ? (leak!.share * (total.answered - total.correct)) / leak!.answered : null
    return { index, standing: { code: g.code, text: g.text, ...total, marks, concepts } }
  })
  return standings
    .sort((a, b) =>
      (a.standing.answered === 0 ? 1 : 0) - (b.standing.answered === 0 ? 1 : 0)
      || (b.standing.marks ?? 0) - (a.standing.marks ?? 0)
      || a.index - b.index)
    .map(s => s.standing)
}
