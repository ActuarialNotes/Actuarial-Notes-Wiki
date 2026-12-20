// Apply's home (`/apply`, docs/redesign-spec.md §7c.1): the places the notes
// are put to work, each a card whose heading is tapped into; under it, what
// the reader last touched there, a tap from being picked up again.
//
// The cards, in order (R19): **Projects** (the exam in focus's briefs and the
// attempt in progress; for an exam with no project yet, or no exam in focus, a card marked Coming
// soon whose popup previews the projects being built, roadmap X13), the
// reader's cohort team project as a row inside it, then **Workflows**, **Tools**
// (2026-12-19: the order work is done in — a project, the workflow it runs,
// the calculators a workflow is built from; both also open inside a project's
// workspace, `lib/project/workspaceApps.ts`) and **Jobs** (the career centres,
// boards and recruiters, lib/jobs.ts). Projects came back here from Practice (roadmap X12,
// revised 2026-11-29): a project is work, which is what Apply is for. What
// each card says is `lib/apply.ts`. Apply is the fourth of the places
// (lib/places.ts).

import { useMemo, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Briefcase, Calculator, FlaskConical, GraduationCap, Users, Workflow as WorkflowIcon } from 'lucide-react'
import { ApplyRow, CARD_LINK_FOCUS as FOCUS, PlaceCard } from '@/components/apply/ApplyParts'
import { StepBar } from '@/components/apply/StepBar'
import { ComingSoonTag, ProjectPreview } from '@/components/practice/ProjectPreview'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { LevelSquare } from '@/components/LevelSquare'
import { GROUND } from '@/components/ui/OutlineCard'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { ExamLogo } from '@/components/ExamLogo'
import { PROJECT_PROGRAMMES, programmeOf } from '@/data/projects'
import { projectCase } from '@/data/pcpaProjects'
import { useAuth } from '@/hooks/useAuth'
import { usePcpaAttempts } from '@/hooks/usePcpaAttempts'
import { useProjectSync } from '@/hooks/useProjectSync'
import { useSubscription } from '@/hooks/useSubscription'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useWorkflows } from '@/hooks/useWorkflows'
import { useWorkflowsAccess } from '@/hooks/useWorkflowsAccess'
import { useProjectsAccess } from '@/hooks/useProjectsAccess'
import { useToolsAccess } from '@/hooks/useToolsAccess'
import { openAttempts, projectExamRoute, projectExamsCount, projectsCount, recentTools, stepsLabel, toolsCount, workflowsCount } from '@/lib/apply'
import { attemptOverview, recordTally } from '@/lib/attemptOverview'
import { JOBS_ENABLED, TEAM_PROJECTS_ENABLED } from '@/lib/featureFlags'
import { useJobsFeed } from '@/hooks/useJobsFeed'
import { jobCities, postingsCount, remoteJobs, unplacedJobs } from '@/lib/jobs'
import { useTeamProjects } from '@/hooks/useTeamProjects'
import { ProgressBar, useProjectPicture } from '@/components/team/TeamParts'
import { ProjectPhoto, VaultPicture } from '@/components/team/TeamMedia'
import type { TeamPhoto } from '@/lib/teamProjects'
import {
  cohortName, cohortRoute, homeCohort, nextLine, ownProjectId, progressLabel, projectMilestones, projectProgress, teamProjectRoute,
} from '@/lib/teamProjects'
import { attemptRoute, visibleTo } from '@/lib/pcpaAttempt'
import { CATALOGUE_TOOLS } from '@/lib/toolCatalogue'
import { toolConcept, toolsForExam } from '@/lib/toolExam'
import { readRecent } from '@/lib/toolRecent'
import { toolBySlug, toolPath } from '@/lib/tools'
import { libraryWorkflows } from '@/lib/workflowLibrary'
import { cn } from '@/lib/utils'

