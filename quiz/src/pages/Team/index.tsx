import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Compass, GraduationCap, HeartHandshake, Landmark, Loader2 } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { ContactFields } from '@/components/team/TeamContact'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Notice } from '@/components/ui/Notice'
import { ProjectTopBar } from '@/components/project/ProjectTopBar'
import { TeamViewNav } from '@/components/team/TeamViewNav'
import { WorkspaceView } from '@/components/project/WorkspaceView'
import { ProjectCardLink, SectionLabel, TermLine } from '@/components/team/TeamParts'
import {
  BriefView, DataView, TasksView, TeamMembersView, type TeamEditor,
} from '@/components/team/TeamViews'
import { TeamImportDialog } from '@/components/team/TeamImportDialog'
import { usePcpaWorkspace } from '@/hooks/usePcpaWorkspace'
import { useProjectRuntime } from '@/hooks/useProjectRuntime'
import { redeemTeamInvite, teamWrites, useTeamProjects, type TeamData } from '@/hooks/useTeamProjects'
import {
  JOIN_KIND, VOLUNTEER_ROLE, VOLUNTEER_ROLES, cleanContact, contactError, hasContact, joinKindOf, joinRoleFromParam, joinRoleLabel, joinRoleParam,
  type ContactDetails, type JoinKind, type JoinRole,
  TEAM_JOIN, canEditProject, cohortName, cohortRoute, milestoneDate, termHeadline, homeCohort, isCohortAdmin, isCohortWide, isOwnProject,
  isProjectMentor, membershipsIn, nextLine, projectTeam, updateLine, nextMilestone, orderProjects, ownProjectId, progressLabel,
  projectMilestones, projectProgress, resolveTeamView, teamProjectRoute, teamSection,
  termTimeline, type TeamProject, type TeamSection, type TeamView,
} from '@/lib/teamProjects'
import { teamSeedFiles, teamWorkspaceId } from '@/lib/teamWorkspace'

/**
 * Team projects (docs/team-projects.md), one lazy chunk for its four screens:
 * `/apply/team` (to the reader's cohort, or the join screen), `/apply/team/join`,
 * a cohort's page and one project's page with its views. Everything comes from
 * `useTeamProjects`, which row-level security fills only for members: an
 * account that hasn't joined sees the join screen and nothing else.
 */
export default function Team() {
  const { cohortId, projectId } = useParams()
  const { pathname } = useLocation()
  const team = useTeamProjects()
  if (pathname === TEAM_JOIN) return <JoinPage team={team} />
  if (!team.ready) return <Loading />
  if (!team.userId) return <JoinPage team={team} />
  if (!cohortId) {
    const home = homeCohort(team.data.memberships, team.userId)
    return <Navigate to={home ? cohortRoute(home) : TEAM_JOIN} replace />
  }
  const cohort = team.data.cohorts.find(c => c.id === cohortId)
  if (!cohort) return <Navigate to={TEAM_JOIN} replace />
  if (!projectId) return <CohortPage data={team.data} userId={team.userId} cohortId={cohortId} />
  const project = team.data.projects.find(p => p.id === projectId && p.cohortId === cohortId)
  if (!project) return <Navigate to={cohortRoute(cohortId)} replace />
  return <ProjectPage data={team.data} userId={team.userId} project={project} />
}

function Loading() {
  return (
    <div className="flex items-center gap-2 p-8 text-[15px]">
      <Loader2 className="h-4 w-4 animate-spin" /> Loading…
    </div>
  )
}

const PAGE = 'mx-auto flex w-full max-w-2xl flex-col gap-5 px-4 pb-16 pt-5 sm:px-6'

// ---------------------------------------------------------------------------
// Joining

type JoinStep = 'role' | 'code' | 'contact'

