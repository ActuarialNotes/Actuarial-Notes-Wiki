// The knowledge graph (docs/knowledge-graph.md): `/wiki/graph`, a row under
// Resources on Study Guides' home. The map is the screen: the concepts of one
// exam (the exam in focus, changed through the exam switcher in the top row) as
// the reader's level squares, with the links between them.
//
// The top row holds the way back, the exam, Find and More; More keeps the
// options that change what is drawn (the whole vault, resource pages). Learning
// order floats over the map's bottom left corner, and the foot is the learning
// objectives' chips. A concept tapped is centred, its links
// lit and its neighbours named, and one card at the foot names it with Read and
// Practice. The view, the resources layer and the selected node ride the URL.

import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { Navigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowLeftRight, ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, FileInput, Info, Layers, Link2, Maximize2, Minimize2, Minus, MoreHorizontal, Plus, Radar, Route, Search, Waypoints, X, Zap, type LucideIcon } from 'lucide-react'
import graph from 'virtual:concept-graph'
import { useBack, usePageLabel } from '@/hooks/useBack'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { useAnalysisReveal } from '@/hooks/useAnalysisReveal'
import { useStopSheet } from '@/hooks/useStopSheet'
import { useWide } from '@/hooks/useWide'
import type { SheetStop } from '@/lib/sheetDrag'
import { openConceptOverlay, openPagesOverlay, useConceptPopup } from '@/hooks/useConceptPopup'
import { HeaderBack, PlaceTopRow, TOP_ROW_EDGES } from '@/components/nav/Places'
import { SwitchMark } from '@/components/you/rows'
import { inkChip } from '@/components/ui/ink'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Group, GroupRow } from '@/components/ui/GroupedList'
import { INFO_CLOSE } from '@/components/ui/InfoSheet'
import { LevelSquare } from '@/components/LevelSquare'
import { LinkExample } from '@/components/learn/LinkExample'
import { PracticeButton } from '@/components/learn/PracticeButton'
import { KnowledgeGraphCanvas, type KnowledgeGraphHandle } from '@/components/learn/KnowledgeGraphCanvas'
import { searchBy } from '@/lib/appSearch'
import { conceptPracticeUrl } from '@/lib/practiceLaunch'
import { useConceptPractice } from '@/hooks/usePractice'
import { pathToEntryRef, requirementDisplayName } from '@/lib/wikiRoutes'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { labelsForExamId } from '@/lib/examIds'
import { MASTERY_LABEL } from '@/lib/masteryBadge'
import { levelSquaresSummary } from '@/lib/levelSquare'
import type { MasteryState } from '@/lib/mastery'
import {
  clearPane,
  adjacency,
  edgesInView,
  examGroups,
  examObjectiveGroups,
  graphGroups,
  groupIndex,
  isLearned,
  linkWays,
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
  type LinkWay,
} from '@/lib/knowledgeGraph'
import { CENTRALITY_LABEL, graphCentrality, type Centrality, isGap, readScope, relativeScores, scopeLabel, shortExam } from '@/lib/graphCentrality'
import {
  FIRST_ORDER_METRIC,
  ORDER_ABOUT,
  ORDER_METRICS,
  missingFirst,
  nameList,
  objectivesLabel,
  orderPicks,
  orderReason,
  outLinks,
  pickReason,
  readObjectives,
  readOrderMetric,
  readOrderSet,
  scoreFacts,
  syllabusPositions,
  waitedFor,
  type OrderMetric,
  type ScoreFact,
  type ScoreFactKind,
  type OrderSet,
} from '@/lib/learningOrder'
import { placeMenu, type MenuPlacement } from '@/lib/menuPlacement'
import { revealLine, type RevealFrame } from '@/lib/analysisReveal'
import { cn } from '@/lib/utils'
import { TRACKS } from '@/data/tracks'

// A question opened from the map is answered in a popup over it; its chunk loads on the first.
const QuestionOverlay = lazy(() => import('@/components/question/QuestionOverlay'))

interface ExamChoice {
  key: string
  label: string
  nodes: Set<number>
  /** Its learning objectives, each a group of its concepts (Exam 6's pages joined in order). */
  groups: GraphGroup[]
}

const ROW = 'flex min-h-12 w-full items-center gap-3 border-b border-border px-4 py-2.5 text-left text-[15px] last:border-b-0 hover:bg-foreground/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring'
const ROUND_BUTTON = 'flex h-11 w-11 items-center justify-center bg-ground text-foreground hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring'
/** How many of the order's concepts the map numbers and joins by the route. */
const ROUTE_TOP = 12
/** How many rows of the order the card lists at a time. */
const ORDER_PAGE = 24
const ORDER_ICON: Record<OrderMetric, LucideIcon> = { torque: Route, inDegree: Layers, reachEfficiency: Zap }
const FACT_ICON: Partial<Record<ScoreFactKind, LucideIcon>> = { reach: Radar, links: Link2, references: FileInput }
/** How many concepts the info popup explains the order with. */
const EXAMPLES = 3
const TOP_BUTTON = 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** The graph's address as last left, with the exam in focus then: a plain link back returns to it. */
const PLACE_KEY = 'actuarial_knowledge_graph_place'

/**
 * Each requirement's place on the credential ladder: where it first appears
 * walking the tracks in order (every exam we cover first, P before FM). The
 * whole knowledge base's groups go in this order, so a concept is in the
 * earliest exam that names it.
 */
