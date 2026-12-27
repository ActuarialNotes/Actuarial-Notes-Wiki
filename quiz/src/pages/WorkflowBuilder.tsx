// Workflows (docs/workflows.md): documents from Data Sources, data,
// calculations and concepts as steps, each input saying which step it takes its
// value from, drawn as a board, run live on the Actuarial Tools engine — and handed to Claude
// as a brief for the Actuarial Notes connector. Concept Craft's board, with
// the physics taken out.
//
//   /workflows       the library — every workflow the reader has built, as a
//                    grid of cards, with New and the templates first
//                    (`components/workflow/WorkflowLibrary.tsx`)
//   /workflows/:id   one workflow's board; Back returns to where it was opened
//                    from — the library, or the workflow it is a step of

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, ChevronLeft, ClipboardCopy, Copy, Maximize, Plus, Trash2, Undo2, ZoomIn, ZoomOut } from 'lucide-react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { playSound } from '@/lib/soundEngine'
import { ClearButton, ControlGroup, MapButton } from '@/components/craft/CraftControls'
import { WorkflowAddMenu, type ConceptShelf } from '@/components/workflow/WorkflowAddMenu'
import { WorkflowBoard, type WorkflowBoardCommands } from '@/components/workflow/WorkflowBoard'
import { WorkflowClaudePanel } from '@/components/workflow/WorkflowClaudePanel'
import { WorkflowLogo } from '@/components/workflow/WorkflowLogo'
import { AttachedPanel, StepPanel, TablePanel, type PanelLayout } from '@/components/workflow/WorkflowPanels'
import { guessMapping, readCsvFile } from '@/lib/workflowCsv'
import { ConceptPopup } from '@/components/wiki/ConceptPopup'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { useIsMobile } from '@/hooks/useIsMobile'
import { usePageHead } from '@/hooks/usePageHead'
import { useSoundEffects } from '@/hooks/useSoundEffects'
import { SETTLE_MS, useSettledSound } from '@/hooks/useSettledSound'
import { TEMPLATE_PARAM, useWorkflowResolver, useWorkflows } from '@/hooks/useWorkflows'
import { backLabel, useBack, usePageLabel } from '@/hooks/useBack'
import { WorkflowLibrary } from '@/components/workflow/WorkflowLibrary'
import { subWorkflowChoices } from '@/lib/workflowLibrary'
import { useCoworkLibrary } from '@/hooks/useCoworkLibrary'
import { COWORK_ENTITIES, COWORK_RESOURCES } from '@/data/coworkSources'
import { entityById, resourceEntryRef, type SourceResource } from '@/lib/coworkSources'
import { craftTopics } from '@/lib/conceptCraft'
import { installWikiBundle } from '@/lib/wikiBundle'
import { examDisplayName } from '@/lib/wikiRoutes'
import {
  CSV_DATA,
  TEMPLATES,
  TEMPLATE_PREFIX,
  addStep,
  attach,
  canNest,
  carriedTile,
  detach,
  evaluateWorkflow,
  figureArrived,
  isDocument,
  linkTable,
  pipedValues,
  removeStep,
  runOrder,
  stepName,
  stepTable,
  stepTool,
  tableMap,
  updateStep,
  withResolvedLabels,
  type NewStep,
  type Workflow,
  type WorkflowStep, headline
} from '@/lib/workflow'
import { boardOf } from '@/lib/workflowBoard'
import { inputKey } from '@/lib/workflowSources'
import { cn } from '@/lib/utils'
import { INK_MENU, INK_MENU_ICON, inkMenuDanger, inkMenuItem } from '@/components/ui/ink'
import { isSyllabusPage } from '@/lib/wikiParser'

const HEAD = {
  title: 'Workflows | Actuarial Notes',
  description: 'Connect sources, data, calculations and concepts into an actuarial workflow, and run it in the app or in Claude.',
  noindex: true,
}

// ─── The notes ───────────────────────────────────────────────────────────────