/** One choice on the join screen, as a row that picks it. */
function PickRow({ on, label, line, icon: Icon, onPick, testId }: {
  on: boolean
  label: string
  line: string
  icon: typeof GraduationCap
  onPick: () => void
  testId: string
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onPick}
      className={cn(
        'flex w-full items-center gap-3.5 rounded-[18px] bg-ground px-4 py-3.5 text-left',
        on ? 'border-2 border-foreground' : 'border-[1.5px] border-border',
      )}
      data-testid={testId}
    >
      <span className={cn('grid h-11 w-11 shrink-0 place-items-center rounded-full', on ? 'bg-foreground text-background' : 'border-[1.5px] border-foreground')}>
        <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[17px] font-semibold">{label}</span>
        <span className="text-[14px] leading-snug">{line}</span>
      </span>
      {on ? <CheckMark className="h-6 w-6 shrink-0 text-foreground" /> : <span className="h-6 w-6 shrink-0" />}
    </button>
  )
}

const VOLUNTEER_ICON = { 'team-mentor': Compass, 'steering-committee': Landmark } as const

/**
 * Joining a cohort, in three steps: who the reader is joining as (a student, or
 * a volunteer: a mentor or on the steering committee), the invite code, then the
 * contact details they give the cohort. The code decides whether the choice is
 * allowed (`redeem_team_invite`); the details are saved once they are in.
 */
