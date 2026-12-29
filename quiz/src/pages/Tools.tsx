// The Tools tab (`/tools`, docs/actuarial-tools.md): actuarial calculators
// that each do one thing, for people here and for AI agents through the MCP
// connector — the same engine either way (`lib/tools`).
//
//   /tools          the Tools screen: a tab for the exam in focus and one for
//                   every tool, grouped by practice area, a row per tool
//   /tools/:slug    one tool's page, a list of steps that opens as one
//                   (docs/workflows.md, "A tool's page"); `#input=…` opens a
//                   given run (a share link, an agent's app_url)
//
// The Data Sources tools (area `data`, the published tables) and the
// Assumptions Bank are not here: they are on the Data Sources page
// (`pages/DataSources`, `/data-sources`), which draws a table with this
// file's `ToolPage`. An old `/tools/<table>` or `/tools/assumptions` link is
// sent there with its run kept.

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ChevronLeft, X } from 'lucide-react'
import { AREAS, decodeRunInput, toolBySlug, toolPath, toolSlug, type PracticeArea, type ToolSpec } from '@/lib/tools'
import { searchTools } from '@/lib/toolSearch'
import { CATALOGUE_AREAS, CATALOGUE_TOOLS } from '@/lib/toolCatalogue'
import { resolveToolsTab } from '@/lib/apply'
import { highlightMatch } from '@/components/SearchHighlight'
import { ToolAreaPills, ToolsSearchBar, type Crumb } from '@/components/tools/ToolsSearchBar'
import { ApplyRow, Chevron } from '@/components/apply/ApplyParts'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { LevelSquare } from '@/components/LevelSquare'
import { GROUND, OUTLINE_ROW_RULE, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { backLabel, useBack, usePageLabel, type Back } from '@/hooks/useBack'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useFlipList } from '@/hooks/useFlipList'
import type { PinnedAnswer } from '@/components/tools/StepCard'
import { toolDraftKey } from '@/components/tools/useToolCard'
import { WorkflowEditor, type ToolPageMode } from '@/components/workflow/WorkflowEditor'
import { isCrumbPage } from '@/lib/toolTemplate'
import { draftFromStore, draftToStore, initialDraft } from '@/lib/toolDraft'
import { recordRecent } from '@/lib/toolRecent'
import { isAlone, keepSteps, keptSteps, pageTitle, savedTitle, startSteps } from '@/lib/toolSteps'
import { resolverFor, type Workflow } from '@/lib/workflow'
import { useWorkflows } from '@/hooks/useWorkflows'
import { useWorkflowsAccess } from '@/hooks/useWorkflowsAccess'
import { noteSticker } from '@/lib/stickerStore'
import { STICKERS_ENABLED } from '@/lib/featureFlags'
import { toolConcept, toolsForExam } from '@/lib/toolExam'
import type { MasteryState } from '@/lib/mastery'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { cn } from '@/lib/utils'
import { HeaderBack } from '@/components/nav/Places'
import { PlaceCover } from '@/components/nav/PlaceCover'
import { CoverSearch } from '@/components/nav/CoverSearch'
import { useIsMobile } from '@/hooks/useIsMobile'
import { ConceptPopup } from '@/components/wiki/ConceptPopup'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { usePageHead } from '@/hooks/usePageHead'
import { installWikiBundle } from '@/lib/wikiBundle'
import { TOOLS_HEAD, toolHead } from '@/lib/seo'
import ClipsPage from '@/pages/Clips'
import { useClips } from '@/stores/clips'

/**
 * Open a tool's method — its concept pages — in the concept popup. The wiki
 * bundle is fetched on the first tap rather than with the page: a calculator
 * shouldn't wait on megabytes of notes it may never be asked to show.
 */
async function openMethod(concepts: string[]) {
  const { default: bundle } = await import('virtual:wiki-content')
  installWikiBundle(bundle)
  const refs = concepts.filter(name => bundle.files[`Concepts/${name}.md`] !== undefined).map(name => ({ kind: 'concept' as const, name }))
  if (refs.length) useConceptPopup.getState().openAt(refs, 0, null, null, null, { walk: 'corpus' })
}

export default function Tools() {
  const { slug } = useParams()
  const location = useLocation()
  useEffect(() => () => useConceptPopup.getState().close(), [])
  // The Assumptions Bank and the published tables moved to Data Sources; an
  // old link (a share, an agent's app_url) lands there with its run.
  if (slug === 'assumptions') return <Navigate to={`/data-sources${location.search}`} replace />
  // The clipping tool's saved clips (docs/actuarial-tools.md §20).
  if (slug === 'clips') return <ClipsPage />
  const spec = slug ? toolBySlug(slug) : undefined
  if (spec && spec.area === 'data') return <Navigate to={`${toolPath(spec)}${location.search}${location.hash}`} replace />
  // One root, as every page has: the popup beside the page in a fragment
  // would be a second child of the app's content row.
  return (
    <div className="min-w-0">
      {slug ? <ToolPage slug={slug} /> : <Catalogue />}
      <ConceptPopup />
    </div>
  )
}