/**
 * The reader's cohort and team project (docs/team-projects.md), for the
 * Projects card: null for anyone who is not a member of a cohort, so for
 * everyone else the card is unchanged. The way in for a new student is the
 * invite link their lead mentor sends.
 */
function useHomeTeam() {
  const { userId, ready, data } = useTeamProjects()
  if (!ready || !userId) return null
  const cohortId = homeCohort(data.memberships, userId)
  const cohort = cohortId ? data.cohorts.find(c => c.id === cohortId) : undefined
  if (!cohortId || !cohort) return null
  const program = data.programs.find(p => p.id === cohort.programId)
  const ownId = ownProjectId(data.memberships, userId, cohortId)
  const project = ownId ? data.projects.find(p => p.id === ownId) : undefined
  const progress = project ? projectProgress(project, data.state) : null
  return { cohortId, cohort, program, project, progress }
}

type HomeTeam = NonNullable<ReturnType<typeof useHomeTeam>>

/** The cohort as a row inside the Projects card, and the reader's team project under it. */
function TeamProjectRow({ team }: { team: HomeTeam }) {
  const { cohortId, cohort, program, project, progress } = team
  return (
    <div className="flex flex-col gap-3" data-testid="apply-team">
      <ApplyRow
        to={cohortRoute(cohortId)}
        leading={<Users className="h-5 w-5 shrink-0" aria-hidden />}
        label={cohortName(cohort, program)}
        className="min-h-0 font-semibold"
        testId="apply-team-open"
      />
      {project && progress && (
        <Link to={teamProjectRoute(cohortId, project.id)} className={cn('flex items-center gap-3.5 rounded-lg', FOCUS)} data-testid="apply-team-project">
          <TeamProjectPicture title={project.title} photo={project.brief.photos[0]} concepts={project.brief.objectives.flatMap(o => o.tasks.flatMap(t => t.concepts))} />
          <span className="flex min-w-0 flex-1 flex-col gap-1.5">
            <span className="truncate text-[13px]">{project.partner}</span>
            <span className="text-base font-semibold leading-tight">{project.title}</span>
            <span className="text-[13px]">{nextLine(projectMilestones(cohort, project), Date.now())}</span>
            <ProgressBar progress={progress} label={progressLabel(progress)} className="mt-0.5" />
          </span>
        </Link>
      )}
    </div>
  )
}

/** The project's picture at the head of its row: the figure its title names. */
function TeamProjectPicture({ title, concepts, photo }: { title: string; concepts: string[]; photo?: TeamPhoto }) {
  const picture = useProjectPicture(title, concepts)
  const [photoFailed, setPhotoFailed] = useState(false)
  if (photo && !photoFailed) {
    return <ProjectPhoto photo={photo} credit={false} onFail={() => setPhotoFailed(true)} className="h-[72px] w-[72px] shrink-0 rounded-[16px] border border-border" />
  }
  if (!picture) return null
  return (
    <span className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-[16px] border border-border bg-ground p-2">
      <VaultPicture src={picture.src} alt="" className="h-full w-full" />
    </span>
  )
}

/**
 * What the Projects card holds under its heading, each part apart: the
 * attempt in progress, the reader's cohort, and **Exams**, which opens a menu
 * of the exams there are projects for and goes to the one chosen.
 */
function ProjectsBody({ team, exams, children }: { team: HomeTeam | null; exams: boolean; children?: ReactNode }) {
  const parts = [
    children || null,
    team ? <TeamProjectRow key="team" team={team} /> : null,
    exams ? <ProjectExamsRow key="exams" /> : null,
  ].filter(Boolean)
  return (
    <div className="flex flex-col">
      {parts.map((part, i) => (
        <div key={i} className={cn(i > 0 && 'mt-3.5 border-t border-border pt-3.5')}>{part}</div>
      ))}
    </div>
  )
}