function JoinPage({ team }: { team: ReturnType<typeof useTeamProjects> }) {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()
  const linked = joinRoleFromParam(params.get('as'))
  const [role, setRole] = useState<JoinRole | null>(linked)
  const [kind, setKind] = useState<JoinKind | null>(linked ? joinKindOf(linked) : null)
  const [code, setCode] = useState(params.get('code') ?? '')
  const [step, setStep] = useState<JoinStep>(linked && params.get('code') && team.userId ? 'contact' : linked ? 'code' : 'role')
  const [contact, setContact] = useState<ContactDetails>({ email: user?.email ?? '' })
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const home = team.userId ? homeCohort(team.data.memberships, team.userId) : null
  const contactProblem = contactError(contact)

  // The account's email arrives after a sign-in: fill it in if the field is still empty.
  useEffect(() => {
    if (user?.email) setContact(c => (c.email ? c : { ...c, email: user.email }))
  }, [user?.email])

  const pickKind = (next: JoinKind) => {
    setKind(next)
    setError(null)
    if (next === 'student') setRole('student')
    else if (role === 'student') setRole(null)
  }

  function next(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (step === 'role') { if (role) setStep('code'); return }
    if (step === 'code') {
      if (code.trim().length < 6 || !role) return
      if (!team.userId) {
        const back = `${location.pathname}?code=${encodeURIComponent(code.trim())}&as=${joinRoleParam(role)}`
        navigate('/auth', { state: { from: back } })
        return
      }
      setStep('contact')
      return
    }
    void join()
  }

  async function join() {
    if (!role || contactProblem || busy) return
    setBusy(true)
    const result = await redeemTeamInvite(code, role)
    if ('error' in result) {
      setBusy(false)
      setError(result.error)
      // A code for the other kind of member: go back to the choice.
      setStep(/students|volunteers/.test(result.error) ? 'role' : 'code')
      return
    }
    await team.refresh()
    if (hasContact(cleanContact(contact)) && team.userId) await teamWrites.saveContact(result.cohortId, team.userId, contact)
    navigate(cohortRoute(result.cohortId), { replace: true })
  }

  const steps: JoinStep[] = ['role', 'code', 'contact']
  const at = steps.indexOf(step)
  const back = () => { setError(null); setStep(steps[Math.max(0, at - 1)]!) }
  const ready = step === 'role' ? !!role : step === 'code' ? code.trim().length >= 6 : !contactProblem && !busy

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <ProjectTopBar backTo="/apply" backLabel="Apply" title="Join Community Projects" />
      <form onSubmit={next} className={PAGE} data-testid="team-join" data-step={step}>
        <ol className="flex gap-1.5" aria-label={`Step ${at + 1} of 3`}>
          {steps.map((s, i) => <li key={s} className={cn('h-1.5 flex-1 rounded-full', i <= at ? 'bg-foreground' : 'bg-border')} />)}
        </ol>
        {home && (
          <Notice title="You're already in a cohort." actions={<Button variant="edge" type="button" onClick={() => navigate(cohortRoute(home))}>Open it</Button>} />
        )}

        {step === 'role' && (
          <>
            <h1 className="text-[26px] font-bold leading-tight">Who are you joining as?</h1>
            <div role="radiogroup" aria-label="Joining as" className="flex flex-col gap-2.5">
              {(['student', 'volunteer'] as const).map(k => (
                <PickRow key={k} on={kind === k} label={JOIN_KIND[k].label} line={JOIN_KIND[k].line} icon={k === 'student' ? GraduationCap : HeartHandshake} onPick={() => pickKind(k)} testId={`team-join-as-${k}`} />
              ))}
            </div>
            {kind === 'volunteer' && (
              <section className="flex flex-col gap-2.5">
                <SectionLabel>How you're volunteering</SectionLabel>
                <div role="radiogroup" aria-label="How you're volunteering" className="flex flex-col gap-2.5">
                  {VOLUNTEER_ROLES.map(r => {
                    const v = VOLUNTEER_ROLE[r as keyof typeof VOLUNTEER_ROLE]
                    return <PickRow key={r} on={role === r} label={v.label} line={v.line} icon={VOLUNTEER_ICON[r as keyof typeof VOLUNTEER_ICON]} onPick={() => { setRole(r); setError(null) }} testId={`team-join-role-${r}`} />
                  })}
                </div>
              </section>
            )}
          </>
        )}

        {step === 'code' && role && (
          <>
            <h1 className="text-[26px] font-bold leading-tight">Your invite code</h1>
            <p className="text-[17px] leading-snug">
              {role === 'student'
                ? 'Your program\'s lead mentor gives each student a code. It adds you to your cohort, and the lead mentor then puts you on a project.'
                : role === 'team-mentor'
                  ? 'The lead mentor gives each volunteer a code. It adds you to the cohort as a mentor, and the lead mentor then puts you with a team.'
                  : 'The lead mentor gives each volunteer a code. It adds you to the cohort\'s steering committee, where you can read every project.'}
            </p>
            <label className="flex flex-col gap-2">
              <SectionLabel>Invite code</SectionLabel>
              <Input
                value={code}
                onChange={e => setCode(e.target.value)}
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck={false}
                placeholder="ABCD-1234"
                aria-invalid={error ? true : undefined}
                autoFocus
                data-testid="team-join-code"
              />
            </label>
            <p className="text-[15px]">Joining as <b>{joinRoleLabel(role)}</b>.</p>
          </>
        )}

        {step === 'contact' && role && (
          <>
            <h1 className="text-[26px] font-bold leading-tight">How can people reach you?</h1>
            <p className="text-[17px] leading-snug">Your cohort sees these on each project's Team tab: your team, the mentors and the steering committee. Change them there any time.</p>
            <ContactFields value={contact} onChange={setContact} disabled={busy} />
            {contactProblem && <p className="text-[15px] text-answer-incorrect">{contactProblem}</p>}
          </>
        )}

        {error && <p className="text-[15px] text-answer-incorrect" role="alert" data-testid="team-join-error">{error}</p>}
        <div className="flex gap-2.5">
          {at > 0 && <Button type="button" variant="edge" size="main" onClick={back} data-testid="team-join-back">Back</Button>}
          <Button type="submit" size="main" className="flex-1" disabled={!ready} data-testid={step === 'contact' ? 'team-join-submit' : 'team-join-next'}>
            {busy ? 'Joining…' : step === 'contact' ? 'Join' : step === 'code' && !team.userId ? 'Sign in to continue' : 'Continue'}
          </Button>
        </div>
      </form>
    </div>
  )
}

