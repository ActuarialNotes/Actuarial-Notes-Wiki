// The one search (docs/redesign-spec.md §7a.4, R18): one field over study
// guides, concepts, resources, questions, tools and the app's own screens,
// opened from the header of every page (components/nav/HeaderSearch.tsx) and
// Ctrl/⌘ K. What a query finds, the order it comes in and the address it rides
// are lib/oneSearch.ts; the page it was opened from, `?from=`, decides which
// exam leads, which kind comes first under All and what is offered before
// anything is typed (lib/searchContext.ts). This page draws them.
//
// A concept or resource opens in the reader over the search, its row marked
// while it is read; Previous and Next walk the tab's concepts and resources.
//
// Four tabs with counts. All shows each kind's first few results and a row for
// the rest; Questions adds the question filters, a box on every question to
// pick it, and ends in the screen's one filled button: the picked questions,
// or so many of the results at random (the count beside it). A concept's
// Practice button opens this tab on the concept's questions.

import { PRACTICE_EXAM_KEY } from '@/lib/practiceHome'
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { ExamLogo } from '@/components/ExamLogo'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Calculator, ChevronRight, GraduationCap, History, LayoutGrid, Play, Search as SearchIcon, X } from 'lucide-react'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { LevelSquare } from '@/components/LevelSquare'
import { PracticeBack } from '@/components/practice/PracticeHeader'
import { QuestionFilterBar } from '@/components/QuestionFilterBar'
import { MultiSelectDropdown } from '@/components/MultiSelectDropdown'
import { PracticeCount, QuestionRow, ROW_FOCUS, ROW_RULE, ROW_SCROLL, ShowAnswersSwitch } from '@/components/search/QuestionRow'
import { handleResultKeys } from '@/components/search/resultKeys'
import { INK_MARK, highlightMatch } from '@/components/SearchHighlight'
import { ShowMore } from '@/components/ShowMore'
import { Button } from '@/components/ui/button'
import { GROUND } from '@/components/ui/OutlineCard'
import { ConceptPopup } from '@/components/wiki/ConceptPopup'
import { useActionBarHeight } from '@/hooks/useActionBarHeight'
import { useAllQuestions } from '@/hooks/useAllQuestions'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { usePagedList } from '@/hooks/usePagedList'
import { useQuestionAttempts } from '@/hooks/useQuestionAttempts'
import { useQuizBuilderSettings } from '@/hooks/useQuizBuilderSettings'
import { useSearchTracking } from '@/hooks/useSearchTracking'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useFlipList } from '@/hooks/useFlipList'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { bankLabelFor } from '@/lib/examIds'
import { SEARCH_FIELD_ID } from '@/components/nav/HeaderSearch'
import { useProjectsAccess } from '@/hooks/useProjectsAccess'
import { useToolsAccess } from '@/hooks/useToolsAccess'
import type { AppPage } from '@/lib/appPages'
import { TOOLS_ENABLED } from '@/lib/featureFlags'
import { PLACES } from '@/lib/places'
import { kindOrder, opensWithoutFocus, searchContextOf, type SearchContext, type SearchKind } from '@/lib/searchContext'
import { AREAS, TOOLS, toolPath, toolSearchText } from '@/lib/tools'
import { toolsForExam } from '@/lib/toolExam'
import { placeLabel } from '@/lib/navTrail'
import {
  ALL_TAB_PREVIEW,
  PRACTICE_LIMIT,
  SEARCH_TABS,
  attemptDot,
  conceptExamMark,
  drawIds,
  drawable,
  examFilterOptions,
  matchQuestions,
  pickedIds,
  practiceCount,
  previewOf,
  resourceMetaLine,
  runSearch,
  searchParamsFromState,
  searchStateFromParams,
  tabCounts,
  type ConceptResult,
  type ExamResult,
  type QuestionResult,
  type ResourceResult,
  type SearchFocus,
  type SearchState,
  type SearchTool,
  type ToolResult,
} from '@/lib/oneSearch'
import type { MasteryState } from '@/lib/mastery'
import { loadRecentSearches, saveRecentSearches, withRecentSearch } from '@/lib/recentSearches'
import { emptyFacets, toggleFacet, type QuestionFacet } from '@/lib/questionFilters'
import { quizLaunchUrl, storeSelectedIds } from '@/lib/quizBuilder'
import { PRACTISE_PARAM, practisedSet } from '@/lib/masteryCredit'
import { cn } from '@/lib/utils'
import { installWikiBundle } from '@/lib/wikiBundle'
import { buildWikiIndex, type WikiIndexItem } from '@/lib/wikiIndex'
import type { WikiExamSyllabus } from '@/lib/wikiParser'
import { FROM_SEARCH, examDisplayName, pathToEntryRef, wikiRoute, type WikiEntryRef } from '@/lib/wikiRoutes'

/** The filters the Questions tab offers. Results span exams, so Exam is one of them. */
const QUESTION_FACETS_SHOWN: readonly QuestionFacet[] = ['difficulty', 'type', 'source', 'exam', 'sitting', 'attempt']
const QUESTION_FACETS_WITH_CONCEPT: readonly QuestionFacet[] = ['difficulty', 'type', 'concept', 'source', 'exam', 'sitting', 'attempt']


/**
 * The exam whose results lead, as each index spells it, and its syllabus: the
 * exam the page the search was opened from shows, else the exam in focus.
 * Null for a reader studying no exam on a page about none.
 */
