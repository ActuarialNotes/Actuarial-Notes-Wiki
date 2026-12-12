// Apply's home (`/apply`, docs/redesign-spec.md §7c.1): the places the notes
// are put to work, each a card whose heading is tapped into; under it, what
// the reader last touched there, a tap from being picked up again.
//
// The cards, in order (R19): **Projects** (the exam in focus's briefs and the
// attempt in progress; for an exam with no project yet, or no exam in focus, a card marked Coming
// soon whose popup previews the projects being built, roadmap X13), **Tools**
// and **Workflows**. Projects came back here from Practice (roadmap X12,
// revised 2026-11-29): a project is work, which is what Apply is for. What
// each card says is `lib/apply.ts`. Apply is the fourth of the places
// (lib/places.ts).

import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calculator, FlaskConical, Workflow as WorkflowIcon } from 'lucide-react'
import { CARD_LINK_FOCUS as FOCUS, PlaceCard } from '@/components/apply/ApplyParts'
import { StepBar } from '@/components/apply/StepBar'
import { ComingSoonTag, ProjectPreview } from '@/components/practice/ProjectPreview'
import { useInTodaysPlan } from '@/hooks/useTodayConcepts'
import { LevelSquare } from '@/components/LevelSquare'
import { GROUND } from '@/components/ui/OutlineCard'
import { PROJECT_PROGRAMMES } from '@/data/projects'
import { projectCase } from '@/data/pcpaProjects'
import { useAuth } from '@/hooks/useAuth'
import { usePcpaAttempts } from '@/hooks/usePcpaAttempts'
import { useProjectSync } from '@/hooks/useProjectSync'
import { useSubscription } from '@/hooks/useSubscription'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useWorkflows } from '@/hooks/useWorkflows'
import { useWorkflowsAccess } from '@/hooks/useWorkflowsAccess'
import { openAttempts, projectsCount, recentTools, stepsLabel, toolsCount, workflowsCount } from '@/lib/apply'
import { attemptOverview, recordTally } from '@/lib/attemptOverview'
import { TOOLS_ENABLED, TOOLS_LISTED } from '@/lib/featureFlags'
import { attemptRoute, visibleTo } from '@/lib/pcpaAttempt'
import { CATALOGUE_TOOLS } from '@/lib/toolCatalogue'
import { toolConcept, toolsForExam } from '@/lib/toolExam'
import { readRecent } from '@/lib/toolRecent'
import { toolBySlug, toolPath } from '@/lib/tools'
import { libraryWorkflows } from '@/lib/workflowLibrary'
import { cn } from '@/lib/utils'

function ProjectsCard({ examKey }: { examKey: string }) {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const { isPro } = useSubscription()
  // An attempt started on another device shows here once the account has answered.
  useProjectSync(isPro ? userId : null)
  const attempts = usePcpaAttempts(s => s.attempts)
  // Attempts are Pro's: a reader without it has briefs to read, and nothing in progress.
  const open = useMemo(() => (isPro ? openAttempts(attempts.filter(a => visibleTo(a, userId))) : []), [attempts, userId, isPro])
  const briefs = PROJECT_PROGRAMMES.filter(p => p.examKey === examKey).reduce((n, p) => n + p.briefs.length, 0)
  const latest = open[0]
  const brief = latest ? projectCase(latest.caseId) : undefined

  return (
    <PlaceCard to="/project" icon={FlaskConical} title="Projects" count={projectsCount(open.length, briefs)} testId="apply-projects">
      {latest && brief && (
        <Link to={attemptRoute(latest.id)} className={cn('flex flex-col gap-2.5 rounded-lg', FOCUS)} data-testid="apply-attempt">
          <span className="truncate text-base font-semibold">{brief.title}</span>
          <StepBar overview={attemptOverview(latest, brief.questions, recordTally(latest))} size="sm" />
        </Link>
      )}
    </PlaceCard>
  )
}

function ProjectsComingSoon({ examKey, examLabel }: { examKey: string | null; examLabel: string | null }) {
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
      />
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

export default function Apply() {
  const workflows = useWorkflowsAccess()
  const { active, activeKey } = useExamInFocus()
  const hasProject = !!activeKey && PROJECT_PROGRAMMES.some(p => p.examKey === activeKey)
  return (
    <div className={cn(GROUND, 'min-h-dvh')}>
      <div className="mx-auto flex max-w-xl flex-col gap-2.5 px-3 pb-24 pt-6 sm:px-6 lg:pt-10">
        <h1 className="px-2 pb-3 text-[28px] font-bold tracking-tight">Apply</h1>
        {activeKey && hasProject
          ? <ProjectsCard examKey={activeKey} />
          : <ProjectsComingSoon examKey={activeKey ?? null} examLabel={activeKey ? (active?.examLabel ?? 'this exam') : null} />}
        {TOOLS_ENABLED && TOOLS_LISTED && <ToolsCard />}
        {workflows && <WorkflowsCard />}
      </div>
    </div>
  )
}
