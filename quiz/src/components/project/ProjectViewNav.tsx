import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ProjectNavItem<V extends string> {
  value: V
  label: string
  icon: LucideIcon
}

/**
 * A project's views, as their own row under the top bar: each a large icon
 * over its name, in the order of the work. Five at most, so the row fits a
 * phone without scrolling; each takes an equal share of the width there, and
 * sits at its own width in the middle of a wide screen. A Community Project and
 * an exam project both draw it.
 */
export function ProjectViewNav<V extends string>({ items, value, onChange, testId }: {
  items: readonly ProjectNavItem<V>[]
  value: V
  onChange: (view: V) => void
  testId?: string
}) {
  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = items[(items.findIndex(i => i.value === value) + delta + items.length) % items.length].value
    onChange(next)
    e.currentTarget.querySelector<HTMLElement>(`[data-view="${next}"]`)?.focus()
  }

  return (
    <nav aria-label="Project view" className="shrink-0 border-b border-border bg-ground" data-testid={testId}>
      <div onKeyDown={onKeyDown} className="mx-auto flex max-w-xl gap-1 px-2 py-1.5">
        {items.map(({ value: view, label, icon: Icon }) => {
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
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