function useSearchFocus(context: SearchContext): { focus: SearchFocus; syllabus: WikiExamSyllabus } | null {
  const { active, syllabi } = useExamInFocus()
  return useMemo(() => {
    const named = (file: string) => file.replace(/\.md$/i, '').toLowerCase()
    // The page's own exam: a study guide, a concept read for one, Practice on one.
    let exam: (typeof syllabi)[number] | null =
      (context.examFile && syllabi.find(s => s.fileName && named(s.fileName) === named(context.examFile!)))
      || (context.bank && syllabi.find(s => bankLabelFor(s) === context.bank))
      || null
    // The exam Today shows; for a reader studying none, the exam last opened
    // on Practice in this browser (hooks/useQuizExamScreen.ts).
    exam ??= active
    if (!exam) {
      let remembered = ''
      try { remembered = localStorage.getItem(PRACTICE_EXAM_KEY) ?? '' } catch { /* private window */ }
      exam = (remembered && syllabi.find(s => bankLabelFor(s) === remembered)) || null
    }
    if (!exam) return null
    return {
      syllabus: exam,
      focus: {
        examId: exam.examId,
        bank: bankLabelFor(exam),
        resourceLabel: examDisplayName(exam.fileName ?? `Exam ${exam.examId}`),
      },
    }
  }, [active, syllabi, context.examFile, context.bank])
}

/**
 * Every tool, as the search reads it. None while the Tools page is off; and
 * for a viewer Tools isn't open to (lib/toolsAccess.ts) the search uses
 * `NO_TOOLS`, so it has no Tools tab and finds no tool.
 */
const NO_TOOLS: readonly SearchTool[] = []
const ALL_SEARCH_TOOLS: readonly SearchTool[] = TOOLS_ENABLED
  ? TOOLS.map(t => ({
      id: t.id,
      name: t.name,
      path: toolPath(t),
      area: AREAS.find(a => a.id === t.area)?.label ?? t.area,
      words: toolSearchText(t),
    }))
  : []

/** How long the field is left alone before what it holds is written to the address. */
const ADDRESS_SETTLE_MS = 200

/** What a concept or resource row opens in the reader. */
function conceptRef(c: ConceptResult): WikiEntryRef {
  return pathToEntryRef(c.item.path) ?? { kind: 'concept', name: c.item.name }
}
function resourceRef(r: ResourceResult): WikiEntryRef {
  return pathToEntryRef(r.item.path) ?? { kind: 'resource', name: r.item.name }
}
/** One key per page, for finding a row from the reader's walk. */
function refKey(ref: WikiEntryRef): string {
  return `${ref.kind}:${ref.name.toLowerCase()}`
}

/** A plain left click opens the reader; a modified or middle click keeps the link (a new tab). */
function opensHere(e: MouseEvent): boolean {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey
}

