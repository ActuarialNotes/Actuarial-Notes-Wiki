// Apply's home (`/apply`, docs/redesign-spec.md §7c.1): the places the notes
// are put to work, each a card whose heading is tapped into; under it, what
// the reader last touched there, a tap from being picked up again.
//
// Projects moved to Practice's home (roadmap X12): a project is practice for
// an exam. What each card says is `lib/apply.ts`. Apply is the fourth of the
// places (lib/places.ts).

import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calculator, Workflow as WorkflowIcon } from 'lucide-react'
import { CARD_LINK_FOCUS as FOCUS, PlaceCard } from '@/components/apply/ApplyParts'
import { LevelSquare } from '@/components/LevelSquare'
import { GROUND } from '@/components/ui/OutlineCard'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useWorkflows } from '@/hooks/useWorkflows'
import { useWorkflowsAccess } from '@/hooks/useWorkflowsAccess'
import { recentTools, stepsLabel, toolsCount, workflowsCount } from '@/lib/apply'
import { TOOLS_ENABLED, TOOLS_LISTED } from '@/lib/featureFlags'
import { CATALOGUE_TOOLS } from '@/lib/toolCatalogue'
import { toolConcept, toolsForExam } from '@/lib/toolExam'
import { readRecent } from '@/lib/toolRecent'
import { toolBySlug, toolPath } from '@/lib/tools'
import { libraryWorkflows } from '@/lib/workflowLibrary'
import { cn } from '@/lib/utils'

function ToolsCard() {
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
                  {concept && <LevelSquare state={levelOf(concept)} size="xs" />}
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
  return (
    <div className={cn(GROUND, 'min-h-dvh')}>
      <div className="mx-auto flex max-w-xl flex-col gap-2.5 px-3 pb-24 pt-6 sm:px-6 lg:pt-10">
        <h1 className="px-2 pb-3 text-[28px] font-bold tracking-tight">Apply</h1>
        {TOOLS_ENABLED && TOOLS_LISTED && <ToolsCard />}
        {workflows && <WorkflowsCard />}
      </div>
    </div>
  )
}