const LADDER = (() => {
  const m = new Map<string, number>()
  for (const t of TRACKS) for (const sec of t.sections) for (const item of sec.items) if (!m.has(item.id)) m.set(item.id, m.size)
  return m
})()
const ladderRank = (key: string) => LADDER.get(key) ?? LADDER.size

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
  const { syllabi, activeKey, loading: examsLoading } = useExamInFocus()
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
  // The map's groups: one exam's learning objectives; several exams' objectives, each named with its
  // exam; on the whole knowledge base, one group an exam (every exam's objectives would be hundreds).
  const groups = useMemo(
    () => vault ? examGroups([...examChoices].sort((a, b) => ladderRank(a.key) - ladderRank(b.key))) : examObjectiveGroups(exams, shortExam),
    [vault, exams, examChoices],
  )
  const scopeName = vault ? 'Knowledge base' : scopeLabel(exams.map(e => e.label))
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
  // Every view is gathered into its groups: the rest of the vault, in none, rings them.
  const clustered = grouping && groups.length > 1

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
  const { links, dir, degree } = useMemo(() => edgesInView(graph.links, graph.paths.length, nodes, via, graph.dir), [nodes, via])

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
    if (!first) update(p => { for (const k of ['exams', 'scope', 'node', 'group', 'order', 'objectives', 'add']) p.delete(k) })
  }, [activeKey, update])

  const pickGroup = (k: number | null) => update(p => { p.delete('node'); if (k === null) p.delete('group'); else p.set('group', String(k)) })

  // ─── The learning order (lib/learningOrder.ts): `?analyze=<measure>` ───────
  const metric = readOrderMetric(params.get('analyze'))
  const centrality = useMemo(
    () => metric ? graphCentrality(graph.paths.length, nodes.filter(i => !faded.has(i) && nodeKind(graph.paths[i]) !== 'question'), graph.links, graph.dir) : null,
    // Worked out once a map, not once a measure: switching measures reuses it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [metric !== null, nodes, faded],
  )
  // Every concept on the map, the faded ones left out: what can be ordered.
  const pool = useMemo(() => nodes.filter(i => !faded.has(i) && nodeKind(graph.paths[i]) === 'concept'), [nodes, faded])
  const planNodes = useMemo(() => pool.filter(i => today.has(i)), [pool, today])
  const syllabusPos = useMemo(() => syllabusPositions(groups, graph.paths.length), [groups])
  const pagesOut = useMemo(() => outLinks(graph.paths.length, graph.links, graph.dir), [])
  // What is ordered: the whole map, today's plan (`?order=plan`) or the objective picked at the
  // foot before the card opened (`?objectives=1`; an address may name several, `0,2`).
  const objectiveList = params.get('objectives') ?? (focusGroup !== null ? String(focusGroup) : null)
  const objectives = useMemo(() => readObjectives(objectiveList, groups.length), [objectiveList, groups.length])
  const orderSet = readOrderSet(params.get('order'), objectives.length, planNodes.length > 0)
  // The concepts the set builds on, added to it (`?add=1`).
  const adding = params.get('add') === '1'
  const order = useMemo(() => {
    if (!metric || !centrality) return null
    const toLearn = (i: number) => isGap(levels[i])
    const inPool = new Set(pool)
    const base = orderSet === 'plan' ? planNodes : orderSet === 'objectives' ? pool.filter(i => objectives.includes(groupOf[i])) : pool
    const missing = orderSet === 'exam' ? [] : missingFirst(base, toLearn, pagesOut, syllabusPos, i => inPool.has(i))
    const set = adding ? [...base, ...missing] : base
    const scores = centrality[metric]
    const picks = orderPicks({ set, toLearn, adj, pos: syllabusPos, scores })
    const list = picks.map(p => p.node)
    const rank = new Map(list.map((v, n) => [v, n]))
    const nameAt = (i: number) => nodeName(graph.paths[i])
    let linkCount = 0
    for (let k = 0; k < links.length; k += 2) if (inPool.has(links[k]) && inPool.has(links[k + 1])) linkCount++
    return {
      list,
      rank,
      // Why each of the first few was picked, for the popup.
      why: picks.slice(0, EXAMPLES).map((p, n) => pickReason(
        p,
        waitedFor(p.node, rank, adj, syllabusPos).map(nameAt),
        list.slice(0, n).filter(i => scores[i] < scores[p.node]).map(nameAt),
        nameAt,
      )),
      set: new Set(set),
      missing,
      added: new Set(adding ? missing : []),
      score: relativeScores(scores, list),
      inPool,
      concepts: pool.length,
      links: linkCount,
    }
  }, [metric, centrality, pool, planNodes, orderSet, objectives, groupOf, adding, levels, pagesOut, syllabusPos, adj, links])
  // Shown as it is worked out: the squares swell to their scores, then the route is drawn a concept at a time.
  const routeRows = Math.min(order?.list.length ?? 0, ROUTE_TOP)
  const reveal = useAnalysisReveal(metric, routeRows, `${vault ? 'vault' : examList}|${view}|${orderSet}|${objectives.join(',')}|${adding}|${nodes.length}`)
  const emphasis = useMemo(() => {
    if (!order) return null
    if (reveal.step === 'done') return { score: null, top: order.list.slice(0, ROUTE_TOP), set: order.set }
    // The swell subsides as the route takes over.
    const swell = reveal.grow * (1 - reveal.rows / Math.max(1, routeRows))
    const score = new Float32Array(order.score.length)
    for (let i = 0; i < score.length; i++) score[i] = order.score[i] * swell
    return { score, top: order.list.slice(0, reveal.rows), set: order.set }
  }, [order, reveal.step, reveal.grow, reveal.rows, routeRows])
  // Worked out: the map zooms and pans to the whole route, in what the order's card leaves showing.
  const route = order && reveal.step === 'done' ? order.list.slice(0, ROUTE_TOP) : null
  const mapArea = useRef<HTMLDivElement>(null)
  const orderCard = useRef<HTMLElement>(null)
  const topRow = useRef<HTMLDivElement>(null)
  const lastClear = useRef<{ width: number; height: number } | null>(null)
  const clear = useCallback(() => {
    const map = mapArea.current, card = orderCard.current
    if (!map || !card) return null
    const box = map.getBoundingClientRect()
    // A phone's sheet says how much of the map's foot it covers (never counted past its half stop).
    const foot = parseFloat(map.style.getPropertyValue('--sheet-foot'))
    if (Number.isFinite(foot)) return { width: box.width, height: Math.max(0, box.height - foot) }
    // Full screen, the card is measured as it was at the foot, where it goes back to.
    if (!card.dataset.full) lastClear.current = clearPane(box, card.getBoundingClientRect())
    return lastClear.current
  }, [])
  // Where a phone's sheet rests: its head alone, half the map, or all of it. Collapsed, or
  // back up from it, the map shows the whole route again in the room it now has.
  const [orderStop, setOrderStop] = useState<SheetStop>('half')
  const wide = useWide()
  const orderOpen = selected === null && metric !== null && order !== null
  // Held here, not in the card: opened by its address, the card is drawn before the map it is measured against.
  useStopSheet({
    enabled: !wide && orderOpen, frame: mapArea, panel: orderCard, behind: mapArea, top: topRow,
    stop: orderStop, onStop: setOrderStop, content: orderSet, half: 0.56,
  })
  const stopWas = useRef(orderStop)
  useEffect(() => {
    const was = stopWas.current
    stopWas.current = orderStop
    if (was === orderStop || (was !== 'peek' && orderStop !== 'peek') || !orderCard.current) return
    const timer = window.setTimeout(() => canvas.current?.fit(), 380)
    return () => window.clearTimeout(timer)
  }, [orderStop])
  const setMetric = (m: OrderMetric | null) => update(p => {
    if (m === null) {
      // The objective that was ordered stays the one picked at the foot.
      if (orderSet === 'objectives' && objectives.length === 1) p.set('group', String(objectives[0]))
      for (const k of ['analyze', 'order', 'objectives', 'add']) p.delete(k)
      return
    }
    // An objective picked at the foot becomes the set the card opens on.
    if (!p.has('analyze') && p.has('group') && !p.has('objectives')) p.set('objectives', p.get('group')!)
    p.delete('group')
    p.set('analyze', m)
  })
  const pickSet = (set: Exclude<OrderSet, 'objectives'>) => update(p => {
    for (const k of ['objectives', 'add', 'group', 'node']) p.delete(k)
    if (set === 'plan') p.set('order', 'plan'); else p.delete('order')
  })
  const setAdding = (on: boolean) => update(p => { if (on) p.set('add', '1'); else p.delete('add') })

  // ─── Reading down the order ───────────────────────────────────────────────
  // Read opens the reader on the whole order, so its Previous and Next step
  // through the concepts in the order to learn them. Whatever the reader is
  // open on (a walk's step or a link followed inside it), the map follows: the
  // concept being read lit and centred in what the reader leaves showing.
  const readerEntry = useConceptPopup(s => (s.open ? s.pages[s.pageIndex] ?? s.list[s.index] : undefined))
  const readOrder = useCallback((start: number) => {
    if (!order || order.list.length === 0) return
    const refs = order.list.map(i => ({ kind: 'concept' as const, name: nodeName(graph.paths[i]) }))
    // Always a new walk, even over a reader already open (which would stack the page instead).
    useConceptPopup.getState().openAt(refs, Math.max(0, Math.min(start, refs.length - 1)), null, null, null, { walk: 'question' })
  }, [order])
  const reading = useMemo(() => {
    if (!readerEntry || readerEntry.kind !== 'concept') return null
    const i = indexByName.get(readerEntry.name.toLowerCase())
    return i !== undefined && shown.has(i) ? i : null
  }, [readerEntry, indexByName, shown])
  useEffect(() => {
    if (reading === null) return
    // Measured a frame later: the reader sets its height as it opens.
    const frame = requestAnimationFrame(() => {
      const box = mapArea.current?.getBoundingClientRect()
      const split = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--concept-split-height')) || window.innerHeight * 0.5
      const cover = box ? Math.max(0, box.bottom - (window.innerHeight - split)) : 0
      canvas.current?.centre(reading, cover)
    })
    return () => cancelAnimationFrame(frame)
  }, [reading])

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
  const [questionOpen, setQuestionOpen] = useState<{ id: string; title: string } | null>(null)
  const pick = (i: number | null) => {
    if (i === null) { setTrail([]); setLinksOpen(false) }
    else if (selected !== null && i !== selected) setTrail(t => [...t, selected].slice(-50))
    select(i)
    if (i !== null) canvas.current?.centre(i)
  }
  const goTo = (i: number) => { pick(i); closeFind() }
  // A node's card follows the reader, so closing it leaves the card on the concept last read.
  useEffect(() => {
    if (reading !== null && selected !== null && reading !== selected) select(reading)
  }, [reading]) // eslint-disable-line react-hooks/exhaustive-deps
  const stepBack = () => {
    const prev = trail[trail.length - 1]
    if (prev === undefined) return
    setTrail(t => t.slice(0, -1))
    select(prev)
    canvas.current?.centre(prev)
  }

  // The card's arrows: the learning order while the concept is in it, else the map's
  // concepts in syllabus order (objective by objective, then any on no objective).
  const walk = useMemo(() => {
    if (selected === null || nodeKind(graph.paths[selected]) !== 'concept') return null
    if (order?.rank.has(selected)) return { list: order.list, at: order.rank.get(selected)!, label: 'Learning order' }
    const left = new Set(pool)
    const list: number[] = []
    for (const g of groups) for (const i of g.nodes) if (left.delete(i)) list.push(i)
    for (const i of pool) if (left.has(i)) list.push(i)
    const at = list.indexOf(selected)
    return at < 0 || list.length < 2 ? null : { list, at, label: 'Syllabus order' }
  }, [selected, order, pool, groups])
  // A step along it is not a link followed, so the back arrow's trail is left alone.
  const step = (i: number) => { select(i); canvas.current?.centre(i) }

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

  // The learning objectives' chips, with nothing open over the map.
  const showFoot = selected === null && !metric && !!exam && groups.length > 1

  if (restoreTo) return <Navigate to={`/wiki/graph?${restoreTo}`} replace />

  return (
    <div className="flex h-[100dvh] flex-col bg-ground" data-testid="knowledge-graph">
      <h1 className="sr-only">Knowledge graph</h1>
      <div ref={topRow} className="relative z-20 px-4 pb-2 pt-3 sm:px-6">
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
            visiting={exam && !examsLoading && (exams.length > 1 || exam.key !== activeKey) ? scopeName : null}
            testId="knowledge-graph-exam"
            className={TOP_ROW_EDGES}
            profile={false}
          >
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
                    {vault ? 'Group by exam' : 'Learning objectives'}
                    <SwitchMark on={grouping} />
                  </button>
                </div>
              )}
            </div>
          </PlaceTopRow>
        )}
      </div>

      <div ref={mapArea} className="relative min-h-0 flex-1">
        <KnowledgeGraphCanvas
          ref={canvas}
          data={graph}
          adj={adj}
          nodes={nodes}
          links={links}
          dir={dir}
          degree={degree}
          faded={faded}
          levels={levels}
          today={today}
          selected={reading ?? selected}
          follow={follow}
          onSelect={pick}
          label={graphLabel}
          groups={mapGroups}
          groupOf={groupOf}
          clustered={clustered}
          focusGroup={focusGroup}
          emphasis={emphasis}
          route={route}
          clear={clear}
        />
        {nodes.length === 0 && (
          <p className="absolute inset-0 grid place-items-center px-8 text-center text-[15px] text-muted-foreground">Nothing to show.</p>
        )}
        <div className="absolute right-4 top-3 hidden flex-col overflow-hidden rounded-2xl border-[1.5px] border-foreground lg:flex">
          <button type="button" aria-label="Zoom in" className={ROUND_BUTTON} onClick={() => canvas.current?.zoomIn()}><Plus className="h-5 w-5" /></button>
          <button type="button" aria-label="Zoom out" className={cn(ROUND_BUTTON, 'border-t border-border')} onClick={() => canvas.current?.zoomOut()}><Minus className="h-5 w-5" /></button>
          <button type="button" aria-label="Fit to screen" className={cn(ROUND_BUTTON, 'border-t border-border')} onClick={() => canvas.current?.fit()}><Maximize2 className="h-4 w-4" /></button>
        </div>
        {/* The screen's one filled button. The learning order's card and, on a phone, a concept's
            card take its place. */}
        {showConcepts && !metric && nodes.length > 0 && (
          <button
            type="button"
            onClick={() => { setOrderStop('half'); setMetric(FIRST_ORDER_METRIC) }}
            className={cn(
              'absolute left-4 h-[52px] items-center gap-2.5 rounded-full bg-pick pl-5 pr-6 text-base font-semibold text-pick-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
              showFoot ? 'bottom-4' : 'bottom-[max(1rem,env(safe-area-inset-bottom))]',
              selected === null ? 'flex' : 'hidden lg:flex',
            )}
            data-testid="knowledge-graph-analyze"
          >
            <Waypoints className="h-5 w-5 shrink-0" aria-hidden />
            Learning order
          </button>
        )}
        {selected === null && metric && order && (
          <OrderPanel
            cardRef={orderCard}
            wide={wide}
            stop={orderStop}
            onStop={setOrderStop}
            metric={metric}
            centrality={centrality}
            order={order.list}
            why={order.why}
            added={order.added}
            missing={order.missing}
            adding={adding}
            reveal={reveal}
            working={revealLine(reveal.step, CENTRALITY_LABEL[metric], order.concepts, order.links)}
            reasonOf={i => orderReason({
              node: i, rank: order.rank, adj, pos: syllabusPos,
              learned: j => order.inPool.has(j) && !isGap(levels[j]),
              nameOf: j => nodeName(graph.paths[j]),
            })}
            levels={levels}
            today={today}
            set={orderSet}
            scope={scopeName}
            hasPlan={planNodes.length > 0}
            objective={orderSet === 'objectives' ? objectivesLabel(objectives.map(k => groups[k].name), vault ? 'Exams' : 'Learning objectives') : null}
            onSet={pickSet}
            onAdding={setAdding}
            onMetric={setMetric}
            onPick={pick}
            reading={reading}
            onRead={readOrder}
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
            walk={walk}
            onStep={step}
            onRead={order?.rank.has(selected) ? () => readOrder(order.rank.get(selected)!) : undefined}
            onOpenQuestion={(id, title) => setQuestionOpen({ id, title })}
            onClose={() => pick(null)}
          />
        )}
        {questionOpen && (
          <Suspense fallback={null}>
            <QuestionOverlay id={questionOpen.id} title={questionOpen.title} onClose={() => setQuestionOpen(null)} />
          </Suspense>
        )}
      </div>

      {showFoot && (
        <div className="border-t-[1.5px] border-foreground px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-6" data-testid="knowledge-graph-foot">
          <div
            role="radiogroup"
            aria-label={vault ? 'Exams' : 'Learning objectives'}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 sm:-mx-6 sm:px-6"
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
        </div>
      )}
    </div>
  )
}

