// A figures project's tasks, drawn as a Community Project's are: grouped under
// what they are for, each a row with its status ring that opens a popup. One
// person works the project, so a ring says where a task stands and isn't
// pressed: the list is read off the attempt (`lib/figuresTasks.ts`).

import { useId, useState } from 'react'
import { CARD_LINK_FOCUS as FOCUS } from '@/components/apply/ApplyParts'
import { ConceptChips, SectionLabel } from '@/components/team/TeamParts'
import { Button } from '@/components/ui/button'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import type { ProjectCase } from '@/data/pcpaProjects'
import { attemptViewLabel, type AttemptView } from '@/lib/attemptViews'
import { loadWeights, weightsKey } from '@/lib/briefWeights'
import { figuresTasks, taskTally, type FiguresTask } from '@/lib/figuresTasks'
import type { ProjectAttempt } from '@/lib/pcpaAttempt'
import { TASK_STATUS_LABEL } from '@/lib/teamProjects'
import { cn } from '@/lib/utils'
import { ConceptFigures, PROJECT_PAGE, StatusDot } from './ProjectParts'

export function FiguresTasksView({ attempt, projectCase, openTask = null, onOpen }: {
  attempt: ProjectAttempt
  projectCase: ProjectCase
  /** A task to open at once: the brief's "up next". */
  openTask?: string | null
  onOpen: (view: AttemptView, section?: string) => void
}) {
  const [opened, setOpened] = useState<string | null>(openTask)
  const [sorted] = useState(() => Object.keys(loadWeights(weightsKey(projectCase.id, attempt.id), projectCase.stakeholders.length)).length)
  const groups = figuresTasks(attempt, projectCase, sorted)
  const all = groups.flatMap(g => g.tasks)
  const total = taskTally(all)
  const task = all.find(t => t.id === opened)
  return (
    <div className={PROJECT_PAGE} data-testid="project-tasks-view">
      <div className="flex items-baseline justify-between gap-3">
        <h1 className="text-[17px] font-bold">Tasks</h1>
        <span className="shrink-0 text-[13px] font-semibold tabular-nums" data-testid="project-tasks-count">{total.done} of {total.total} done</span>
      </div>
      <div className="flex flex-col gap-7">
        {groups.map(group => {
          const tally = taskTally(group.tasks)
          return (
            <section key={group.id} className="flex flex-col">
              <h2 className="flex items-baseline justify-between gap-3 border-b border-border pb-2">
                <span className="min-w-0 text-[15px] font-bold leading-snug">{group.title}</span>
                <span className="shrink-0 text-[13px] tabular-nums">{tally.done} of {tally.total} done</span>
              </h2>
              <ul className="flex flex-col">
                {group.tasks.map(t => (
                  <li key={t.id} className="flex items-center" data-testid="project-task" data-task={t.id} data-status={t.status}>
                    <span className="grid h-11 w-8 shrink-0 place-items-center justify-items-start"><StatusDot status={t.status} /></span>
                    <button
                      type="button"
                      onClick={() => setOpened(t.id)}
                      className={cn('flex min-h-[60px] min-w-0 flex-1 flex-col justify-center gap-0.5 rounded-[12px] px-1 py-2 text-left hover:bg-muted/60', FOCUS)}
                    >
                      <span className={cn('text-[16px] font-semibold leading-snug', t.status === 'done' && 'text-muted-foreground line-through')}>{t.title}</span>
                      {t.note && <span className="text-[13px] leading-snug">{t.note}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      {task && <TaskPopup task={task} delivered={attempt.submittedAt !== null} onOpen={onOpen} onClose={() => setOpened(null)} />}
    </div>
  )
}

/** A task, opened: what to do, where it stands, the concepts it draws on, and the way to where it is done. */
function TaskPopup({ task, delivered, onOpen, onClose }: { task: FiguresTask; delivered: boolean; onOpen: (view: AttemptView, section?: string) => void; onClose: () => void }) {
  const titleId = useId()
  const view: AttemptView = delivered && task.view === 'submit' ? 'results' : task.view
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex flex-col gap-5" data-testid="project-task-sheet">
        <div className="flex flex-col gap-2">
          <PopupTitle id={titleId}>{task.title}</PopupTitle>
          <p className="text-[15px] leading-snug">{task.body}</p>
          <p className="text-[14px] font-semibold leading-snug">{TASK_STATUS_LABEL[task.status]}{task.note ? ` · ${task.note}` : ''}</p>
        </div>
        {task.concepts.length > 0 && (
          // A concept opens in the reader, so the popup gets out of its way.
          <div className="flex flex-col gap-2.5" onClick={e => { if ((e.target as HTMLElement).closest('button')) onClose() }}>
            <SectionLabel>Draws on</SectionLabel>
            <ConceptFigures names={task.concepts} />
            <ConceptChips names={task.concepts} />
          </div>
        )}
      </div>
      <PopupFoot>
        <Button size="main" className="w-full" onClick={() => { onClose(); onOpen(view, task.section) }}>Open {attemptViewLabel(view, 'figures')}</Button>
      </PopupFoot>
    </Popup>
  )
}
