// The knowledge graph (docs/knowledge-graph.md): `/wiki/graph`, a row under
// Resources on Study Guides' home. The map is the screen: the concepts of one
// exam (the exam in focus, changed through the exam switcher in the top row) as
// the reader's level squares, with the links between them.
//
// The top row holds the way back, the exam, Find and More; More keeps the two
// options that change what is drawn (the whole vault, resource pages). The foot
// says how much of the exam is learned. A concept tapped is centred, its links
// lit and its neighbours named, and one card at the foot names it with Read and
// Practice. The view, the resources layer and the selected node ride the URL.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Check, ChevronDown, ChevronRight, ChevronsDown, ChevronsUp, Info, Maximize2, Minus, MoreHorizontal, Network, Plus, Search, X } from 'lucide-react'
import graph from 'virtual:concept-graph'
import { useBack, usePageLabel } from '@/hooks/useBack'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { useAnalysisReveal } from '@/hooks/useAnalysisReveal'
import { openConceptOverlay, openPagesOverlay } from '@/hooks/useConceptPopup'
import { HeaderBack, PlaceTopRow, TOP_ROW_EDGES } from '@/components/nav/Places'
import { SwitchMark } from '@/components/you/rows'
import { inkChip } from '@/components/ui/ink'
import { LevelSquare } from '@/components/LevelSquare'
import { PracticeButton } from '@/components/learn/PracticeButton'
import { KnowledgeGraphCanvas, type KnowledgeGraphHandle } from '@/components/learn/KnowledgeGraphCanvas'
import { searchBy } from '@/lib/appSearch'
import { conceptPracticeUrl } from '@/lib/practiceLaunch'
import { questionRoute } from '@/lib/seoQuestions'
import { pathToEntryRef, requirementDisplayName } from '@/lib/wikiRoutes'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { labelsForExamId } from '@/lib/examIds'
import { MASTERY_LABEL } from '@/lib/masteryBadge'
import { levelSquaresSummary } from '@/lib/levelSquare'
import type { MasteryState } from '@/lib/mastery'
import {
  adjacency,
  edgesInView,
  graphGroups,
  groupIndex,
  isLearned,
  levelCounts,
  nodeKind,
  nodeName,
  nodeTitle,
  nodesInView,
  questionExam,
  questionIdOf,
  placeToRestore,
  readExams,
  readGroup,
  readView,
  type GraphGroup,
  type GraphPlace,
} from '@/lib/knowledgeGraph'
import {
  CENTRALITY_ABOUT,
  CENTRALITY_LABEL,
  CENTRALITY_METRICS,
  analysisPool,
  FIRST_METRIC,
  formatScore,
  rankReason,
  graphCentrality,
  isGap,
  placeAmong,
  rankBy,
  readMetric,
  readScope,
  relativeScores,
  scopeLabel,
  shortExam,
  toggleExam,
  type Centrality,
  type CentralityMetric,
} from '@/lib/graphCentrality'
import { revealLine, type RevealFrame } from '@/lib/analysisReveal'
import { cn } from '@/lib/utils'

interface ExamChoice {
  key: string
  label: string
  nodes: Set<number>
  /** Its learning objectives, each a group of its concepts (Exam 6's pages joined in order). */
  groups: GraphGroup[]
}

const ROW = 'flex min-h-12 w-full items-center gap-3 border-b border-border px-4 py-2.5 text-left text-[15px] last:border-b-0 hover:bg-foreground/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring'
const ROUND_BUTTON = 'flex h-11 w-11 items-center justify-center bg-ground text-foreground hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring'
/** How many concepts the analysis lists and names on the map. */
const ANALYSIS_TOP = 10
const TOP_BUTTON = 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** The graph's address as last left, with the exam in focus then: a plain link back returns to it. */
const PLACE_KEY = 'actuarial_knowledge_graph_place'

function readPlace(): GraphPlace | null {
  try {
    const raw = sessionStorage.getItem(PLACE_KEY)
    const place = raw ? JSON.parse(raw) as GraphPlace : null
    return place && typeof place.query === 'string' ? place : null
  } catch { return null }
}

