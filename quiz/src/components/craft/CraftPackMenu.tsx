import { useEffect, useRef } from 'react'
import { Plus } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { ExamLogo } from '@/components/ExamLogo'
import { INK_MENU, INK_MENU_ADD, INK_MENU_DETAIL, INK_MENU_HEADING, inkMenuItem } from '@/components/ui/ink'
import type { CraftTopic } from '@/lib/conceptCraft'
import { cn } from '@/lib/utils'

export interface PackGroup {
  /** The exam_progress key — the logo and the colour. */
  exam: string
  /** "Exam P", "Exam MAS-I" — as the ladder names it. */
  name: string
  topics: CraftTopic[]
}

/**
 * **The starter packs** — what the board's **+** opens: every exam section the
 * vault makes a topic of (`craftTopics`), under its exam's logo, in ladder
 * order. Picking one adds its seeds to the board; a pack already on the board
 * carries the checkmark and can't be added twice. A menu hung up from the button
 * (bottom right of the board), scrolling in place rather than covering it.
 */
export function CraftPackMenu({
  groups,
  added,
  onAdd,
  onClose,
}: {
  groups: readonly PackGroup[]
  /** Topic ids already on the board. */
  added: ReadonlySet<string>
  onAdd: (topic: CraftTopic) => void
  onClose: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const target = e.target as Element | null
      // The + itself toggles the menu; leave that click to it.
      if (target?.closest('[data-craft-add]')) return
      if (ref.current && !ref.current.contains(target)) onClose()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div
      ref={ref}
      role="menu"
      aria-label="Starter packs"
      data-testid="craft-pack-menu"
      className={cn(INK_MENU, 'paper-drop absolute bottom-full right-0 z-50 mb-3 flex max-h-[min(60dvh,34rem)] w-[min(22rem,calc(100vw-1.5rem))] flex-col')}
    >
      <p className={cn(INK_MENU_HEADING, 'shrink-0 pb-3 text-[17px]')}>Add a starter pack</p>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-1 [scrollbar-width:thin]">
        {groups.map(group => (
          <section key={group.name} aria-label={group.name} className="divide-y divide-border border-b border-border last:border-b-0">
            <h3 className={cn(INK_MENU_HEADING, 'sticky top-0 z-10 flex items-center gap-2 bg-ground')}>
              <ExamLogo examKey={group.exam} size="sm" />
              {group.name}
            </h3>
            {group.topics.map(t => {
              const isAdded = added.has(t.id)
              return (
                <button
                  key={t.id}
                  type="button"
                  role="menuitem"
                  disabled={isAdded}
                  aria-disabled={isAdded}
                  onClick={() => onAdd(t)}
                  data-testid="craft-pack"
                  data-pack={t.id}
                  // Added is marked by its checkmark, so the row isn't dimmed as disabled.
                  className={inkMenuItem(false, 'disabled:opacity-100')}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">{t.title}</span>
                    <span className={cn(INK_MENU_DETAIL, 'truncate tabular-nums')}>
                      {t.concepts.length} concepts{t.weight ? ` · ${t.weight} of the exam` : ''}
                    </span>
                  </span>
                  {isAdded ? (
                    <CheckMark className="h-5 w-5 text-foreground" label="On the board" />
                  ) : (
                    <span className={INK_MENU_ADD} aria-hidden>
                      <Plus />
                    </span>
                  )}
                </button>
              )
            })}
          </section>
        ))}
      </div>
    </div>
  )
}
