// Workflows (docs/workflows.md): data, documents and calculations as a numbered
// list of steps, each input saying which step it takes its value from, run live
// on the Actuarial Tools engine, and handed to Claude as a brief for the
// Actuarial Notes connector.
//
//   /workflows       the library — every workflow the reader has built, as a
//                    grid of cards, with New and the templates first
//                    (`components/workflow/WorkflowLibrary.tsx`)
//   /workflows/:id   one workflow's steps; Back returns to where it was opened
//                    from — the library, or the workflow it is a step of

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, ChevronLeft, ClipboardCopy, Copy, Eraser, Plus, Trash2, Undo2 } from 'lucide-react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { playSound } from '@/lib/soundEngine'
import { DeleteStepPopup, FilledInSheet, SourceSheet } from '@/components/workflow/ConnectSheets'
import { StartSheet } from '@/components/workflow/StartSheet'
import { WorkflowAddMenu, type ConceptShelf } from '@/components/workflow/WorkflowAddMenu'
import { WorkflowClaudePanel } from '@/components/workflow/WorkflowClaudePanel'
import { WorkflowLogo } from '@/components/workflow/WorkflowLogo'
import { DocumentPopup, TablePopup, type OpenSource } from '@/components/workflow/WorkflowPanels'
import { StillToDo, WorkflowSteps } from '@/components/workflow/WorkflowSteps'
import { WorkflowStepView } from '@/components/workflow/WorkflowStepView'
import { GROUND } from '@/components/ui/OutlineCard'
import { guessMapping, readCsvFile } from '@/lib/workflowCsv'
import { addStepFor, canUseHere, defaultInputOf, filledBy, guessFor, linkInput, moveStep, typeInput, type Filler, type FromStep } from '@/lib/workflowConnect'
import type { WorkflowSource } from '@/lib/workflowSources'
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
  unlink,
  updateStep,
  usedBy,
  kindOfTool,
  restsOnDefault,
  stillToDo,
  withResolvedLabels,
  type NewStep,
  type Workflow,
  type WorkflowStep,
} from '@/lib/workflow'
import { inputKey } from '@/lib/workflowSources'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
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
 * popup shows. Fetched with the page rather than bundled into it — the steps
 * and their calculators open at once, and the notes follow. Cowork's own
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

/** One input of one step. */
interface At { step: string; key: string }

/**
 * The popup over the steps: a table's columns into a calculation, what a new
 * step filled in, where an input comes from, deleting a step others use, a
 * document a step rests on, or the brief.
 */
type Panel =
  | { kind: 'table'; from: string; to: string }
  | { kind: 'filled'; step: string; keys: string[]; into?: At }
  | { kind: 'source'; at: At }
  | { kind: 'delete'; step: string }
  | { kind: 'document'; ref: string }
  | { kind: 'claude' }
  | null

const documentTitle = (ref: string) => COWORK_RESOURCES.find(r => r.id === ref)?.title ?? 'A document no longer in Data Sources'

const sourceOf = (ref: string): OpenSource | null => {
  const resource = COWORK_RESOURCES.find(r => r.id === ref)
  return resource ? { resource, entity: entityById(COWORK_ENTITIES, resource.entityId) ?? undefined } : null
}

export default function WorkflowBuilder() {
  usePageHead(HEAD)
  const { workflowId } = useParams()
  useEffect(() => () => useConceptPopup.getState().close(), [])
  return workflowId ? <StepsPage id={workflowId} /> : <WorkflowLibrary />
}

/** One workflow, at `/workflows/:id`. An id that names none goes back to the library. */
function StepsPage({ id }: { id: string }) {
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
  const popupOpen = useConceptPopup(s => s.open)
  if (!workflow) return unknown || !template ? <Navigate to="/workflows" replace /> : null

  return (
    <div className={cn('min-h-screen', GROUND)} style={popupOpen ? { paddingBottom: 'calc(var(--concept-split-height, 50vh) + 1.5rem)' } : undefined}>
      {currentId === id && <Builder key={id} workflow={workflow} />}
      <ConceptPopup />
    </div>
  )
}

