/**
 * The one search (docs/redesign-spec.md §7a.4, R18): study guides, concepts,
 * resources, questions, tools and the app's own screens answered by one query,
 * as data. It is opened from the header of every page, and the page it was
 * opened from orders what it finds (`lib/searchContext.ts`). The page (`pages/Search.tsx`)
 * draws what this returns.
 *
 * Results cover every exam. Within each kind the exam in focus comes first, in
 * the order the match gave, and a result from another exam is labelled with
 * that exam (decided with the maintainer, 2026-11-23).
 */

import { foldText, nearMatch, rankMatch, searchBy } from './appSearch'
import { searchAppPages, type AppPage } from './appPages'
import type { Question } from './parser'
import {
  QUESTION_FACETS,
  conceptLabel,
  emptyFacets,
  matchesFacets,
  type AttemptLookup,
  type FacetOption,
  type FacetSelection,
  type QuestionFacet,
} from './questionFilters'
import type { AttemptCounts } from './questionAttempts'
import type { AnswerState } from './answerState'
import type { WikiIndexItem } from './wikiIndex'
import { wikiExamIdToProgressKey, type WikiExamSyllabus } from './wikiParser'
import { compareExamLabels } from './resourceExams'
import { examDisplayName } from './wikiRoutes'

// ─── Tabs and the address ────────────────────────────────────────────────────

export type SearchTab = 'all' | 'concepts' | 'resources' | 'questions' | 'tools'

export const SEARCH_TABS: readonly { value: SearchTab; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'concepts', label: 'Concepts' },
  { value: 'resources', label: 'Resources' },
  { value: 'questions', label: 'Questions' },
  { value: 'tools', label: 'Tools' },
]

/** What the search's address holds: the query, the tab and the question filters. */
export interface SearchState {
  query: string
  tab: SearchTab
  facets: FacetSelection
  /**
   * The Exam filter of the Concepts and Resources tabs: exam labels as a
   * resource's `exams` spells them ("Exam P-1"), riding the address as `?on=`.
   * Absent or empty when none is chosen.
   */
  onExams?: ReadonlySet<string>
  /**
   * The Questions tab's **Show answers**: every question drawn whole with its
   * answer under it, riding the address as `?answers=1`. Absent when off.
   */
  answers?: boolean
  /** The page the search was opened from (`lib/searchContext.ts`). Absent when it names none. */
  from?: string
}

/** The address key of the Questions tab's Show answers. */
export const ANSWERS_PARAM = 'answers'

/** The address key of the Concepts and Resources tabs' Exam filter. */
export const EXAM_FILTER_PARAM = 'on'

function isTab(value: string | null): value is SearchTab {
  return SEARCH_TABS.some(t => t.value === value)
}

/**
 * Read `/search`'s query string. `?q=` and `?tab=` are its own; each question
 * filter is its facet's name, once per value (`?exam=Exam+P&exam=Exam+FM`).
 * The page this replaced took `?type=questions|concepts|resources` for its
 * tab and `?concept=<name>` for one concept's questions, and both still land:
 * an old `type` that names a tab picks the tab, and `concept` is the Concepts
 * filter (and opens on Questions when nothing else chose a tab).
 */
export function searchStateFromParams(params: URLSearchParams): SearchState {
  const facets = emptyFacets() as Record<QuestionFacet, Set<string>>
  let tab: SearchTab | null = isTab(params.get('tab')) ? (params.get('tab') as SearchTab) : null
  for (const facet of QUESTION_FACETS) {
    for (const value of params.getAll(facet)) {
      if (!value) continue
      // The old page's `type=concepts` is a tab, not a question type.
      if (facet === 'type' && isTab(value)) {
        tab ??= value
        continue
      }
      facets[facet].add(value)
    }
  }
  if (!tab && facets.concept.size > 0) tab = 'questions'
  const state: SearchState = { query: params.get('q') ?? '', tab: tab ?? 'all', facets }
  const on = params.getAll(EXAM_FILTER_PARAM).filter(Boolean)
  if (on.length > 0) state.onExams = new Set(on)
  if (params.get(ANSWERS_PARAM) === '1') state.answers = true
  const from = params.get('from')
  if (from) state.from = from
  return state
}