interface Notes {
  shelves: ConceptShelf[]
  concepts: string[]
}

let notesRead: Notes | null = null

/**
 * The vault, read once a visit: the concept pages the **+** offers and the
 * popup shows. Fetched with the page rather than bundled into it — the board
 * and its calculators open at once, and the notes follow. Cowork's own
 * documents are registered with them (`lib/coworkContent.ts`), so a source
 * step opens in the same reader as it does in Sources.
 */
function useNotes(): Notes | null {
  const [notes, setNotes] = useState<Notes | null>(notesRead)
  useEffect(() => {
    if (notesRead) return
    let live = true
    void Promise.all([import('virtual:wiki-content'), import('@/lib/coworkContent')]).then(([{ default: bundle }]) => {
      installWikiBundle(bundle)
      const pages = new Map(bundle.index.filter(i => i.category === 'concept').map(i => [i.name.toLowerCase(), i.name] as const))
      const examPages = Object.fromEntries(Object.entries(bundle.files).filter(([path]) => isSyllabusPage(path) && path.endsWith('.md')))
      const shelves: ConceptShelf[] = []
      for (const topic of craftTopics(examPages, name => pages.get(name.toLowerCase()))) {
        const name = examDisplayName(topic.examPage).replace(/-\d+$/, '')
        const last = shelves[shelves.length - 1]
        const shelf = last && last.name === name ? last : { exam: topic.exam, name, sections: [] }
        if (shelf !== last) shelves.push(shelf)
        shelf.sections.push({ id: topic.id, title: topic.title, concepts: topic.concepts })
      }
      notesRead = { shelves, concepts: [...pages.values()].sort((a, b) => a.localeCompare(b)) }
      if (live) setNotes(notesRead)
    })
    return () => { live = false }
  }, [])
  return notes
}

// ─── The page ────────────────────────────────────────────────────────────────

/** What is open: a card of the board (a step, a concept page or a document), a table's columns into a calculation, or the brief. */
type Panel = { kind: 'card'; id: string } | { kind: 'table'; from: string; to: string } | { kind: 'claude' } | null

const documentTitle = (ref: string) => COWORK_RESOURCES.find(r => r.id === ref)?.title

export default function WorkflowBuilder() {
  usePageHead(HEAD)
  const { workflowId } = useParams()
  useEffect(() => () => useConceptPopup.getState().close(), [])
  return workflowId ? <BoardPage id={workflowId} /> : <WorkflowLibrary />
}

/** One workflow's board, at `/workflows/:id`. An id that names none goes back to the library. */
function BoardPage({ id }: { id: string }) {
  const workflow = useWorkflows(s => s.workflows.find(w => w.id === id) ?? (s.draft?.id === id ? s.draft : null))
  const currentId = useWorkflows(s => s.currentId)
  const open = useWorkflows(s => s.open)
  const openTemplate = useWorkflows(s => s.openTemplate)
  // A template that was only looked at isn't kept (`draft`): its address names
  // it, and a reload opens the same template under the same id.
  const template = useSearchParams()[0].get(TEMPLATE_PARAM)
  const [unknown, setUnknown] = useState(false)
  // The store edits the open workflow; the address says which that is.
  useEffect(() => {
    if (workflow) {
      if (currentId !== id) open(id)
    } else if (!template || !openTemplate(id, template)) setUnknown(true)
  }, [workflow, currentId, id, open, template, openTemplate])
  usePageLabel(workflow?.title)
  if (!workflow) return unknown || !template ? <Navigate to="/workflows" replace /> : null

  return (
    // Always dark, as Concept Craft's board is: a canvas the steps are laid
    // out on. It gives up the bottom of the screen to the concept popup.
    <div
      className="dark relative flex flex-col overflow-hidden bg-ground text-foreground"
      style={{ colorScheme: 'dark', height: 'calc(100dvh - var(--concept-split-height, 0px))' }}
    >
      {currentId === id && <Builder key={id} workflow={workflow} />}
      <ConceptPopup />
    </div>
  )
}

