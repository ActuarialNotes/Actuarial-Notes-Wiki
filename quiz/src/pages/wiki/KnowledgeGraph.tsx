// The knowledge graph (docs/knowledge-graph.md): `/wiki/graph`, a row under
// Resources on Study Guides' home. Every concept page as the reader's level
// square, the links between them, and three views on one switch: what the
// reader has learned, the concepts of the exams picked (where it opens, on the
// exam in focus), and the whole vault. Resource pages join as an option.
//
// The panel beside the map (below it on a phone) says how much of each exam is
// learned and what to learn next, or, with a node selected, its level, the
// exams it is on and its neighbours, with Read and Practice. A node's name shows
// only while it is hovered or selected. View, exams, resources and the selected
// node ride the URL, so Back and a shared link land on the same map.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronRight, Maximize2, Minus, Plus, Search, X } from 'lucide-react'
import graph from 'virtual:concept-graph'
import { useBack, usePageLabel } from '@/hooks/useBack'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { openConceptOverlay, openPagesOverlay } from '@/hooks/useConceptPopup'
import { HeaderBack, PlaceTopRow, TOP_ROW_EDGES } from '@/components/nav/Places'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { SwitchMark } from '@/components/you/rows'
import { LevelSquare } from '@/components/LevelSquare'
import { PracticeButton } from '@/components/learn/PracticeButton'
import { KnowledgeGraphCanvas, type KnowledgeGraphHandle } from '@/components/learn/KnowledgeGraphCanvas'
import { inkChip } from '@/components/ui/ink'
import { searchBy } from '@/lib/appSearch'
import { conceptPracticeUrl } from '@/lib/practiceLaunch'
import { pathToEntryRef, requirementDisplayName } from '@/lib/wikiRoutes'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { MASTERY_LABEL } from '@/lib/masteryBadge'
import { levelSquaresSummary } from '@/lib/levelSquare'
import type { MasteryState } from '@/lib/mastery'
import {
  GRAPH_VIEWS,
  adjacency,
  edgesInView,
  isLearned,
  levelCounts,
  nextToLearn,
  nodeKind,
  nodeName,
  nodesInView,
  readExams,
  readView,
  type GraphView,
} from '@/lib/knowledgeGraph'
import { cn } from '@/lib/utils'

interface ExamChoice {
  key: string
  label: string
  nodes: Set<number>
}

const ROW = 'flex min-h-11 w-full items-center gap-3 border-b border-border px-4 py-2.5 text-left text-[15px] last:border-b-0 hover:bg-foreground/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring'
const ROUND_BUTTON = 'flex h-11 w-11 items-center justify-center bg-ground text-foreground hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring'

