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
import { AttemptOverviewView } from '@/components/project/AttemptOverviewView'
import { ProjectTopBar, WindowPill } from '@/components/project/ProjectTopBar'
import { queueOpenFile } from '@/components/project/workspaceTabs'
import { FiguresBrief } from '@/components/project/FiguresBrief'
import { FiguresTasksView } from '@/components/project/FiguresTasks'
import { FiguresDataView } from '@/components/project/FiguresData'
import { FiguresDeliverView } from '@/components/project/FiguresDeliverView'
import { ProjectViewNav } from '@/components/project/ProjectViewNav'
import { FiguresResultsView } from '@/components/project/FiguresResultsView'
import { projectCase as findCase, projectKind } from '@/data/pcpaProjects'
import { useAuth } from '@/hooks/useAuth'
import { useOpenProgrammes } from '@/hooks/useOpenProgrammes'
import { useAttempt, usePcpaAttempts } from '@/hooks/usePcpaAttempts'
import { usePcpaWorkspace, type SeedFile } from '@/hooks/usePcpaWorkspace'
import { useProjectRuntime } from '@/hooks/useProjectRuntime'
import { attemptPhase, attemptRoute, caseDataVersion, dataMoved, starterScript, type ProjectAttempt } from '@/lib/pcpaAttempt'
import { ATTEMPT_VIEW_ICON, attemptViewLabel, attemptViewTab, attemptViews, resolveAttemptView, viewParam, type AttemptView } from '@/lib/attemptViews'
import { generateCase } from '@/lib/pcpaData'
import { toCsv } from '@/lib/csv'

/**
 * One project attempt: its overview (the way in, while it is open —
 * `AttemptOverviewView`), the materials, the workspace, the report, submission
 * and — once submitted — the results. They are views of one page (the
 * `view` search parameter), not pages of their own: switching between them is the
 * candidate moving between windows of one project, and a query-only change
 * doesn't slide the sheet (`lib/viewTransition.ts`).
 *
 * A figures brief (Exams P, FM and MAS-I) has a Community Project's shape
 * instead: it opens on its brief, under a row of views (Brief, Tasks, Data,
 * Code, Deliver), with no overview.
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
  const programmes = useOpenProgrammes()
  const [params, setParams] = useSearchParams()
  // What a link inside the project asked a view to open on: a task, or a part of the brief.
  const [focus, setFocus] = useState<string | null>(null)
  const [now, setNow] = useState(() => Date.now())

  const phase = attempt ? attemptPhase(attempt, now) : 'open'
  const briefCase = attempt ? findCase(attempt.caseId) : undefined
  const kind = briefCase ? projectKind(briefCase) : 'model'
  const view = resolveAttemptView(params.get('view'), phase, kind)
  const tab = attemptViewTab(view, phase)

  const setView = useCallback((next: AttemptView, on: string | null = null) => {
    setFocus(on)
    setParams(p => {
      const out = new URLSearchParams(p)
      // A figures brief's opening view needs no address of its own.
      if (kind === 'figures' && next === resolveAttemptView(null, next === 'results' ? 'submitted' : phase, kind)) out.delete('view')
      else out.set('view', viewParam(next, kind))
      return out
    }, { replace: true })
  }, [setParams, phase, kind])

  useEffect(() => {
    if (!attempt) return
    // An open attempt's data follow its brief: files kept from before a brief's
    // data were changed are drawn again, so what is worked is what is graded.
    void openWorkspace(attempt.id, () => seedFiles(attempt), { redraw: attempt.submittedAt === null })
    // Only the attempt's identity matters here; its record changes constantly.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt?.id, openWorkspace])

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
  const programme = programmes.find(p => p.briefs.some(b => b.id === attempt.caseId))
  // An exam whose projects aren't open to this reader has no attempts to show.
  if (!projectCase || !programme) return <Navigate to="/project" replace />

  const locked = phase !== 'open'
  const fullHeight = view === 'workspace' || view === 'report'

  const figures = kind === 'figures'
  const tabs = attemptViews(phase, kind).map(value => {
    const Icon = ATTEMPT_VIEW_ICON[value]
    const name = attemptViewLabel(value, kind)
    return { value, label: <><Icon className="h-4 w-4" /><span className="hidden sm:inline">{name}</span></>, ariaLabel: name }
  })

  const openFile = (path: string) => { queueOpenFile(attempt.id, path); setView('workspace') }

  if (view === 'overview') {
    return (
      <div className="h-[100dvh] overflow-y-auto">
        <AttemptOverviewView attempt={attempt} projectCase={projectCase} phase={phase} now={now} onOpen={v => setView(v)} />
      </div>
    )
  }

  return (
    <div className="flex h-[100dvh] flex-col">
      <ProjectTopBar
        overviewTo={figures || phase === 'submitted' ? undefined : attemptRoute(attempt.id)}
        backTo="/project"
        backLabel="Projects"
        title={projectCase.title}
        subtitle={`${programme.label} Project · ${projectCase.company}`}
        right={<WindowPill attempt={attempt} now={now} compact submitted={figures ? 'Delivered' : undefined} />}
      >
        {!figures && (
          <SegmentedControl<AttemptView>
            size="sm"
            pill
            label="Project view"
            value={tab}
            onChange={v => setView(v)}
            options={tabs}
            className="w-full max-w-md"
          />
        )}
      </ProjectTopBar>
      {figures && (
        <ProjectViewNav<AttemptView>
          items={attemptViews(phase, kind).map(value => ({ value, label: attemptViewLabel(value, kind), icon: ATTEMPT_VIEW_ICON[value] }))}
          value={view}
          onChange={v => setView(v)}
          testId="project-view-nav"
        />
      )}
      {dataMoved(attempt) && (
        <Notice
          className="mx-3 mt-2 shrink-0"
          title="This brief's data have changed since you started. Check your figures against the new files."
          onDismiss={() => update(attempt.id, { dataVersion: caseDataVersion(attempt.caseId) })}
        />
      )}
      {!persistent && (
        <Notice
          className="mx-3 mt-2 shrink-0"
          title="This browser isn't letting the app store files, so the project's files last only while this tab is open."
        />
      )}
      {/* Keyed by the view, so each opens at its top and not where the last one was scrolled to. */}
      <div key={view} className={fullHeight ? 'min-h-0 flex-1' : 'min-h-0 flex-1 overflow-y-auto'}>
        {status !== 'ready' ? (
          <div className="flex items-center gap-2 p-8 text-[15px]">
            <Loader2 className="h-4 w-4 animate-spin" /> Preparing the project files…
          </div>
        ) : view === 'tasks' ? (
          <FiguresTasksView attempt={attempt} projectCase={projectCase} openTask={focus} onOpen={setView} />
        ) : view === 'data' ? (
          <FiguresDataView projectCase={projectCase} onOpenFile={openFile} />
        ) : view === 'brief' && figures ? (
          <FiguresBrief
            attempt={attempt}
            projectCase={projectCase}
            section={focus}
            onOpen={v => setView(v)}
            onOpenTask={id => setView('tasks', id)}
            onOpenFile={openFile}
          />
        ) : view === 'brief' ? (
          <BriefView attempt={attempt} projectCase={projectCase} onOpenFile={openFile} />
        ) : view === 'workspace' ? (
          <WorkspaceView attempt={attempt} />
        ) : view === 'report' ? (
          <ReportView attempt={attempt} projectCase={projectCase} locked={locked} />
        ) : view === 'submit' ? (
          figures
            ? <FiguresDeliverView attempt={attempt} projectCase={projectCase} onDelivered={() => setView('results')} />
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
