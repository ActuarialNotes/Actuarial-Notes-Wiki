import { useCallback, useEffect, useState } from 'react'
import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { Notice } from '@/components/ui/Notice'
import { BriefView } from '@/components/project/BriefView'
import { WorkspaceView } from '@/components/project/WorkspaceView'
import { ReportView } from '@/components/project/ReportView'
import { SubmitView } from '@/components/project/SubmitView'
import { ResultsView } from '@/components/project/ResultsView'
import { AnswersDock } from '@/components/project/AnswersDock'
import { figuresProgress } from '@/lib/figureGrade'
import { Button } from '@/components/ui/button'
import { ProjectTopBar, WindowPill } from '@/components/project/ProjectTopBar'
import { queueOpenFile } from '@/components/project/workspaceTabs'
import { FiguresSubmitView } from '@/components/project/FiguresSubmitView'
import { FiguresResultsView } from '@/components/project/FiguresResultsView'
import { projectCase as findCase, projectKind } from '@/data/pcpaProjects'
import { programmeOf } from '@/data/projects'
import { useAuth } from '@/hooks/useAuth'
import { useAttempt, usePcpaAttempts } from '@/hooks/usePcpaAttempts'
import { usePcpaWorkspace, type SeedFile } from '@/hooks/usePcpaWorkspace'
import { useProjectRuntime } from '@/hooks/useProjectRuntime'
import { attemptPhase, starterScript, type ProjectAttempt } from '@/lib/pcpaAttempt'
import { ATTEMPT_VIEW_ICON, ATTEMPT_VIEW_LABEL, attemptViewTab, attemptViews, loadLastView, resolveAttemptView, saveLastView, type AttemptView } from '@/lib/attemptViews'
import { generateCase } from '@/lib/pcpaData'
import { toCsv } from '@/lib/csv'

/**
 * One project attempt: the brief, the workspace, the report, delivery and —
 * once submitted — the results. It opens on the brief the first time and on
 * the view it was left on after that. They are views of one page (the
 * `view` search parameter), not pages of their own: switching between them is the
 * candidate moving between windows of one project, and a query-only change
 * doesn't slide the sheet (`lib/viewTransition.ts`).
 *
 * The page owns the attempt's session: it opens the workspace's files — drawing
 * the data sets the first time — and stops the R and Python sessions when the
 * candidate leaves.
 */

/** Minutes of inactivity after which the workspace stops counting time. */
const IDLE_MS = 2 * 60_000
const TICK_MS = 30_000

/**
 * The files an attempt starts with, dated to its start so that any later edit
 * — on this device or another — is newer than they are.
 */
function seedFiles(attempt: ProjectAttempt): SeedFile[] {
  const projectCase = findCase(attempt.caseId)
  const generated = generateCase(attempt.caseId, attempt.seed)
  const updatedAt = attempt.startedAt
  const starter = projectCase ? [{ ...starterScript(attempt.language, projectCase), readOnly: false, updatedAt }] : []
  return [
    ...generated.tables.map(t => ({ path: `data/${t.file}`, text: toCsv(t.columns, t.rows), readOnly: true, updatedAt })),
    ...starter,
  ]
}

