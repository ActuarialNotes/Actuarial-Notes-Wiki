import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { BookOpen, Calculator, ClipboardList, Scale, ChevronRight, Database, FileSpreadsheet, FileText, Library, PenLine, Plus, Search, Table2, Workflow as WorkflowIcon, X } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { ExamLogo } from '@/components/ExamLogo'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { INK_MENU_ADD, INK_MENU_DETAIL, INK_MENU_HEADING, INK_MENU_ICON, INK_MENU_SEARCH, INK_MENU_VALUE, inkMenuItem } from '@/components/ui/ink'
import { EntityLogo } from '@/components/cowork/EntityLogo'
import { COWORK_ENTITIES, COWORK_RESOURCES } from '@/data/coworkSources'
import { useCoworkLibrary } from '@/hooks/useCoworkLibrary'
import { searchSources, type SourceEntity, type SourceResource } from '@/lib/coworkSources'
import { AREAS, TOOLS, type PracticeArea, type ToolSpec } from '@/lib/tools'
import { CUSTOM_DATA, TEMPLATES, TEMPLATE_PREFIX, kindOfTool, documentStep, type NewStep } from '@/lib/workflow'
import { examAccentStyle } from '@/lib/examColors'
import { JUDGMENT, TASK } from '@/lib/workflowAsk'
import { rankMatch } from '@/lib/appSearch'
import { searchTools } from '@/lib/toolSearch'
import { cn } from '@/lib/utils'

/** What the search over the tools asks. */
export const WORK_OUT = 'What do you want to work out?'
/** Tools offered for what is here, before the search and the areas are the better way. */
const MOST_OFFERED = 6

const toolCount = (n: number) => `${n} ${n === 1 ? 'tool' : 'tools'}`

/** One exam's concepts, section by section — the concept pages the **+** offers. */
export interface ConceptShelf {
  exam: string
  name: string
  sections: { id: string; title: string; concepts: string[] }[]
}

type Page =
  | { id: 'root' }
  | { id: 'sources' }
  | { id: 'publisher'; entity: SourceEntity }
  | { id: 'data' }
  | { id: 'calc' }
  | { id: 'area'; area: PracticeArea }
  | { id: 'concepts' }
  | { id: 'exam'; shelf: ConceptShelf }
  | { id: 'workflows' }

/** A workflow the + offers as a sub-workflow: one in the reader's library. */
export interface LibraryEntry {
  id: string
  title: string
  steps: number
}

/**
 * **Add a step** — a popup of a few pages (docs/workflows.md): the first is a search over
 * every tool, by what it works out; the tools that can take something from the steps here;
 * then what kind of step to add — a source, data, a calculation or a concept — and each answer
 * opens the next page down, the way a phone's settings do, with a back arrow
 * at the top. A source is a document from Cowork's Sources: the reader's
 * library first, then every publisher's catalogue, or searched for by title.
 * Data is the Data Sources tools, the reader's own data, or a CSV they
 * upload; a calculation is one of the Actuarial Tools, by practice area; a
 * concept is a vault page, by exam and section, or searched for by name; a
 * workflow is one from the reader's library, or a template, as a single step.
 */