/** The Exams row and its menu: every exam with projects, each opening its briefs. */
function ProjectExamsRow() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  return (
    <>
      <ApplyRow
        onClick={() => setOpen(true)}
        leading={<GraduationCap className="h-5 w-5 shrink-0" aria-hidden />}
        label="Exams"
        value={projectExamsCount(PROJECT_PROGRAMMES.length)}
        className="min-h-0 font-semibold"
        testId="apply-project-exams"
      />
      {open && (
        <Popup onClose={() => setOpen(false)} label="Choose an exam">
          <PopupTitle className="mb-1">Choose an exam</PopupTitle>
          <p className="mb-4 text-[15px]">Pick the exam you want to do a project for.</p>
          <ListPanel>
            {PROJECT_PROGRAMMES.map(p => (
              <ListRow
                key={p.id}
                onClick={() => { setOpen(false); navigate(projectExamRoute(p.id)) }}
                leading={<ExamLogo examKey={p.examKey} size="md" />}
                title={p.label}
                subtitle={p.name}
                meta={p.briefs.length === 1 ? '1 brief' : `${p.briefs.length} briefs`}
                data-testid="apply-project-exam"
              />
            ))}
          </ListPanel>
        </Popup>
      )}
    </>
  )
}

function ProjectsCard({ examKey, team }: { examKey: string; team: HomeTeam | null }) {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const { isPro } = useSubscription()
  // An attempt started on another device shows here once the account has answered.
  useProjectSync(isPro ? userId : null)
  const attempts = usePcpaAttempts(s => s.attempts)
  // Attempts are Pro's: a reader without it has briefs to read, and nothing in progress.
  const open = useMemo(() => (isPro ? openAttempts(attempts.filter(a => visibleTo(a, userId) && programmeOf(a.caseId)?.examKey === examKey)) : []), [attempts, userId, isPro, examKey])
  const briefs = PROJECT_PROGRAMMES.filter(p => p.examKey === examKey).reduce((n, p) => n + p.briefs.length, 0)
  const latest = open[0]
  const brief = latest ? projectCase(latest.caseId) : undefined

  return (
    <PlaceCard to="/project" icon={FlaskConical} title="Projects" count={projectsCount(open.length, briefs)} testId="apply-projects">
      <ProjectsBody team={team} exams>
        {latest && brief && (
          <Link to={attemptRoute(latest.id)} className={cn('flex flex-col gap-2.5 rounded-lg', FOCUS)} data-testid="apply-attempt">
            <span className="truncate text-base font-semibold">{brief.title}</span>
            <StepBar overview={attemptOverview(latest, brief, recordTally(latest))} size="sm" />
          </Link>
        )}
      </ProjectsBody>
    </PlaceCard>
  )
}

function ProjectsComingSoon({ examKey, examLabel, team, exams }: { examKey: string | null; examLabel: string | null; team: HomeTeam | null; exams: boolean }) {
  const { isPro } = useSubscription()
  const [open, setOpen] = useState(false)
  return (
    <>
      <PlaceCard
        onOpen={() => setOpen(true)}
        icon={FlaskConical}
        title="Projects"
        tag={<ComingSoonTag />}
        count=""
        testId="apply-projects-soon"
      >
        {team || exams ? <ProjectsBody team={team} exams={exams} /> : null}
      </PlaceCard>
      {open && <ProjectPreview examKey={examKey} examLabel={examLabel} isPro={isPro} onClose={() => setOpen(false)} />}
    </>
  )
}