/** The learning order, at the foot of the map (docs/knowledge-graph.md §2b): the concepts of a set
 *  still to learn, numbered in the order to learn them, each saying what it comes after. One
 *  row names the set, filled, and holds the drop-down for which of the concepts free to go next is
 *  put first. A learning objective is picked at the map's foot, before the card opens. */
function OrderPanel({
  cardRef, wide, stop, onStop, metric, centrality, order, why, added, missing, adding, reveal, working, reasonOf, levels, today, set, scope, hasPlan,
  objective, onSet, onAdding, onMetric, onPick, reading, onRead, onClose,
}: {
  /** The card, measured for what it leaves of the map. */
  cardRef: RefObject<HTMLElement>
  /** A card in the corner of a wide screen's map; else a sheet over its foot (the page moves it: `useStopSheet`). */
  wide: boolean
  /** Where the sheet rests. */
  stop: SheetStop
  onStop: (stop: SheetStop) => void
  metric: OrderMetric
  /** Every measure's scores on this map, for the info popup's figures. */
  centrality: Centrality | null
  /** The set's concepts still to learn, in order. */
  order: readonly number[]
  /** Why each of the first few was picked, for the info popup. */
  why: readonly string[]
  /** The concepts added because the set builds on them. */
  added: ReadonlySet<number>
  /** What the set builds on and leaves out. */
  missing: readonly number[]
  adding: boolean
  /** How far the order has been worked out on screen (lib/analysisReveal.ts), and the line said meanwhile. */
  reveal: RevealFrame
  working: string
  reasonOf: (node: number) => string
  levels: readonly MasteryState[]
  today: ReadonlySet<number>
  set: OrderSet
  /** The map's own name: the exam, the exams, or the knowledge base. */
  scope: string
  hasPlan: boolean
  /** The learning objective being ordered, by name; null when the set is the map or the plan. */
  objective: string | null
  onSet: (set: Exclude<OrderSet, 'objectives'>) => void
  onAdding: (on: boolean) => void
  onMetric: (m: OrderMetric) => void
  onPick: (node: number) => void
  /** The concept the reader is open on, walking the order; null when it isn't. */
  reading: number | null
  /** Open the reader on the order, at its `n`th concept. */
  onRead: (n: number) => void
  onClose: () => void
}) {
  const [measures, setMeasures] = useState(false)
  const [about, setAbout] = useState(false)
  const [shown, setShown] = useState(ORDER_PAGE)
  // On a phone, a sheet like the Jobs list's: dragged by its head between its head alone, half
  // the map and all of it. On a wide screen, a card in the corner that expands to the whole screen.
  const [expanded, setFull] = useState(false)
  const full = wide && expanded
  const measureButton = useRef<HTMLButtonElement>(null)
  const body = useRef<HTMLDivElement>(null)
  // The chosen set is whole on screen where the row is too narrow for both.
  const sets = useRef<HTMLDivElement>(null)
  useEffect(() => { sets.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }) }, [set])
  useEffect(() => { setShown(ORDER_PAGE) }, [set, metric, adding])
  // The row being read is shown, and kept in view as the reader steps.
  const readingAt = reading === null ? -1 : order.indexOf(reading)
  useEffect(() => {
    if (readingAt < 0) return
    if (readingAt >= shown) { setShown(Math.ceil((readingAt + 1) / ORDER_PAGE) * ORDER_PAGE); return }
    body.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [readingAt, shown])
  // Reading or picking a concept puts the card back at the foot, so the map can show where it is.
  const lower = () => { setFull(false); if (stop === 'full') onStop('half') }
  const read = (n: number) => { lower(); onRead(n) }
  const busy = reveal.step !== 'done'
  const Icon = ORDER_ICON[metric]
  const rows = busy ? order.slice(0, reveal.rows) : order.slice(0, shown)
  const first = order.length > 0 ? nodeName(graph.paths[order[0]]) : null
  const count = (n: number) => `${n} ${n === 1 ? 'concept' : 'concepts'}`
  return (
    <section
      ref={cardRef}
      aria-label="Learning order"
      aria-busy={busy}
      className={cn(
        'flex flex-col bg-ground',
        !wide
          ? 'kg-sheet-in absolute inset-x-0 bottom-0 z-10 overflow-hidden rounded-t-[22px] border border-b-0 border-border'
          : full
            ? 'fixed inset-0 z-30 left-[var(--sidebar-width,0px)]'
            : 'absolute bottom-4 right-4 max-h-[calc(100%-6rem)] w-[420px] rounded-3xl border-[1.5px] border-foreground',
      )}
      data-full={full || undefined}
      data-sheet={wide ? undefined : stop}
      data-no-swipe
      data-testid="knowledge-graph-analysis"
    >
      {!wide && (
        <button
          type="button"
          onClick={() => onStop(stop === 'half' ? 'full' : 'half')}
          data-sheet-handle
          aria-label={stop === 'half' ? 'Expand learning order' : stop === 'full' ? 'Shrink learning order' : 'Open learning order'}
          className="flex w-full shrink-0 touch-none select-none justify-center pb-1 pt-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          data-testid="knowledge-graph-order-handle"
        >
          <span className="h-1 w-10 rounded-full bg-foreground" aria-hidden />
        </button>
      )}
      <div data-sheet-head className={cn('relative flex shrink-0 flex-col border-b border-border pb-2.5 pl-[18px] pr-2', wide && 'pt-2', full && 'mx-auto w-full max-w-2xl')}>
        <div className="flex items-center gap-1">
          <div className="flex min-w-0 items-baseline gap-2">
            <h2 className="shrink-0 whitespace-nowrap text-[17px] font-bold">Learning order</h2>
            {!busy && <span className="truncate text-[14px] text-muted-foreground" data-testid="knowledge-graph-order-summary">{order.length} to learn</span>}
          </div>
          <button
            type="button"
            aria-label="How the order is worked out"
            aria-haspopup="dialog"
            onClick={() => setAbout(true)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            data-testid="knowledge-graph-order-info"
          >
            <Info className="h-5 w-5" aria-hidden />
          </button>
          <span className="flex-1" aria-hidden />
          {wide && (
            <button
              type="button"
              aria-label={full ? 'Exit full screen' : 'Full screen'}
              aria-pressed={full}
              onClick={() => setFull(v => !v)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              data-testid="knowledge-graph-order-full"
            >
              {full ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
            </button>
          )}
          <button type="button" aria-label="Close learning order" onClick={onClose} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/[0.06]">
            <X className="h-5 w-5" />
          </button>
        </div>
        {about && (
          <OrderAbout
            picks={order.slice(0, EXAMPLES).map((i, n) => ({ name: nodeName(graph.paths[i]), why: why[n] }))}
            facts={centrality ? scoreFacts(metric, centrality, order.slice(0, EXAMPLES)) : []}
            onClose={() => setAbout(false)}
          />
        )}
        {measures && (
          <MeasureMenu anchor={measureButton} metric={metric} onPick={m => { onMetric(m); setMeasures(false) }} onClose={() => setMeasures(false)} />
        )}
        <div className="flex items-center gap-2">
          <div ref={sets} className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none]" role="group" aria-label="What to put in order">
            {objective !== null ? (
              // Pressed again it lets go, as the objective's chip at the map's foot does.
              <button type="button" aria-pressed aria-label={`${objective}. Order ${scope} instead`} className={cn(inkChip(true), 'min-w-0 gap-1')} onClick={() => onSet('exam')} data-testid="knowledge-graph-set-objective">
                <span className="truncate">{objective}</span>
                <X className="h-4 w-4 shrink-0" aria-hidden />
              </button>
            ) : (
              <>
                <button type="button" aria-pressed={set === 'exam'} className={cn(inkChip(set === 'exam'), hasPlan ? 'shrink-0 whitespace-nowrap' : 'min-w-0')} onClick={() => onSet('exam')} data-testid="knowledge-graph-set-exam">
                  <span className="truncate">{scope}</span>
                </button>
                {hasPlan && (
                  <button type="button" aria-pressed={set === 'plan'} className={cn(inkChip(set === 'plan'), 'shrink-0 whitespace-nowrap')} onClick={() => onSet('plan')} data-testid="knowledge-graph-set-plan">
                    Today&rsquo;s plan
                  </button>
                )}
              </>
            )}
          </div>
          <button
            ref={measureButton}
            type="button"
            aria-haspopup="menu"
            aria-expanded={measures}
            aria-label={`${ORDER_ABOUT[metric].label}. Change what goes first`}
            onClick={() => setMeasures(v => !v)}
            className="inline-flex h-10 min-w-0 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[14px] font-semibold text-foreground hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            data-testid="knowledge-graph-measure"
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden />
            <span className="truncate">{ORDER_ABOUT[metric].label}</span>
            <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', measures && 'rotate-180')} aria-hidden />
          </button>
        </div>
        <span className={cn('absolute inset-x-0 -bottom-px block h-[3px] overflow-hidden bg-foreground/10', !busy && 'invisible')} aria-hidden>
          <span className="block h-full origin-left bg-foreground" style={{ transform: `scaleX(${reveal.progress})` }} />
        </span>
      </div>
      <div ref={body} className={cn('flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain', full && 'lg:mx-auto lg:w-full lg:max-w-2xl')} data-sheet-scroll data-testid="knowledge-graph-analysis-body">
        {missing.length > 0 && (
          <p className="mx-[18px] mt-3 flex items-center justify-between gap-3 rounded-2xl border border-dashed border-border px-3.5 py-2.5 text-[14px] leading-snug" data-testid="knowledge-graph-missing">
            <span className="min-w-0">
              {adding
                ? `Added ${count(missing.length)} these build on.`
                : `These build on ${count(missing.length)} you have not learned: ${nameList(missing.map(i => nodeName(graph.paths[i])))}.`}
            </span>
            <button
              type="button"
              onClick={() => onAdding(!adding)}
              className="shrink-0 whitespace-nowrap rounded-full font-semibold underline decoration-1 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              data-testid="knowledge-graph-add-missing"
            >
              {adding ? 'Remove them' : 'Add them'}
            </button>
          </p>
        )}
        {order.length === 0 ? (
          <p className="px-[18px] py-4 text-[15px] text-muted-foreground">You have learned every concept here.</p>
        ) : (
          <ol data-testid="knowledge-graph-ranking">
            {rows.map((i, n) => (
              <li key={i} className="kg-row-in">
                <button
                  type="button"
                  aria-current={reading === i ? 'true' : undefined}
                  className={cn(ROW, 'items-start px-[18px] py-3', reading === i && 'bg-foreground/[0.08]')}
                  onClick={() => { if (reading !== null) read(n); else { lower(); onPick(i) } }}
                  data-result
                >
                  <span className="mt-0.5 w-6 shrink-0 text-right text-[14px] tabular-nums text-muted-foreground">{n + 1}</span>
                  <span className="mt-1"><NodeMark node={i} levels={levels} today={today} /></span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="min-w-0 font-semibold leading-snug" data-testid="knowledge-graph-row-name">{nodeName(graph.paths[i])}</span>
                      {n === 0 && <span className={ORDER_TAG}>Next</span>}
                      {reading === i && <span className={cn(ORDER_TAG, 'bg-pick text-pick-foreground border-pick')}>Reading</span>}
                      {added.has(i) && <span className={ORDER_TAG}>Added</span>}
                    </span>
                    <span className="text-[13px] leading-snug text-muted-foreground" data-testid="knowledge-graph-row-reason">{reasonOf(i)}</span>
                  </span>
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                </button>
              </li>
            ))}
            {!busy && order.length > shown && (
              <li>
                <button type="button" className={cn(ROW, 'justify-center px-[18px] font-semibold')} onClick={() => setShown(v => v + ORDER_PAGE)} data-testid="knowledge-graph-order-more">
                  Show {Math.min(ORDER_PAGE, order.length - shown)} more
                </button>
              </li>
            )}
          </ol>
        )}
        {/* While the order is worked out, what it is doing, under the rows that have arrived. */}
        <p role="status" className={cn('flex items-center gap-2 px-[18px] text-[14px] text-muted-foreground', busy && 'py-3.5')}>
          {busy && (
            <>
              <span className="kg-working-dots" aria-hidden><span /><span /><span /></span>
              <span key={reveal.step} className="kg-working-line truncate" data-testid="knowledge-graph-working">{working}</span>
            </>
          )}
        </p>
      </div>
      {first && (
        <div className={cn('shrink-0 border-t border-border px-[18px] pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3', full && 'lg:mx-auto lg:w-full lg:max-w-2xl')}>
          <button
            type="button"
            onClick={() => read(0)}
            className="h-[52px] w-full truncate rounded-full bg-pick px-5 text-base font-semibold text-pick-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            data-testid="knowledge-graph-order-read"
          >
            Read {first}
          </button>
        </div>
      )}
    </section>
  )
}

/** The info button's popup, in the maintainer's own words and order (2027-01-02): what a line on the
 *  map is, the three scores read off the lines, then what you have learned. The first three concepts
 *  are its example. All three scores are shown for every pathway (`scoreFacts`): one the pathway
 *  counts has a filled icon, one it doesn't is grey and says so. */
function OrderAbout({ picks, facts, onClose }: {
  picks: readonly { name: string; why: string }[]
  facts: readonly ScoreFact[]
  onClose: () => void
}) {
  return (
    <Popup onClose={onClose} labelledBy="knowledge-graph-order-about-title">
      <div className="flex items-start gap-3" data-testid="knowledge-graph-order-about">
        <PopupTitle id="knowledge-graph-order-about-title" className="min-w-0 flex-1">Learning order</PopupTitle>
        <button type="button" onClick={onClose} aria-label="Close" data-sound="click" className={cn(INFO_CLOSE, '-mt-2')}>
          <X className="h-5 w-5" />
        </button>
      </div>
      <p className="text-[15px] leading-relaxed">
        In the knowledge graph, concepts are connected by a line if one is referenced in the other. That basic information is used to determine which concepts are the most important.
      </p>
      <LinkExample icons={FACT_ICON} />
      <p className="text-[15px] leading-relaxed">The links between concepts can be used to calculate 3 scores.</p>
      {picks.length > 0 && (
        <div className="overflow-hidden rounded-[18px] border border-border">
          <table className="w-full table-fixed text-[15px]" aria-label="Scores" data-testid="knowledge-graph-order-scores">
            <colgroup><col />{picks.map(p => <col key={p.name} className="w-[20%]" />)}</colgroup>
            <thead>
              <tr>
                <td />
                {picks.map((p, n) => (
                  <th key={p.name} scope="col" className="px-0.5 pb-1 pt-3 align-top text-[12px] font-semibold leading-tight [overflow-wrap:anywhere]">
                    <span className="mb-1 flex justify-center" aria-hidden><PickNumber n={n + 1} /></span>
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            {facts.map(f => {
              const FactIcon = FACT_ICON[f.kind]
              const own = f.kind === 'pathway'
              return (
                <tbody
                  key={f.kind}
                  data-used={f.used}
                  className={cn('border-t border-border', own && 'bg-pick text-pick-foreground', !f.used && 'text-muted-foreground')}
                >
                  <tr className={cn(f.used && 'font-semibold')}>
                    <th scope="row" className="pb-1 pl-3 pt-3 text-left font-[inherit]">
                      <span className="flex items-center gap-1.5">
                        {FactIcon && (
                          <span className={cn('flex h-6 w-6 shrink-0 items-center justify-center rounded-md', f.used ? 'bg-pick text-pick-foreground' : 'border border-border')}>
                            <FactIcon className="h-4 w-4" aria-hidden />
                          </span>
                        )}
                        <span className="min-w-0 leading-tight">{f.label}</span>
                      </span>
                    </th>
                    {f.values.map((v, n) => <td key={n} className="pb-1 pt-3 text-center tabular-nums">{v}</td>)}
                  </tr>
                  <tr>
                    <td colSpan={f.values.length + 1} className={cn('pb-3 pr-3.5 text-[13px] leading-relaxed', own ? 'pl-3' : 'pl-[42px]')}>
                      {!f.used && <span className="font-semibold">Not used in {facts[facts.length - 1].label}. </span>}
                      {f.what}
                    </td>
                  </tr>
                </tbody>
              )
            })}
          </table>
        </div>
      )}
      <p className="text-[15px] leading-relaxed">
        Then we look at which concepts you’ve already learned to figure out which page you should read next. If you haven’t learned either of two linked concepts, you read the one that’s earlier in the syllabus first.
      </p>
      {picks.length > 0 && (
        <Group>
          {picks.map((p, n) => (
            <GroupRow key={p.name} marker={<PickNumber n={n + 1} />} label={<span className="font-semibold">{p.name}</span>} detail={p.why} />
          ))}
        </Group>
      )}
    </Popup>
  )
}

/** A concept's place in the order, as the popup's list and its table both mark it. */
function PickNumber({ n }: { n: number }) {
  return <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground text-[13px] font-bold tabular-nums">{n}</span>
}

const ORDER_TAG = 'rounded-full border border-foreground px-1.5 text-[11px] font-bold leading-[1.45]'

/** What goes first when several concepts are ready: a drop-down of the three measures, each with what it does. */
function MeasureMenu({ anchor, metric, onPick, onClose }: {
  anchor: RefObject<HTMLButtonElement | null>
  metric: OrderMetric
  onPick: (m: OrderMetric) => void
  onClose: () => void
}) {
  return (
    <AnchoredMenu anchor={anchor} label="When several concepts are ready, which goes first" width={320} onClose={onClose} testId="knowledge-graph-measures">
      {ORDER_METRICS.map(m => {
        const MIcon = ORDER_ICON[m]
        return (
          <button
            key={m}
            type="button"
            role="menuitemradio"
            aria-checked={metric === m}
            className={cn(ROW, 'items-start py-3')}
            onClick={() => onPick(m)}
            data-testid={`knowledge-graph-metric-${m}`}
          >
            <MIcon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="font-semibold">{ORDER_ABOUT[m].label}</span>
              <span className="text-[13px] leading-snug text-muted-foreground">{ORDER_ABOUT[m].what}</span>
            </span>
            <Check className={cn('mt-0.5 h-4 w-4 shrink-0', metric !== m && 'invisible')} strokeWidth={3} aria-hidden />
          </button>
        )
      })}
    </AnchoredMenu>
  )
}

/** A menu hung off a button in the card. It is drawn on the body, fixed to the screen and placed
 *  by `placeMenu`, so neither the card nor the screen's edge can cut it off: it opens above its
 *  button where there is no room below, and scrolls where it is taller than the room it has. */
function AnchoredMenu({ anchor, label, width: widest, onClose, testId, children }: {
  anchor: RefObject<HTMLButtonElement | null>
  label: string
  width: number
  onClose: () => void
  testId: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [place, setPlace] = useState<(MenuPlacement & { width: number }) | null>(null)
  useLayoutEffect(() => {
    const measure = () => {
      const button = anchor.current
      if (!button) return
      const viewport = { width: document.documentElement.clientWidth, height: window.innerHeight }
      const width = Math.min(widest, viewport.width - 16)
      setPlace({ ...placeMenu(button.getBoundingClientRect(), viewport, { width, maxHeight: 420 }), width })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [anchor, widest])
  useEffect(() => {
    const away = (e: PointerEvent) => {
      const at = e.target as Node
      if (!ref.current?.contains(at) && !anchor.current?.contains(at)) onClose()
    }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { onClose(); anchor.current?.focus() } }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc) }
  }, [anchor, onClose])
  if (!place) return null
  return createPortal(
    <div
      ref={ref}
      role="menu"
      aria-label={label}
      style={{ position: 'fixed', left: place.left, top: place.top ?? undefined, bottom: place.bottom ?? undefined, width: place.width, maxHeight: place.maxHeight }}
      className="z-[70] overflow-y-auto overscroll-contain rounded-2xl border-[1.5px] border-foreground bg-ground"
      data-overlay-sound="menu"
      data-testid={testId}
    >
      {children}
    </div>,
    document.body,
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

/** A picked concept's links, by which page refers to which. */
const LINK_PARTS: { way: LinkWay; label: string; Icon: LucideIcon }[] = [
  { way: 'out', label: 'Refers to', Icon: ArrowRight },
  { way: 'in', label: 'Referred to by', Icon: ArrowLeft },
  { way: 'both', label: 'Refer to each other', Icon: ArrowLeftRight },
]

/** The picked node, as one card at the foot of the map: its name, level and links, Read and Practice.
 *  Its links unfold into a list, and a row picked moves the map to that concept, so the reader can
 *  walk from concept to concept; the back arrow returns to the one before. */
function NodeCard({
  node, adj, shown, levels, today, previous, walk, onStep, linksOpen, onToggleLinks, onPick, onBack, onRead, onOpenQuestion, onClose,
}: {
  node: number
  adj: readonly (readonly number[])[]
  /** The nodes on the map: the links counted are the ones it draws. */
  shown: ReadonlySet<number>
  levels: readonly MasteryState[]
  today: ReadonlySet<number>
  /** The concept the reader came from, for the back arrow. */
  previous: number | null
  /** The concepts the arrows step through, and where this one is among them. */
  walk: { list: readonly number[]; at: number; label: string } | null
  onStep: (node: number) => void
  linksOpen: boolean
  onToggleLinks: () => void
  onPick: (node: number) => void
  onBack: () => void
  /** The node is in the learning order: Read opens the reader on the order, at it. */
  onRead?: () => void
  /** A question opens in a popup over the map. */
  onOpenQuestion: (id: string, title: string) => void
  onClose: () => void
}) {
  const path = graph.paths[node]
  const name = nodeTitle(graph, node)
  const kind = nodeKind(path)
  const concept = kind === 'concept'
  const practiceOn = useConceptPractice(concept ? name : null)
  const linked = useMemo(
    () => adj[node]
      .filter(j => shown.has(j) && nodeKind(graph.paths[j]) === 'concept')
      .sort((a, b) => nodeTitle(graph, a).localeCompare(nodeTitle(graph, b))),
    [adj, node, shown],
  )
  // The list in three parts, by which page refers to which: what the arrows on the map show.
  const ways = useMemo(() => linkWays(graph, node), [node])
  const parts = LINK_PARTS.map(p => ({ ...p, rows: linked.filter(j => ways.get(j) === p.way) })).filter(p => p.rows.length > 0)
  const known = linked.filter(j => isLearned(levels[j])).length
  const list = useRef<HTMLDivElement>(null)
  // A new concept's links start at the top of the list.
  useEffect(() => { list.current?.scrollTo({ top: 0 }) }, [node])
  const read = () => {
    if (concept && onRead) onRead()
    else if (concept) openConceptOverlay([name])
    else if (kind === 'question') onOpenQuestion(questionIdOf(path), name)
    else { const ref = pathToEntryRef(path); if (ref) openPagesOverlay([ref]) }
  }
  const open = linksOpen && linked.length > 0
  const before = walk && walk.at > 0 ? walk.list[walk.at - 1] : null
  const after = walk && walk.at < walk.list.length - 1 ? walk.list[walk.at + 1] : null
  const ARROW = 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent'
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
        <div
          ref={list}
          role="group"
          aria-label={`Linked to ${name}`}
          className="-mx-[18px] min-h-0 flex-1 overflow-y-auto overscroll-contain border-y border-border"
          style={{ maxHeight: '40dvh' }}
          data-testid="knowledge-graph-links-list"
        >
          {parts.map(({ way, label, Icon, rows }) => (
            <section key={way} aria-label={label} data-testid={`knowledge-graph-links-${way}`}>
              <h3 className="sticky top-0 z-10 flex items-center gap-2 bg-ground px-[18px] pb-1.5 pt-3 text-[13px] font-semibold">
                <Icon className="h-4 w-4 shrink-0" aria-hidden />
                {label}
              </h3>
              <ul>
                {rows.map(j => (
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
            </section>
          ))}
        </div>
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
          <PracticeButton to={conceptPracticeUrl(name, practiceOn?.exam)} concept={name} exam={practiceOn?.exam} size="foot" className="min-w-0 flex-1">Practice</PracticeButton>
        )}
      </div>
      {walk && (
        <div className="flex shrink-0 items-center gap-2.5" data-testid="knowledge-graph-walk">
          <button
            type="button"
            aria-label={before === null ? 'Previous' : `Previous: ${nodeTitle(graph, before)}`}
            disabled={before === null}
            onClick={() => before !== null && onStep(before)}
            className={ARROW}
            data-testid="knowledge-graph-prev"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <span className="min-w-0 flex-1 truncate text-center text-sm text-muted-foreground">
            {walk.label} <span className="tabular-nums">{'\u00b7'} {walk.at + 1} of {walk.list.length}</span>
          </span>
          <button
            type="button"
            aria-label={after === null ? 'Next' : `Next: ${nodeTitle(graph, after)}`}
            disabled={after === null}
            onClick={() => after !== null && onStep(after)}
            className={ARROW}
            data-testid="knowledge-graph-next"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      )}
    </div>
  )
}