function Builder({ workflow: stored }: { workflow: Workflow }) {
  const wide = !useIsMobile(1023)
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

  const [panel, setPanel] = useState<Panel>(null)
  const [chosen, setChosen] = useState<string | null>(null)
  const [addOpen, setAddOpen] = useState(false)
  // An open step's card keeps what it is typed; an input filled or emptied from
  // outside it is a fresh card.
  const [redrawn, setRedrawn] = useState(0)
  const csvFor = useRef<{ at: At; input: HTMLInputElement | null }>({ at: { step: '', key: '' }, input: null })
  const [notice, setNotice] = useState<string | null>(null)
  const [announce, setAnnounce] = useState('')
  // A removal can be taken back from the notice that says it: the workflow as
  // it was, for as long as nothing else has changed since (`after`).
  const [undo, setUndo] = useState<{ before: Workflow; after: number } | null>(null)
  const canUndo = !!undo && stored.updatedAt === undo.after

  // Every calculation, run live: what each row shows and each step opens on.
  const runs = useMemo(() => evaluateWorkflow(workflow, resolve), [workflow, resolve])
  const todo = useMemo(() => stillToDo(workflow, runs), [workflow, runs])
  const grey = useMemo(() => restsOnDefault(workflow, todo), [workflow, todo])
  const order = useMemo(() => runOrder(workflow), [workflow])
  // The step that is open. A wide screen has room for one beside the list, so
  // the last, which is the answer, is open until another is chosen.
  const openStep = order.find(s => s.id === chosen) ?? (wide ? order[order.length - 1] : undefined) ?? null

  // A figure carried down a link because its upstream changed: a pneumatic
  // tube's whoosh and thunk, once the edit settles. Loading the page is silent. It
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
    setRedrawn(n => n + 1)
    play('select')
    say('Put back')
  }
  const nameOf = useCallback((id: string) => {
    const s = workflow.steps.find(m => m.id === id)
    return s ? stepName(s) : ''
  }, [workflow.steps])

  // ── Adding ─────────────────────────────────────────────────────────────
  // A new step goes after the open one, else at the end.
  const after = openStep?.id ?? order[order.length - 1]?.id ?? null
  // A document worked from is one the reader has taken: it joins their
  // library in Sources (and its publisher, followed), as Add does there.
  const takeDocument = (ref: string) => {
    const resource = COWORK_RESOURCES.find(r => r.id === ref)
    if (resource) addToLibrary(resource)
  }
  /** A concept page or a document with no table goes on that same step. */
  const attachTo = (key: 'concepts' | 'documents', ref: string) => {
    setAddOpen(false)
    const to = after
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
    let filled: string[] = []
    update((wf, now) => {
      const { workflow: next, id, linked } = addStep(wf, step, now, after, resolve)
      added = id
      filled = linked
      return next
    })
    setAddOpen(false)
    play('collect')
    if (!added) return
    if (isDocument(step)) takeDocument(step.ref)
    const name = stepName(step)
    say(after ? `Added ${name} after ${nameOf(after)}` : `Added ${name}`)
    goTo(added)
    if (filled.length) setPanel({ kind: 'filled', step: added, keys: filled })
  }

  const readCsv = async (file: File): Promise<NewStep | null> => {
    const read = await readCsvFile(file)
    if (!read.ok) {
      say(read.error)
      return null
    }
    playSound('fileIn')
    return { kind: 'data', ref: CSV_DATA, csv: read.table }
  }
  const uploadCsv = async (file: File) => {
    setAddOpen(false)
    const step = await readCsv(file)
    if (step) add(step)
  }

  // ── Connecting an input ──────────────────────────────────────────────────
  const connect = (edit: (wf: Workflow, now: number) => Workflow) => {
    update(edit)
    setRedrawn(n => n + 1)
  }
  /** Add a step to fill one input: above its step, filled in itself, and linked to that input. */
  const addFor = (at: At, step: NewStep, source: WorkflowSource | null) => {
    let added = { id: '', linked: [] as string[] }
    connect((wf, now) => {
      const next = addStepFor(wf, step, at.step, at.key, source, now, resolve)
      added = next
      return next.workflow
    })
    if (!added.id) return
    play('collect')
    if (source) setPanel({ kind: 'filled', step: added.id, keys: added.linked, into: at })
    else fillFromTable(added.id, at, step.csv)
  }
  const csvInto = async (at: At, file: File) => {
    const step = await readCsv(file)
    if (step) addFor(at, step, null)
  }
  /** Fill an input from a table's columns: guessed, then shown to be checked. */
  const fillFromTable = (from: string, at: At, table = stepTable(workflow.steps.find(s => s.id === from)!)) => {
    const target = workflow.steps.find(s => s.id === at.step)!
    const spec = stepTool(target)
    if (table && spec && filledBy(target, at.key) !== from) {
      const guess = guessFor(table, spec, target, at.key)
      if (guess) {
        const field = inputKey(at.key).field
        connect((wf, now) => linkTable(wf, at.step, from, { ...tableMap(wf.steps.find(s => s.id === at.step)!, from), [field]: guess }, now))
        play('connect')
      }
    }
    setPanel({ kind: 'table', from, to: at.step })
  }
  const fillFromStep = (at: At, from: FromStep) => {
    if (from.via === 'table') {
      fillFromTable(from.step, at)
      return
    }
    connect((wf, now) => linkInput(wf, at.step, at.key, from.link, now))
    play('connect')
    setPanel(null)
  }
  const typeIn = (at: At) => {
    connect((wf, now) => typeInput(wf, at.step, at.key, runs.get(at.step), now))
    setPanel(null)
    goTo(at.step, at.key)
  }
  const fill = (at: At, how: Filler) => {
    if (how.kind === 'use') fillFromStep(at, how.from)
    else if (how.kind === 'add') addFor(at, { kind: kindOfTool(how.tool), ref: how.tool.id }, how.source)
    else if (how.kind === 'type') goTo(at.step, at.key)
    else {
      csvFor.current.at = at
      csvFor.current.input?.click()
    }
  }

  /** Delete a step, keeping the numbers it gave others as the reader's, or not. */
  const deleteStep = (id: string, keep: boolean) => {
    const users = usedBy(workflow, id)
    connect((wf, now) => removeStep(wf, id, now, keep ? runs : undefined))
    setPanel(null)
    setChosen(users[0] ?? null)
    sayRemoved(`Removed ${nameOf(id)}`, stored)
  }

  // ── Sub-workflows ────────────────────────────────────────────────────────
  const library = useMemo(() => subWorkflowChoices(allWorkflows, workflow.id), [allWorkflows, workflow.id])
  /**
   * Go into a sub-workflow, to work on it at full detail: its own steps, at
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

  const bring = (selector: string, block: ScrollLogicalPosition, focus = false) => window.setTimeout(() => {
    const el = document.querySelector<HTMLElement>(selector)
    el?.scrollIntoView({ block, behavior: 'smooth' })
    if (focus) el?.querySelector<HTMLElement>('input, button')?.focus({ preventScroll: true })
  }, 60)
  /** Open a step and bring it into view; with an input, that input, ready to type in. */
  const goTo = (id: string, input?: string) => {
    setChosen(id)
    const { field, column } = input && !input.includes('/') ? inputKey(input) : { field: null, column: undefined }
    const at = `[data-testid="workflow-step-panel"] [data-field="${field}"]`
    if (field) bring(column === undefined ? at : `${at} [data-column="${column}"]`, 'center', true)
    else bring(`[data-step-row="${id}"]`, wide ? 'nearest' : 'start')
  }
  const select = (id: string) => {
    if (id === openStep?.id) return
    setChosen(id)
    if (!wide) {
      useConceptPopup.getState().close()
      // The step above it that was open has folded away: keep the tapped one on screen.
      if (chosen) bring(`[data-step-row="${id}"]`, 'start')
    }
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

  // ── Reading a concept ────────────────────────────────────────────────────
  const read = useCallback((name: string) => {
    // A walk of the workflow's concepts, in the order the workflow runs.
    const concepts = [...new Set(runOrder(workflow).flatMap(s => s.concepts ?? []))]
    // The method's own page need not be one of them: it opens by itself.
    const at = concepts.findIndex(c => c.toLowerCase() === name.toLowerCase())
    const list = (at < 0 ? [name] : concepts).map(c => ({ kind: 'concept' as const, name: c }))
    const index = Math.max(0, at)
    useConceptPopup.getState().openAt(list, index, null, null, null, { walk: 'corpus' })
  }, [workflow])

  // ── Reading a source ─────────────────────────────────────────────────────
  // A walk of the workflow's documents, in the order the workflow runs — the
  // same reader Sources opens a document in.
  const readSource = useCallback((resource: SourceResource) => {
    const docs = [...new Set(runOrder(workflow).flatMap(s => [...(isDocument(s) ? [s.ref] : []), ...(s.documents ?? [])]))]
      .map(ref => COWORK_RESOURCES.find(r => r.id === ref))
      .filter((r): r is SourceResource => !!r && resourceEntryRef(r) !== null)
    const index = Math.max(0, docs.findIndex(r => r.id === resource.id))
    setPanel(null)
    useConceptPopup.getState().openAt(docs.map(r => resourceEntryRef(r)!), index, null, null, null, { walk: 'corpus' })
  }, [workflow])

  // Esc folds the open step away on a phone. A popup and the reader mind their own.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !useConceptPopup.getState().open && !addOpen && !panel) setChosen(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panel, addOpen])

  // ── Layout ───────────────────────────────────────────────────────────────
  const tableFrom = panel?.kind === 'table' ? workflow.steps.find(s => s.id === panel.from) : undefined
  const tableTo = panel?.kind === 'table' ? workflow.steps.find(s => s.id === panel.to) : undefined
  const empty = workflow.steps.length === 0
  const usedTools = useMemo(() => {
    const m = new Map<string, number>()
    for (const s of workflow.steps) if (stepTool(s)) m.set(s.ref, (m.get(s.ref) ?? 0) + 1)
    return m
  }, [workflow.steps])
  // Worked out only while the menu that offers them is open.
  const canUse = useMemo(() => (addOpen ? canUseHere(workflow, after, resolve) : []), [addOpen, workflow, after, resolve])
  const usedConcepts = useMemo(() => new Set(workflow.steps.flatMap(s => s.concepts ?? []).map(c => c.toLowerCase())), [workflow.steps])
  const usedSources = useMemo(() => new Set(workflow.steps.flatMap(s => [...(isDocument(s) ? [s.ref] : []), ...(s.documents ?? [])])), [workflow.steps])

  const stepView = openStep && (
    <WorkflowStepView
      key={`${openStep.id}:${redrawn}`}
      workflow={workflow}
      step={openStep}
      number={order.indexOf(openStep) + 1}
      run={runs.get(openStep.id)}
      levels={levels}
      resolve={resolve}
      source={isDocument(openStep) ? sourceOf(openStep.ref) : null}
      documentTitle={documentTitle}
      onClose={wide ? undefined : () => setChosen(null)}
      onUpdate={patch => update((wf, now) => updateStep(wf, openStep.id, patch, now))}
      onRemove={() => (usedBy(workflow, openStep.id).length ? setPanel({ kind: 'delete', step: openStep.id }) : deleteStep(openStep.id, false))}
      onMove={by => {
        update((wf, now) => moveStep(wf, openStep.id, by, now))
        setChosen(openStep.id)
        setAnnounce(`Moved ${stepName(openStep)} ${by < 0 ? 'up' : 'down'}`)
        bring(`[data-step-row="${openStep.id}"]`, 'nearest')
      }}
      onSource={key => setPanel({ kind: 'source', at: { step: openStep.id, key } })}
      onFill={(key, how) => fill({ step: openStep.id, key }, how)}
      onTable={to => chooseColumns(openStep.id, to)}
      onSelectStep={goTo}
      onOpenWorkflow={goInto}
      onNotice={say}
      onRead={read}
      onDetach={(key, ref) => {
        update((wf, now) => detach(wf, key, ref, now))
        sayRemoved(`Removed ${key === 'concepts' ? ref : documentTitle(ref)}`, stored)
      }}
      onOpenDocument={ref => setPanel({ kind: 'document', ref })}
      onReadSource={readSource}
      onSourcePage={id => navigate(`/data-sources/${id}`)}
    />
  )

  const addButton = (
    <Button variant="edge" className="gap-2" onClick={() => setAddOpen(true)} aria-haspopup="dialog" data-testid="workflow-add">
      <Plus className="h-4 w-4" aria-hidden />
      Add a step
    </Button>
  )

  return (
    <>
      <Header
        workflow={workflow}
        onClaude={() => setPanel({ kind: 'claude' })}
        onDuplicated={() => say('Copied to your library')}
        onClear={empty ? undefined : () => {
          update((wf, now) => ({ ...wf, steps: [], updatedAt: now }))
          setChosen(null)
          sayRemoved('Removed every step', stored)
        }}
      />

      {empty ? (
        <div className="mx-auto flex w-full max-w-lg flex-col items-start gap-4 px-4 pb-28 pt-6" data-testid="workflow-empty">
          <StartSheet onAdd={add} onUploadCsv={uploadCsv} />
          {addButton}
        </div>
      ) : (
        <div className="mx-auto w-full max-w-6xl gap-10 px-4 pb-28 pt-4 lg:grid lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:px-6">
          <div className="min-w-0 space-y-4">
            <StillToDo workflow={workflow} runs={runs} todo={todo} onOpen={goTo} />
            <WorkflowSteps workflow={workflow} runs={runs} todo={todo} grey={grey} openId={openStep?.id ?? null} wide={wide} onSelect={select}>
              {!wide && stepView}
            </WorkflowSteps>
            {addButton}
          </div>
          {wide && (
            <div className="min-w-0">
              <div className="sticky top-[4.5rem] max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-[22px] border-[1.5px] border-foreground [scrollbar-width:thin]">
                {stepView}
              </div>
            </div>
          )}
        </div>
      )}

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
          canUse={canUse}
        />
      )}
      <input
        ref={el => { csvFor.current.input = el }}
        type="file"
        accept=".csv,.tsv,.txt,text/csv,text/plain"
        className="hidden"
        onChange={e => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (file) void csvInto(csvFor.current.at, file)
        }}
        data-testid="workflow-fill-csv-input"
      />
      {panel?.kind === 'filled' && (
        <FilledInSheet
          workflow={workflow}
          runs={runs}
          step={panel.step}
          keys={panel.keys}
          into={panel.into}
          onChange={key => {
            setChosen(panel.step)
            setPanel({ kind: 'source', at: { step: panel.step, key } })
          }}
          onUndo={() => {
            connect((wf, now) => unlink(wf, panel.step, panel.keys, now))
            setPanel(null)
          }}
          onClose={() => setPanel(null)}
        />
      )}
      {panel?.kind === 'source' && (
        <SourceSheet
          workflow={workflow}
          run={runs.get(panel.at.step)}
          step={panel.at.step}
          input={panel.at.key}
          resolve={resolve}
          onStep={from => fillFromStep(panel.at, from)}
          onAdd={({ tool, source }) => addFor(panel.at, { kind: kindOfTool(tool), ref: tool.id }, source)}
          onCsv={file => void csvInto(panel.at, file)}
          onType={() => typeIn(panel.at)}
          onDefault={() => {
            connect((wf, now) => defaultInputOf(wf, panel.at.step, panel.at.key, runs.get(panel.at.step), now))
            setPanel(null)
          }}
          onClose={() => setPanel(null)}
        />
      )}
      {panel?.kind === 'delete' && <DeleteStepPopup workflow={workflow} step={panel.step} onDelete={keep => deleteStep(panel.step, keep)} onClose={() => setPanel(null)} />}
      {tableFrom && tableTo && (
        <TablePopup from={tableFrom} to={tableTo} onClose={() => setPanel(null)} onUpdateMap={map => update((wf, now) => linkTable(wf, tableTo.id, tableFrom.id, map, now))} />
      )}
      {panel?.kind === 'document' && (
        <DocumentPopup name={documentTitle(panel.ref)} source={sourceOf(panel.ref)} onClose={() => setPanel(null)} onRead={readSource} onSourcePage={id => navigate(`/data-sources/${id}`)} />
      )}
      {panel?.kind === 'claude' && (
        <WorkflowClaudePanel workflow={workflow} runs={runs} onGoal={goal => update((wf, now) => ({ ...wf, goal, updatedAt: now }))} onClose={() => setPanel(null)} />
      )}

      {notice && (
        <div className="pointer-events-none fixed inset-x-0 z-30 flex justify-center px-4" style={{ bottom: 'calc(max(var(--concept-split-height, 0px), env(safe-area-inset-bottom)) + 1rem)' }}>
          <p role="status" className="toast-fade-in pointer-events-auto flex items-center gap-3 rounded-3xl border-[1.5px] border-foreground bg-ground px-4 py-2 text-[15px]" data-testid="workflow-notice">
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
        </div>
      )}
      <p className="sr-only" role="status" aria-live="polite">{announce}</p>
    </>
  )
}