function ToolsCard() {
  const inPlan = useInTodaysPlan()
  const { active } = useExamInFocus()
  const { levelOf } = useConceptLevels()
  const forExam = useMemo(() => (active ? toolsForExam(CATALOGUE_TOOLS, active).length : 0), [active])
  const [recent] = useState(() => recentTools(readRecent(), slug => {
    const spec = toolBySlug(slug)
    return spec && spec.area !== 'data' ? spec : undefined
  }))

  return (
    <PlaceCard to="/tools" icon={Calculator} title="Tools" count={toolsCount(forExam, CATALOGUE_TOOLS.length, active?.examLabel ?? null)} testId="apply-tools">
      {recent.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label="Recent tools">
          {recent.map(spec => {
            const concept = toolConcept(spec)
            return (
              <li key={spec.id} className="min-w-0">
                <Link
                  to={toolPath(spec)}
                  className={cn('flex h-10 min-w-0 items-center gap-2 rounded-full border border-border px-3.5 text-sm font-medium transition-colors hover:border-foreground', FOCUS)}
                  data-testid="apply-recent-tool"
                >
                  {concept && <LevelSquare state={levelOf(concept)} size="xs" today={inPlan(concept)} />}
                  <span className="truncate">{spec.name}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </PlaceCard>
  )
}

function WorkflowsCard() {
  const workflows = useWorkflows(s => s.workflows)
  const saved = useMemo(() => libraryWorkflows(workflows), [workflows])
  const latest = saved[0]
  return (
    <PlaceCard to="/workflows" icon={WorkflowIcon} title="Workflows" count={workflowsCount(saved.length)} testId="apply-workflows">
      {latest && (
        <Link to={`/workflows/${latest.id}`} className={cn('flex flex-col gap-1 rounded-lg', FOCUS)} data-testid="apply-workflow">
          <span className="truncate text-base font-semibold">{latest.title}</span>
          <span className="text-sm">{stepsLabel(latest.nodes.length)}</span>
        </Link>
      )}
    </PlaceCard>
  )
}

/** Reads the cohort only where it can be shown, so no one else's Apply loads it. */
function TeamAware({ children }: { children: (team: HomeTeam | null) => ReactNode }) {
  return <>{children(useHomeTeam())}</>
}

/** The Projects card: the exam in focus's briefs, or Coming soon; the cohort's row inside either. */
function Projects({ projects, team }: { projects: boolean; team: HomeTeam | null }) {
  const { active, activeKey } = useExamInFocus()
  const hasProject = !!activeKey && PROJECT_PROGRAMMES.some(p => p.examKey === activeKey)
  return projects && activeKey && hasProject
    ? <ProjectsCard examKey={activeKey} team={team} />
    : <ProjectsComingSoon examKey={activeKey ?? null} examLabel={activeKey ? (active?.examLabel ?? 'this exam') : null} team={team} exams={projects} />
}

/** Jobs: how many postings the map has, once they are in. */
function JobsCard() {
  const { jobs } = useJobsFeed()
  const count = useMemo(() => postingsCount(jobs.length, jobCities(jobs).length, remoteJobs(jobs).length, unplacedJobs(jobs).length), [jobs])
  return <PlaceCard to="/apply/jobs" icon={Briefcase} title="Jobs" count={count} testId="apply-jobs" />
}

export default function Apply() {
  const workflows = useWorkflowsAccess()
  const projects = useProjectsAccess()
  const tools = useToolsAccess()
  return (
    <div className={cn(GROUND, 'min-h-dvh')}>
      <div className="mx-auto flex max-w-xl flex-col gap-2.5 px-3 pb-24 pt-6 sm:px-6 lg:pt-10" data-arrive="cascade">
        <h1 className="px-2 pb-3 text-[28px] font-bold tracking-tight">Apply</h1>
        {/* Projects is open to approved accounts alone (lib/projectsAccess.ts); everyone else keeps the Coming soon card.
            A cohort's team project is a project too, so it is a row inside the card. */}
        {TEAM_PROJECTS_ENABLED && projects
          ? <TeamAware>{team => <Projects projects={projects} team={team} />}</TeamAware>
          : <Projects projects={projects} team={null} />}
        {workflows && <WorkflowsCard />}
        {tools && <ToolsCard />}
        {JOBS_ENABLED && <JobsCard />}
      </div>
    </div>
  )
}