function Builder({ workflow: stored }: { workflow: Workflow }) {
  const isPhone = useIsMobile(1023)
  const { play } = useSoundEffects()
  const levels = useConceptLevels()
  const notes = useNotes()
  const update = useWorkflows(s => s.update)
  const saveTemplate = useWorkflows(s => s.saveTemplate)
  const addToLibrary = useCoworkLibrary(s => s.addResource)
  const navigate = useNavigate()
  const allWorkflows = useWorkflows(s => s.workflows)
  const resolve = useWorkflowResolver()
  // Sub-workflows read under what they are called now.
  const workflow = useMemo(() => withResolvedLabels(stored, resolve), [stored, resolve])

  const boardRef = useRef<WorkflowBoardCommands>(null)
  const [panel, setPanel] = useState<Panel>(null)
  const [cursor, setCursor] = useState<string | null>(null)
  const [addOpen, setAddOpen] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [announce, setAnnounce] = useState('')
  // A removal can be taken back from the notice that says it: the workflow as
  // it was, for as long as nothing else has changed since (`after`).
  const [undo, setUndo] = useState<{ before: Workflow; after: number } | null>(null)
  const canUndo = !!undo && stored.updatedAt === undo.after

  const board = useMemo(() => boardOf(workflow, documentTitle), [workflow])

  // Every calculation, run live: what each card shows and each panel opens on.
  const runs = useMemo(() => evaluateWorkflow(workflow, resolve), [workflow, resolve])

  // A figure carried down a link because its upstream changed: a pneumatic
  // tube's whoosh and thunk, once the edit settles. Loading the board is silent. It
  // lands a beat after the edited step's own adding machine: cause, then effect.
  const carried = useMemo(() => pipedValues(runs), [runs])
  const lastCarried = useRef(carried)
  const tube = useSettledSound('pneumaticTube', SETTLE_MS + 300)
  useEffect(() => {
    if (figureArrived(lastCarried.current, carried)) tube()
    lastCarried.current = carried
  }, [carried, tube])

  useEffect(() => {
    if (!notice) return
    // A notice with Undo on it stays long enough to be read and reached.
    const t = window.setTimeout(() => {
      setNotice(null)
      setUndo(null)
    }, canUndo ? 8000 : 2400)
    return () => window.clearTimeout(t)
  }, [notice, canUndo])

  const say = (text: string) => {
    setUndo(null)
    setNotice(text)
    setAnnounce(text)
  }
  /** Say something was removed, with the way to put it back exactly as it was. */
  const sayRemoved = (text: string, before: Workflow) => {
    say(text)
    const after = useWorkflows.getState().workflows.find(w => w.id === before.id)?.updatedAt
    if (after !== undefined && after !== before.updatedAt) setUndo({ before, after })
  }
  const undoRemoval = () => {
    if (!undo || !canUndo) return
    update((_, now) => ({ ...undo.before, updatedAt: now }))
    play('select')
    say('Put back')
  }
  const nameOf = useCallback((id: string) => {
    const s = workflow.steps.find(m => m.id === id)
    return s ? stepName(s) : ''
  }, [workflow.steps])

  // ── Adding ─────────────────────────────────────────────────────────────
  const after = cursor && workflow.steps.some(s => s.id === cursor) ? cursor : null
  // A document worked from is one the reader has taken: it joins their
  // library in Sources (and its publisher, followed), as Add does there.
  const takeDocument = (ref: string) => {
    const resource = COWORK_RESOURCES.find(r => r.id === ref)
    if (resource) addToLibrary(resource)
  }
  /** A concept page or a document with no table goes on the open step, else the last one. */
  const attachTo = (key: 'concepts' | 'documents', ref: string) => {
    setAddOpen(false)
    const to = after ?? runOrder(workflow).pop()?.id
    if (!to) {
      say('Add a data or calculation step first')
      return
    }
    update((wf, now) => attach(wf, to, key, ref, now))
    if (key === 'documents') takeDocument(ref)
    play('collect')
    say(`Added ${key === 'concepts' ? ref : documentTitle(ref) ?? 'the document'} to ${nameOf(to)}`)
  }
  const add = (step: NewStep) => {
    if (step.kind === 'workflow' && !canNest(resolve, workflow.id, step.ref)) {
      say('That workflow holds this one already')
      return
    }
    let added = ''
    update((wf, now) => {
      const { workflow: next, id } = addStep(wf, step, now, after, resolve)
      added = id
      return next
    })
    setAddOpen(false)
    play('collect')
    if (!added) return
    if (isDocument(step)) takeDocument(step.ref)
    setCursor(added)
    const name = stepName(step)
    say(after ? `Added ${name} after ${nameOf(after)}` : `Added ${name}`)
    window.setTimeout(() => boardRef.current?.reveal(added), 60)
  }

  const uploadCsv = async (file: File) => {
    setAddOpen(false)
    const read = await readCsvFile(file)
    if (!read.ok) {
      say(read.error)
      return
    }
    playSound('fileIn')
    add({ kind: 'data', ref: CSV_DATA, csv: read.table })
  }

  // ── Sub-workflows ────────────────────────────────────────────────────────
  const library = useMemo(() => subWorkflowChoices(allWorkflows, workflow.id), [allWorkflows, workflow.id])
  /**
   * Go into a sub-workflow, to work on it at full detail: its own board, at
   * its own address, so Back comes up again. A template is copied into the
   * library first, and the step pointed at the copy, so what is changed inside
   * is what the step runs.
   */
  const goInto = (node: WorkflowStep) => {
    let ref = node.ref
    if (ref.startsWith(TEMPLATE_PREFIX)) {
      const template = TEMPLATES.find(t => TEMPLATE_PREFIX + t.id === ref)
      if (!template) return
      ref = saveTemplate(template)
      update((wf, now) => ({ ...wf, updatedAt: now, steps: wf.steps.map(n => (n.id === node.id ? { ...n, ref } : n)) }))
      say(`Saved a copy of ${template.title} to your library`)
    } else if (!resolve(ref)) {
      say('That workflow is no longer in your library')
      return
    }
    navigate(`/workflows/${ref}`)
  }

  const select = (id: string) => {
    setCursor(id)
    setPanel({ kind: 'card', id })
    if (isPhone) useConceptPopup.getState().close()
  }

  /**
   * Choose which of a table's columns fill a calculation. One it fills nothing
   * of yet starts from a guess, for the reader to check.
   */
  const chooseColumns = (from: string, to: string) => {
    const table = stepTable(workflow.steps.find(s => s.id === from)!)
    const target = workflow.steps.find(s => s.id === to)!
    const spec = stepTool(target)
    if (table && spec && !Object.keys(tableMap(target, from)).length) {
      const linked = new Set(Object.keys(target.links ?? {}).map(key => inputKey(key).field))
      const guess = Object.fromEntries(Object.entries(guessMapping(table, spec)).filter(([field]) => !linked.has(field) && target.input?.[field] === undefined))
      if (Object.keys(guess).length) {
        update((wf, now) => linkTable(wf, to, from, guess, now))
        play('connect')
      }
    }
    setPanel({ kind: 'table', from, to })
  }

  const onBackground = () => {
    setPanel(p => (p?.kind === 'claude' ? p : null))
    setCursor(null)
  }

  // ── Reading a concept ────────────────────────────────────────────────────
  const read = useCallback((name: string) => {
    // A walk of the workflow's concepts, in the order the workflow runs.
    const concepts = [...new Set(runOrder(workflow).flatMap(s => s.concepts ?? []))]
    const list = concepts.map(c => ({ kind: 'concept' as const, name: c }))
    const index = Math.max(0, concepts.findIndex(c => c.toLowerCase() === name.toLowerCase()))
    if (isPhone) setPanel(null)
    useConceptPopup.getState().openAt(list, index, null, null, null, { walk: 'corpus' })
  }, [workflow, isPhone])

  // ── Reading a source ─────────────────────────────────────────────────────
  // A walk of the workflow's documents, in the order the workflow runs — the
  // same reader Sources opens a document in.
  const readSource = useCallback((resource: SourceResource) => {
    const docs = [...new Set(runOrder(workflow).flatMap(s => [...(isDocument(s) ? [s.ref] : []), ...(s.documents ?? [])]))]
      .map(ref => COWORK_RESOURCES.find(r => r.id === ref))
      .filter((r): r is SourceResource => !!r && resourceEntryRef(r) !== null)
    const index = Math.max(0, docs.findIndex(r => r.id === resource.id))
    if (isPhone) setPanel(null)
    useConceptPopup.getState().openAt(docs.map(r => resourceEntryRef(r)!), index, null, null, null, { walk: 'corpus' })
  }, [workflow, isPhone])

  // Esc steps back one layer: the panel. The popup and the
  // + mind their own.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || useConceptPopup.getState().open || addOpen) return
      if (panel) setPanel(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panel, addOpen])

  // ── Layout ───────────────────────────────────────────────────────────────
  const openCard = panel?.kind === 'card' ? board.cards.find(c => c.id === panel.id) ?? null : null
  const openStep = openCard?.step ?? null
  const attached = openCard && !openCard.step ? { key: openCard.kind === 'concept' ? 'concepts' as const : 'documents' as const, ref: openCard.ref, name: openCard.name } : null
  const tableFrom = panel?.kind === 'table' ? workflow.steps.find(s => s.id === panel.from) : undefined
  const tableTo = panel?.kind === 'table' ? workflow.steps.find(s => s.id === panel.to) : undefined
  const forClaude = panel?.kind === 'claude'
  const panelOpen = !!openCard || (!!tableFrom && !!tableTo) || forClaude
  const panelRem = openStep ? (stepTool(openStep) || stepTable(openStep) ? 30 : 22) : panel?.kind === 'table' || forClaude ? 26 : 22
  // The open step's links: each step it is linked to, and the figure it carries — marked on that card.
  const marked = useMemo(() => {
    const out = new Map<string, number>()
    const run = openStep ? runs.get(openStep.id) : undefined
    if (!run?.input) return out
    for (const p of run.piped) {
      const upstream = headline(runs.get(p.from))
      out.set(p.from, upstream ? carriedTile(upstream, run.input, p.fields) : -1)
    }
    return out
  }, [openStep, runs])
  const insets = useMemo(
    () => (isPhone ? { top: 16, right: 0, bottom: 8, left: 0 } : { top: 16, right: panelOpen ? panelRem * 16 + 24 : 84, bottom: 8, left: 0 }),
    [isPhone, panelOpen, panelRem],
  )
  const layout: PanelLayout = isPhone ? 'sheet' : 'drawer'
  const empty = workflow.steps.length === 0
  const usedTools = useMemo(() => {
    const m = new Map<string, number>()
    for (const s of workflow.steps) if (stepTool(s)) m.set(s.ref, (m.get(s.ref) ?? 0) + 1)
    return m
  }, [workflow.steps])
  const usedConcepts = useMemo(() => new Set(workflow.steps.flatMap(s => s.concepts ?? []).map(c => c.toLowerCase())), [workflow.steps])
  const usedSources = useMemo(() => new Set(workflow.steps.flatMap(s => [...(isDocument(s) ? [s.ref] : []), ...(s.documents ?? [])])), [workflow.steps])
  const openSource = useMemo(() => {
    if (openCard?.kind !== 'source') return null
    const resource = COWORK_RESOURCES.find(r => r.id === openCard.ref)
    return resource ? { resource, entity: entityById(COWORK_ENTITIES, resource.entityId) ?? undefined } : null
  }, [openCard])
  const openAndReveal = (id: string) => {
    select(id)
    boardRef.current?.reveal(id)
  }

  const panelView = openStep ? (
    <StepPanel
      key={openStep.id}
      workflow={workflow}
      node={openStep}
      run={runs.get(openStep.id)}
      layout={layout}
      onClose={() => setPanel(null)}
      onUpdate={patch => update((wf, now) => updateStep(wf, openStep.id, patch, now))}
      onRemove={() => {
        update((wf, now) => removeStep(wf, openStep.id, now))
        setPanel(null)
        setCursor(null)
        sayRemoved(`Removed ${stepName(openStep)}`, stored)
      }}
      onTable={to => chooseColumns(openStep.id, to)}
      onSelectStep={openAndReveal}
      resolve={resolve}
      onOpenWorkflow={goInto}
      onNotice={say}
      source={openSource}
      onReadSource={readSource}
      onSourcePage={id => navigate(`/data-sources/${id}`)}
    />
  ) : attached ? (
    <AttachedPanel
      key={openCard!.id}
      kind={attached.key}
      name={attached.name}
      steps={workflow.steps.filter(s => s[attached.key]?.includes(attached.ref)).map(s => s.id)}
      workflow={workflow}
      layout={layout}
      onClose={() => setPanel(null)}
      onRead={read}
      onRemove={() => {
        update((wf, now) => detach(wf, attached.key, attached.ref, now))
        setPanel(null)
        setCursor(null)
        sayRemoved(`Removed ${attached.name}`, stored)
      }}
      onSelectStep={openAndReveal}
      source={openSource}
      onReadSource={readSource}
      onSourcePage={id => navigate(`/data-sources/${id}`)}
    />
  ) : tableFrom && tableTo ? (
    <TablePanel
      key={`${tableFrom.id}>${tableTo.id}`}
      from={tableFrom}
      to={tableTo}
      layout={layout}
      onClose={() => setPanel(null)}
      onUpdateMap={map => update((wf, now) => linkTable(wf, tableTo.id, tableFrom.id, map, now))}
      onSelectStep={openAndReveal}
    />
  ) : forClaude ? (
    <WorkflowClaudePanel
      workflow={workflow}
      runs={runs}
      layout={layout}
      onGoal={goal => update((wf, now) => ({ ...wf, goal, updatedAt: now }))}
      onClose={() => setPanel(null)}
    />
  ) : null

  return (
    <>
      <Header
        workflow={workflow}
        onClaude={() => {
          setPanel(p => (p?.kind === 'claude' ? null : { kind: 'claude' }))
          if (isPhone) useConceptPopup.getState().close()
        }}
        forClaude={forClaude}
        onDuplicated={() => say('Copied to your library')}
      />

      <div className="relative min-h-0 flex-1">
        <WorkflowBoard
          ref={boardRef}
          id={workflow.id}
          board={board}
          runs={runs}
          levels={levels}
          selected={openCard?.id ?? after}
          marked={marked}
          insets={insets}
          onSelect={select}
          onBackground={onBackground}
        />

        {empty && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-6">
            <div className="pointer-events-auto flex w-full max-w-md flex-col items-center gap-4 text-center" data-testid="workflow-empty">
              <WorkflowLogo size="lg" />
              <div className="space-y-1.5">
                <h2 className="text-[22px] font-bold">Build a workflow</h2>
                <p className="text-[15px] text-foreground">
                  Add data and calculations, one after another. A calculation that can use the result of the step
                  before it fills that input in for you.
                </p>
              </div>
              <button
                type="button"
                data-workflow-add
                onClick={() => setAddOpen(true)}
                className="flex h-11 items-center gap-2 rounded-full border-[1.5px] border-foreground px-5 text-[15px] font-semibold text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
              >
                <Plus className="h-4 w-4" aria-hidden />
                Add a step
              </button>
            </div>
          </div>
        )}

        {/* The controls, bottom right under the thumb, as on Concept Craft's
            board: the map's zoom and fit, clearing, and the + last and largest. */}
        <div
          className="pointer-events-none absolute bottom-3 top-3 z-20 flex flex-col flex-wrap-reverse content-start items-center justify-end gap-3 transition-[right] duration-200"
          style={{ right: !isPhone && panelOpen ? `${panelRem + 1.5}rem` : '0.75rem' }}
        >
          {!empty && (
            <ControlGroup>
              <MapButton label="Zoom in" onClick={() => boardRef.current?.zoom(1.25)}><ZoomIn className="h-6 w-6" /></MapButton>
              <MapButton label="Zoom out" onClick={() => boardRef.current?.zoom(0.8)}><ZoomOut className="h-6 w-6" /></MapButton>
              <MapButton label="Fit the workflow" data-sound="chairBack" onClick={() => boardRef.current?.fit()}><Maximize className="h-6 w-6" /></MapButton>
              <ClearButton
                label="Clear the workflow"
                data-testid="workflow-clear"
                onClear={() => {
                  update((wf, now) => ({ ...wf, steps: [], updatedAt: now }))
                  setPanel(null)
                  setCursor(null)
                }}
              />
            </ControlGroup>
          )}
          <div className="pointer-events-auto relative shrink-0">
            <button
              type="button"
              data-workflow-add
              onClick={() => setAddOpen(v => !v)}
              aria-label="Add a step"
              title="Add a step"
              aria-haspopup="menu"
              aria-expanded={addOpen}
              data-testid="workflow-add"
              className={cn(
                'flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground',
                addOpen && 'rotate-45',
              )}
            >
              <Plus className="h-8 w-8" />
            </button>
            {addOpen && (
              <WorkflowAddMenu
                shelves={notes?.shelves ?? null}
                allConcepts={notes?.concepts ?? []}
                onAdd={add}
                onAttach={attachTo}
                onClose={() => setAddOpen(false)}
                usedTools={usedTools}
                usedConcepts={usedConcepts}
                usedSources={usedSources}
                after={after ? nameOf(after) : null}
                library={library}
                canNest={ref => canNest(resolve, workflow.id, ref)}
                onUploadCsv={uploadCsv}
              />
            )}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 flex flex-col items-center gap-2 pl-4 pr-24 sm:px-24">
          {notice && (
            <p role="status" className="toast-fade-in pointer-events-auto flex items-center gap-3 rounded-3xl border-[1.5px] border-foreground bg-ground px-4 py-2 text-[15px] text-foreground" data-testid="workflow-notice">
              {notice}
              {canUndo && (
                <button
                  type="button"
                  onClick={undoRemoval}
                  className="-mr-2 inline-flex min-h-9 items-center gap-1.5 rounded-full border-[1.5px] border-foreground px-3 text-sm font-semibold hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  data-testid="workflow-undo"
                >
                  <Undo2 className="h-4 w-4" aria-hidden /> Undo
                </button>
              )}
            </p>
          )}
        </div>
        <p className="sr-only" role="status" aria-live="polite">{announce}</p>

        {!isPhone && panelView && <div className="absolute bottom-3 right-3 top-3 z-40">{panelView}</div>}
      </div>

      {isPhone && panelView && <div className="absolute inset-x-0 bottom-0 z-40 flex flex-col justify-end">{panelView}</div>}
    </>
  )
}

