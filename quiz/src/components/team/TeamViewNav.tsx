import { Fragment, useLayoutEffect, useRef, useState } from 'react'
import { BookOpen, Code2, Database, FileCheck2, LayoutGrid, ListChecks, Users, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TEAM_VIEW_LABEL, pageInView, teamViewStagesFor, type TeamView } from '@/lib/teamProjects'

const VIEW_ICON: Record<TeamView, LucideIcon> = {
  overview: LayoutGrid,
  tasks: ListChecks,
  code: Code2,
  data: Database,
  deliverables: FileCheck2,
  team: Users,
  brief: BookOpen,
}

/**
 * A team project's views, as their own row under the top bar: each view a
 * large icon over its name, in stages (Plan, then Work). On a phone each stage
 * is a page of the row: a swipe brings the next stage with all its views, and
 * the stages are named under the row, the one in view marked, each a tap away.
 * On a wide screen the stages sit side by side with a rule between.
 */
export function TeamViewNav({ value, onChange, canEdit }: {
  value: TeamView
  onChange: (view: TeamView) => void
  canEdit: boolean
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const stages = teamViewStagesFor(canEdit)
  const order = stages.flatMap(g => g.views)
  const stageOfValue = Math.max(0, stages.findIndex(g => g.views.includes(value)))
  const [page, setPage] = useState(stageOfValue)

  const onScroll = () => {
    const el = scroller.current
    if (el) setPage(pageInView(el.scrollLeft, el.clientWidth, stages.length))
  }

  // Open the stage that holds the open view (at once the first time, then sliding).
  const first = useRef(true)
  useLayoutEffect(() => {
    const el = scroller.current
    if (!el || el.scrollWidth <= el.clientWidth + 1) return
    const smooth = !first.current && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    first.current = false
    if (pageInView(el.scrollLeft, el.clientWidth, stages.length) !== stageOfValue) {
      el.scrollTo({ left: stageOfValue * el.clientWidth, behavior: smooth ? 'smooth' : 'auto' })
    }
    setPage(stageOfValue)
  }, [stageOfValue, stages.length])

  const goToStage = (i: number) => {
    const el = scroller.current
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' })
    setPage(i)
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = order[(order.indexOf(value) + delta + order.length) % order.length]
    onChange(next)
    scroller.current?.querySelector<HTMLElement>(`[data-view="${next}"]`)?.focus()
  }

  return (
    <nav aria-label="Project view" className="shrink-0 border-b border-border bg-ground" data-testid="team-view-nav">
      <div
        ref={scroller}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        data-no-swipe=""
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] sm:justify-center sm:gap-2 sm:px-2 [&::-webkit-scrollbar]:hidden"
      >
        {stages.map((stage, gi) => (
          <Fragment key={stage.name}>
            {gi > 0 && <span aria-hidden className="my-3 hidden w-px shrink-0 bg-border sm:block" />}
            <div
              role="group"
              aria-label={stage.name}
              data-stage={stage.name}
              className="flex w-full shrink-0 snap-start gap-1 px-2 py-1.5 sm:w-auto sm:px-0"
            >
              {stage.views.map(view => {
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
                      'flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-1.5 transition-colors sm:min-w-[76px] sm:flex-none sm:px-3',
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
          </Fragment>
        ))}
      </div>
      {stages.length > 1 && (
        <div className="flex gap-2 px-3 pb-1.5 sm:hidden" data-testid="team-view-stages">
          {stages.map((stage, i) => {
            const shown = i === page
            return (
              <button
                key={stage.name}
                type="button"
                aria-label={`${stage.name}: ${stage.views.map(v => TEAM_VIEW_LABEL[v]).join(', ')}`}
                aria-pressed={shown}
                data-pick-slide="none"
                onClick={() => goToStage(i)}
                className="flex flex-1 flex-col gap-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className={cn('text-[11px] leading-none', shown ? 'font-semibold text-foreground' : 'font-medium text-foreground/50')}>
                  {stage.name}
                </span>
                <span className={cn('h-[3px] w-full rounded-full transition-colors', shown ? 'bg-foreground' : 'bg-foreground/15')} />
              </button>
            )
          })}
        </div>
      )}
    </nav>
  )
}