/** The query string for a state: nothing for a default, keys in a fixed order. */
export function searchParamsFromState(state: SearchState): URLSearchParams {
  const params = new URLSearchParams()
  if (state.query) params.set('q', state.query)
  if (state.tab !== 'all') params.set('tab', state.tab)
  for (const facet of QUESTION_FACETS) {
    for (const value of [...state.facets[facet]].sort()) params.append(facet, value)
  }
  for (const value of [...(state.onExams ?? [])].sort()) params.append(EXAM_FILTER_PARAM, value)
  if (state.answers) params.set(ANSWERS_PARAM, '1')
  if (state.from) params.set('from', state.from)
  return params
}

// ─── The exam in focus ───────────────────────────────────────────────────────

/** The exam whose results lead each kind. Every field is that one exam, as each index spells it. */
export interface SearchFocus {
  /** The syllabus's wiki exam id: "P-1". */
  examId: string
  /** The label the question bank carries: "Exam P". Absent for an exam with no bank. */
  bank?: string
  /** The label a resource's `exams` carries: "Exam P-1". */
  resourceLabel: string
}

// ─── Results ─────────────────────────────────────────────────────────────────

export interface ConceptResult {
  item: WikiIndexItem
  /**
   * Where it sits on a syllabus: the exam, its progress key (what its logo is
   * drawn from), the learning objective under it, and the exam page's name.
   */
  place: { exam: string; examKey: string; topic: string; examFile: string } | null
  /** The exam it belongs to, when that isn't the exam in focus. */
  otherExam: string | null
  /** Every exam whose syllabus names it, as the Exam filter spells them ("Exam P-1"). */
  exams: string[]
}

export interface ResourceResult {
  item: WikiIndexItem
  otherExam: string | null
  /** The exams it is a reading for ("Exam P-1"). */
  exams: string[]
}

export interface QuestionResult {
  question: Question
  otherExam: string | null
}

/** An exam's study guide, found by the exam's name. */
export interface ExamResult {
  item: WikiIndexItem
}

/** A tool, as the search reads it: what it is found by and where it opens. */
export interface SearchTool {
  id: string
  name: string
  /** Its page: `/tools/<slug>`, or `/data-sources/<slug>` for a published table. */
  path: string
  /** Its practice area's name. */
  area: string
  /** What it is found by, most identifying first (`toolSearchText`). */
  words: readonly string[]
}

export interface ToolResult {
  tool: SearchTool
  /** Whether a concept of the exam in focus is its method. */
  inFocus: boolean
}

export interface SearchResults {
  exams: ExamResult[]
  concepts: ConceptResult[]
  resources: ResourceResult[]
  questions: QuestionResult[]
  tools: ToolResult[]
  pages: AppPage[]
  /** The concepts and resources found before the Exam filter, which its options count over. */
  conceptPool: ConceptResult[]
  resourcePool: ResourceResult[]
}

export interface SearchInput {
  query: string
  /** The wiki index: exam pages, concepts and `document` items. */
  index: readonly WikiIndexItem[]
  questions: readonly Question[]
  syllabi: readonly WikiExamSyllabus[]
  focus: SearchFocus | null
  /** The question filters. They narrow the questions alone. */
  facets?: FacetSelection
  /** The Exam filter. It narrows the concepts and resources alone. */
  onExams?: ReadonlySet<string>
  /**
   * `matchQuestions(questions, query)`, when the caller already has it (the
   * filters count their options over the same list), so it is not found twice.
   */
  matched?: readonly Question[]
  /** The reader's attempt history, for the Attempts filter; none narrows nothing by it. */
  attempts?: AttemptLookup
  /** The tools to search. None are found without them. */
  tools?: readonly SearchTool[]
  /** The ids of the tools on the exam in focus's syllabus, listed first. */
  focusTools?: ReadonlySet<string>
}

/** `items` with those `inFocus` first, each group in the order it came. */
export function focusFirst<T>(items: readonly T[], inFocus: (item: T) => boolean): T[] {
  return [...items.filter(inFocus), ...items.filter(item => !inFocus(item))]
}

