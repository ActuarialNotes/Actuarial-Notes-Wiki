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
import { ChevronDown, ChevronLeft, ClipboardCopy, Copy, Eraser, Octagon, Trash2 } from 'lucide-react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { WorkflowEditor } from '@/components/workflow/WorkflowEditor'
import { COVER_GLASS, CoverArt } from '@/components/ui/Cover'
import { AREA_ICON } from '@/components/workflow/toolIcons'
import { GROUND } from '@/components/ui/OutlineCard'
import { ConceptPopup } from '@/components/wiki/ConceptPopup'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { usePageHead } from '@/hooks/usePageHead'
import { TEMPLATE_PARAM, useWorkflowResolver, useWorkflows } from '@/hooks/useWorkflows'
import { backLabel, useBack, usePageLabel } from '@/hooks/useBack'
import { WorkflowLibrary } from '@/components/workflow/WorkflowLibrary'
import { subWorkflowChoices, workflowArea, workflowCover } from '@/lib/workflowLibrary'
import { TEMPLATES, TEMPLATE_PREFIX, setStrict, type Workflow, type WorkflowStep } from '@/lib/workflow'
import { cn } from '@/lib/utils'
import { INK_MENU, INK_MENU_ICON, inkMenuDanger, inkMenuItem } from '@/components/ui/ink'

const HEAD = {
  title: 'Workflows | Actuarial Notes',
  description: 'Connect sources, data, calculations and concepts into an actuarial workflow, and run it in the app or in Claude.',
  noindex: true,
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
      {currentId === id && <Steps key={id} workflow={workflow} />}
      <ConceptPopup />
    </div>
  )
}


/** A workflow in the library: its steps, kept by the library's store as they change. */
function Steps({ workflow }: { workflow: Workflow }) {
  const change = useWorkflows(s => s.update)
  const saveTemplate = useWorkflows(s => s.saveTemplate)
  const allWorkflows = useWorkflows(s => s.workflows)
  const resolve = useWorkflowResolver()
  const navigate = useNavigate()
  const library = useMemo(() => subWorkflowChoices(allWorkflows, workflow.id), [allWorkflows, workflow.id])
  const update = useCallback((edit: (wf: Workflow, now: number) => Workflow) => {
    change(edit)
    return useWorkflows.getState().workflows.find(w => w.id === workflow.id) ?? null
  }, [change, workflow.id])
  /**
   * Go into a sub-workflow, to work on it at full detail: its own steps, at
   * its own address, so Back comes up again. A template is copied into the
   * library first, and the step pointed at the copy, so what is changed inside
   * is what the step runs.
   */
  const goInto = (node: WorkflowStep, say: (text: string) => void) => {
    let ref = node.ref
    if (ref.startsWith(TEMPLATE_PREFIX)) {
      const template = TEMPLATES.find(t => TEMPLATE_PREFIX + t.id === ref)
      if (!template) return
      ref = saveTemplate(template)
      change((wf, now) => ({ ...wf, updatedAt: now, steps: wf.steps.map(n => (n.id === node.id ? { ...n, ref } : n)) }))
      say(`Saved a copy of ${template.title} to your library`)
    } else if (!resolve(ref)) {
      say('That workflow is no longer in your library')
      return
    }
    navigate(`/workflows/${ref}`)
  }
  return (
    <WorkflowEditor
      workflow={workflow}
      update={update}
      resolve={resolve}
      library={library}
      onOpenWorkflow={goInto}
      header={({ say, openClaude, clear }) => (
        <Header workflow={workflow} onClaude={openClaude} onDuplicated={() => say('Copied to your library')} onClear={clear} />
      )}
    />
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
  // The bar is a strip of the workflow's own cover: the picture on its card in the library.
  const area = useMemo(() => workflowArea(workflow), [workflow])
  const cover = useMemo(() => workflowCover(workflow), [workflow])
  const AreaIcon = AREA_ICON[area]
  const glass = cn(COVER_GLASS, 'inline-flex h-11 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white')
  return (
    <header className="sticky top-0 z-30 shrink-0 bg-black text-white" data-testid="workflow-header">
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <CoverArt seed={cover.seed} motif={cover.motif} hue={cover.colours} />
        <div className="absolute inset-0 bg-black/45" />
      </div>
      <div className="relative flex h-14 items-center gap-2 px-3">
        <button
          type="button"
          onClick={back.go}
          aria-label={backLabel(back)}
          title={backLabel(back)}
          className={cn(glass, 'w-11')}
          data-testid="workflow-back"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <span className={cn(COVER_GLASS, 'hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:flex')} aria-hidden>
          <AreaIcon className="h-5 w-5" />
        </span>
        <div className="relative min-w-0 flex-1">
          <button
            type="button"
            onClick={() => setMenuOpen(v => !v)}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="flex max-w-full items-center gap-1 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            data-testid="workflow-title"
          >
            <span className="min-w-0">
              <span className="block truncate text-[17px] font-bold leading-tight tracking-tight">{workflow.title}</span>
              <span className="block truncate text-[13px] tabular-nums text-white/90" data-testid="workflow-tally">
                {workflow.steps.length} {workflow.steps.length === 1 ? 'step' : 'steps'}
              </span>
            </span>
            <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
          </button>
          {menuOpen && <WorkflowMenu workflow={workflow} onDuplicated={onDuplicated} onClear={onClear} onClose={() => setMenuOpen(false)} />}
        </div>
        <button
          type="button"
          onClick={onClaude}
          className={cn(glass, 'min-w-11 gap-2 px-3 text-[15px] font-semibold sm:px-4')}
          data-testid="workflow-open-claude"
          aria-label="Run in Claude or ChatGPT"
        >
          <ClipboardCopy className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">Run in Claude or ChatGPT</span>
        </button>
      </div>
    </header>
  )
}

/** The workflow's own menu, off its title: rename it, copy it, empty it, delete it. */
function WorkflowMenu({ workflow, onDuplicated, onClear, onClose }: { workflow: Workflow; onDuplicated: () => void; onClear?: () => void; onClose: () => void }) {
  const duplicate = useWorkflows(s => s.duplicate)
  const remove = useWorkflows(s => s.remove)
  const rename = useWorkflows(s => s.rename)
  const update = useWorkflows(s => s.update)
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
          role="switch"
          aria-checked={!!workflow.strict}
          onClick={() => update((wf, now) => setStrict(wf, !wf.strict, now))}
          className={cn(row, 'items-start py-2.5')}
          data-testid="workflow-strict"
        >
          <span className={INK_MENU_ICON}><Octagon aria-hidden /></span>
          <span className="min-w-0 flex-1">
            <span className="block">Strict run</span>
            <span className="block text-[14px] font-normal leading-snug">Shows no result that rests on a default or missing number.</span>
          </span>
          <span className="shrink-0 font-bold" data-testid="workflow-strict-value">{workflow.strict ? 'On' : 'Off'}</span>
        </button>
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
