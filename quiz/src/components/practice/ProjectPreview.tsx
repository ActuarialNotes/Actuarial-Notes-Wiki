// The Projects card's popup for an exam with no project yet (roadmap X13,
// docs/exam-projects.md): what a project is, the four steps it is played in,
// the kind planned for this exam and where it will be worked, and the way to
// Pro, which working a project is part of. What it says is lib/projectPreview.ts.

import { useId } from 'react'
import { Link } from 'react-router-dom'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { upgradePath } from '@/lib/upgradeBenefits'
import { PROJECT_LOOP, projectPreview } from '@/lib/projectPreview'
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
  const preview = examKey ? projectPreview(examKey) : null

  return (
    <Popup onClose={onClose} labelledBy={titleId} layer="z-[60]" className="sm:max-w-lg">
      <div className="flex flex-col gap-2" data-testid="project-preview">
        <ComingSoonTag className="self-start" />
        <PopupTitle id={titleId}>{examLabel ? `Projects for ${examLabel}` : 'Projects'}</PopupTitle>
        <p className="text-[15px] leading-relaxed">
          A project is a case to work from start to finish: a brief from someone who needs an answer,
          a data set drawn from a model we know, and a result graded against the truth behind the data.
        </p>
      </div>

      <ol className="flex flex-col gap-2.5" aria-label="How a project is played">
        {PROJECT_LOOP.map((step, i) => (
          <li key={step.title} className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground text-sm font-bold tabular-nums">
              {i + 1}
            </span>
            <span className="text-[15px] leading-snug">
              <span className="font-semibold">{step.title}.</span> {step.body}
            </span>
          </li>
        ))}
      </ol>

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
        {preview?.pilot
          ? 'We are building these now, and Exam 5 is first: a reserve review and a rate indication.'
          : 'We are building these now. Exam 5 is first, and the other exams follow.'}
        {' '}Every case is invented and says so, and the time limit and marking are ours, not the examining body’s.
      </p>

      <div className="flex flex-col gap-2.5">
        {isPro ? (
          <p className="text-[15px] font-semibold" data-testid="project-preview-pro">
            Projects are part of Pro, so this one is yours when it opens.
          </p>
        ) : (
          <>
            <p className="text-[15px]">Working a project is part of Pro. Reading a brief stays free.</p>
            <Link
              to={upgradePath('project')}
              className={cn(buttonVariants({ size: 'main' }), 'w-full')}
              data-testid="project-preview-upgrade"
            >
              Upgrade to Pro
            </Link>
          </>
        )}
        <Link
          to="/project"
          className={cn(buttonVariants({ variant: 'edge' }), 'w-full')}
          data-testid="project-preview-pcpa"
        >
          See the PCPA project
        </Link>
      </div>
    </Popup>
  )
}