const NO_LIMIT = Number.MAX_SAFE_INTEGER

// ─── Where a concept sits ────────────────────────────────────────────────────

interface Placement { syllabus: WikiExamSyllabus; topic: string }

/**
 * Every syllabus a concept name is on, with the first learning objective that
 * names it there, built once per set of syllabi. Asking each syllabus about
 * each matched concept (`findSyllabiForConcept`) cost a second for a
 * one-letter query; this is the same answer, looked up.
 */
const placementsBySyllabi = new WeakMap<readonly WikiExamSyllabus[], Map<string, Placement[]>>()

function placements(syllabi: readonly WikiExamSyllabus[]): Map<string, Placement[]> {
  const known = placementsBySyllabi.get(syllabi)
  if (known) return known
  const map = new Map<string, Placement[]>()
  for (const syllabus of syllabi) {
    for (const topic of syllabus.topics) {
      for (const c of topic.concepts) {
        const keys = new Set([
          c.name.toLowerCase(),
          c.target.split('/').pop()?.replace(/\.md$/i, '').toLowerCase() ?? '',
        ])
        for (const key of keys) {
          if (!key) continue
          const list = map.get(key) ?? []
          if (list.length === 0) map.set(key, list)
          if (list[list.length - 1]?.syllabus !== syllabus) list.push({ syllabus, topic: topic.name })
        }
      }
    }
  }
  placementsBySyllabi.set(syllabi, map)
  return map
}

/** A syllabus's name as the Exam filter spells it: "Exam P-1", as a resource's `exams` does. */
export function syllabusExamLabel(syllabus: WikiExamSyllabus): string {
  return syllabus.fileName ? examDisplayName(syllabus.fileName) : syllabus.examLabel
}

function conceptPlace(
  name: string,
  syllabi: readonly WikiExamSyllabus[],
  focus: SearchFocus | null,
): { place: ConceptResult['place']; inFocus: boolean; exams: string[] } {
  const on = placements(syllabi).get(name.toLowerCase()) ?? []
  if (on.length === 0) return { place: null, inFocus: false, exams: [] }
  const exams = [...new Set(on.map(p => syllabusExamLabel(p.syllabus)))].sort(compareExamLabels)
  const mine = focus ? on.find(p => p.syllabus.examId === focus.examId) : undefined
  const at = mine ?? on[0]!
  return {
    place: { exam: at.syllabus.examLabel, examKey: wikiExamIdToProgressKey(at.syllabus.examId), topic: at.topic, examFile: at.syllabus.fileName ?? at.syllabus.examLabel },
    inFocus: !!mine,
    exams,
  }
}

/** The concepts of one syllabus in its order: objective by objective, each line's concepts as written. */
function syllabusOrder(syllabus: WikiExamSyllabus | undefined): Map<string, number> {
  const order = new Map<string, number>()
  if (!syllabus) return order
  for (const topic of syllabus.topics) {
    for (const c of topic.concepts) {
      for (const key of [c.name.toLowerCase(), c.target.split('/').pop()?.replace(/\.md$/i, '').toLowerCase() ?? '']) {
        if (key && !order.has(key)) order.set(key, order.size)
      }
    }
  }
  return order
}

const byName = (a: WikiIndexItem, b: WikiIndexItem) =>
  (a.title ?? a.name).localeCompare(b.title ?? b.name, undefined, { sensitivity: 'base' })

/** The Exam filter's options over a pool: every exam its items are on, with how many each would leave. */
export function examFilterOptions(pool: readonly { exams: readonly string[] }[]): FacetOption[] {
  const counts = new Map<string, number>()
  for (const item of pool) for (const exam of item.exams) counts.set(exam, (counts.get(exam) ?? 0) + 1)
  return [...counts.keys()].sort(compareExamLabels).map(value => ({ value, label: value, count: counts.get(value)! }))
}

/** Whether an item is on one of the chosen exams. None chosen keeps everything. */
export function onChosenExams(item: { exams: readonly string[] }, chosen: ReadonlySet<string> | undefined): boolean {
  if (!chosen || chosen.size === 0) return true
  return item.exams.some(exam => chosen.has(exam))
}

