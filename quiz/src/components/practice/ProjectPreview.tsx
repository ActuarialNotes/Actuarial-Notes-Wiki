// The Projects card's popup for an exam with no project yet (roadmap X13,
// docs/projects-launch-plan.md): what a project is, shown as a demo case played
// through the four steps (ProjectDemo, each step a button),
// the kind planned for this exam and where it will be worked, and the way to
// Pro, which working a project is part of. What it says is lib/projectPreview.ts.

import { useId } from 'react'
import { Link } from 'react-router-dom'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { upgradePath } from '@/lib/upgradeBenefits'
import { projectPreview } from '@/lib/projectPreview'
import { useProjectProgrammes } from '@/hooks/useProjectsAccess'
import { ProjectDemo } from '@/components/practice/ProjectDemo'
import { cn } from '@/lib/utils'

export function ComingSoonTag({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center rounded-lg border-[1.5px] border-dashed border-foreground px-[7px] py-px text-[13px] font-bold", className)}>
      Coming soon
    </span>
  )
}

export function ProjectPreview({
  examKey,
  examLabel,
  isPro,
  onClose,
}: {
  /** The exam in focus; null with none, when the popup says nothing about one exam. */
  examKey: string | null
  examLabel: string | null
  isPro: boolean
  onClose: () => void
}) {
  const titleId = useId()
  const programmes = useProjectProgrammes()
  const canOpenProjects = programmes.length > 0
  const preview = examKey ? projectPreview(examKey) : null

  return (
    <Popup onClose={onClose} labelledBy={titleId} layer="z-[60]" className="sm:max-w-lg">
      <div className="flex flex-col gap-2" data-testid="project-preview">
        <ComingSoonTag className="self-start" />
        <PopupTitle id={titleId}>{examLabel ? `Projects for ${examLabel}` : 'Projects'}</PopupTitle>
      </div>

      <ProjectDemo key={examKey ?? "none"} examKey={examKey} />

      {preview && <section className="flex flex-col gap-2 rounded-[18px] border-[1.5px] border-border p-4" data-testid="project-preview-exam">
        <h3 className="text-base font-bold">On {examLabel}</h3>
        <p className="text-[15px] leading-snug">{preview.task}</p>
        <p className="text-[15px] leading-snug">{preview.graded}</p>
        <ul className="mt-1 flex flex-wrap gap-1.5" aria-label="Workspaces">
          {preview.workspaces.map(w => (
            <li key={w} className="rounded-full border-[1.5px] border-foreground px-3 py-0.5 text-sm font-semibold">{w}</li>
          ))}
        </ul>
      </section>}

      <p className="text-[15px] leading-snug" data-testid="project-preview-status">
        {examKey === 'P' || examKey === 'FM'
          ? 'We are testing these now.'
          : canOpenProjects ? 'We are building these now.' : 'We are building these now. Exam P and Exam FM are first.'}
        {' '}Every case is invented and says so, and the time limit and marking are ours, not the examining body’s.
      </p>

      <PopupFoot>
        {isPro ? (
          <p className="text-[15px] font-semibold" data-testid="project-preview-pro">
            Projects are part of Pro, so this one is yours when it opens.
          </p>
        ) : !canOpenProjects ? (
          // Nothing to buy yet: no way to Upgrade until Projects opens.
          <p className="text-[15px] font-semibold" data-testid="project-preview-later">
            Projects will be part of Pro when they open.
          </p>
        ) : (
          <>
            <p className="text-[15px]">Working a project is part of Pro. Reading a brief stays free.</p>
            <Link
              to={upgradePath('project')}
              onClick={onClose}
              className={cn(buttonVariants({ size: 'main' }), 'w-full')}
              data-testid="project-preview-upgrade"
            >
              Upgrade to Pro
            </Link>
          </>
        )}
        {canOpenProjects && (
          <Link
            to="/project"
            className={cn(buttonVariants({ variant: 'edge' }), 'w-full')}
            data-testid="project-preview-open"
          >
            {programmes.includes('pcpa') ? 'See the PCPA project' : 'See the projects that are open'}
          </Link>
        )}
      </PopupFoot>
    </Popup>
  )
}
