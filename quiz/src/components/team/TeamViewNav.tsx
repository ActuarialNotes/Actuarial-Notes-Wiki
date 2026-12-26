import { ClipboardList, Code2, Database, ListChecks, Users, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TEAM_VIEW_LABEL, teamViewsFor, type TeamView } from '@/lib/teamProjects'

const VIEW_ICON: Record<TeamView, LucideIcon> = {
  brief: ClipboardList,
  tasks: ListChecks,
  data: Database,
  code: Code2,
  team: Users,
}

/**
 * A team project's views, as their own row under the top bar: each a large
 * icon over its name, in the order of the work. Five at most, so the row fits a
 * phone without scrolling; each takes an equal share of the width there, and
 * sits at its own width in the middle of a wide screen.
 */
export function TeamViewNav({ value, onChange, canEdit }: {
  value: TeamView
  onChange: (view: TeamView) => void
  canEdit: boolean
}) {
  const views = teamViewsFor(canEdit)

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = views[(views.indexOf(value) + delta + views.length) % views.length]
    onChange(next)
    e.currentTarget.querySelector<HTMLElement>(`[data-view="${next}"]`)?.focus()
  }

  return (
    <nav aria-label="Project view" className="shrink-0 border-b border-border bg-ground" data-testid="team-view-nav">
      <div onKeyDown={onKeyDown} className="mx-auto flex max-w-xl gap-1 px-2 py-1.5">
        {views.map(view => {
          const Icon = VIEW_ICON[view]
          const active = view === value
          return (
            <button
              key={view}
              type="button"
              data-view={view}
              aria-current={active ? 'page' : undefined}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(view)}
              className={cn(
                'flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                active ? 'bg-pick text-pick-foreground' : 'text-foreground hover:bg-foreground/5',
              )}
            >
              <Icon className="h-6 w-6 shrink-0" strokeWidth={active ? 2.25 : 1.75} aria-hidden />
              <span className={cn('max-w-full truncate text-[12px] leading-none', active ? 'font-semibold' : 'font-medium')}>
                {TEAM_VIEW_LABEL[view]}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