// ─── Questions ───────────────────────────────────────────────────────────────

interface QuestionText {
  /** The id, the stem and every part's prompt, folded for matching. */
  text: string
  /** `text` with a space at each end, so a word's start can be looked for. */
  padded: string
  id: string
  /** The names of the concepts it is tagged with, the first being its main one. */
  concepts: string[]
}

/** What a question is matched on, read once: a search runs on every keystroke. */
const questionTexts = new WeakMap<Question, QuestionText>()

function questionText(q: Question): QuestionText {
  const known = questionTexts.get(q)
  if (known) return known
  const parts = (q.parts ?? []).map(p => p.stem).join(' ')
  const text = foldText(`${q.id} ${q.stem} ${parts}`)
  const made: QuestionText = {
    text,
    padded: ` ${text} `,
    id: foldText(q.id),
    concepts: q.wiki_link.map(conceptLabel),
  }
  questionTexts.set(q, made)
  return made
}

/**
 * Whether the text holds `word` as a word or the start of one. A single
 * letter must be a whole word: "exam p" is not every question with a p in it.
 */
function holdsWord(padded: string, word: string): boolean {
  return padded.includes(word.length === 1 ? ` ${word} ` : ` ${word}`)
}

/**
 * The questions a query finds, the most likely first:
 *
 *   0. the question whose id it is;
 *   1. tagged with a concept the query names, and using the words itself;
 *   2. tagged with such a concept;
 *   3. holding the query as written, in its stem, a part or its id;
 *   4. holding every word of the query, each as a word or the start of one;
 *   5. when no concept's name answered the query, tagged with a concept a
 *      typing slip away ("poison").
 *
 * Within a group the bank's order is kept. Questions kept for the record are
 * found too. A query that is a question's id finds that question and whatever
 * else holds it as written, not every question with its pieces. No query
 * finds every question.
 */
export function matchQuestions(questions: readonly Question[], query: string): Question[] {
  const q = foldText(query)
  if (!q) return [...questions]
  const words = q.split(' ')

  // A concept's name answers the query or it doesn't, whichever question carries it.
  const named = new Map<string, boolean>()
  const names = (name: string, near: boolean): boolean => {
    let hit = named.get(name)
    if (hit === undefined) {
      hit = near ? nearMatch(name, q) : rankMatch(name, q) !== null
      named.set(name, hit)
    }
    return hit
  }

  const groups: Question[][] = [[], [], [], [], []]
  for (const item of questions) {
    const t = questionText(item)
    if (t.id === q) { groups[0]!.push(item); continue }
    const tagged = t.concepts.some(name => names(name, false))
    const phrase = t.text.includes(q)
    const every = phrase || (words.length > 1 && words.every(w => holdsWord(t.padded, w)))
    if (tagged) groups[every ? 1 : 2]!.push(item)
    else if (phrase) groups[3]!.push(item)
    else if (every) groups[4]!.push(item)
  }
  if (groups[0]!.length > 0) return [...groups[0]!, ...groups[3]!]
  if (groups[1]!.length + groups[2]!.length > 0) return groups.flat()

  named.clear()
  const near = new Set<Question>([...groups[3]!, ...groups[4]!])
  const slips = questions.filter(item => !near.has(item) && questionText(item).concepts.some(name => names(name, true)))
  return [...groups[3]!, ...groups[4]!, ...slips]
}