// ---------------------------------------------------------------------------
// A cohort: the term, the reader's project first, the others read only

function CohortPage({ data, userId, cohortId }: { data: TeamData; userId: string; cohortId: string }) {
  const cohort = data.cohorts.find(c => c.id === cohortId)!
  const program = data.programs.find(p => p.id === cohort.programId)
  const now = Date.now()
  const own = ownProjectId(data.memberships, userId, cohortId)
  const projects = orderProjects(data.projects.filter(p => p.cohortId === cohortId), own)
  const milestones = projectMilestones(cohort)
  const timeline = termTimeline(cohort, milestones, now)
  const upcoming = milestones.filter(m => nextMilestone([m], now)).slice(0, 3)
  const mine = membershipsIn(data.memberships, userId, cohortId)
  const waiting = !own && mine.every(m => m.role === 'student' || m.role === 'team-mentor')
  // A mentor reads the cohort by its updates: each card says whether this week's is in.
  const wide = isCohortWide(data.memberships, userId, cohortId)

  const card = (p: TeamProject) => {
    const mineToo = p.id === own
    const progress = projectProgress(p, data.state)
    return (
      <ProjectCardLink
        key={p.id}
        to={teamProjectRoute(cohortId, p.id)}
        title={p.title}
        partner={p.partner}
        own={mineToo}
        tag={mineToo ? 'Your project' : canEditProject(data.memberships, userId, p) ? undefined : 'Read only'}
        line={mineToo ? nextLine(projectMilestones(cohort, p), now) : wide ? updateLine(data.state, p.id, now) : undefined}
        progress={{ progress, label: progressLabel(progress) }}
        photo={p.brief.photos[0]}
        concepts={[...new Set(p.brief.objectives.flatMap(o => o.tasks.flatMap(t => t.concepts)))]}
        testId="team-project-card"
      />
    )
  }
  const ownProject = projects.find(p => p.id === own)
  const others = projects.filter(p => p.id !== own)

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <ProjectTopBar backTo="/apply" backLabel="Apply" title={cohortName(cohort, program)} subtitle={program?.host} />
      <div className={PAGE} data-testid="team-cohort" data-arrive="cascade">
        {ownProject && card(ownProject)}
        {waiting && <Notice title="Your lead mentor hasn't put you on a project yet. The projects below are read only until then." />}
        <TermLine
          timeline={timeline}
          upcoming={upcoming}
          headline={termHeadline(timeline, cohort, now)}
          starts={milestoneDate({ date: cohort.startsOn })}
          ends={milestoneDate({ date: timeline.points.reduce((end, p) => (p.milestone.date > end ? p.milestone.date : end), cohort.endsOn) })}
        />
        {others.length > 0 && (
          <section className="flex flex-col gap-2.5">
            <SectionLabel className="px-1">{ownProject ? 'Other projects' : 'Projects'}</SectionLabel>
            {others.map(card)}
          </section>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// A project: its views, and the team's code

function ProjectPage({ data, userId, project }: { data: TeamData; userId: string; project: TeamProject }) {
  const [params, setParams] = useSearchParams()
  const canEdit = canEditProject(data.memberships, userId, project)
  const own = isOwnProject(data.memberships, userId, project)
  const view = resolveTeamView(params.get('view'), canEdit)
  const section = teamSection(params.get('view'))
  const cohort = data.cohorts.find(c => c.id === project.cohortId)!
  const now = Date.now()
  const milestones = useMemo(() => projectMilestones(cohort, project), [cohort, project])
  const inCohort = data.memberships.filter(m => m.cohortId === project.cohortId)
  const members = inCohort.filter(m => m.projectId === project.id && (m.role === 'student' || m.role === 'team-mentor'))
  const mentors = inCohort.filter(m => m.role === 'lead-mentor' || m.role === 'faculty-lead')
  const steering = inCohort.filter(m => m.role === 'steering-committee')
  const names = useMemo(() => new Map(inCohort.map(m => [m.userId, m.displayName || 'A member'])), [inCohort])
  const editor: TeamEditor | null = canEdit ? {
    userId,
    author: names.get(userId) ?? '',
    team: projectTeam(data.memberships, project.id),
    mentor: isProjectMentor(data.memberships, userId, project),
    admin: isCohortAdmin(data.memberships, userId, project.cohortId),
  } : null

  // Views are one history entry: switching replaces it, so Back leaves the project.
  // A section is a part of the brief, which opens it (`BriefView`'s `section`).
  const setView = (next: TeamView | TeamSection) => {
    setParams(p => {
      const q = new URLSearchParams(p)
      if (next === 'brief') q.delete('view')
      else q.set('view', next)
      return q
    }, { replace: true })
  }

  return (
    <div className="flex h-[100dvh] flex-col">
      {/* The bar and the views are one sticky block: on a phone whose page
          scrolls at all (iOS's toolbar, the keyboard), the views stay under the bar
          rather than sliding beneath it. */}
      <div className="sticky top-0 z-20 shrink-0">
        <ProjectTopBar backTo={cohortRoute(project.cohortId)} backLabel="Cohort" title={project.title} subtitle={project.partner} />
        <TeamViewNav value={view} onChange={setView} canEdit={canEdit} />
      </div>
      {!canEdit && (
        <Notice className="mx-3 mt-2 shrink-0" title="You're reading another team's project. Only its team changes it." />
      )}
      {view === 'code' ? (
        <div className="min-h-0 flex-1">
          <TeamCode project={project} who={names.get(userId) ?? ''} />
        </div>
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto">
          {view === 'brief' ? <BriefView project={project} state={data.state} milestones={milestones} now={now} onOpen={setView} editor={editor} names={names} own={own || canEdit} section={section} />
            : view === 'tasks' ? <TasksView project={project} state={data.state} milestones={milestones} now={now} editor={editor} names={names} />
            : view === 'data' ? <DataView project={project} state={data.state} editor={editor} now={now} />
            : <TeamMembersView project={project} state={data.state} milestones={milestones} names={names} members={members} mentors={mentors} steering={steering} editor={editor} now={now} userId={userId} />}
        </div>
      )}
    </div>
  )
}

/**
 * The team's R, Python and spreadsheet workspace: the PCPA simulator's, opened
 * on the project's shared files (`team:<project id>`, synced to `team_files`),
 * with an import that asks where data came from (TeamImportDialog).
 */
function TeamCode({ project, who }: { project: TeamProject; who: string }) {
  const open = usePcpaWorkspace(s => s.open)
  const close = usePcpaWorkspace(s => s.close)
  const status = usePcpaWorkspace(s => s.status)
  const persistent = usePcpaWorkspace(s => s.persistent)
  const shutdown = useProjectRuntime(s => s.shutdown)
  const [importing, setImporting] = useState<File[] | null>(null)
  const id = teamWorkspaceId(project.id)

  useEffect(() => {
    void open(id, () => teamSeedFiles(project.title))
    return () => { close(); shutdown() }
  }, [id, project.title, open, close, shutdown])

  if (status !== 'ready') {
    return <div className="flex items-center gap-2 p-8 text-[15px]"><Loader2 className="h-4 w-4 animate-spin" /> Opening the team's files…</div>
  }
  return (
    <div className="flex h-full flex-col" data-testid="team-code">
      {!persistent && (
        <Notice className="mx-3 mt-2 shrink-0" title="This browser isn't letting the app store files. Your changes still reach your team while this tab is open." />
      )}
      <div className="min-h-0 flex-1">
        <WorkspaceView attempt={{ id, language: 'r' }} onUpload={list => setImporting(Array.from(list))} />
      </div>
      {importing && (
        <TeamImportDialog files={importing} sources={project.brief.dataSources} who={who} onClose={() => setImporting(null)} />
      )}
    </div>
  )
}