export default function Search() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  // Laid over a page, the entry's state names that page: a rewrite keeps it.
  const entryState = useLocation().state
  const entryStateRef = useRef(entryState)
  entryStateRef.current = entryState
  const state = useMemo(() => searchStateFromParams(searchParams), [searchParams])
  const { facets, onExams } = state
  // The Questions tab's Show answers: every question whole, its answer under it.
  const answers = state.answers === true
  const toolsAllowed = useToolsAccess()
  const SEARCH_TOOLS = toolsAllowed ? ALL_SEARCH_TOOLS : NO_TOOLS
  // An old `?tab=tools` link lands on All while the tools are hidden.
  const tab = state.tab === 'tools' && SEARCH_TOOLS.length === 0 ? 'all' : state.tab
  const from = state.from
  // The page the search was opened from (lib/searchContext.ts).
  const context = useMemo(() => searchContextOf(from), [from])

  // The field is the page's own state, so a keystroke is drawn at once: the
  // results follow it when the browser has a moment (a deferred value), and
  // the address follows a pause in the typing. Writing the address on every
  // key made each one a navigation, and searching inside it held the key up.
  const [text, setText] = useState(state.query)
  const written = useRef(state.query)
  useEffect(() => {
    // The address changed under the page (Back, Forward, a link): take its query.
    if (state.query !== written.current) {
      written.current = state.query
      setText(state.query)
    }
  }, [state.query])
  const query = useDeferredValue(text)
  useSearchTracking(query)
  // The rows that stay through a change of query, tab or filter slide to their new places.
  const resultsRef = useFlipList<HTMLDivElement>(searchParamsFromState({ query, tab, facets, onExams }).toString())

  const write = useCallback((next: SearchState) => {
    written.current = next.query
    setSearchParams(searchParamsFromState(next), { replace: true, state: entryStateRef.current })
  }, [setSearchParams])
  useEffect(() => {
    if (text === written.current) return
    const timer = setTimeout(() => write({ query: text, tab, facets, onExams, answers, from }), ADDRESS_SETTLE_MS)
    return () => clearTimeout(timer)
  }, [text, tab, facets, onExams, answers, from, write])
  // A change of tab or filter rewrites this entry at once: Back leaves the search.
  const update = useCallback((next: Partial<SearchState>) => {
    if (next.query !== undefined) setText(next.query)
    write({ query: text, tab, facets, onExams, answers, from, ...next })
  }, [write, text, tab, facets, onExams, answers, from])
  const toggleExam = useCallback((exam: string) => {
    const next = new Set(onExams ?? [])
    if (!next.delete(exam)) next.add(exam)
    update({ onExams: next })
  }, [onExams, update])

  const { questions, loading: questionsLoading, error: questionsError } = useAllQuestions()
  const { syllabi } = useWikiSyllabus()
  const focused = useSearchFocus(context)
  const focus = focused?.focus ?? null
  const focusSyllabus = focused?.syllabus ?? null
  // The tools on the leading exam's syllabus come first.
  const focusTools = useMemo(
    () => new Set(focusSyllabus ? toolsForExam(TOOLS, focusSyllabus).map(t => t.id) : []),
    [focusSyllabus],
  )
  const { levelOf } = useConceptLevels()
  const { byQuestionId: attempts, tracked } = useQuestionAttempts()
  const quizSettings = useQuizBuilderSettings('quiz')
  // The Attempts filter reads the history; a signed-out reader has none.
  const attemptLookup = tracked ? attempts : undefined

  const [index, setIndex] = useState<WikiIndexItem[]>([])
  const [indexLoading, setIndexLoading] = useState(true)
  useEffect(() => {
    let cancelled = false
    // The vault's pages come with the build, as a chunk of their own: installed
    // first, the index and the reader are answered from it and never from the
    // network (lib/wikiBundle.ts).
    import('virtual:wiki-content')
      .then(({ default: bundle }) => installWikiBundle(bundle))
      .catch(() => {})
      .then(() => buildWikiIndex())
      .then(items => { if (!cancelled) setIndex(items) })
      .catch(() => {})
      .finally(() => { if (!cancelled) setIndexLoading(false) })
    return () => { cancelled = true }
  }, [])

  // The query's questions, unfiltered: what the filters count their options
  // over, and what the results are narrowed from. Found once per query.
  const questionPool = useMemo(() => matchQuestions(questions, query), [questions, query])
  // Projects is open to approved accounts alone (lib/projectsAccess.ts): no one else finds it under Go to.
  const projectsAllowed = useProjectsAccess()
  const results = useMemo(() => {
    const found = runSearch({ query, index, questions, syllabi, focus, facets, onExams, matched: questionPool, attempts: attemptLookup, tools: SEARCH_TOOLS, focusTools })
    // Screens behind a preview gate are found only by the accounts it admits.
    const hidden = new Set([...(projectsAllowed ? [] : ['/project']), ...(toolsAllowed ? [] : ['/tools', '/data-sources'])])
    return hidden.size === 0 ? found : { ...found, pages: found.pages.filter(p => !hidden.has(p.to)) }
  }, [query, index, questions, syllabi, focus, facets, onExams, questionPool, attemptLookup, focusTools, projectsAllowed, toolsAllowed, SEARCH_TOOLS])
  const conceptExamOptions = useMemo(() => examFilterOptions(results.conceptPool), [results.conceptPool])
  const resourceExamOptions = useMemo(() => examFilterOptions(results.resourcePool), [results.resourcePool])
  // What a question is matched on is read the first time it is searched
  // (lib/oneSearch.ts). Done while the reader is still reaching for the
  // keyboard, the first letter typed doesn't wait for four thousand of them.
  useEffect(() => {
    if (questions.length === 0) return
    const warm = () => { matchQuestions(questions, 'warm') }
    if (typeof requestIdleCallback === 'function') {
      const id = requestIdleCallback(warm)
      return () => cancelIdleCallback(id)
    }
    const timer = setTimeout(warm, 200)
    return () => clearTimeout(timer)
  }, [questions])
  const counts = tabCounts(results)
  const hasQuery = query.trim() !== ''
  const loading = questionsLoading || indexLoading

  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    // Not when the phone's magnifier opened it: the keyboard waits for a tap on the field.
    if (!hasQuery && !opensWithoutFocus(entryState)) inputRef.current?.focus()
    // Only on arrival: the field is not taken back while the reader works the tabs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  // Ctrl/⌘ K on the search itself goes to the field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'k') return
      e.preventDefault()
      inputRef.current?.focus()
      inputRef.current?.select()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // New results start at their top. Not on arrival: coming Back to the search
  // returns to where it was left (lib/routeScrollMemory.ts).
  const facetKey = searchParamsFromState({ query: '', tab: 'all', facets, onExams }).toString()
  // Filtered on concepts, each row says what a right answer gives them, as a
  // quiz started here counts it (practised: a full point from every question).
  const pointConcepts = useMemo(() => [...facets.concept], [facets.concept])
  const practised = useMemo(() => practisedSet(pointConcepts), [pointConcepts])
  const arrived = useRef(false)
  useEffect(() => {
    if (!arrived.current) { arrived.current = true; return }
    window.scrollTo(0, 0)
  }, [query, tab, facetKey])

  // What the reader searched for lately, offered before anything is typed.
  const [recent, setRecent] = useState<string[]>(loadRecentSearches)
  const remember = useCallback(() => {
    setRecent(prev => {
      const next = withRecentSearch(prev, text)
      if (next.join('\n') !== prev.join('\n')) saveRecentSearches(next)
      return next
    })
  }, [text])
  const forget = useCallback(() => { setRecent([]); saveRecentSearches([]) }, [])

  const paged = usePagedList(results.questions, `one-search:${query}:${facetKey}`)
  const pagedConcepts = usePagedList(results.concepts, `one-search-concepts:${query}:${facetKey}`)
  const pagedResources = usePagedList(results.resources, `one-search-resources:${query}:${facetKey}`)
  const pagedTools = usePagedList(results.tools, `one-search-tools:${query}`)

  // The questions ticked, and the count drawn when none are. Both are this
  // visit's: a tick on a question the filters hide waits for it to come back.
  const [picked, setPicked] = useState<ReadonlySet<string>>(() => new Set())
  const [chosenCount, setChosenCount] = useState<number | null>(null)
  const pickedList = useMemo(() => pickedIds(results.questions, picked), [results.questions, picked])
  const found = drawable(results.questions).length
  const count = practiceCount(chosenCount, found)
  const togglePick = useCallback((id: string) => {
    setPicked(prev => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })
  }, [])

  // The questions' own tab always ends in it; elsewhere it comes up once a question is ticked.
  const showPractice = !questionsLoading && (tab === 'questions' ? count > 0 || pickedList.length > 0 : tab === 'all' && pickedList.length > 0)
  const practiceBarRef = useRef<HTMLDivElement>(null)
  useActionBarHeight(practiceBarRef, showPractice)

  function startPractice(ids: readonly string[]) {
    if (ids.length === 0) return
    remember()
    storeSelectedIds(ids)
    const url = new URL(
      quizLaunchUrl(
        { kind: 'plan', count: ids.length },
        {
          mode: 'quiz',
          reveal: quizSettings.reveal,
          links: quizSettings.conceptLinks ? '1' : '0',
          timed: quizSettings.timed,
        },
      ),
      window.location.origin,
    )
    // Quitting the quiz comes back here, to this query.
    url.searchParams.set('from', 'search')
    // The concepts filtered on are the ones being practised: each takes a full
    // point from every question tagged with it (lib/masteryCredit.ts).
    for (const concept of facets.concept) url.searchParams.append(PRACTISE_PARAM, concept)
    navigate(`${url.pathname}${url.search}`)
  }

  const [ownWalk, setOwnWalk] = useState<WikiEntryRef[] | null>(null)
  // The row being read in the reader, while the reader walks this search's results.
  const readerOpen = useConceptPopup(s => s.open)
  const readerList = useConceptPopup(s => s.list)
  const readerIndex = useConceptPopup(s => s.index)
  const reading = readerOpen && ownWalk !== null && readerList === ownWalk ? readerList[readerIndex] : undefined
  const openKey = reading ? refKey(reading) : null

  const conceptRow = (c: ConceptResult) => {
    const ref = conceptRef(c)
    return (
      <ConceptRow
        key={c.item.path}
        result={c}
        query={query}
        level={levelOf(c.item.name)}
        open={openKey === refKey(ref)}
        onOpen={() => openInReader(ref)}
      />
    )
  }
  const resourceRow = (r: ResourceResult) => {
    const ref = resourceRef(r)
    return (
      <ResourceRow key={r.item.path} result={r} query={query} open={openKey === refKey(ref)} onOpen={() => openInReader(ref)} />
    )
  }
  const toolRow = (t: ToolResult) => <ToolRow key={t.tool.id} result={t} query={query} />
  const questionRow = (r: QuestionResult) => (
    <QuestionRow
      key={r.question.id}
      result={r}
      query={query}
      dot={tracked ? attemptDot(attempts.get(r.question.id)) : null}
      picked={picked.has(r.question.id)}
      onTogglePick={togglePick}
      pointConcepts={pointConcepts}
      practised={practised}
      showAnswers={answers && tab === 'questions'}
    />
  )

  const exams = previewOf(results.exams, ALL_TAB_PREVIEW.exams)
  const concepts = previewOf(results.concepts, ALL_TAB_PREVIEW.concepts)
  const resources = previewOf(results.resources, ALL_TAB_PREVIEW.resources)
  const questionsPreview = previewOf(results.questions, ALL_TAB_PREVIEW.questions)
  const toolsPreview = previewOf(results.tools, ALL_TAB_PREVIEW.tools)
  const pagesPreview = previewOf(results.pages, ALL_TAB_PREVIEW.pages)

  // Under All, each kind's section in the order the page it was opened from
  // leads with: concepts from Learn, questions from Practice, tools from Apply.
  const sections: Record<SearchKind, ReactNode> = {
    exams: results.exams.length > 0 && (
      <Section key="exams" title="Study guides" more={0} onMore={() => {}}>
        {exams.shown.map(e => <ExamRow key={e.item.path} result={e} query={query} />)}
      </Section>
    ),
    concepts: results.concepts.length > 0 && (
      <Section key="concepts" title="Concepts" more={concepts.more} onMore={() => update({ tab: 'concepts' })}>
        {concepts.shown.map(conceptRow)}
      </Section>
    ),
    resources: results.resources.length > 0 && (
      <Section key="resources" title="Resources" more={resources.more} onMore={() => update({ tab: 'resources' })}>
        {resources.shown.map(resourceRow)}
      </Section>
    ),
    questions: results.questions.length > 0 && (
      <Section key="questions" title="Questions" more={questionsPreview.more} onMore={() => update({ tab: 'questions' })}>
        {questionsPreview.shown.map(questionRow)}
      </Section>
    ),
    tools: results.tools.length > 0 && (
      <Section key="tools" title="Tools" more={toolsPreview.more} onMore={() => update({ tab: 'tools' })}>
        {toolsPreview.shown.map(toolRow)}
      </Section>
    ),
    pages: results.pages.length > 0 && (
      <Section key="pages" title="Go to" more={0} onMore={() => {}}>
        {pagesPreview.shown.map(p => <PageRow key={p.to} page={p} query={query} />)}
      </Section>
    ),
  }
  const order = kindOrder(context, query, results.pages)

  // A concept or resource opens in the reader over the search, and Previous
  // and Next walk the concepts and resources the tab shows, in its order.
  const walk = useMemo((): WikiEntryRef[] => {
    if (tab === 'concepts') return results.concepts.map(conceptRef)
    if (tab === 'resources') return results.resources.map(resourceRef)
    if (tab !== 'all') return []
    return order.flatMap(kind =>
      kind === 'concepts' ? concepts.shown.map(conceptRef)
      : kind === 'resources' ? resources.shown.map(resourceRef)
      : [],
    )
  }, [tab, results.concepts, results.resources, order, concepts.shown, resources.shown])
  const openInReader = (ref: WikiEntryRef) => {
    const key = refKey(ref)
    const list = walk.some(r => refKey(r) === key) ? walk : [ref]
    setOwnWalk(list)
    useConceptPopup.getState().openAt(list, list.findIndex(r => refKey(r) === key), null, null, null, { walk: 'corpus' })
  }

  // A walk past the rows drawn so far draws the next page of them.
  const { shown: conceptsShown, remaining: conceptsLeft, showMore: moreConcepts } = pagedConcepts
  const { shown: resourcesShown, remaining: resourcesLeft, showMore: moreResources } = pagedResources
  useEffect(() => {
    if (!openKey) return
    if (tab === 'concepts' && conceptsLeft > 0 && !conceptsShown.some(c => refKey(conceptRef(c)) === openKey)) moreConcepts()
    if (tab === 'resources' && resourcesLeft > 0 && !resourcesShown.some(r => refKey(resourceRef(r)) === openKey)) moreResources()
  }, [openKey, tab, conceptsShown, conceptsLeft, moreConcepts, resourcesShown, resourcesLeft, moreResources])
  // And the row being read is kept in sight above the reader.
  useEffect(() => {
    if (!openKey) return
    const frame = requestAnimationFrame(() => {
      resultsRef.current?.querySelector<HTMLElement>('[data-search-open="true"]')?.scrollIntoView({ block: 'nearest' })
    })
    return () => cancelAnimationFrame(frame)
  }, [openKey, conceptsShown, resourcesShown, resultsRef])

  // Offered before anything is typed: what the page it was opened from is about.
  const suggestions = useMemo(() => {
    const rows: { key: string; label: string; next: Partial<SearchState> }[] = []
    if (context.concept) {
      rows.push({
        key: 'concept',
        label: `Questions on ${context.concept}`,
        next: { tab: 'questions', facets: toggleFacet(emptyFacets(), 'concept', context.concept) },
      })
    }
    if (focus?.bank && (context.examFile || context.bank)) {
      rows.push({
        key: 'exam',
        label: `${focus.bank} questions`,
        next: { tab: 'questions', facets: toggleFacet(emptyFacets(), 'exam', focus.bank) },
      })
    }
    if (context.place === 'apply' && SEARCH_TOOLS.length > 0) {
      rows.push({ key: 'tools', label: `All ${SEARCH_TOOLS.length} tools`, next: { tab: 'tools' } })
    }
    return rows
  }, [context, focus, SEARCH_TOOLS.length])

  const nothing = (kind: string, filtered = false) => (
    <p className="py-6 text-[16px]">
      {hasQuery
        ? `No ${kind} match “${query.trim()}”${filtered ? ' on these exams' : ''}.`
        : filtered ? `No ${kind} on these exams.` : `No ${kind} yet.`}
    </p>
  )
  const examFiltered = (onExams?.size ?? 0) > 0
  // The Concepts and Resources tabs' one filter: the exams the results are on.
  const examFilter = (options: { value: string; label: string; count: number }[], noun: string) => {
    const counts = new Map(options.map(o => [o.value, o.count]))
    return (
      <div className="pb-2">
        <MultiSelectDropdown
          label="Exam"
          options={options}
          selected={onExams ?? new Set<string>()}
          onToggle={toggleExam}
          getCount={value => counts.get(value) ?? 0}
          emptyTitle={`None of these ${noun} is on an exam's syllabus`}
        />
      </div>
    )
  }

  return (
    <div
      className={cn(GROUND, 'min-h-screen')}
      onKeyDown={e => handleResultKeys(e, inputRef.current, { enterOpens: tab !== 'questions', onEnter: remember })}
    >
      <div
        className={cn('mx-auto w-full max-w-xl px-5', showPractice ? 'pb-36' : 'pb-16')}
        // The last rows can still be scrolled up above the reader.
        style={readerOpen ? { paddingBottom: 'calc(var(--concept-split-height, 50vh) + 1.5rem)' } : undefined}
      >
        {/* The field and the tabs stay in reach however far the results run. */}
        <div className="sticky top-0 z-30 -mx-5 bg-ground px-5 pb-2 pt-3">
          <div className="flex items-center gap-2">
            <PracticeBack to={context.from ?? undefined} label={context.from ? placeLabel(context.from) : undefined} />
            <label className="flex h-12 min-w-0 flex-1 items-center gap-2.5 rounded-full border-[1.5px] border-foreground pl-4 pr-1.5 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-ground">
              <SearchIcon className="h-[18px] w-[18px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
              <input
                ref={inputRef}
                id={SEARCH_FIELD_ID}
                type="search"
                aria-label="Search"
                placeholder="Search"
                value={text}
                onChange={e => setText(e.target.value)}
                enterKeyHint="search"
                autoComplete="off"
                spellCheck={false}
                className="h-full w-0 min-w-0 flex-1 bg-transparent text-[17px] text-foreground outline-none placeholder:text-foreground/60 [&::-webkit-search-cancel-button]:hidden"
              />
              {text && (
                <button
                  type="button"
                  aria-label="Clear"
                  onClick={() => { update({ query: '' }); inputRef.current?.focus() }}
                  className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-full', ROW_FOCUS)}
                >
                  <X className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </button>
              )}
            </label>
          </div>

          <div role="tablist" aria-label="Show" className="-mx-5 mt-3.5 flex gap-1 overflow-x-auto px-5 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SEARCH_TABS.filter(t => t.value !== 'tools' || SEARCH_TOOLS.length > 0).map(t => {
              const on = t.value === tab
              // A count says what the tab holds; with no query All has none.
              const count = hasQuery || t.value !== 'all' ? counts[t.value] : null
              return (
                <button
                  key={t.value}
                  type="button"
                  role="tab"
                  id={`search-tab-${t.value}`}
                  aria-selected={on}
                  aria-label={count !== null && !loading ? `${t.label} ${count}` : t.label}
                  aria-controls="search-results"
                  data-sound="tick"
                  onClick={() => update({ tab: t.value })}
                  className={cn(
                    'flex h-[38px] flex-auto items-center justify-center gap-1 whitespace-nowrap rounded-full border-[1.5px] border-foreground px-1.5 text-[13px] font-bold tracking-tight transition-colors',
                    on ? 'bg-foreground text-ground' : 'text-foreground hover:bg-foreground/10',
                    ROW_FOCUS,
                  )}
                >
                  {t.label}
                  {count !== null && !loading && <span className="font-medium tabular-nums">{count}</span>}
                </button>
              )
            })}
          </div>
        </div>

        <div
          ref={resultsRef}
          id="search-results"
          role="tabpanel"
          aria-labelledby={`search-tab-${tab}`}
          className={cn('pt-2.5', openKey && 'search-reading')}
          // A search that led somewhere is one to offer again.
          onClickCapture={e => { if ((e.target as HTMLElement).closest?.('[data-result]')) remember() }}
        >
          {questionsError && tab !== 'concepts' && tab !== 'resources' && (
            <p role="alert" className="pb-4 text-[16px]">{questionsError}</p>
          )}

          {tab === 'all' && !hasQuery && (
            <div className="flex flex-col gap-4 [&>section+section]:border-t [&>section+section]:border-border [&>section+section]:pt-3.5">
              {recent.length > 0 && (
                <section aria-label="Recent searches" className="flex flex-col">
                  <div className="mb-0.5 flex items-center">
                    <h2 className="flex-1 text-[15px] font-bold">Recent searches</h2>
                    <button type="button" onClick={forget} className={cn('h-9 rounded-lg px-1 text-[14px] font-semibold underline underline-offset-2', ROW_FOCUS)}>
                      Clear
                    </button>
                  </div>
                  <ul className="flex flex-col">
                    {recent.map(term => (
                      <li key={term} className={ROW_RULE}>
                        <button
                          type="button"
                          data-result
                          onClick={() => update({ query: term })}
                          className={cn('flex min-h-12 w-full items-center gap-3 rounded-lg py-1.5 text-left', ROW_FOCUS, ROW_SCROLL)}
                        >
                          <History className="h-[18px] w-[18px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
                          <span className="min-w-0 flex-1 truncate text-[16px]">{term}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              <section aria-label="Browse" className="flex flex-col">
                <h2 className="mb-0.5 text-[15px] font-bold">Browse</h2>
                <ul className="flex flex-col">
                  {suggestions.map(row => (
                    <li key={row.key} className={ROW_RULE}>
                      <button
                        type="button"
                        data-result
                        onClick={() => update(row.next)}
                        className={cn('flex min-h-12 w-full items-center gap-3 rounded-lg py-1.5 text-left', ROW_FOCUS, ROW_SCROLL)}
                      >
                        <span className="min-w-0 flex-1 text-[16px] font-semibold">{row.label}</span>
                        <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                  <li className={ROW_RULE}>
                    <button
                      type="button"
                      data-result
                      onClick={() => update({ tab: 'questions' })}
                      className={cn('flex min-h-12 w-full items-center gap-3 rounded-lg py-1.5 text-left', ROW_FOCUS, ROW_SCROLL)}
                    >
                      <span className="min-w-0 flex-1 text-[16px] font-semibold">
                        {questionsLoading ? 'All questions' : `All ${counts.questions} questions`}
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    </button>
                  </li>
                </ul>
              </section>
            </div>
          )}

          {tab === 'all' && hasQuery && (
            loading && counts.all === 0 ? (
              <p className="py-6 text-[16px]" aria-live="polite">Searching…</p>
            ) : counts.all === 0 ? (
              <p className="py-6 text-[16px]">Nothing matches “{query.trim()}”.</p>
            ) : (
              <div className="flex flex-col gap-4 [&>section+section]:border-t [&>section+section]:border-border [&>section+section]:pt-3.5">
                {order.map(kind => sections[kind])}
              </div>
            )
          )}

          {tab === 'concepts' && (
            <>
              {examFilter(conceptExamOptions, 'concepts')}
              {results.concepts.length === 0
                ? (indexLoading ? <p className="py-6 text-[16px]" aria-live="polite">Loading the concepts…</p> : nothing('concepts', examFiltered))
                : (
                  <>
                    <ul className="flex flex-col">{pagedConcepts.shown.map(conceptRow)}</ul>
                    <ShowMore auto nextSize={pagedConcepts.nextSize} remaining={pagedConcepts.remaining} noun="concepts" onShowMore={pagedConcepts.showMore} />
                  </>
                )}
            </>
          )}

          {tab === 'resources' && (
            <>
              {examFilter(resourceExamOptions, 'resources')}
              {results.resources.length === 0
                ? (indexLoading ? <p className="py-6 text-[16px]" aria-live="polite">Loading the resources…</p> : nothing('resources', examFiltered))
                : (
                  <>
                    <ul className="flex flex-col">{pagedResources.shown.map(resourceRow)}</ul>
                    <ShowMore auto nextSize={pagedResources.nextSize} remaining={pagedResources.remaining} noun="resources" onShowMore={pagedResources.showMore} />
                  </>
                )}
            </>
          )}

          {tab === 'tools' && (
            results.tools.length === 0
              ? nothing('tools')
              : (
                <>
                  <ul className="flex flex-col">{pagedTools.shown.map(toolRow)}</ul>
                  <ShowMore nextSize={pagedTools.nextSize} remaining={pagedTools.remaining} noun="tools" onShowMore={pagedTools.showMore} />
                </>
              )
          )}

          {tab === 'questions' && (
            <>
              <div className="flex flex-col pb-2">
                <QuestionFilterBar
                  pool={questionPool}
                  selection={facets}
                  onToggle={(facet, value) => update({ facets: toggleFacet(facets, facet, value) })}
                  facets={facets.concept.size > 0 ? QUESTION_FACETS_WITH_CONCEPT : QUESTION_FACETS_SHOWN}
                  attempts={attemptLookup}
                />
                {results.questions.length > 0 && (
                  <ShowAnswersSwitch on={answers} onToggle={() => update({ answers: !answers })} />
                )}
              </div>
              {questionsLoading ? (
                <p className="py-6 text-[16px]" aria-live="polite">Loading the questions…</p>
              ) : results.questions.length === 0 ? (
                <p className="py-6 text-[16px]">
                  {hasQuery ? `No questions match “${query.trim()}” with these filters.` : 'No questions match these filters.'}
                </p>
              ) : (
                <>
                  <ul className="flex flex-col">{paged.shown.map(questionRow)}</ul>
                  <ShowMore auto nextSize={paged.nextSize} remaining={paged.remaining} noun="questions" onShowMore={paged.showMore} />
                </>
              )}
            </>
          )}
        </div>
      </div>

      {showPractice && (
        <div
          ref={practiceBarRef}
          className="fixed bottom-0 left-0 right-0 z-40 bg-ground px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 lg:left-[var(--sidebar-width)]"
        >
          <div className="mx-auto flex w-full max-w-xl items-center gap-2.5" data-testid="search-practice">
            {pickedList.length > 0 ? (
              <>
                <button
                  type="button"
                  data-sound="untickAll"
                onClick={() => setPicked(new Set())}
                  className={cn('h-[58px] shrink-0 rounded-full border-[1.5px] border-foreground px-5 text-base font-bold transition-colors hover:bg-foreground/10', ROW_FOCUS)}
                >
                  Clear
                </button>
                <Button size="main" data-sound="cardsBanded" onClick={() => startPractice(pickedList)} className="min-w-0 flex-1 rounded-full">
                  <Play className="h-[18px] w-[18px] shrink-0 fill-current" aria-hidden="true" />
                  <span className="truncate">Practice {pickedList.length} picked</span>
                </Button>
              </>
            ) : (
              <>
                {found > 1 && (
                  <PracticeCount
                    count={count}
                    most={Math.min(found, PRACTICE_LIMIT)}
                    onChange={setChosenCount}
                  />
                )}
                <Button size="main" data-sound={count < found ? 'diceDraw' : 'begin'} onClick={() => startPractice(drawIds(results.questions, count))} className="min-w-0 flex-1 rounded-full">
                  <Play className="h-[18px] w-[18px] shrink-0 fill-current" aria-hidden="true" />
                  <span className="truncate">
                    {found === 1
                      ? 'Practice this question'
                      : count === found ? `Practice all ${count}` : `Practice ${count}`}
                  </span>
                </Button>
              </>
            )}
          </div>
        </div>
      )}

      <ConceptPopup />
    </div>
  )
}

/** One kind's results under All: a heading, its first rows, and a row for the rest. */
function Section({
  title,
  more,
  onMore,
  children,
}: {
  title: string
  more: number
  onMore: () => void
  children: ReactNode
}) {
  return (
    <section aria-label={title} className="flex flex-col">
      <h2 data-flip={`section:${title}`} className="mb-0.5 text-[15px] font-bold">{title}</h2>
      <ul className="flex flex-col">{children}</ul>
      {more > 0 && (
        <button
          type="button"
          onClick={onMore}
          className={cn('flex h-11 items-center gap-2.5 rounded-lg text-left text-[15px] font-semibold', ROW_FOCUS)}
        >
          <span className="flex-1">{more} more</span>
          <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
        </button>
      )}
    </section>
  )
}

/**
 * The row being read in the reader: shaded and outlined, while every other
 * result is dimmed (`.search-reading` in index.css), so the eye finds it above
 * the reader at once.
 */
const OPEN_ROW = 'bg-foreground/15 shadow-[inset_0_0_0_1.5px_hsl(var(--foreground))]'
/** Kept clear of the reader below it when scrolled into sight. */
const OPEN_SCROLL = { scrollMarginBottom: 'calc(var(--concept-split-height, 0px) + 1rem)' }

/**
 * A concept among the results. Pressed, it opens in the reader over the
 * search, and Previous and Next walk the results. Its link (a new tab) is its
 * exam's study guide, where the page scrolls to it, lights its pill and opens
 * it in the reader (pages/wiki/WikiExam.tsx, `?concept=`); a concept on no
 * syllabus links to its own page.
 */
function ConceptRow({ result, query, level, open, onOpen }: {
  result: ConceptResult
  query: string
  level: MasteryState
  /** Being read in the reader: the row is marked. */
  open: boolean
  onOpen: () => void
}) {
  const mark = conceptExamMark(result)
  const inPlan = useInTodaysPlan()
  const ref = pathToEntryRef(result.item.path) ?? { kind: 'concept' as const, name: result.item.name }
  const href = result.place
    ? `${wikiRoute({ kind: 'exam', name: result.place.examFile })}?concept=${encodeURIComponent(result.item.name)}`
    : wikiRoute(ref)
  return (
    <li className={ROW_RULE} data-flip={`concept:${result.item.path}`}>
      <Link
        to={href}
        state={FROM_SEARCH}
        data-result
        data-search-open={open || undefined}
        aria-current={open || undefined}
        onClick={e => { if (opensHere(e)) { e.preventDefault(); onOpen() } }}
        style={open ? OPEN_SCROLL : undefined}
        className={cn('-mx-2 flex min-h-14 items-center gap-3 rounded-lg px-2 py-1.5 transition-colors', open && OPEN_ROW, ROW_FOCUS, ROW_SCROLL)}
      >
        <LevelSquare state={level} size="sm" today={inPlan(result.item.name)} />
        <span className="min-w-0 flex-1 text-[16px] font-semibold leading-snug">
          {highlightMatch(result.item.title ?? result.item.name, query, INK_MARK)}
          {mark && <span className="sr-only">, {mark.label}</span>}
        </span>
        {mark && <ExamLogo examKey={mark.key} size="xs" />}
        <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </Link>
    </li>
  )
}

/** An exam's study guide, found by the exam's name. */
function ExamRow({ result, query }: { result: ExamResult; query: string }) {
  const { item } = result
  return (
    <li className={ROW_RULE} data-flip={`exam:${item.path}`}>
      <Link
        to={wikiRoute({ kind: 'exam', name: item.name })}
        state={FROM_SEARCH}
        data-result
        data-sound="resultPull"
        className={cn('flex min-h-14 items-center gap-3 rounded-lg py-1.5', ROW_FOCUS, ROW_SCROLL)}
      >
        <GraduationCap className="h-[18px] w-[18px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
        <span className="min-w-0 flex-1 text-[16px] font-semibold leading-snug">
          {highlightMatch(item.title ?? item.name, query, INK_MARK)}
        </span>
        <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </Link>
    </li>
  )
}

function ResourceRow({ result, query, open, onOpen }: { result: ResourceResult; query: string; open: boolean; onOpen: () => void }) {
  const { item } = result
  const ref = pathToEntryRef(item.path) ?? { kind: 'resource' as const, name: item.name }
  const meta = resourceMetaLine(result)
  return (
    <li className={ROW_RULE} data-flip={`resource:${item.path}`}>
      <Link
        to={wikiRoute(ref)}
        state={FROM_SEARCH}
        data-result
        data-search-open={open || undefined}
        aria-current={open || undefined}
        onClick={e => { if (opensHere(e)) { e.preventDefault(); onOpen() } }}
        style={open ? OPEN_SCROLL : undefined}
        className={cn('-mx-2 flex min-h-16 items-center gap-3 rounded-lg px-2 py-2 transition-colors', open && OPEN_ROW, ROW_FOCUS, ROW_SCROLL)}
      >
        {item.coverImage ? (
          <img
            src={item.coverImage}
            alt=""
            loading="lazy"
            className="h-11 w-8 shrink-0 rounded-[4px] border border-border object-cover"
          />
        ) : (
          <span aria-hidden="true" className="h-11 w-8 shrink-0 rounded-[4px] border-[1.5px] border-foreground" />
        )}
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[16px] font-semibold leading-snug">
            {highlightMatch(item.title ?? item.name, query, INK_MARK)}
          </span>
          {meta && <span className="truncate text-[14px] leading-snug">{highlightMatch(meta, query, INK_MARK)}</span>}
        </span>
        <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </Link>
    </li>
  )
}

/** A tool among the results: its name, its practice area, and its page. */
function ToolRow({ result, query }: { result: ToolResult; query: string }) {
  const { tool } = result
  return (
    <li className={ROW_RULE} data-flip={`tool:${tool.id}`}>
      <Link to={tool.path} data-result data-sound="resultPull" className={cn('flex min-h-14 items-center gap-3 rounded-lg py-1.5', ROW_FOCUS, ROW_SCROLL)}>
        <Calculator className="h-[18px] w-[18px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[16px] font-semibold leading-snug">{highlightMatch(tool.name, query, INK_MARK)}</span>
          <span className="truncate text-[14px] leading-snug">{tool.area}</span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </Link>
    </li>
  )
}

/** One of the app's own screens, with the place it is in. */
function PageRow({ page, query }: { page: AppPage; query: string }) {
  const place = page.place ? PLACES.find(p => p.id === page.place)?.label : null
  const where = place && place !== page.label ? place : null
  return (
    <li className={ROW_RULE} data-flip={`page:${page.to}`}>
      <Link to={page.to} data-result data-sound="resultPull" className={cn('flex min-h-12 items-center gap-3 rounded-lg py-1.5', ROW_FOCUS, ROW_SCROLL)}>
        <LayoutGrid className="h-[18px] w-[18px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[16px] font-semibold leading-snug">{highlightMatch(page.label, query, INK_MARK)}</span>
          {where && <span className="truncate text-[14px] leading-snug">{where}</span>}
        </span>
        <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </Link>
    </li>
  )
}