/** Everything the query finds, each kind ranked with the exam in focus first. */
export function runSearch(input: SearchInput): SearchResults {
  const { query, index, questions, syllabi, focus } = input
  const facets = input.facets ?? emptyFacets()
  const q = query.trim()

  const exams: ExamResult[] = searchBy(
    index.filter(it => it.category === 'exam'),
    q,
    it => [it.title ?? it.name, it.name],
    NO_LIMIT,
  ).map(item => ({ item }))

  // With no query, every concept and every resource is listed, as Questions
  // lists its bank: the exam in focus's concepts in its syllabus's order,
  // everything else by name.
  const conceptItems = index.filter(it => it.category === 'concept')
  const focusOrder = q ? null : syllabusOrder(syllabi.find(s => s.examId === focus?.examId))
  const conceptMatches = q
    ? searchBy(conceptItems, q, it => [it.title ?? it.name, it.name], NO_LIMIT, { near: true })
    : [...conceptItems].sort((a, b) => {
        const ra = focusOrder!.get(a.name.toLowerCase()) ?? Infinity
        const rb = focusOrder!.get(b.name.toLowerCase()) ?? Infinity
        return ra !== rb ? (ra < rb ? -1 : 1) : byName(a, b)
      })
  const concepts: ConceptResult[] = conceptMatches.map(item => {
    const { place, inFocus, exams } = conceptPlace(item.name, syllabi, focus)
    return { item, place, otherExam: focus && place && !inFocus ? place.exam : null, exams }
  })

  const resourceItems = index.filter(it => it.category === 'document')
  const resources: ResourceResult[] = (q
    ? searchBy(resourceItems, q, it => [it.title ?? it.name, it.name, it.author], NO_LIMIT)
    : [...resourceItems].sort(byName)
  ).map(item => {
    const exams = item.exams ?? []
    const inFocus = !!focus && exams.includes(focus.resourceLabel)
    return { item, otherExam: focus && !inFocus && exams.length > 0 ? exams[0]! : null, exams }
  })
  const conceptPool = focusFirst(concepts, c => !!focus && c.place !== null && c.otherExam === null)
  const resourcePool = focusFirst(resources, r => !!focus && r.otherExam === null && (r.item.exams?.length ?? 0) > 0)

  const matched = (input.matched ?? matchQuestions(questions, q)).filter(question => matchesFacets(question, facets, undefined, input.attempts))
  const questionResults: QuestionResult[] = matched.map(question => ({
    question,
    otherExam: focus?.bank && question.exam !== focus.bank ? question.exam : null,
  }))

  const focusTools = input.focusTools
  // With no query the Tools tab lists them all, as Questions does its bank.
  const tools: ToolResult[] = (q ? searchBy(input.tools ?? [], q, t => [...t.words], NO_LIMIT) : [...(input.tools ?? [])])
    .map(tool => ({ tool, inFocus: !!focusTools?.has(tool.id) }))

  return {
    exams,
    concepts: conceptPool.filter(c => onChosenExams(c, input.onExams)),
    resources: resourcePool.filter(r => onChosenExams(r, input.onExams)),
    questions: focusFirst(questionResults, r => !!focus?.bank && r.otherExam === null),
    tools: focusFirst(tools, t => t.inFocus),
    pages: searchAppPages(q),
    conceptPool,
    resourcePool,
  }
}

/** The count on each tab. All is every kind found, the study guides and the app's screens with them. */
export function tabCounts(results: SearchResults): Record<SearchTab, number> {
  const concepts = results.concepts.length
  const resources = results.resources.length
  const questions = results.questions.length
  const tools = results.tools.length
  return {
    all: results.exams.length + results.pages.length + concepts + resources + questions + tools,
    concepts,
    resources,
    questions,
    tools,
  }
}

/** How many of each kind the All tab shows before its "N more" row. */
export const ALL_TAB_PREVIEW = { exams: 2, concepts: 3, resources: 2, questions: 2, tools: 3, pages: 3 } as const

/** A kind's rows under All, and how many its "N more" row stands for. */
export function previewOf<T>(items: readonly T[], size: number): { shown: T[]; more: number } {
  return { shown: items.slice(0, size), more: Math.max(0, items.length - size) }
}

// ─── A question row ──────────────────────────────────────────────────────────

/**
 * A question row's dot (docs/redesign-spec.md §7a.4): green if it was last
 * answered right, red if it was last missed, `untried` (an empty ring) when
 * there is no attempt. A tally that doesn't know the order of its attempts is
 * read by its counts instead: all right, none right, or amber for a mix.
 */