export function WorkflowAddMenu({
  shelves,
  allConcepts,
  onAdd,
  onAttach,
  onClose,
  usedTools,
  usedConcepts,
  usedSources,
  after,
  library,
  toolsOnly = false,
  canNest,
  onUploadCsv,
  canUse,
}: {
  /** Every exam's concepts by section; null while the notes are read. */
  shelves: readonly ConceptShelf[] | null
  /** Every concept page's name, for search. */
  allConcepts: readonly string[]
  onAdd: (step: NewStep) => void
  /** Put a concept page, or a document with no table, on a step. */
  onAttach: (key: 'concepts' | 'documents', ref: string) => void
  onClose: () => void
  /** How many of each tool the workflow holds already. */
  usedTools: ReadonlyMap<string, number>
  /** Concepts already in the workflow (lower-cased) — each goes on once. */
  usedConcepts: ReadonlySet<string>
  /** Source documents already in the workflow, by resource id — each goes on once. */
  usedSources: ReadonlySet<string>
  /** The step a new one is added after, and filled in from — named in the header. */
  after: string | null
  /** The reader's library, offered as sub-workflows (the open workflow left out). */
  library: readonly LibraryEntry[]
  /** A tool's page: data and calculations only, and nothing of Workflows or its documents. */
  toolsOnly?: boolean
  /** Whether a workflow may go in this one — not one that holds it already. */
  canNest: (ref: string) => boolean
  /** A CSV file chosen to upload: read, and added as a step. */
  onUploadCsv: (file: File) => void
  /** The tools a step here can fill something of, most inputs first. */
  canUse: readonly { tool: ToolSpec; inputs: number }[]
}) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [stack, setStack] = useState<Page[]>([{ id: 'root' }])
  const [query, setQuery] = useState('')
  const page = stack[stack.length - 1]
  const go = (p: Page) => {
    setQuery('')
    setStack(s => [...s, p])
  }
  const back = () => {
    setQuery('')
    setStack(s => (s.length > 1 ? s.slice(0, -1) : s))
  }

  const libraryIds = useCoworkLibrary(s => s.resourceIds)
  const libraryDocs = useMemo(() => COWORK_RESOURCES.filter(r => libraryIds.includes(r.id)), [libraryIds])
  const publishers = useMemo(() => new Map(COWORK_ENTITIES.map(e => [e.id, e] as const)), [])
  const sourceMatches = useMemo(() => (query.trim() ? searchSources(COWORK_ENTITIES, COWORK_RESOURCES, query).resources : []), [query])

  const dataTools = TOOLS.filter(t => kindOfTool(t) === 'data')
  const calcAreas = AREAS.filter(a => a.id !== 'data')

  const conceptMatches = useMemo(() => {
    const q = query.trim()
    if (!q) return []
    return allConcepts
      .map(name => ({ name, rank: rankMatch(name, q) }))
      .filter((m): m is { name: string; rank: number } => m.rank !== null)
      .sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name))
      .slice(0, 60)
      .map(m => m.name)
  }, [query, allConcepts])

  const toolRow = (t: ToolSpec, fills?: number) => (
    <Row
      key={t.id}
      title={t.name}
      subtitle={t.answers}
      onClick={() => onAdd({ kind: kindOfTool(t), ref: t.id })}
      count={usedTools.get(t.id)}
      note={fills ? `Fills ${fills} ${fills === 1 ? 'input' : 'inputs'}` : undefined}
      testId="workflow-add-tool"
      data={t.id}
    />
  )
  const conceptRow = (name: string) => {
    const added = usedConcepts.has(name.toLowerCase())
    return (
      <Row
        key={name}
        title={name}
        added={added}
        onClick={() => onAttach('concepts', name)}
        testId="workflow-add-concept"
        data={name}
      />
    )
  }

  const takeSource = (r: SourceResource) => {
    const step = documentStep(r)
    if (step) onAdd(step)
    else onAttach('documents', r.id)
  }
  const sourceRow = (r: SourceResource, withPublisher = true) => (
    <Row
      key={r.id}
      title={r.title}
      subtitle={[withPublisher ? publishers.get(r.entityId)?.short : null, r.table ? 'Table' : null, r.sample ? 'Sample' : null].filter(Boolean).join(' · ') || undefined}
      icon={r.table ? Table2 : FileText}
      added={usedSources.has(r.id)}
      onClick={() => takeSource(r)}
      testId="workflow-add-source"
      data={r.id}
    />
  )

  let title = 'Add a step'
  let body: ReactNode = null
  switch (page.id) {
    case 'root':
      body = query.trim() ? <ToolHits query={query} row={toolRow} /> : (
        <>
          {canUse.length > 0 && (
            <>
              <h3 className={INK_MENU_HEADING}>Can use what’s here</h3>
              {canUse.slice(0, MOST_OFFERED).map(o => toolRow(o.tool, o.inputs))}
              <h3 className={INK_MENU_HEADING}>Other steps</h3>
            </>
          )}
          {!toolsOnly && <NavRow icon={Library} title="Source" subtitle="A document from Data Sources, and the tables it publishes" onClick={() => go({ id: 'sources' })} testId="workflow-add-sources" />}
          <NavRow icon={Database} title="Data" subtitle="Published tables, or your own" onClick={() => go({ id: 'data' })} testId="workflow-add-data" />
          <NavRow icon={Calculator} title="Calculation" subtitle={`${TOOLS.length - dataTools.length} tools in ${calcAreas.length} areas`} onClick={() => go({ id: 'calc' })} testId="workflow-add-calc" />
          {!toolsOnly && <Row icon={ClipboardList} title="Task" subtitle="Something for you, Claude or ChatGPT to do" onClick={() => onAdd({ kind: 'task', ref: TASK })} testId="workflow-add-task" />}
          {!toolsOnly && <Row icon={Scale} title="Judgment" subtitle="A choice you make and approve" onClick={() => onAdd({ kind: 'judgment', ref: JUDGMENT })} testId="workflow-add-judgment" />}
          {!toolsOnly && <NavRow icon={BookOpen} title="Concept" subtitle="The method or idea a step rests on" onClick={() => go({ id: 'concepts' })} testId="workflow-add-concepts" />}
          {!toolsOnly && <NavRow icon={WorkflowIcon} title="Workflow" subtitle="One from your library, or a template, as one step" onClick={() => go({ id: 'workflows' })} testId="workflow-add-workflows" />}
        </>
      )
      break
    case 'sources':
      title = 'Source'
      body = query.trim()
        ? sourceMatches.length
          ? sourceMatches.map(r => sourceRow(r))
          : <p className="px-4 py-3 text-[15px]">No resources match “{query.trim()}”.</p>
        : (
            <>
              {libraryDocs.length > 0 && (
                <>
                  <h3 className={INK_MENU_HEADING}>Your library</h3>
                  {libraryDocs.map(r => sourceRow(r))}
                </>
              )}
              <h3 className={INK_MENU_HEADING}>Publishers</h3>
              {COWORK_ENTITIES.map(e => (
                <NavRow
                  key={e.id}
                  lead={<EntityLogo entity={e} size="sm" />}
                  title={e.name}
                  subtitle={`${COWORK_RESOURCES.filter(r => r.entityId === e.id).length} resources`}
                  onClick={() => go({ id: 'publisher', entity: e })}
                  testId="workflow-add-publisher"
                />
              ))}
            </>
          )
      break
    case 'publisher':
      title = page.entity.short
      body = COWORK_RESOURCES.filter(r => r.entityId === page.entity.id).map(r => sourceRow(r, false))
      break
    case 'data':
      title = 'Data'
      body = (
        <>
          {dataTools.map(t => toolRow(t))}
          <Row
            title="Upload a CSV"
            subtitle="A table of your own, mapped onto the steps that use it"
            icon={FileSpreadsheet}
            onClick={() => fileRef.current?.click()}
            testId="workflow-add-csv"
          />
          <input
            ref={fileRef}
            type="file"
            accept=".csv,.tsv,.txt,text/csv,text/plain"
            className="hidden"
            onChange={e => {
              const file = e.target.files?.[0]
              e.target.value = ''
              if (file) onUploadCsv(file)
            }}
            data-testid="workflow-csv-input"
          />
          <Row
            title="Your own data"
            subtitle="Describe it, or paste the figures in"
            icon={PenLine}
            onClick={() => onAdd({ kind: 'data', ref: CUSTOM_DATA, label: 'Your data' })}
            testId="workflow-add-custom"
          />
        </>
      )
      break
    case 'workflows':
      title = 'Workflow'
      body = (
        <>
          <h3 className={INK_MENU_HEADING}>Your library</h3>
          {library.length ? library.map(w => (
            <Row
              key={w.id}
              title={w.title}
              subtitle={canNest(w.id) ? `${w.steps} ${w.steps === 1 ? 'step' : 'steps'}` : 'Holds this workflow already'}
              icon={WorkflowIcon}
              blocked={!canNest(w.id)}
              onClick={() => onAdd({ kind: 'workflow', ref: w.id, label: w.title })}
              testId="workflow-add-library"
              data={w.id}
            />
          )) : (
            <p className="px-4 py-3 text-[15px]">Save a workflow to your library to use it here.</p>
          )}
          <h3 className={INK_MENU_HEADING}>Templates</h3>
          {TEMPLATES.map(t => (
            <Row
              key={t.id}
              title={t.title}
              subtitle={`${t.steps.length} steps`}
              icon={WorkflowIcon}
              onClick={() => onAdd({ kind: 'workflow', ref: TEMPLATE_PREFIX + t.id, label: t.title })}
              testId="workflow-add-template"
              data={t.id}
            />
          ))}
        </>
      )
      break
    case 'calc':
      title = 'Calculation'
      body = calcAreas.map(a => (
        <NavRow
          key={a.id}
          title={a.label}
          subtitle={toolCount(TOOLS.filter(t => t.area === a.id).length)}
          onClick={() => go({ id: 'area', area: a.id })}
          testId="workflow-add-area"
        />
      ))
      break
    case 'area':
      title = AREAS.find(a => a.id === page.area)?.label ?? 'Calculation'
      body = TOOLS.filter(t => t.area === page.area).map(t => toolRow(t))
      break
    case 'concepts':
      title = 'Concept'
      body = query.trim()
        ? conceptMatches.length
          ? conceptMatches.map(conceptRow)
          : <p className="px-4 py-3 text-[15px]">No concept pages match “{query.trim()}”.</p>
        : shelves
          ? shelves.map(shelf => (
              <NavRow
                key={shelf.name}
                lead={<span style={examAccentStyle(shelf.exam)}><ExamLogo examKey={shelf.exam} size="sm" /></span>}
                title={shelf.name}
                subtitle={`${new Set(shelf.sections.flatMap(s => s.concepts)).size} concepts`}
                onClick={() => go({ id: 'exam', shelf })}
                testId="workflow-add-exam"
              />
            ))
          : <p className="px-4 py-3 text-[15px]" role="status">Reading the notes…</p>
      break
    case 'exam':
      title = page.shelf.name
      body = query.trim()
        ? conceptMatches.map(conceptRow)
        : page.shelf.sections.map(section => (
            <section key={section.id} aria-label={section.title} className="divide-y divide-border">
              <h3 className={cn(INK_MENU_HEADING, 'bg-ground')}>
                {section.title}
              </h3>
              {section.concepts.map(conceptRow)}
            </section>
          ))
      break
  }

  const searching = page.id === 'root' || page.id === 'concepts' || page.id === 'exam' || page.id === 'sources'
  const searchLabel = page.id === 'root' ? WORK_OUT : page.id === 'sources' ? 'Search resources' : 'Search concept pages'

  return (
    <Here.Provider value={toolsOnly ? 'On this page' : 'In this workflow'}>
    <Popup onClose={onClose} label={title} back={stack.length > 1 ? { label: 'Back', onBack: back } : undefined}>
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <PopupTitle className="truncate">{title}</PopupTitle>
          {after && page.id === 'root' && <p className="truncate text-[15px]">After {after}</p>}
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 -mt-1.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      {searching && (
        <label className={INK_MENU_SEARCH}>
          <Search className="h-4 w-4 shrink-0" aria-hidden />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={searchLabel}
            aria-label={searchLabel}
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-foreground/60"
            data-testid="workflow-add-search"
          />
        </label>
      )}
      {/* Keyed by the page, so each one slides in. */}
      <div key={stack.length} role="menu" aria-label={title} data-testid="workflow-add-menu" className="paper-drop -mx-3 divide-y divide-border">
        {body}
      </div>
    </Popup>
    </Here.Provider>
  )
}