// ─── The header ──────────────────────────────────────────────────────────────

function Header({
  workflow,
  onClaude,
  onDuplicated,
  onClear,
}: {
  workflow: Workflow
  onClaude: () => void
  onDuplicated: () => void
  /** Take every step out; absent with none to take. */
  onClear?: () => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  // Back to the page this workflow was opened from — the library, or the
  // workflow it is a step of — and up to the library for one who landed here.
  const back = useBack({ to: '/workflows', label: 'Workflows' })
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-1.5 border-b border-border bg-ground px-3">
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
        {menuOpen && <WorkflowMenu workflow={workflow} onDuplicated={onDuplicated} onClear={onClear} onClose={() => setMenuOpen(false)} />}
      </div>
      <button
        type="button"
        onClick={onClaude}
        className="flex h-11 shrink-0 items-center gap-2 rounded-full border-[1.5px] border-foreground px-4 text-[15px] font-semibold transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        data-testid="workflow-open-claude"
        aria-label="Run in Claude or ChatGPT"
      >
        <ClipboardCopy className="h-4 w-4" aria-hidden />
        <span className="hidden sm:inline">Run in Claude or ChatGPT</span>
      </button>
    </header>
  )
}

/** The workflow's own menu, off its title: rename it, copy it, empty it, delete it. */
function WorkflowMenu({ workflow, onDuplicated, onClear, onClose }: { workflow: Workflow; onDuplicated: () => void; onClear?: () => void; onClose: () => void }) {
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
        {onClear && (
          <button type="button" onClick={() => { onClear(); onClose() }} data-sound="discard" className={row} data-testid="workflow-clear">
            <span className={INK_MENU_ICON}><Eraser aria-hidden /></span>
            Remove every step
          </button>
        )}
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
