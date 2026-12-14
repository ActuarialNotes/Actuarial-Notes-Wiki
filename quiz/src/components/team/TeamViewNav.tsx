import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BookOpen, Code2, Database, FileCheck2, LayoutGrid, ListChecks, Users, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { scrollThumb } from '@/lib/scrollThumb'
import { TEAM_VIEW_LABEL, teamViewGroupsFor, type TeamView } from '@/lib/teamProjects'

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
 * large icon over its name, grouped Work and Project with a rule between. On a
 * phone the row scrolls sideways, edges fading where more is off screen, and a
 * thin bar under it says where along the row the reader is. The open view is
 * kept in sight.
 */
export function TeamViewNav({ value, onChange, canEdit }: {
  value: TeamView
  onChange: (view: TeamView) => void
  canEdit: boolean
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const [thumb, setThumb] = useState<{ left: number; width: number } | null>(null)
  const groups = teamViewGroupsFor(canEdit)
  const order = groups.flatMap(g => g.views)

  const measure = useCallback(() => {
    const el = scroller.current
    if (el) setThumb(scrollThumb(el.scrollLeft, el.scrollWidth, el.clientWidth))
  }, [])

  useLayoutEffect(() => {
    measure()
    const el = scroller.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [measure])

  // Keep the open view on screen, centred where the row allows it.
  useEffect(() => {
    const el = scroller.current?.querySelector<HTMLElement>(`[data-view="${value}"]`)
    el?.scrollIntoView?.({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [value])

  function onKeyDown(e: React.KeyboardEvent) {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = order[(order.indexOf(value) + delta + order.length) % order.length]
    onChange(next)
    scroller.current?.querySelector<HTMLElement>(`[data-view="${next}"]`)?.focus()
  }

  const fadeLeft = thumb && thumb.left > 0.5
  const fadeRight = thumb && thumb.left + thumb.width < 99.5

  return (
    <nav aria-label="Project view" className="relative shrink-0 border-b border-border bg-ground" data-testid="team-view-nav">
      <div
        ref={scroller}
        onScroll={measure}
        onKeyDown={onKeyDown}
        data-no-swipe=""
        className="flex snap-x snap-proximity items-stretch gap-1 overflow-x-auto px-2 py-1.5 [scrollbar-width:none] sm:justify-center [&::-webkit-scrollbar]:hidden"
      >
        {groups.map((group, gi) => (
          <Fragment key={group.name}>
            {gi > 0 && <span aria-hidden className="mx-1 my-2 w-px shrink-0 bg-border" />}
            <div role="group" aria-label={group.name} className="flex shrink-0 gap-1">
              {group.views.map(view => {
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
                      'flex min-w-[68px] shrink-0 snap-center flex-col items-center justify-center gap-1 rounded-2xl px-3 py-1.5 transition-colors',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      active ? 'bg-pick text-pick-foreground' : 'text-foreground hover:bg-foreground/5',
                    )}
                  >
                    <Icon className="h-6 w-6" strokeWidth={active ? 2.25 : 1.75} aria-hidden />
                    <span className={cn('text-[12px] leading-none', active ? 'font-semibold' : 'font-medium')}>
                      {TEAM_VIEW_LABEL[view]}
                    </span>
                  </button>
                )
              })}
            </div>
          </Fragment>
        ))}
      </div>
      {fadeLeft && <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-ground to-transparent" />}
      {fadeRight && <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-ground to-transparent" />}
      {thumb && (
        <div aria-hidden className="absolute inset-x-3 bottom-0.5 h-[3px] overflow-hidden rounded-full bg-foreground/10">
          <div className="absolute inset-y-0 rounded-full bg-foreground" style={{ left: `${thumb.left}%`, width: `${thumb.width}%` }} />
        </div>
      )}
    </nav>
  )
}