/** The tools a few words find, by name, short name or what they work out. */
export function ToolHits({ query, row }: { query: string; row: (t: ToolSpec) => ReactNode }) {
  const hits = searchTools(query)
  return hits.length ? <>{hits.map(row)}</> : <p className="px-4 py-3 text-[15px]">No tools match “{query.trim()}”.</p>
}

/** What a row already added is said to be in: a tool's page isn't called a workflow. */
const Here = createContext('In this workflow')

function NavRow({
  icon: Icon,
  lead,
  title,
  subtitle,
  onClick,
  testId,
}: {
  icon?: typeof Database
  lead?: ReactNode
  title: string
  subtitle?: string
  onClick: () => void
  testId?: string
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      data-testid={testId}
      className={inkMenuItem()}
    >
      {lead ?? (Icon && (
        <span className={INK_MENU_ICON}>
          <Icon aria-hidden />
        </span>
      ))}
      <span className="min-w-0 flex-1">
        <span className="block truncate">{title}</span>
        {subtitle && <span className={cn(INK_MENU_DETAIL, 'truncate')}>{subtitle}</span>}
      </span>
      <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
    </button>
  )
}

export function Row({
  title,
  subtitle,
  icon: Icon,
  onClick,
  added = false,
  blocked = false,
  count,
  note,
  testId,
  data,
}: {
  title: string
  subtitle?: string
  icon?: typeof Database
  onClick: () => void
  /** In this workflow already, and only allowed once. */
  added?: boolean
  /** Can't go in this workflow; the subtitle says why. */
  blocked?: boolean
  /** In this workflow already this many times — a tool may be used more than once. */
  count?: number
  /** What adding it does, at the row's end. */
  note?: string
  testId?: string
  data?: string
}) {
  const here = useContext(Here)
  return (
    <button
      type="button"
      role="menuitem"
      disabled={added || blocked}
      aria-disabled={added || blocked}
      onClick={onClick}
      data-testid={testId}
      data-ref={data}
      // Added is marked by its checkmark rather than dimmed; blocked is dimmed, its subtitle says why.
      className={inkMenuItem(false, added ? 'disabled:opacity-100' : undefined)}
    >
      {Icon && (
        <span className={INK_MENU_ICON}>
          <Icon aria-hidden />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate">{title}</span>
        {subtitle && <span className={cn(INK_MENU_DETAIL, 'line-clamp-2')}>{subtitle}</span>}
      </span>
      {added ? (
        <CheckMark className="h-5 w-5 text-foreground" label={here} />
      ) : blocked ? null : (
        <span className="flex shrink-0 items-center gap-2">
          {note && <span className={INK_MENU_VALUE}>{note}</span>}
          {!!count && <span className={INK_MENU_VALUE} title={`${here} already`}>×{count}</span>}
          <span className={INK_MENU_ADD} aria-hidden>
            <Plus />
          </span>
        </span>
      )}
    </button>
  )
}