export default function KnowledgeGraph() {
  const [params, setParams] = useSearchParams()
  const back = useBack({ to: '/wiki', label: 'Study Guides' })
  usePageLabel('Knowledge graph')
  const { syllabi, activeKey } = useExamInFocus()
  const { levelOf } = useConceptLevels()
  const inPlan = useInTodaysPlan()
  const canvas = useRef<KnowledgeGraphHandle>(null)

  // The whole knowledge base (`?scope=vault`): every concept, none faded, every one analysed.
  const vault = readScope(params.get('scope')) === 'vault'
  // One switch: the exam's concepts, or the whole vault with the exam's drawn full strength.
  const everything = vault || readView(params.get('view')) === 'everything'
  const view = everything ? 'everything' : 'exam'
  // What is drawn: concept pages (on unless `?concepts=0`), resource pages (`?res=1`) and practice questions (`?questions=1`).
  const showConcepts = params.get('concepts') !== '0'
  const showResources = params.get('res') === '1'
  const showQuestions = params.get('questions') === '1'
  // Grouped by learning objective unless the reader switched it off (`?groups=0`).
  const grouping = params.get('groups') !== '0'
  const selectedPath = params.get('node')

  const adj = useMemo(() => adjacency(graph.paths.length, graph.links), [])
  const indexByName = useMemo(() => {
    const m = new Map<string, number>()
    graph.paths.forEach((p, i) => { if (nodeKind(p) === 'concept') m.set(nodeName(p).toLowerCase(), i) })
    return m
  }, [])

  // Every exam with a syllabus page, by progress key: Exam 6's regional pages share one key and join.
  const examChoices = useMemo<ExamChoice[]>(() => {
    const byKey = new Map<string, ExamChoice>()
    for (const s of syllabi) {
      const key = wikiExamIdToProgressKey(s.examId)
      const choice = byKey.get(key) ?? { key, label: requirementDisplayName(s.examLabel), nodes: new Set<number>(), groups: [] }
      for (const topic of s.topics) for (const c of topic.concepts) {
        const i = indexByName.get(c.name.toLowerCase())
        if (i !== undefined) choice.nodes.add(i)
      }
      const taken = new Set(choice.groups.flatMap(g => g.nodes))
      choice.groups.push(...graphGroups(s.topics, name => {
        const i = indexByName.get(name.toLowerCase())
        return i === undefined || taken.has(i) ? undefined : i
      }))
      byKey.set(key, choice)
    }
    return [...byKey.values()].filter(c => c.nodes.size > 0)
  }, [syllabi, indexByName])
  // The exams shown: the ones the address names (`?exams=P,FM`, a visit), else the exam in focus, else Exam P.
  const named = readExams(params.get('exams')).filter(k => examChoices.some(c => c.key === k))
  const fallbackKey = activeKey && examChoices.some(c => c.key === activeKey) ? activeKey : (examChoices.find(c => c.key === 'P') ?? examChoices[0])?.key
  const examKeys = named.length > 0 ? named : fallbackKey ? [fallbackKey] : []
  const examList = examKeys.join(',')
  const exams = useMemo(
    () => examList.split(',').map(k => examChoices.find(c => c.key === k)).filter((c): c is ExamChoice => c !== undefined),
    [examList, examChoices],
  )
  const exam = exams[0]
  const pickedSets = useMemo(() => vault ? [] : exams.map(e => e.nodes), [vault, exams])
  // Learning objectives group the map only when one exam is on it.
  const groups = useMemo(() => !vault && exams.length === 1 ? exams[0].groups : [], [vault, exams])
  const scopeName = vault ? 'Knowledge base' : scopeLabel(exams.map(e => e.label))
  // Which exams each concept is on, when the analysis reads more than one: the exams analysed
  // that it is on, or on the whole knowledge base how many syllabi name it.
  const examsOf = useMemo(() => {
    if (!vault && exams.length < 2) return null
    const m = new Map<number, string>()
    if (vault) {
      const counts = new Map<number, number>()
      for (const c of examChoices) for (const i of c.nodes) counts.set(i, (counts.get(i) ?? 0) + 1)
      for (const [i, n] of counts) m.set(i, n === 1 ? 'On 1 exam' : `On ${n} exams`)
    } else {
      for (const c of exams) for (const i of c.nodes) {
        const was = m.get(i)
        m.set(i, was ? `${was} \u00b7 ${shortExam(c.label)}` : shortExam(c.label))
      }
    }
    return m
  }, [vault, exams, examChoices])
  // The groups as the map draws them: with questions on, a question gathers with the objective of its first concept.
  const mapGroups = useMemo(() => {
    if ((!showQuestions && showConcepts) || groups.length === 0) return groups
    const conceptGroup = groupIndex(groups, graph.paths.length)
    const extra: number[][] = groups.map(() => [])
    graph.paths.forEach((p, i) => {
      // Questions, and with the concepts hidden resources too, gather with their first concept's objective.
      const kind = nodeKind(p)
      if (kind === 'concept' || (kind === 'resource' && showConcepts)) return
      const k = adj[i].map(j => conceptGroup[j]).find(g => g >= 0)
      if (k !== undefined) extra[k].push(i)
    })
    return groups.map((g, k) => ({ ...g, nodes: [...g.nodes, ...extra[k]] }))
  }, [groups, showQuestions, showConcepts, adj])
  const groupOf = useMemo(() => groupIndex(mapGroups, graph.paths.length), [mapGroups])
  const focusGroup = readGroup(params.get('group'), groups.length)
  // The regions are drawn on the exam's own map, which settles live; the whole vault keeps its build layout.
  const clustered = grouping && !everything && groups.length > 1

  const levels = useMemo<MasteryState[]>(
    () => graph.paths.map(p => nodeKind(p) === 'concept' ? levelOf(nodeName(p)) : 'new'),
    [levelOf],
  )
  const today = useMemo(() => {
    const set = new Set<number>()
    graph.paths.forEach((p, i) => { if (nodeKind(p) === 'concept' && inPlan(nodeName(p))) set.add(i) })
    return set
  }, [inPlan])

  // On an exam's map, its own bank's questions; on the whole vault, every bank's.
  const questionOk = useMemo(() => {
    if (everything) return undefined
    const banks = new Set(exams.flatMap(e => labelsForExamId(e.key)))
    return (i: number) => banks.has(questionExam(graph, i) ?? '')
  }, [everything, exams])
  const { nodes, faded, via } = useMemo(
    () => nodesInView({ view, paths: graph.paths, adj, levels, picked: pickedSets, resources: showResources, questions: showQuestions, questionOk, concepts: showConcepts }),
    [view, adj, levels, pickedSets, showResources, showQuestions, questionOk, showConcepts],
  )
  const { links, degree } = useMemo(() => edgesInView(graph.links, graph.paths.length, nodes, via), [nodes, via])

  const shown = useMemo(() => new Set(nodes), [nodes])

  const selected = useMemo(() => {
    if (!selectedPath) return null
    const i = graph.paths.indexOf(selectedPath)
    return i >= 0 && shown.has(i) ? i : null
  }, [selectedPath, shown])

  const update = useCallback((change: (p: URLSearchParams) => void) => {
    setParams(prev => {
      const next = new URLSearchParams(prev)
      change(next)
      return next
    }, { replace: true })
  }, [setParams])

  const select = useCallback((node: number | null) => {
    update(p => { if (node === null) p.delete('node'); else p.set('node', graph.paths[node]) })
  }, [update])

  // The exam switcher changed the exam in focus: an exam named in the address gives way to it.
  const focusSeen = useRef(activeKey)
  useEffect(() => {
    if (focusSeen.current === activeKey) return
    const first = focusSeen.current === null
    focusSeen.current = activeKey
    if (!first) update(p => { p.delete('exams'); p.delete('scope'); p.delete('node'); p.delete('group') })
  }, [activeKey, update])

  // ─── What the foot says ───────────────────────────────────────────────────
  const bar = useMemo(() => {
    if (!exam) return null
    const counted = focusGroup !== null
      ? groups[focusGroup].nodes
      : vault
      ? nodes.filter(i => nodeKind(graph.paths[i]) === 'concept')
      : [...new Set(exams.flatMap(e => [...e.nodes]))]
    const c = levelCounts(counted, levels, graph.paths)
    const total = counted.length
    const pct = (n: number) => `${(n / total) * 100}%`
    return { learned: total - c.new, total, w3: pct(c.level3), w2: pct(c.level2), w1: pct(c.level1 + c.forgotten) }
  }, [exam, exams, vault, nodes, levels, groups, focusGroup])
  const pickGroup = (k: number | null) => update(p => { p.delete('node'); if (k === null) p.delete('group'); else p.set('group', String(k)) })

  // ─── Centrality analysis (lib/graphCentrality.ts): `?analyze=<measure>` ────
  const metric = readMetric(params.get('analyze'))
  const centrality = useMemo(
    () => metric ? graphCentrality(graph.paths.length, nodes.filter(i => !faded.has(i) && nodeKind(graph.paths[i]) !== 'question'), graph.links, graph.dir) : null,
    // Worked out once a map, not once a measure: switching measures reuses it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [metric !== null, nodes, faded],
  )
  // Gaps (`?gaps=1`): the ranking keeps only the concepts not yet learned, each with its place on the whole map.
  const gaps = params.get('gaps') === '1'
  const analysis = useMemo(() => {
    if (!metric || !centrality) return null
    const poolInput = { nodes, faded, isConcept: (i: number) => nodeKind(graph.paths[i]) === 'concept', focusGroup, groupOf, levels, gaps: false }
    const all = analysisPool(poolInput)
    const pool = gaps ? analysisPool({ ...poolInput, gaps: true }) : all
    const scores = centrality[metric]
    const byName = (i: number) => nodeName(graph.paths[i])
    const top = rankBy(scores, pool, byName).slice(0, ANALYSIS_TOP).filter(i => scores[i] > 0)
    // With every concept ranked, how many of the top are still to learn; with Gaps, where each stands on the map.
    const allTop = gaps ? rankBy(scores, all, byName).slice(0, ANALYSIS_TOP).filter(i => scores[i] > 0) : top
    const place = new Map(top.map(i => [i, placeAmong(scores, all, i)]))
    const inPool = new Set(all)
    let linkCount = 0
    for (let k = 0; k < links.length; k += 2) if (inPool.has(links[k]) && inPool.has(links[k + 1])) linkCount++
    return {
      scores,
      top,
      place,
      gapsInTop: allTop.filter(i => isGap(levels[i])).length,
      topCount: allTop.length,
      score: relativeScores(scores, pool),
      concepts: all.length,
      links: linkCount,
    }
  }, [metric, centrality, nodes, faded, focusGroup, groupOf, links, gaps, levels])
  // Shown as it is worked out: the squares grow to their scores, then the rows come in one by one.
  const reveal = useAnalysisReveal(metric, analysis?.top.length ?? 0, `${vault ? 'vault' : examList}|${view}|${focusGroup}|${gaps}|${nodes.length}`)
  const setGaps = (on: boolean) => update(p => { if (on) p.set('gaps', '1'); else p.delete('gaps') })
  // The scope menu: the whole knowledge base, or any set of exams.
  const pickVault = () => update(p => {
    p.set('scope', 'vault'); p.set('view', 'everything')
    p.delete('exams'); p.delete('group'); p.delete('node')
  })
  const pickExam = (key: string) => update(p => {
    const next = vault ? [key] : toggleExam(examKeys, key)
    p.set('exams', next.join(','))
    if (vault) { p.delete('scope'); p.delete('view') }
    p.delete('group'); p.delete('node')
  })
  const emphasis = useMemo(() => {
    if (!analysis) return null
    if (reveal.step === 'done') return { score: analysis.score, top: analysis.top }
    const score = new Float32Array(analysis.score.length)
    for (let i = 0; i < score.length; i++) score[i] = analysis.score[i] * reveal.grow
    return { score, top: analysis.top.slice(0, reveal.rows) }
  }, [analysis, reveal.step, reveal.grow, reveal.rows])
  const setMetric = (m: CentralityMetric | null) => update(p => { if (m === null) p.delete('analyze'); else p.set('analyze', m) })

  // ─── Find a concept ───────────────────────────────────────────────────────
  const [finding, setFinding] = useState(false)
  const [query, setQuery] = useState('')
  const matches = useMemo(
    () => query.trim().length < 2 ? [] : searchBy(nodes, query, i => [nodeTitle(graph, i)], 6),
    [nodes, query],
  )
  const closeFind = () => { setFinding(false); setQuery('') }
  // The concepts walked through, newest last: the card's back arrow returns along them.
  const [trail, setTrail] = useState<number[]>([])
  const [linksOpen, setLinksOpen] = useState(false)
  const pick = (i: number | null) => {
    if (i === null) { setTrail([]); setLinksOpen(false) }
    else if (selected !== null && i !== selected) setTrail(t => [...t, selected].slice(-50))
    select(i)
    if (i !== null) canvas.current?.centre(i)
  }
  const goTo = (i: number) => { pick(i); closeFind() }
  const stepBack = () => {
    const prev = trail[trail.length - 1]
    if (prev === undefined) return
    setTrail(t => t.slice(0, -1))
    select(prev)
    canvas.current?.centre(prev)
  }

  // More: the two options that change what is drawn.
  const [more, setMore] = useState(false)
  const moreRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!more) return
    const away = (e: PointerEvent) => { if (!moreRef.current?.contains(e.target as Node)) setMore(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMore(false) }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc) }
  }, [more])

  // Arriving on a node (a concept's "Knowledge graph" in its More menu): the
  // camera holds it centred until another node is picked or the map is moved.
  const [arrival, setArrival] = useState(selectedPath)
  useEffect(() => { if (arrival && selectedPath !== arrival) setArrival(null) }, [arrival, selectedPath])
  const follow = arrival && selectedPath === arrival ? selected : null

  // A node selected by an old link that this view no longer shows is dropped from the URL.
  useEffect(() => {
    if (selectedPath && selected === null) select(null)
  }, [selectedPath, selected, select])

  // Keep the address, so coming back by a plain link lands where the reader was.
  const address = params.toString()
  const [restoreTo, setRestoreTo] = useState(() => address ? null : placeToRestore(readPlace(), activeKey))
  useEffect(() => { if (restoreTo) setRestoreTo(null) }, [restoreTo])
  useEffect(() => {
    if (restoreTo) return
    try { sessionStorage.setItem(PLACE_KEY, JSON.stringify({ query: address, focus: activeKey } satisfies GraphPlace)) } catch { /* storage full or off */ }
  }, [address, activeKey, restoreTo])

  const graphLabel = `Knowledge graph. ${levelSquaresSummary(nodes.filter(i => nodeKind(graph.paths[i]) === 'concept').map(i => levels[i]), 0)}`

  if (restoreTo) return <Navigate to={`/wiki/graph?${restoreTo}`} replace />

  return (
    <div className="flex h-[100dvh] flex-col bg-ground" data-testid="knowledge-graph">
      <h1 className="sr-only">Knowledge graph</h1>
      <div className="relative z-20 px-4 pb-2 pt-3 sm:px-6">
        {finding ? (
          <div className="flex items-center gap-2">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden />
              <input
                autoFocus
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && matches[0] !== undefined) goTo(matches[0])
                  if (e.key === 'Escape') closeFind()
                }}
                placeholder={showConcepts ? 'Find a concept' : 'Find on the map'}
                aria-label={showConcepts ? 'Find a concept' : 'Find on the map'}
                data-testid="knowledge-graph-find"
                className="h-11 w-full rounded-full border-[1.5px] border-foreground bg-ground pl-10 pr-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              {matches.length > 0 && (
                <ul className="absolute inset-x-0 top-[52px] overflow-hidden rounded-2xl border-[1.5px] border-foreground bg-ground" data-overlay-sound="menu">
                  {matches.map(i => (
                    <li key={i}>
                      <button type="button" className={ROW} onClick={() => goTo(i)} data-result>
                        <NodeMark node={i} levels={levels} today={today} />
                        <span className="min-w-0 flex-1 truncate">{nodeTitle(graph, i)}</span>
                        {nodeKind(graph.paths[i]) === 'concept' && (
                          <span className="shrink-0 text-[13px] text-muted-foreground">{MASTERY_LABEL[levels[i]]}</span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button type="button" onClick={closeFind} className="h-11 shrink-0 px-2 text-[15px] font-semibold">Cancel</button>
          </div>
        ) : (
          <PlaceTopRow
            back={<HeaderBack back={back} testId="knowledge-graph-back" />}
            lead={vault ? <span className="truncate text-[17px] font-bold" data-testid="knowledge-graph-scope-name">Knowledge base</span> : undefined}
            examKey={exam?.key ?? null}
            label={exams.length > 1 ? scopeName : exam?.label}
            visiting={exam && (exams.length > 1 || exam.key !== activeKey) ? scopeName : null}
            testId="knowledge-graph-exam"
            className={TOP_ROW_EDGES}
            profile={false}
            // On a wide screen the rail already names the exam in focus: the row names the exam
            // only when the graph shows another (a visit, or Exam P for a reader with none).
            desk={!!exam && exam.key !== activeKey}
          >
            <button
              type="button"
              aria-pressed={metric !== null}
              disabled={!showConcepts}
              onClick={() => setMetric(metric ? null : FIRST_METRIC)}
              className={cn(
                'flex h-11 shrink-0 items-center gap-2 rounded-full px-3 text-[15px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                metric ? 'bg-pick text-pick-foreground' : 'hover:bg-foreground/[0.06]',
                'disabled:pointer-events-none disabled:opacity-40',
              )}
              data-testid="knowledge-graph-analyze"
            >
              <Network className="h-5 w-5" aria-hidden />
              <span className="sr-only sm:not-sr-only">Analyze</span>
            </button>
            <button type="button" aria-label="Find a concept" className={TOP_BUTTON} onClick={() => setFinding(true)} data-testid="knowledge-graph-find-open">
              <Search className="h-5 w-5" aria-hidden />
            </button>
            <div ref={moreRef} className="relative -mr-2">
              <button type="button" aria-label="More" aria-expanded={more} className={TOP_BUTTON} onClick={() => setMore(v => !v)} data-testid="knowledge-graph-more">
                <MoreHorizontal className="h-5 w-5" aria-hidden />
              </button>
              {more && (
                <div className="absolute right-0 top-12 w-64 overflow-hidden rounded-2xl border-[1.5px] border-foreground bg-ground" data-overlay-sound="menu">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={everything}
                    className={cn(ROW, 'justify-between font-medium')}
                    onClick={() => update(p => { if (everything) { p.delete('view'); p.delete('scope') } else p.set('view', 'everything') })}
                    data-testid="knowledge-graph-everything"
                  >
                    Whole vault
                    <SwitchMark on={everything} />
                  </button>
                  <p className="border-b border-border px-4 pb-1.5 pt-3 text-[13px] font-semibold text-muted-foreground">Show</p>
                  {LAYERS.map(layer => {
                    const on = layer.key === 'concepts' ? showConcepts : layer.key === 'res' ? showResources : showQuestions
                    // At least one layer stays on: the last one can't be switched off.
                    const last = on && [showConcepts, showResources, showQuestions].filter(Boolean).length === 1
                    return (
                      <button
                        key={layer.key}
                        type="button"
                        role="switch"
                        aria-checked={on}
                        disabled={last}
                        className={cn(ROW, 'justify-between font-medium disabled:opacity-50')}
                        onClick={() => update(p => {
                          if (layer.key === 'concepts') { if (on) { p.set('concepts', '0'); p.delete('analyze') } else p.delete('concepts') }
                          else if (on) p.delete(layer.key)
                          else p.set(layer.key, '1')
                          p.delete('node')
                        })}
                        data-testid={`knowledge-graph-${layer.testId}`}
                      >
                        <span className="flex items-center gap-3">
                          <LayerMark kind={layer.kind} />
                          {layer.label}
                        </span>
                        <SwitchMark on={on} />
                      </button>
                    )
                  })}
                  <p className="border-b border-border px-4 pb-1.5 pt-3 text-[13px] font-semibold text-muted-foreground">Layout</p>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={grouping}
                    className={cn(ROW, 'justify-between font-medium')}
                    onClick={() => update(p => { if (grouping) p.set('groups', '0'); else p.delete('groups') })}
                    data-testid="knowledge-graph-groups"
                  >
                    Learning objectives
                    <SwitchMark on={grouping} />
                  </button>
                </div>
              )}
            </div>
          </PlaceTopRow>
        )}
      </div>

      <div className="relative min-h-0 flex-1">
        <KnowledgeGraphCanvas
          ref={canvas}
          data={graph}
          adj={adj}
          nodes={nodes}
          links={links}
          degree={degree}
          faded={faded}
          levels={levels}
          today={today}
          selected={selected}
          follow={follow}
          onSelect={pick}
          label={graphLabel}
          groups={mapGroups}
          groupOf={groupOf}
          clustered={clustered}
          focusGroup={focusGroup}
          emphasis={emphasis}
        />
        {nodes.length === 0 && (
          <p className="absolute inset-0 grid place-items-center px-8 text-center text-[15px] text-muted-foreground">Nothing to show.</p>
        )}
        <div className="absolute right-4 top-3 hidden flex-col overflow-hidden rounded-2xl border-[1.5px] border-foreground lg:flex">
          <button type="button" aria-label="Zoom in" className={ROUND_BUTTON} onClick={() => canvas.current?.zoomIn()}><Plus className="h-5 w-5" /></button>
          <button type="button" aria-label="Zoom out" className={cn(ROUND_BUTTON, 'border-t border-border')} onClick={() => canvas.current?.zoomOut()}><Minus className="h-5 w-5" /></button>
          <button type="button" aria-label="Fit to screen" className={cn(ROUND_BUTTON, 'border-t border-border')} onClick={() => canvas.current?.fit()}><Maximize2 className="h-4 w-4" /></button>
        </div>
        {selected === null && metric && analysis && (
          <AnalysisPanel
            metric={metric}
            centrality={centrality!}
            scores={analysis.scores}
            top={analysis.top}
            reveal={reveal}
            concepts={analysis.concepts}
            links={analysis.links}
            levels={levels}
            today={today}
            scope={focusGroup !== null ? `${scopeName} · ${groups[focusGroup].name}` : scopeName}
            vault={vault}
            examOptions={examChoices.map(c => ({ key: c.key, label: c.label, count: c.nodes.size, picked: !vault && examKeys.includes(c.key) }))}
            onVault={pickVault}
            onExam={pickExam}
            examsOf={examsOf}
            gaps={gaps}
            onGaps={setGaps}
            place={analysis.place}
            gapsInTop={analysis.gapsInTop}
            topCount={analysis.topCount}
            onMetric={setMetric}
            onPick={pick}
            onClose={() => setMetric(null)}
          />
        )}
        {selected !== null && (
          <NodeCard
            node={selected}
            adj={adj}
            shown={shown}
            levels={levels}
            today={today}
            previous={trail.length > 0 ? trail[trail.length - 1] : null}
            linksOpen={linksOpen}
            onToggleLinks={() => setLinksOpen(v => !v)}
            onPick={pick}
            onBack={stepBack}
            onClose={() => pick(null)}
          />
        )}
      </div>

      {selected === null && !metric && bar && exam && (
        <div className="flex flex-col gap-2.5 border-t-[1.5px] border-foreground px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-6" data-testid="knowledge-graph-foot">
          {groups.length > 1 && (
            <div
              role="radiogroup"
              aria-label="Learning objectives"
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-6 sm:px-6"
              data-testid="knowledge-graph-group-chips"
            >
              <button type="button" role="radio" aria-checked={focusGroup === null} className={cn(inkChip(focusGroup === null), 'shrink-0')} onClick={() => pickGroup(null)}>
                All
              </button>
              {groups.map((g, k) => (
                <button
                  key={g.name}
                  type="button"
                  role="radio"
                  aria-checked={focusGroup === k}
                  className={cn(inkChip(focusGroup === k), 'shrink-0 whitespace-nowrap')}
                  onClick={() => pickGroup(focusGroup === k ? null : k)}
                  ref={focusGroup === k ? el => el?.scrollIntoView({ block: 'nearest', inline: 'nearest' }) : undefined}
                >
                  {g.name}
                </button>
              ))}
            </div>
          )}
          <div className="flex items-baseline justify-between text-[15px]">
            <span className="min-w-0 truncate font-bold">
              Learned{focusGroup !== null && <span className="font-normal text-muted-foreground"> · {groups[focusGroup].name}{groups[focusGroup].weight ? ` (${groups[focusGroup].weight})` : ''}</span>}
            </span>
            <span className="tabular-nums" data-testid="knowledge-graph-headline">{bar.learned} of {bar.total}</span>
          </div>
          <div className="flex h-2.5 overflow-hidden rounded-full border-[1.5px] border-foreground" aria-hidden>
            <span className="bg-foreground" style={{ width: bar.w3 }} />
            <span className="bg-level-2" style={{ width: bar.w2 }} />
            <span className="bg-level-1" style={{ width: bar.w1 }} />
          </div>
        </div>
      )}
    </div>
  )
}

/** Centrality analysis at the foot of the map: the measures as chips, what the chosen one finds,
 *  and the concepts it ranks highest, each a row that picks it on the map. */
function AnalysisPanel({
  metric, centrality, scores, top, reveal, concepts, links, levels, today, scope, vault, examOptions, onVault, onExam,
  examsOf, gaps, onGaps, place, gapsInTop, topCount, onMetric, onPick, onClose,
}: {
  metric: CentralityMetric
  /** Every measure, for the facts each row gives about why it ranks. */
  centrality: Centrality
  scores: Float64Array
  top: readonly number[]
  /** How far the analysis has been worked out on screen (lib/analysisReveal.ts). */
  reveal: RevealFrame
  /** What it reads: the concepts measured and the links between them. */
  concepts: number
  links: number
  levels: readonly MasteryState[]
  today: ReadonlySet<number>
  /** What was analysed: the exams or the knowledge base, and the learning objective picked. */
  scope: string
  /** The whole knowledge base is analysed. */
  vault: boolean
  /** Every exam with concepts on the graph, and whether it is analysed. */
  examOptions: readonly { key: string; label: string; count: number; picked: boolean }[]
  onVault: () => void
  onExam: (key: string) => void
  /** The exams each concept is on, shown when the analysis reads more than one. */
  examsOf: ReadonlyMap<number, string> | null
  /** Only the concepts not yet learned are ranked. */
  gaps: boolean
  onGaps: (on: boolean) => void
  /** Each ranked concept's place among every concept measured (read with Gaps). */
  place: ReadonlyMap<number, number>
  /** How many of the top concepts, every concept ranked, are still to learn. */
  gapsInTop: number
  topCount: number
  onMetric: (m: CentralityMetric) => void
  onPick: (node: number) => void
  onClose: () => void
}) {
  const about = CENTRALITY_ABOUT[metric]
  const max = top.length > 0 ? scores[top[0]] : 0
  const working = reveal.step !== 'done'
  const ranked = top.slice(0, reveal.rows)
  const [scoping, setScoping] = useState(false)
  const scopeRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!scoping) return
    const away = (e: PointerEvent) => { if (!scopeRef.current?.contains(e.target as Node)) setScoping(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setScoping(false) }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc) }
  }, [scoping])
  // On a phone the card is a sheet: half the map by default, the whole screen when expanded
  // (its handle tapped or pulled up, or the arrows beside Close). A wide screen has room for all of it.
  const [expanded, setExpanded] = useState(false)
  const [howOpen, setHowOpen] = useState(false)
  const pull = useRef<{ y: number } | null>(null)
  const onHandleDown = (e: React.PointerEvent) => { pull.current = { y: e.clientY } }
  const onHandleUp = (e: React.PointerEvent) => {
    const start = pull.current
    pull.current = null
    if (!start) return
    const dy = e.clientY - start.y
    if (dy < -24) setExpanded(true)
    else if (dy > 24) { if (expanded) setExpanded(false); else onClose() }
    else setExpanded(v => !v)
  }
  return (
    <section
      aria-label="Centrality analysis"
      aria-busy={working}
      data-expanded={expanded || undefined}
      className={cn(
        'absolute inset-x-2 bottom-2 flex flex-col rounded-3xl border-[1.5px] border-foreground bg-ground px-[18px] pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[max-height,top] duration-300 lg:inset-x-auto lg:bottom-4 lg:right-4 lg:top-auto lg:max-h-[calc(100%-6rem)] lg:w-[420px] lg:pt-3',
        expanded ? 'top-2 max-h-none' : 'max-h-[min(62%,36rem)]',
      )}
      data-testid="knowledge-graph-analysis"
    >
      <button
        type="button"
        aria-label={expanded ? 'Show less of the analysis' : 'Show the whole analysis'}
        aria-expanded={expanded}
        onPointerDown={onHandleDown}
        onPointerUp={onHandleUp}
        onPointerCancel={() => { pull.current = null }}
        onClick={e => { if (e.detail === 0) setExpanded(v => !v) }}
        className="-mx-[18px] flex shrink-0 touch-none justify-center pb-1.5 pt-2.5 lg:hidden"
        data-testid="knowledge-graph-analysis-handle"
      >
        <span className="h-1 w-10 rounded-full bg-foreground" aria-hidden />
      </button>
      <div ref={scopeRef} className="relative flex shrink-0 items-center gap-1">
        <h2 className="flex min-w-0 flex-1 flex-col items-start text-[17px] font-bold">
          <span className="text-[13px] font-semibold text-muted-foreground">Where to focus</span>
          <button
            type="button"
            aria-expanded={scoping}
            aria-haspopup="true"
            aria-label={`Analysing ${scope}. Change what is analysed`}
            onClick={() => setScoping(v => !v)}
            className="-mx-1 inline-flex min-h-8 max-w-full min-w-0 items-center gap-1 rounded-full px-1 font-bold hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            data-testid="knowledge-graph-scope"
          >
            <span className="truncate">{scope}</span>
            <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', scoping && 'rotate-180')} aria-hidden />
          </button>
        </h2>
        {scoping && (
          <div
            className="absolute inset-x-0 top-14 z-10 flex max-h-[min(60dvh,26rem)] flex-col overflow-hidden rounded-2xl border-[1.5px] border-foreground bg-ground"
            data-overlay-sound="menu"
            data-testid="knowledge-graph-scope-menu"
          >
            <button
              type="button"
              role="menuitemradio"
              aria-checked={vault}
              className={cn(ROW, 'shrink-0 font-semibold')}
              onClick={() => { onVault(); setScoping(false) }}
              data-testid="knowledge-graph-scope-vault"
            >
              <span className="min-w-0 flex-1">Whole knowledge base</span>
              {vault && <Check className="h-5 w-5 shrink-0" aria-hidden />}
            </button>
            <p className="shrink-0 border-b border-border px-4 pb-1.5 pt-3 text-[13px] font-semibold text-muted-foreground">Exams</p>
            <ul className="min-h-0 overflow-y-auto overscroll-contain">
              {examOptions.map(o => (
                <li key={o.key}>
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={o.picked}
                    className={ROW}
                    onClick={() => onExam(o.key)}
                    data-testid={`knowledge-graph-scope-exam-${o.key}`}
                  >
                    <span
                      className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-[1.5px] border-foreground', o.picked && 'bg-pick text-pick-foreground')}
                      aria-hidden
                    >
                      {o.picked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{o.label}</span>
                    <span className="shrink-0 text-[13px] tabular-nums text-muted-foreground">{o.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <button
          type="button"
          aria-label="How to use this"
          aria-expanded={howOpen}
          onClick={() => { setHowOpen(v => !v); setExpanded(true) }}
          className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/[0.06]', howOpen && 'bg-foreground/[0.08]')}
          data-testid="knowledge-graph-how-icon"
        >
          <Info className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label={expanded ? 'Show less of the analysis' : 'Show the whole analysis'}
          onClick={() => setExpanded(v => !v)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/[0.06] lg:hidden"
          data-testid="knowledge-graph-analysis-expand"
        >
          {expanded ? <ChevronsDown className="h-5 w-5" /> : <ChevronsUp className="h-5 w-5" />}
        </button>
        <button type="button" aria-label="Close analysis" onClick={onClose} className="-mr-2.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/[0.06]">
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="-mx-[18px] flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-[18px]" data-testid="knowledge-graph-analysis-body">
        <div role="radiogroup" aria-label="What to find" className="mt-2 grid shrink-0 grid-cols-3 gap-2">
          {CENTRALITY_METRICS.map(m => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={metric === m}
              className={cn(inkChip(metric === m), 'min-w-0 justify-center whitespace-nowrap px-2 text-[14px]')}
              onClick={() => onMetric(m)}
              data-testid={`knowledge-graph-metric-${m}`}
            >
              {CENTRALITY_ABOUT[m].finds}
            </button>
          ))}
        </div>
        <div className="mt-3 flex shrink-0 flex-col gap-1.5" data-testid="knowledge-graph-about">
          <p className={cn('text-[16px] leading-snug', !expanded && 'hidden lg:block')}>{about.what}</p>
          <p className={cn('flex gap-2 font-semibold leading-snug', expanded ? 'text-[16px]' : 'text-[15px] lg:text-[16px]')}>
            <ChevronRight className="mt-[3px] h-4 w-4 shrink-0" aria-hidden />
            <span>{about.use}</span>
          </p>
          <button
            type="button"
            aria-expanded={howOpen}
            onClick={() => { setHowOpen(v => !v); setExpanded(true) }}
            className={cn('-ml-1 mt-0.5 min-h-9 items-center gap-1 self-start rounded-full px-1 text-[14px] font-semibold underline decoration-1 underline-offset-4 hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', expanded ? 'inline-flex' : 'hidden lg:inline-flex')}
            data-testid="knowledge-graph-how"
          >
            How to use this
            <ChevronDown className={cn('h-4 w-4 transition-transform', howOpen && 'rotate-180')} aria-hidden />
          </button>
          {howOpen && (
            <div className="flex flex-col gap-2 rounded-2xl border border-border px-3.5 py-3 text-[14px] leading-snug" data-testid="knowledge-graph-how-body">
              <ol className="flex list-decimal flex-col gap-1.5 pl-5">
                <li>Pick what you are looking for above. Each list ranks the concepts on this map a different way.</li>
                <li>Tap a concept to find it on the map, then Read it or Practice it.</li>
                <li>Turn on <span className="font-semibold">Only what I haven&rsquo;t learned</span> to make the list a study list.</li>
                <li>Bigger squares on the map rank higher. The line under each name says why it ranks there.</li>
              </ol>
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">{CENTRALITY_LABEL[metric]}.</span> {about.how} Scores are counted on this map only, so a concept ranks differently on another exam.
              </p>
            </div>
          )}
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={gaps}
          onClick={() => onGaps(!gaps)}
          className="-mx-[18px] mt-2 flex shrink-0 items-center gap-3 border-t border-border px-[18px] py-2.5 text-left hover:bg-foreground/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          data-testid="knowledge-graph-gaps"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-[16px] font-semibold">Only what I haven&rsquo;t learned</span>
            <span className={cn('block text-[14px] text-muted-foreground', !expanded && 'sr-only lg:not-sr-only lg:block')} data-testid="knowledge-graph-gaps-count">
              {topCount === 0 ? 'Nothing ranked yet' : `${gapsInTop} of the top ${topCount} not learned yet`}
            </span>
          </span>
          <SwitchMark on={gaps} />
        </button>
        <div className={cn('kg-working shrink-0', working && 'kg-working-on')} aria-hidden={!working}>
          <div className="min-h-0 overflow-hidden">
            <p role="status" className="flex items-center gap-2 pb-2 text-[14px] text-muted-foreground" data-testid="knowledge-graph-working">
              <span className="kg-working-dots" aria-hidden><span /><span /><span /></span>
              <span key={reveal.step} className="kg-working-line">{revealLine(reveal.step, CENTRALITY_LABEL[metric], concepts, links)}</span>
            </p>
            <span className="mb-2 block h-[3px] overflow-hidden rounded-full bg-foreground/10" aria-hidden>
              <span className="block h-full origin-left bg-foreground" style={{ transform: `scaleX(${reveal.progress})` }} />
            </span>
          </div>
        </div>
        {top.length === 0 ? (
          <p className="pb-2 text-[15px] text-muted-foreground">
            {gaps ? 'You have learned every concept this list ranks.' : 'No concept on this map has a link to measure.'}
          </p>
        ) : (
          <ol className="-mx-[18px] border-t border-border" data-testid="knowledge-graph-ranking">
            {ranked.map((i, rank) => {
              const notes = [
                gaps ? `#${place.get(i) ?? '\u2013'} on the map` : null,
                examsOf ? examsOf.get(i) ?? 'On no syllabus' : null,
              ].filter(Boolean)
              return (
                <li key={`${metric}-${i}`} className="kg-row-in">
                  <button
                    type="button"
                    className={cn(ROW, 'items-start px-[18px] py-3')}
                    onClick={() => onPick(i)}
                    data-result
                  >
                    <span className="mt-0.5 w-5 shrink-0 text-right text-[14px] tabular-nums text-muted-foreground">{rank + 1}</span>
                    <span className="mt-1"><NodeMark node={i} levels={levels} today={today} /></span>
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="truncate text-[16px] font-semibold">{nodeName(graph.paths[i])}</span>
                      <span className="text-[13px] leading-snug text-muted-foreground" data-testid="knowledge-graph-row-reason">
                        {rankReason(metric, centrality, i)}
                      </span>
                      <span className="mt-1 block h-1 w-24 overflow-hidden rounded-full bg-foreground/10" title={`${CENTRALITY_LABEL[metric]} ${formatScore(metric, scores[i])}`} aria-hidden>
                        <span className="kg-bar-fill block h-full origin-left bg-foreground" style={{ width: `${max > 0 ? (scores[i] / max) * 100 : 0}%` }} />
                      </span>
                      <span className="sr-only">{CENTRALITY_LABEL[metric]} {formatScore(metric, scores[i])}</span>
                      {notes.length > 0 && (
                        <span className="truncate text-[13px] text-muted-foreground" data-testid="knowledge-graph-row-note">
                          {notes.join(' \u00b7 ')}
                        </span>
                      )}
                    </span>
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                  </button>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </section>
  )
}

/** A node as a small mark in a list: the level square, or a resource's circle. */
function NodeMark({ node, levels, today }: { node: number; levels: readonly MasteryState[]; today: ReadonlySet<number> }) {
  const kind = nodeKind(graph.paths[node])
  if (kind !== 'concept') return <LayerMark kind={kind} />
  return <LevelSquare state={levels[node]} size="sm" today={today.has(node)} />
}

/** The three layers More switches, each in the shape the map draws it. */
const LAYERS = [
  { key: 'concepts', kind: 'concept', label: 'Concepts', testId: 'concepts' },
  { key: 'res', kind: 'resource', label: 'Resources', testId: 'resources' },
  { key: 'questions', kind: 'question', label: 'Questions', testId: 'questions' },
] as const

/** A layer's mark: a concept's square, a resource's circle, a question's diamond. */
function LayerMark({ kind }: { kind: 'concept' | 'resource' | 'question' }) {
  if (kind === 'resource') return <span aria-label="Resource" className="h-3.5 w-3.5 shrink-0 rounded-full border-[1.5px] border-foreground" />
  if (kind === 'question') return <span aria-label="Question" className="mx-0.5 h-2.5 w-2.5 shrink-0 rotate-45 bg-foreground" />
  return <span aria-hidden className="h-3.5 w-3.5 shrink-0 rounded-[3px] border-[1.5px] border-foreground" />
}

/** The picked node, as one card at the foot of the map: its name, level and links, Read and Practice.
 *  Its links unfold into a list, and a row picked moves the map to that concept, so the reader can
 *  walk from concept to concept; the back arrow returns to the one before. */
function NodeCard({
  node, adj, shown, levels, today, previous, linksOpen, onToggleLinks, onPick, onBack, onClose,
}: {
  node: number
  adj: readonly (readonly number[])[]
  /** The nodes on the map: the links counted are the ones it draws. */
  shown: ReadonlySet<number>
  levels: readonly MasteryState[]
  today: ReadonlySet<number>
  /** The concept the reader came from, for the back arrow. */
  previous: number | null
  linksOpen: boolean
  onToggleLinks: () => void
  onPick: (node: number) => void
  onBack: () => void
  onClose: () => void
}) {
  const path = graph.paths[node]
  const name = nodeTitle(graph, node)
  const kind = nodeKind(path)
  const concept = kind === 'concept'
  const navigate = useNavigate()
  const linked = useMemo(
    () => adj[node]
      .filter(j => shown.has(j) && nodeKind(graph.paths[j]) === 'concept')
      .sort((a, b) => nodeTitle(graph, a).localeCompare(nodeTitle(graph, b))),
    [adj, node, shown],
  )
  const known = linked.filter(j => isLearned(levels[j])).length
  const list = useRef<HTMLUListElement>(null)
  // A new concept's links start at the top of the list.
  useEffect(() => { list.current?.scrollTo({ top: 0 }) }, [node])
  const read = () => {
    if (concept) openConceptOverlay([name])
    else if (kind === 'question') navigate(questionRoute(questionIdOf(path)))
    else { const ref = pathToEntryRef(path); if (ref) openPagesOverlay([ref]) }
  }
  const open = linksOpen && linked.length > 0
  return (
    <div
      className="absolute inset-x-3 bottom-3 flex max-h-[calc(100%-1.5rem)] flex-col gap-3.5 rounded-3xl border-[1.5px] border-foreground bg-ground p-[18px] pb-[max(1.125rem,env(safe-area-inset-bottom))] lg:left-auto lg:right-4 lg:bottom-4 lg:w-[380px]"
      data-testid="knowledge-graph-node"
    >
      <div className="flex items-start gap-2">
        {previous !== null && (
          <button
            type="button"
            aria-label={`Back to ${nodeTitle(graph, previous)}`}
            onClick={onBack}
            className="-ml-2.5 -mt-2.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/[0.06]"
            data-testid="knowledge-graph-node-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <h2 className="text-xl font-bold leading-tight">{name}</h2>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
            <NodeMark node={node} levels={levels} today={today} />
            <span>
              {concept ? MASTERY_LABEL[levels[node]] : kind === 'question' ? 'Practice question' : 'Resource'}
              {today.has(node) && ' \u00b7 in today\u2019s plan'}
            </span>
            {linked.length > 0 && (
              <button
                type="button"
                aria-expanded={open}
                onClick={onToggleLinks}
                className="-my-1 inline-flex min-h-8 items-center gap-1 rounded-full font-semibold text-foreground underline decoration-1 underline-offset-4 hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                data-testid="knowledge-graph-links"
              >
                {linked.length} linked, {known} learned
                <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} aria-hidden />
              </button>
            )}
          </div>
        </div>
        <button type="button" aria-label="Close" onClick={onClose} className="-mr-2.5 -mt-2.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/[0.06]">
          <X className="h-5 w-5" />
        </button>
      </div>
      {open && (
        <ul
          ref={list}
          aria-label={`Linked to ${name}`}
          className="-mx-[18px] min-h-0 flex-1 overflow-y-auto overscroll-contain border-y border-border"
          style={{ maxHeight: '40dvh' }}
          data-testid="knowledge-graph-links-list"
        >
          {linked.map(j => (
            <li key={j}>
              <button type="button" className={cn(ROW, 'px-[18px]')} onClick={() => onPick(j)} data-result>
                <NodeMark node={j} levels={levels} today={today} />
                <span className="min-w-0 flex-1 truncate">{nodeTitle(graph, j)}</span>
                <span className="shrink-0 text-[13px] text-muted-foreground">{MASTERY_LABEL[levels[j]]}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex shrink-0 gap-2.5">
        <button
          type="button"
          onClick={read}
          className="h-[52px] min-w-0 flex-1 rounded-full border-[1.5px] border-foreground text-base font-semibold hover:bg-foreground/[0.06]"
          data-testid="knowledge-graph-read"
        >
          {kind === 'question' ? 'Open question' : 'Read'}
        </button>
        {concept && (
          <PracticeButton to={conceptPracticeUrl(name)} concept={name} size="foot" className="min-w-0 flex-1">Practice</PracticeButton>
        )}
      </div>
    </div>
  )
}