export function attemptDot(summary: AttemptCounts | null | undefined): AnswerState | 'untried' {
  const attempts = Math.max(0, Math.floor(summary?.attempt_count ?? 0))
  if (attempts === 0) return 'untried'
  if (summary?.last_correct !== undefined) return summary.last_correct ? 'correct' : 'incorrect'
  const correct = Math.min(attempts, Math.max(0, Math.floor(summary?.correct_count ?? 0)))
  if (correct === attempts) return 'correct'
  return correct === 0 ? 'incorrect' : 'partial'
}

export const ATTEMPT_DOT_LABEL: Record<AnswerState | 'untried', string> = {
  correct: 'Answered correctly',
  incorrect: 'Answered incorrectly',
  partial: 'Answered both correctly and incorrectly',
  unanswered: 'Not attempted',
  ungraded: 'No answer yet',
  untried: 'Not attempted',
}

const DIFFICULTY_WORD: Record<string, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' }

/** A question row's second line: its first concept, its difficulty, and its exam when that is another exam's. */
export function questionMetaLine(result: QuestionResult): string {
  const { question, otherExam } = result
  const concept = question.wiki_link.length > 0 ? conceptLabel(question.wiki_link[0]!) : question.topic
  return [concept, DIFFICULTY_WORD[question.difficulty] ?? '', question.no_solution ? 'No answer yet' : '', otherExam ?? ''].filter(Boolean).join(' · ')
}

/** The exam a concept row's logo names: its progress key and its label, or null for a concept on no syllabus. */
export function conceptExamMark(result: ConceptResult): { key: string; label: string } | null {
  return result.place ? { key: result.place.examKey, label: result.place.exam } : null
}

/** A resource row's second line: "Ross · 2019", and its exam when that is another exam's. */
export function resourceMetaLine(result: ResourceResult): string {
  const { item, otherExam } = result
  return [item.author ?? '', item.year ? String(item.year) : '', otherExam ?? ''].filter(Boolean).join(' · ')
}

/** The most questions one practice starts. */
export const PRACTICE_LIMIT = 100

/** How many questions the count starts at, when the results hold more. */
export const PRACTICE_DEFAULT = 3

/** The ids "Practice these N" starts: the results in order, up to the limit. */
export function practiceIds(results: readonly QuestionResult[]): string[] {
  return results.slice(0, PRACTICE_LIMIT).map(r => r.question.id)
}

/**
 * The count the Questions tab's stepper shows: the reader's choice held
 * between 1 and what the results hold (never past the limit), or the default
 * while they have made none. 0 when nothing is found.
 */
export function practiceCount(chosen: number | null, found: number): number {
  const most = Math.min(found, PRACTICE_LIMIT)
  if (most <= 0) return 0
  const n = chosen ?? PRACTICE_DEFAULT
  return Math.max(1, Math.min(most, Math.floor(n)))
}

/**
 * The results a practice draws from: the ones with an answer, since nobody can
 * mark the rest. A list with none that has one (a paper published without
 * solutions) is drawn from whole.
 */
export function drawable(results: readonly QuestionResult[]): readonly QuestionResult[] {
  const answered = results.filter(r => !r.question.no_solution)
  return answered.length > 0 ? answered : results
}

/**
 * `count` of the results, drawn at random, for a practice of so many: each
 * question equally likely, none twice. The quiz shuffles a pinned list, so
 * the order here does not matter.
 */
export function drawIds(
  results: readonly QuestionResult[],
  count: number,
  random: () => number = Math.random,
): string[] {
  const ids = drawable(results).map(r => r.question.id)
  const n = Math.max(0, Math.min(count, ids.length, PRACTICE_LIMIT))
  // A partial Fisher-Yates: the first n places are the draw.
  for (let i = 0; i < n; i++) {
    const j = i + Math.floor(random() * (ids.length - i))
    ;[ids[i], ids[j]] = [ids[j]!, ids[i]!]
  }
  return ids.slice(0, n)
}

/** The ticked questions still among the results, in the results' order. */
export function pickedIds(results: readonly QuestionResult[], picked: ReadonlySet<string>): string[] {
  return results.filter(r => picked.has(r.question.id)).map(r => r.question.id).slice(0, PRACTICE_LIMIT)
}