export default function ProjectAttemptPage() {
  const { attemptId } = useParams()
  const { user } = useAuth()
  const attempt = useAttempt(attemptId, user?.id ?? null)
  const update = usePcpaAttempts(s => s.update)
  const openWorkspace = usePcpaWorkspace(s => s.open)
  const closeWorkspace = usePcpaWorkspace(s => s.close)
  const status = usePcpaWorkspace(s => s.status)
  const persistent = usePcpaWorkspace(s => s.persistent)
  const shutdown = useProjectRuntime(s => s.shutdown)
  const [params, setParams] = useSearchParams()
  const [now, setNow] = useState(() => Date.now())

  const phase = attempt ? attemptPhase(attempt, now) : 'open'
  const briefCase = attempt ? findCase(attempt.caseId) : undefined
  const kind = briefCase ? projectKind(briefCase) : 'model'
  const view = resolveAttemptView(params.get('view'), phase, kind, attempt?.briefReadAt !== undefined ? loadLastView(attempt.id) : null)
  const tab = attemptViewTab(view, phase)

  const setView = useCallback((next: AttemptView) => {
    setParams(p => {
      const out = new URLSearchParams(p)
      out.set('view', next)
      return out
    }, { replace: true })
  }, [setParams])

  useEffect(() => {
    if (!attempt) return
    void openWorkspace(attempt.id, () => seedFiles(attempt))
    // Only the attempt's identity matters here; its record changes constantly.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt?.id, openWorkspace])

  useEffect(() => {
    if (attempt?.id) saveLastView(attempt.id, view)
  }, [attempt?.id, view])

  // Whether the candidate has been past the brief: what its foot button says.
  const [started, setStarted] = useState(() => !!attemptId && !['brief', null].includes(loadLastView(attemptId)))
  useEffect(() => { if (view !== 'brief') setStarted(true) }, [view])

  useEffect(() => () => {
    closeWorkspace()
    shutdown()
  }, [closeWorkspace, shutdown])

  // The first time the brief is on screen: what the overview's "Brief read" reads.
  const briefShown = view === 'brief' && status === 'ready' && !!attempt && attempt.briefReadAt === undefined && phase !== 'submitted'
  const attemptKey = attempt?.id
  useEffect(() => {
    if (briefShown && attemptKey) update(attemptKey, { briefReadAt: Date.now() })
  }, [briefShown, attemptKey, update])


  // The clock the countdown reads, and the time spent working.
  useEffect(() => {
    if (!attempt) return
    let lastActivity = Date.now()
    const mark = () => { lastActivity = Date.now() }
    const events = ['keydown', 'pointerdown', 'wheel'] as const
    for (const e of events) window.addEventListener(e, mark, { passive: true })
    const id = window.setInterval(() => {
      const t = Date.now()
      setNow(t)
      const current = usePcpaAttempts.getState().attempts.find(a => a.id === attempt.id)
      if (current && attemptPhase(current, t) === 'open' && document.visibilityState === 'visible' && t - lastActivity < IDLE_MS) {
        update(attempt.id, a => ({ activeMs: a.activeMs + TICK_MS }))
      }
    }, TICK_MS)
    return () => {
      window.clearInterval(id)
      for (const e of events) window.removeEventListener(e, mark)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt?.id, update])

  if (!attempt) return <Navigate to="/project" replace />
  const projectCase = findCase(attempt.caseId)
  if (!projectCase) return <Navigate to="/project" replace />

  const locked = phase !== 'open'
  const fullHeight = view === 'workspace' || view === 'report'

  const figures = kind === 'figures'
  const programme = programmeOf(projectCase.id)
  const progress = figures ? figuresProgress(attempt, projectCase) : null
  const tabs = attemptViews(phase, kind).map(value => {
    const Icon = ATTEMPT_VIEW_ICON[value]
    const name = ATTEMPT_VIEW_LABEL[value]
    const count = value === 'submit' && progress ? `${progress.filled}/${progress.total}` : null
    return {
      value,
      label: <><Icon className="hidden h-4 w-4 sm:inline" /><span>{name}</span>{count && <span className="text-xs font-bold tabular-nums" data-testid="deliver-count">{count}</span>}</>,
      ariaLabel: name,
    }
  })
  // Practice has no clock to watch, and the brief says so: on a phone the tabs take the row.
  const quietPill = phase === 'open' && attempt.deadline === null

  return (
    <div className="flex h-[100dvh] flex-col">
      <ProjectTopBar
        backTo="/project"
        backLabel="Projects"
        title={projectCase.title}
        subtitle={`${programme?.label ?? 'PCPA'} Project · ${projectCase.company}`}
        right={quietPill ? <span className="hidden md:inline-flex"><WindowPill attempt={attempt} now={now} compact /></span> : <WindowPill attempt={attempt} now={now} compact />}
      >
        <SegmentedControl<AttemptView>
          size="sm"
          pill
          label="Project view"
          value={tab}
          onChange={setView}
          options={tabs}
          className={figures ? 'w-full max-w-sm' : 'w-full max-w-md'}
        />
      </ProjectTopBar>
      {!persistent && (
        <Notice
          className="mx-3 mt-2 shrink-0"
          title="This browser isn't letting the app store files, so the project's files last only while this tab is open."
        />
      )}
      <div className={fullHeight ? 'min-h-0 flex-1' : 'min-h-0 flex-1 overflow-y-auto'}>
        {status !== 'ready' ? (
          <div className="flex items-center gap-2 p-8 text-[15px]">
            <Loader2 className="h-4 w-4 animate-spin" /> Preparing the project files…
          </div>
        ) : view === 'brief' ? (
          <div className="flex min-h-full flex-col">
            <div className="flex-1">
              <BriefView attempt={attempt} projectCase={projectCase} onOpenFile={path => { queueOpenFile(attempt.id, path); setView('workspace') }} />
            </div>
            {phase === 'open' && (
              <div className="sticky bottom-0 shrink-0 border-t border-border bg-ground px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
                <Button size="main" className="mx-auto flex w-full max-w-xl" onClick={() => setView('workspace')} data-testid="brief-continue">
                  {started ? 'Continue work' : 'Start work'}
                </Button>
              </div>
            )}
          </div>
        ) : view === 'workspace' ? (
          <div className="flex h-full min-h-0 flex-col">
            <div className="min-h-0 flex-1"><WorkspaceView attempt={attempt} /></div>
            {figures && phase === 'open' && <AnswersDock attempt={attempt} projectCase={projectCase} onDeliver={() => setView('submit')} />}
          </div>
        ) : view === 'report' ? (
          <ReportView attempt={attempt} projectCase={projectCase} locked={locked} />
        ) : view === 'submit' ? (
          figures
            ? <FiguresSubmitView attempt={attempt} projectCase={projectCase} onSubmitted={() => setView('results')} />
            : <SubmitView attempt={attempt} projectCase={projectCase} onSubmitted={() => setView('results')} />
        ) : figures ? (
          <FiguresResultsView attempt={attempt} projectCase={projectCase} onOpenWorkspace={() => setView('workspace')} />
        ) : (
          <ResultsView attempt={attempt} projectCase={projectCase} onOpenWorkspace={() => setView('workspace')} />
        )}
      </div>
    </div>
  )
}