/**
 * The Tools screen (docs/redesign-spec.md §7c.2): a search row, a tab for the
 * exam in focus and one for every tool, and the tools grouped by practice
 * area, each row led by the reader's level on the tool's concept.
 */
function Catalogue() {
  usePageHead(TOOLS_HEAD)
  // The query, the area and the tab ride the URL, so Back from a tool returns
  // to the same list (docs/actuarial-tools.md §6.2). A change of any is the
  // same page, so it replaces rather than pushes.
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const areaParam = params.get('area')
  const area = CATALOGUE_AREAS.some(a => a.id === areaParam) ? (areaParam as PracticeArea) : null
  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    if (key === 'q' && !value) next.delete('area')
    setParams(next, { replace: true })
  }
  const results = useMemo(() => searchTools(query, area), [query, area])
  const searching = query.trim().length > 0
  const back = useBack({ to: '/apply', label: 'Apply' })
  const phone = useIsMobile(1023)
  const clipCount = useClips(st => st.clips.length)

  // The exam in focus, and the tools its syllabus covers (`lib/toolExam.ts`).
  const { active } = useExamInFocus()
  const examTools = useMemo(() => (active ? toolsForExam(CATALOGUE_TOOLS, active) : []), [active])
  const tab = resolveToolsTab(params.get('tab'), examTools.length)
  // An area on its own (a breadcrumb's "Ratemaking") is that area of every tool.
  const listed = area ? CATALOGUE_TOOLS.filter(t => t.area === area) : tab === 'exam' ? examTools : CATALOGUE_TOOLS
  const { levelOf } = useConceptLevels()
  // The tools that stay through a search, a tab or an area slide to their new places.
  const listRef = useFlipList<HTMLDivElement>(`${query}|${area ?? ''}|${tab}`)
  const row = (t: ToolSpec, q = '') => <ToolRow key={t.id} spec={t} query={q} level={levelOf(toolConcept(t) ?? '')} />

  return (
    <div className={cn(GROUND, 'min-h-dvh')}>
      {/* On a phone Tools opens on a cover (style guide §14.7): the top row, the title and the search in glass. */}
      {phone ? (
        <PlaceCover title="Tools" back={<HeaderBack back={back} restoreScroll testId="tools-back" />}>
          <CoverSearch
            value={query}
            onChange={q => setParam('q', q)}
            placeholder={`Search ${CATALOGUE_TOOLS.length} tools`}
            ariaLabel="Search tools"
          />
        </PlaceCover>
      ) : (
        <ToolsSearchBar
          kind="catalogue"
          query={query}
          area={area}
          onQuery={q => setParam('q', q)}
          onArea={a => setParam('area', a)}
          placeholder={`Search ${CATALOGUE_TOOLS.length} tools`}
        />
      )}
      <div ref={listRef} className="mx-auto max-w-xl px-5 pb-24 pt-2 sm:px-6">
        {phone && searching && <div className="pt-2"><ToolAreaPills query={query} area={area} onArea={a => setParam('area', a)} /></div>}
        <header className={cn('-ml-3 flex items-center gap-1', phone && 'hidden')}>
          <Link
            to={back.to}
            state={RESTORE_SCROLL}
            onClick={back.onLinkClick}
            aria-label={backLabel(back)}
            title={backLabel(back)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            data-testid="tools-back"
          >
            <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden />
          </Link>
          <h1 className="text-title font-bold">Tools</h1>
        </header>
        {/* One practice area, as a breadcrumb opens it: say so, with the way to every tool. */}
        {area && !searching && (
          <div className="flex flex-wrap gap-2 pt-3" data-testid="tool-area-filter">
            <button
              type="button"
              aria-pressed
              onClick={() => setParam('area', null)}
              aria-label={`${CATALOGUE_AREAS.find(a => a.id === area)?.label ?? area}, show every tool`}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-pick px-3.5 text-[15px] font-semibold text-pick-foreground"
            >
              {CATALOGUE_AREAS.find(a => a.id === area)?.label ?? area}
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
        )}

        {searching ? (
          <div className="pt-5">
            {results.length ? (
              <ToolList>{results.map(t => row(t, query))}</ToolList>
            ) : (
              <p className="text-base" data-testid="tool-no-results">No tools match “{query.trim()}”.</p>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-[22px] pt-5">
            {active && examTools.length > 0 && !area && (
              <div role="tablist" aria-label="Show" className="flex gap-2" data-testid="tool-tabs">
                <TabChip selected={tab === 'exam'} onSelect={() => setParam('tab', null)} label={active.examLabel} count={examTools.length} />
                <TabChip selected={tab === 'all'} onSelect={() => setParam('tab', 'all')} label="All" count={CATALOGUE_TOOLS.length} />
              </div>
            )}
            {CATALOGUE_AREAS.map(a => {
              const tools = listed.filter(t => t.area === a.id)
              if (!tools.length) return null
              return (
                <section key={a.id} aria-labelledby={`area-${a.id}`} data-testid="tool-area">
                  <h2 id={`area-${a.id}`} data-flip={`area:${a.id}`} className="pb-1.5 text-[15px] font-bold">{a.label}</h2>
                  <ToolList>{tools.map(t => row(t))}</ToolList>
                </section>
              )
            })}
            {/* The published tables and figures a calculator reads from are a page of their own. */}
            {/* …and what the reader clipped off any page, to use in a tool (§20). */}
            {!area && (
              <div className="surface-card corner-card flex flex-col divide-y divide-border rounded-[22px] px-4">
                <ApplyRow to="/data-sources" label="Data Sources" testId="data-sources-row" />
                <ApplyRow to="/tools/clips" label="Clips" value={clipCount ? String(clipCount) : undefined} testId="clips-row" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

/** One of the screen's two tabs: its name and how many tools it lists, solid when chosen. */
function TabChip({ selected, onSelect, label, count }: { selected: boolean; onSelect: () => void; label: string; count: number }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onSelect}
      className={cn(
        'inline-flex h-[38px] shrink-0 items-center gap-2 rounded-full border-[1.5px] border-foreground px-3.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground',
        selected ? 'bg-foreground text-ground' : 'text-foreground hover:bg-foreground/10',
      )}
    >
      {label}
      <span className="font-medium tabular-nums">{count}</span>
    </button>
  )
}

/** A practice area's tools as one outlined tile, a hairline between rows. */
function ToolList({ children }: { children: ReactNode }) {
  return <div className={cn(OUTLINE_TILE, 'flex flex-col px-4')}>{children}</div>
}

/**
 * One tool: the reader's level on its concept, its name and a chevron. A
 * search result also says the question the tool answers, where the match may be.
 */
function ToolRow({ spec, query = '', level }: { spec: ToolSpec; query?: string; level: MasteryState }) {
  const inPlan = useInTodaysPlan()
  return (
    <Link
      to={toolPath(spec)}
      className={cn(OUTLINE_ROW_RULE, 'flex min-h-[54px] items-center gap-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
      data-testid="tool-row"
      data-flip={`tool:${spec.id}`}
    >
      <LevelSquare state={level} size="sm" today={inPlan(toolConcept(spec))} className="h-4 w-4 rounded-[4px]" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[17px] font-medium">{highlightMatch(spec.name, query)}</span>
        {query && <span className="line-clamp-2 text-sm">{highlightMatch(spec.answers, query)}</span>}
      </span>
      <Chevron />
    </Link>
  )
}

/**
 * A breadcrumb step up to `to`: the browser's Back when that is the page the
 * reader just left, else a move up that replaces this page, so the page it
 * leads to never has this one behind it to come back to.
 */
function crumbTo(label: string, to: string, back: Back): Crumb {
  return back.fromTrail && isCrumbPage(back.to, to) ? { label, back } : { label, to }
}

/** Where a tab keeps a page's steps (sessionStorage: they last a reload, not the tab). */
const STEPS_STORE = 'actuarial_tool_steps:'

function readStore(store: 'sessionStorage' | 'localStorage', key: string): string | null {
  try {
    return window[store].getItem(key)
  } catch {
    return null
  }
}

function writeStore(store: 'sessionStorage' | 'localStorage', key: string, value: string | null) {
  try {
    if (value === null) window[store].removeItem(key)
    else window[store].setItem(key, value)
  } catch {
    // Storage blocked (a private window): the page works, it just won't remember.
  }
}

/**
 * One tool's page. Drawn here for a calculator (`/tools/<slug>`) and by the
 * Data Sources page for a published table (`/data-sources/<slug>`), whose way
 * back and breadcrumb lead to Data Sources instead.
 */
export function ToolPage({ slug }: { slug: string }) {
  const location = useLocation()
  const spec = toolBySlug(slug)
  if (!spec) return <Navigate to="/tools" replace />
  // Keyed by the run, so a pasted link starts the page afresh.
  return <ToolSteps key={`${slug}${location.search}${location.hash}`} spec={spec} />
}

/**
 * **A tool's page is a list of steps** (docs/workflows.md, "A tool's page"). It
 * opens as one step, drawn as the tool's own page. *Use in* adds the next tool
 * below, and the page is then the same numbered list a workflow is, kept for
 * this tab. An account with Workflows can save it to its library.
 */
function ToolSteps({ spec }: { spec: ToolSpec }) {
  const location = useLocation()
  const navigate = useNavigate()
  const table = spec.area === 'data'
  const run = `${location.search}${location.hash}`
  const stepsKey = `${STEPS_STORE}${spec.id}`
  const draftKey = toolDraftKey(spec)
  // The steps this tab kept, else the tool alone: on a run link's numbers, or
  // the ones this device remembers the reader left it on.
  const [workflow, setWorkflow] = useState<Workflow>(() =>
    keptSteps(readStore('sessionStorage', stepsKey), spec, run)
    ?? startSteps(spec, decodeRunInput(location.hash) ?? draftFromStore(spec, readStore('localStorage', draftKey)), Date.now()),
  )
  const latest = useRef(workflow)
  const update = useCallback((change: (wf: Workflow, now: number) => Workflow) => {
    // The clock only moves forward, so a removal's Undo can tell its own change from a later one.
    const next = change(latest.current, Math.max(Date.now(), latest.current.updatedAt + 1))
    if (next !== latest.current) {
      latest.current = next
      setWorkflow(next)
    }
    return next
  }, [])
  useEffect(() => {
    writeStore('sessionStorage', stepsKey, keepSteps({ run, workflow }))
    // The tool's own numbers are remembered on this device between visits (R7).
    const own = workflow.steps.find(s => s.ref === spec.id)
    if (own) writeStore('localStorage', draftKey, draftToStore(spec, { ...initialDraft(spec), ...(own.input ?? {}) }))
  }, [workflow, run, stepsKey, draftKey, spec])

  const hasWorkflows = useWorkflowsAccess()
  const adopt = useWorkflows(s => s.adopt)
  const resolve = useMemo(() => resolverFor([]), [])
  const alone = isAlone(workflow)
  const title = pageTitle(workflow, hasWorkflows)
  usePageHead(toolHead(spec.name, spec.answers, toolPath(spec)))
  usePageLabel(title)
  // A tool opened counts for its sticker (lib/stickerStore.ts).
  useEffect(() => { if (STICKERS_ENABLED) noteSticker('tools') }, [spec.id])
  const back = useBack(table ? { to: '/data-sources', label: 'Data Sources' } : { to: '/tools', label: 'Tools' })
  const [pinned, setPinned] = useState<PinnedAnswer | null>(null)
  const page = useMemo<ToolPageMode>(() => ({
    onRead: concept => void openMethod([concept]),
    onPinAnswer: setPinned,
    // The page's own tool remembers its answer for the list of recent tools.
    onAnswer: (step, text) => { if (step.ref === spec.id) recordRecent(toolSlug(spec), text) },
  }), [spec])
  const areaLabel = AREAS.find(a => a.id === spec.area)?.label ?? spec.area
  const crumbs: Crumb[] = [
    ...(table
      ? [crumbTo('Data Sources', '/data-sources', back)]
      : [crumbTo('Tools', '/tools', back), crumbTo(areaLabel, `/tools?area=${spec.area}`, back)]),
    { label: title },
  ]
  const save = () => {
    const id = adopt(workflow, savedTitle(workflow))
    writeStore('sessionStorage', stepsKey, null)
    navigate(`/workflows/${id}`, { replace: true })
  }
  return (
    <WorkflowEditor
      workflow={workflow}
      update={update}
      resolve={resolve}
      page={page}
      header={() => (
        <ToolsSearchBar
          kind="tool"
          title={title}
          back={back}
          crumbs={crumbs}
          pinned={
            alone ? (pinned ? <PinnedPill answer={pinned} /> : null)
              : hasWorkflows ? (
                <button
                  type="button"
                  onClick={save}
                  className="inline-flex h-9 shrink-0 items-center rounded-full border-[1.5px] border-foreground px-3.5 text-sm font-semibold hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  data-testid="tool-save-workflow"
                >
                  Save as a workflow
                </button>
              ) : null
          }
        />
      )}
    />
  )
}

/** The answer in the title strip, outlined as its card is, while the card is scrolled away. */
function PinnedPill({ answer }: { answer: PinnedAnswer }) {
  return (
    <span
      className="inline-flex shrink-0 items-baseline gap-1.5 rounded-full border-[1.5px] border-foreground px-3 py-1 text-sm"
      data-testid="tool-pinned-answer"
    >
      <span className="text-xs">{answer.symbol}</span>
      <span className="font-bold tabular-nums">{answer.value}</span>
    </span>
  )
}