// ─── The header ──────────────────────────────────────────────────────────────

function Header({
  workflow,
  onClaude,
  forClaude = false,
  onDuplicated,
}: {
  workflow: Workflow
  onClaude: () => void
  forClaude?: boolean
  onDuplicated: () => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  // Back to the page this board was opened from — the library, or the
  // workflow it is a step of — and up to the library for one who landed here.
  const back = useBack({ to: '/workflows', label: 'Workflows' })
  return (
    <header className="relative z-30 flex h-14 shrink-0 items-center gap-1.5 border-b border-border px-3">
      <button
        type="button"
        onClick={back.go}
        aria-label={backLabel(back)}
        title={backLabel(back)}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/10"
        data-testid="workflow-back"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden />
      </button>
      <WorkflowLogo size="sm" className="hidden sm:flex" />
      <div className="relative min-w-0 flex-1">
        <button
          type="button"
          onClick={() => setMenuOpen(v => !v)}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          className="flex max-w-full items-center gap-1 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          data-testid="workflow-title"
        >
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-semibold leading-tight sm:text-[17px]">{workflow.title}</span>
            <span className="block truncate text-[13px] tabular-nums text-foreground" data-testid="workflow-tally">
              {workflow.steps.length} {workflow.steps.length === 1 ? 'step' : 'steps'}
            </span>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
        </button>
        {menuOpen && <WorkflowMenu workflow={workflow} onDuplicated={onDuplicated} onClose={() => setMenuOpen(false)} />}
      </div>
      <button
        type="button"
        onClick={onClaude}
        aria-pressed={forClaude}
        className={cn(
          'flex h-11 shrink-0 items-center gap-2 rounded-full border-[1.5px] border-foreground px-4 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          forClaude ? 'bg-foreground text-ground' : 'text-foreground hover:bg-foreground/10',
        )}
        data-testid="workflow-open-claude"
        aria-label="Run in Claude or ChatGPT"
      >
        <ClipboardCopy className="h-4 w-4" aria-hidden />
        <span className="hidden sm:inline">Run in Claude or ChatGPT</span>
      </button>
    </header>
  )
}

/** The workflow's own menu, off its title: rename it, copy it, delete it. */
function WorkflowMenu({ workflow, onDuplicated, onClose }: { workflow: Workflow; onDuplicated: () => void; onClose: () => void }) {
  const duplicate = useWorkflows(s => s.duplicate)
  const remove = useWorkflows(s => s.remove)
  const rename = useWorkflows(s => s.rename)
  const navigate = useNavigate()
  const [name, setName] = useState(workflow.title)
  const [confirming, setConfirming] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const target = e.target as Element | null
      if (target?.closest('[data-testid="workflow-title"]')) return
      if (ref.current && !ref.current.contains(target)) onClose()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const row = inkMenuItem()
  return (
    <div
      ref={ref}
      role="dialog"
      aria-label="Workflow"
      className={cn(INK_MENU, 'paper-drop absolute left-0 top-full z-50 mt-2 flex w-[min(20rem,calc(100vw-1.5rem))] flex-col')}
      data-testid="workflow-menu"
    >
      <label className="block space-y-1.5 px-4 py-3">
        <span className="block text-[15px] font-bold">Name</span>
        <input
          value={name}
          onChange={e => {
            setName(e.target.value)
            if (e.target.value.trim()) rename(workflow.id, e.target.value)
          }}
          onBlur={e => { if (!e.target.value.trim()) { rename(workflow.id, ''); setName(useWorkflows.getState().workflows.find(w => w.id === workflow.id)?.title ?? '') } }}
          className="w-full rounded-full border-[1.5px] border-foreground bg-ground px-4 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          data-testid="workflow-rename"
        />
      </label>
      <div className="divide-y divide-border">
        <button
          type="button"
          onClick={() => {
            const copy = duplicate(workflow.id)
            onClose()
            if (copy) {
              onDuplicated()
              navigate(`/workflows/${copy}`)
            }
          }}
          className={row}
          data-testid="workflow-duplicate"
        >
          <span className={INK_MENU_ICON}><Copy aria-hidden /></span>
          Duplicate
        </button>
        <button
          type="button"
          onClick={() => {
            if (!confirming) {
              setConfirming(true)
              return
            }
            remove(workflow.id)
            onClose()
            navigate('/workflows', { replace: true })
          }}
          // The second tap is asked for in words; the row stays on the ground.
          className={inkMenuDanger(confirming ? 'font-bold' : undefined)}
          data-testid="workflow-delete"
        >
          <span className={INK_MENU_ICON}><Trash2 aria-hidden /></span>
          {confirming ? 'Tap again to delete it' : 'Delete this workflow'}
        </button>
      </div>
    </div>
  )
}