export default function KnowledgeGraph() {
  const [params, setParams] = useSearchParams()
  const back = useBack({ to: '/wiki', label: 'Study Guides' })
  usePageLabel('Knowledge graph')
  const { syllabi, exams: readerExams, activeKey } = useExamInFocus()
  const { levelOf } = useConceptLevels()
  const inPlan = useInTodaysPlan()
  const canvas = useRef<KnowledgeGraphHandle>(null)

  const view = readView(params.get('view'))
  const showResources = params.get('res') === '1'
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
      const choice = byKey.get(key) ?? { key, label: requirementDisplayName(s.examLabel), nodes: new Set<number>() }
      for (const topic of s.topics) for (const c of topic.concepts) {
        const i = indexByName.get(c.name.toLowerCase())
        if (i !== undefined) choice.nodes.add(i)
      }
      byKey.set(key, choice)
    }
    return [...byKey.values()].filter(c => c.nodes.size > 0)
  }, [syllabi, indexByName])
  const mine = useMemo(() => {
    const keys = readerExams.map(s => wikiExamIdToProgressKey(s.examId))
    return [...new Set(keys)].filter(k => examChoices.some(c => c.key === k))
  }, [readerExams, examChoices])

  // The exams picked: the URL's, else (By exam) the exam in focus, else the reader's first, else Exam P.
  const urlExams = readExams(params.get('exams')).filter(k => examChoices.some(c => c.key === k))
  const fallback = activeKey && examChoices.some(c => c.key === activeKey) ? activeKey : mine[0] ?? (examChoices.find(c => c.key === 'P') ?? examChoices[0])?.key
  const picked = params.has('exams') ? urlExams : view === 'exam' && fallback ? [fallback] : []
  const pickedSets = useMemo(
    () => picked.map(k => examChoices.find(c => c.key === k)!.nodes),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [picked.join(','), examChoices],
  )

  const levels = useMemo<MasteryState[]>(
    () => graph.paths.map(p => nodeKind(p) === 'concept' ? levelOf(nodeName(p)) : 'new'),
    [levelOf],
  )
  const today = useMemo(() => {
    const set = new Set<number>()
    graph.paths.forEach((p, i) => { if (nodeKind(p) === 'concept' && inPlan(nodeName(p))) set.add(i) })
    return set
  }, [inPlan])

  const { nodes, faded } = useMemo(
    () => nodesInView({ view, paths: graph.paths, adj, levels, picked: pickedSets, resources: showResources }),
    [view, adj, levels, pickedSets, showResources],
  )
  const { links, degree } = useMemo(() => edgesInView(graph.links, graph.paths.length, nodes), [nodes])

  const selected = useMemo(() => {
    if (!selectedPath) return null
    const i = graph.paths.indexOf(selectedPath)
    return i >= 0 && nodes.includes(i) ? i : null
  }, [selectedPath, nodes])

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

  const setView = (next: GraphView) => update(p => {
    p.set('view', next)
    // By exam always has an exam: keep the ones picked, else the exam in focus.
    if (next === 'exam' && picked.length === 0 && fallback) p.set('exams', fallback)
    else p.set('exams', picked.join(','))
  })
  const toggleExam = (key: string) => update(p => {
    let next = picked.includes(key) ? picked.filter(k => k !== key) : [...picked, key]
    if (view === 'exam' && next.length === 0) next = [key]
    p.set('exams', next.join(','))
  })

  const [allExams, setAllExams] = useState(false)
  const chips = examChoices
    .filter(c => allExams || mine.includes(c.key) || picked.includes(c.key))
    .sort((a, b) => Number(mine.includes(b.key)) - Number(mine.includes(a.key)))

  // ─── What the panel says ──────────────────────────────────────────────────
  const counts = levelCounts(nodes, levels, graph.paths)
  const conceptsShown = nodes.filter(i => nodeKind(graph.paths[i]) === 'concept').length
  const learnedShown = conceptsShown - counts.new
  const headline = view === 'learned'
    ? `${learnedShown} ${learnedShown === 1 ? 'concept' : 'concepts'} learned`
    : `${learnedShown} of ${conceptsShown} concepts learned`
  const next = useMemo(
    () => view === 'learned' ? [] : nextToLearn(nodes, graph.paths, adj, levels),
    [view, nodes, adj, levels],
  )
  const bars = (picked.length ? picked : mine).map(k => {
    const choice = examChoices.find(c => c.key === k)!
    const c = levelCounts([...choice.nodes], levels, graph.paths)
    const total = choice.nodes.size
    const pct = (n: number) => `${(n / total) * 100}%`
    return { key: k, label: choice.label, learned: total - c.new, total, w3: pct(c.level3), w2: pct(c.level2), w1: pct(c.level1 + c.forgotten) }
  })

  // ─── Find a concept ───────────────────────────────────────────────────────
  const [query, setQuery] = useState('')
  const matches = useMemo(
    () => query.trim().length < 2 ? [] : searchBy(nodes, query, i => [nodeName(graph.paths[i])], 6),
    [nodes, query],
  )
  const goTo = (i: number) => { select(i); setQuery(''); canvas.current?.centre(i) }

  // A node selected by an old link that this view no longer shows is dropped from the URL.
  useEffect(() => {
    if (selectedPath && selected === null) select(null)
  }, [selectedPath, selected, select])

  const graphLabel = `Knowledge graph. ${levelSquaresSummary(nodes.filter(i => nodeKind(graph.paths[i]) === 'concept').map(i => levels[i]), 0)}`

  return (
    <div className="flex min-h-[100dvh] flex-col bg-ground lg:h-[100dvh] lg:min-h-0" data-testid="knowledge-graph">
      <div className="px-4 pt-3 sm:px-6">
        <PlaceTopRow back={<HeaderBack back={back} testId="knowledge-graph-back" />} examKey={null} className={TOP_ROW_EDGES} desk>
          <span className="flex-1" />
        </PlaceTopRow>
        <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-3">
          <div className="min-w-0 flex-1">
            <h1 className="text-[22px] font-bold leading-tight">Knowledge graph</h1>
            <p className="mt-0.5 text-[15px] tabular-nums text-muted-foreground" data-testid="knowledge-graph-headline">{headline}</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && matches[0] !== undefined) goTo(matches[0])
                if (e.key === 'Escape') setQuery('')
              }}
              placeholder="Find a concept"
              aria-label="Find a concept"
              data-testid="knowledge-graph-find"
              className="h-11 w-full rounded-full border-[1.5px] border-foreground bg-ground pl-10 pr-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {matches.length > 0 && (
              <ul className="absolute inset-x-0 top-12 z-20 overflow-hidden rounded-2xl border-[1.5px] border-foreground bg-ground" data-overlay-sound="menu">
                {matches.map(i => (
                  <li key={i}>
                    <button type="button" className={ROW} onClick={() => goTo(i)} data-result>
                      <NodeMark node={i} levels={levels} today={today} />
                      <span className="min-w-0 flex-1 truncate">{nodeName(graph.paths[i])}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 pb-3">
          <SegmentedControl<GraphView>
            label="Show"
            value={view}
            onChange={setView}
            options={GRAPH_VIEWS.map(v => ({ value: v.id, label: v.label }))}
            pill
            fit
            size="sm"
          />
          <div className="order-last -mx-4 flex min-w-0 basis-full items-center gap-1.5 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:order-none lg:mx-0 lg:flex-1 lg:basis-auto lg:flex-wrap lg:overflow-visible lg:px-0" role="group" aria-label="Exams">
            {chips.map(c => (
              <button
                key={c.key}
                type="button"
                aria-pressed={picked.includes(c.key)}
                className={cn(inkChip(picked.includes(c.key)), 'shrink-0 whitespace-nowrap', !picked.includes(c.key) && 'border-[1.5px] border-foreground text-foreground')}
                onClick={() => toggleExam(c.key)}
                data-testid={`knowledge-graph-exam-${c.key}`}
              >
                {c.label}
              </button>
            ))}
            <button type="button" className="h-9 shrink-0 whitespace-nowrap px-2 text-sm font-semibold underline underline-offset-4" onClick={() => setAllExams(v => !v)}>
              {allExams ? 'Fewer exams' : 'All exams'}
            </button>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={showResources}
            onClick={() => update(p => { if (showResources) p.delete('res'); else p.set('res', '1') })}
            className="flex h-11 items-center gap-2.5 text-[15px] font-medium"
            data-testid="knowledge-graph-resources"
          >
            Resources
            <SwitchMark on={showResources} />
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col border-t-[1.5px] border-foreground lg:flex-row">
        <div className="relative h-[62vh] min-h-[380px] min-w-0 lg:h-auto lg:flex-1">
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
            onSelect={select}
            label={graphLabel}
          />
          {nodes.length === 0 && (
            <p className="absolute inset-0 grid place-items-center px-8 text-center text-[15px] text-muted-foreground">
              {view === 'learned' ? 'Nothing learned yet. A concept joins the map once you answer a question on it right.' : 'No concepts to show.'}
            </p>
          )}
          <ul className="pointer-events-none absolute bottom-3 left-3 flex max-w-[calc(100%-5.5rem)] flex-wrap gap-x-3.5 gap-y-1.5 rounded-2xl border-[1.5px] border-foreground bg-ground px-3 py-2 text-[13px]" aria-hidden>
            {(['level3', 'level2', 'level1', 'forgotten', 'new'] as MasteryState[])
              .filter(s => view !== 'learned' || s !== 'new')
              .map(s => (
                <li key={s} className="flex items-center gap-1.5">
                  <LevelSquare state={s} size="sm" decorative />
                  {MASTERY_LABEL[s]}
                  <span className="tabular-nums text-muted-foreground">{counts[s]}</span>
                </li>
              ))}
            {showResources && (
              <li className="flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded-full border-[1.5px] border-foreground" />
                Resource
              </li>
            )}
          </ul>
          <div className="absolute bottom-3 right-3 flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-foreground">
            <button type="button" aria-label="Zoom in" className={ROUND_BUTTON} onClick={() => canvas.current?.zoomIn()}><Plus className="h-5 w-5" /></button>
            <button type="button" aria-label="Zoom out" className={cn(ROUND_BUTTON, 'border-t border-border')} onClick={() => canvas.current?.zoomOut()}><Minus className="h-5 w-5" /></button>
            <button type="button" aria-label="Fit to screen" className={cn(ROUND_BUTTON, 'border-t border-border')} onClick={() => canvas.current?.fit()}><Maximize2 className="h-4 w-4" /></button>
          </div>
        </div>

        <aside className="w-full shrink-0 border-t-[1.5px] border-foreground p-5 lg:w-[340px] lg:overflow-y-auto lg:border-l-[1.5px] lg:border-t-0" data-testid="knowledge-graph-panel">
          {selected !== null
            ? <NodePanel node={selected} adj={adj} levels={levels} today={today} examChoices={examChoices} onPick={goTo} onClose={() => select(null)} />
            : (
              <div className="flex flex-col gap-6">
                <section className="flex flex-col gap-3">
                  <h2 className="text-[17px] font-bold">Learned so far</h2>
                  {bars.length === 0 && <p className="text-[15px] text-muted-foreground">Add an exam to see how much of it you know.</p>}
                  {bars.map(b => (
                    <div key={b.key} className="flex flex-col gap-1.5">
                      <div className="flex justify-between text-[15px]">
                        <span className="font-semibold">{b.label}</span>
                        <span className="tabular-nums">{b.learned} of {b.total}</span>
                      </div>
                      <div className="flex h-2.5 overflow-hidden rounded-full border-[1.5px] border-foreground" aria-hidden>
                        <span className="bg-foreground" style={{ width: b.w3 }} />
                        <span className="bg-level-2" style={{ width: b.w2 }} />
                        <span className="bg-level-1" style={{ width: b.w1 }} />
                      </div>
                    </div>
                  ))}
                </section>
                {view !== 'learned' && next.length > 0 && (
                  <section className="flex flex-col gap-2.5">
                    <h2 className="text-[17px] font-bold">Next to learn</h2>
                    <p className="text-[15px] text-muted-foreground">New concepts with the most links to ones you know.</p>
                    <ul className="overflow-hidden rounded-2xl border-[1.5px] border-foreground" data-testid="knowledge-graph-next">
                      {next.map(n => (
                        <li key={n.node}>
                          <button type="button" className={ROW} onClick={() => goTo(n.node)}>
                            <NodeMark node={n.node} levels={levels} today={today} />
                            <span className="min-w-0 flex-1">{nodeName(graph.paths[n.node])}</span>
                            <span className="shrink-0 text-[13px] tabular-nums text-muted-foreground">{n.known} known</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            )}
        </aside>
      </div>
    </div>
  )
}

/** A node as a small mark in a list: the level square, or a resource's circle. */
function NodeMark({ node, levels, today }: { node: number; levels: readonly MasteryState[]; today: ReadonlySet<number> }) {
  if (nodeKind(graph.paths[node]) === 'resource') {
    return <span aria-label="Resource" className="h-3.5 w-3.5 shrink-0 rounded-full border-[1.5px] border-foreground" />
  }
  return <LevelSquare state={levels[node]} size="sm" today={today.has(node)} />
}

function NodePanel({
  node, adj, levels, today, examChoices, onPick, onClose,
}: {
  node: number
  adj: readonly (readonly number[])[]
  levels: readonly MasteryState[]
  today: ReadonlySet<number>
  examChoices: readonly ExamChoice[]
  onPick: (node: number) => void
  onClose: () => void
}) {
  const path = graph.paths[node]
  const name = nodeName(path)
  const concept = nodeKind(path) === 'concept'
  const neighbours = [...adj[node]].sort((a, b) =>
    Number(nodeKind(graph.paths[a]) === 'resource') - Number(nodeKind(graph.paths[b]) === 'resource')
    || rank(levels[b]) - rank(levels[a])
    || adj[b].length - adj[a].length)
  const linkedConcepts = adj[node].filter(j => nodeKind(graph.paths[j]) === 'concept')
  const known = linkedConcepts.filter(j => isLearned(levels[j])).length
  const onExams = examChoices.filter(c => c.nodes.has(node)).map(c => c.label)
  const read = () => {
    if (concept) openConceptOverlay([name])
    else { const ref = pathToEntryRef(path); if (ref) openPagesOverlay([ref]) }
  }
  return (
    <div className="flex flex-col gap-4" data-testid="knowledge-graph-node">
      <div className="flex items-start gap-2">
        <h2 className="min-w-0 flex-1 text-[22px] font-bold leading-tight">{name}</h2>
        <button type="button" aria-label="Close" onClick={onClose} className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/[0.06]">
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px]">
        <NodeMark node={node} levels={levels} today={today} />
        <span className="font-semibold">
          {concept ? MASTERY_LABEL[levels[node]] : 'Resource'}
          {today.has(node) && ' · in today\u2019s plan'}
        </span>
      </div>
      {concept && (
        <p className="text-[15px]">{onExams.length > 0 ? `On ${onExams.join(', ')}` : 'On no exam\u2019s syllabus'}</p>
      )}
      <p className="text-[15px] text-muted-foreground">
        {linkedConcepts.length} linked {linkedConcepts.length === 1 ? 'concept' : 'concepts'}{linkedConcepts.length > 0 && `, ${known} learned`}
      </p>
      {neighbours.length > 0 && (
        <ul className="overflow-hidden rounded-2xl border-[1.5px] border-foreground">
          {neighbours.slice(0, 10).map(j => (
            <li key={j}>
              <button type="button" className={ROW} onClick={() => onPick(j)}>
                <NodeMark node={j} levels={levels} today={today} />
                <span className="min-w-0 flex-1">{nodeName(graph.paths[j])}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={read}
          className="h-12 rounded-full border-[1.5px] border-foreground text-base font-semibold hover:bg-foreground/[0.06]"
          data-testid="knowledge-graph-read"
        >
          Read
        </button>
        {concept && (
          <PracticeButton to={conceptPracticeUrl(name)} concept={name} size="foot">Practice</PracticeButton>
        )}
      </div>
    </div>
  )
}

const rank = (s: MasteryState) => ({ level3: 4, level2: 3, level1: 2, forgotten: 1, new: 0 })[s]
