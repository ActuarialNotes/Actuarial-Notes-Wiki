// A project's brief, laid out: an outline of chips held at the top, the lead
// (what the brief opens on), then every part of it as a folded card that names
// itself and says in a line what is inside. The chips mark the part being read
// as the brief scrolls and open the one chosen. Community Projects and exam
// projects both draw it, each handing it its own parts.

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, ChevronsDownUp, ChevronsUpDown, type LucideIcon } from 'lucide-react'
import { CARD_LINK_FOCUS as FOCUS } from '@/components/apply/ApplyParts'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { activeSectionIndex } from '@/lib/scrollSpy'
import { cn } from '@/lib/utils'
import { PROJECT_PAGE } from './ProjectParts'

export interface FoldSpec<Id extends string> {
  id: Id
  title: string
  /** What is inside, in a line, while it is folded. */
  summary: string
}

/** Open sections per brief, for the session: switching views keeps the brief as it was. */
const openByBrief = new Map<string, Set<string>>()

/** The nearest ancestor that scrolls: the project page's view pane. */
function scrollParent(el: HTMLElement | null): HTMLElement | null {
  for (let node = el?.parentElement ?? null; node; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node)
    if (overflowY === 'auto' || overflowY === 'scroll') return node
  }
  return null
}

export function FoldedBrief<Id extends string>({ id, sections, icons, lead, body, testId, openOn, startOpen = [] }: {
  /** What the open cards are remembered under: the project, or the attempt. */
  id: string
  sections: readonly FoldSpec<Id>[]
  icons: Record<Id, LucideIcon>
  /** What is drawn between the outline and the cards, handed the way to a part. */
  lead: (goTo: (id: Id) => void) => ReactNode
  body: (id: Id) => ReactNode
  /** The test ids' stem: `<stem>-view`, `<stem>-outline`, `<stem>-chip-<id>`, `<stem>-<id>`. */
  testId: string
  /** A part a link asked to open on. */
  openOn?: string | null
  /** The parts open the first time the brief is read. */
  startOpen?: readonly Id[]
}) {
  const [open, setOpen] = useState<Set<string>>(() => new Set(openByBrief.get(id) ?? startOpen))
  const [active, setActive] = useState<Id | null>(sections[0]?.id ?? null)
  const rootRef = useRef<HTMLDivElement>(null)
  const chipsRef = useRef<HTMLElement>(null)
  const sectionEls = useRef(new Map<Id, HTMLElement>())
  const pendingScroll = useRef<Id | null>(null)
  const holdUntil = useRef(0)

  useEffect(() => { openByBrief.set(id, open) }, [id, open])

  // Follow the scroll: the outline marks the section being read.
  useEffect(() => {
    const scroller = scrollParent(rootRef.current)
    if (!scroller) return
    let frame = 0
    const measure = () => {
      frame = 0
      if (Date.now() < holdUntil.current) return
      const top = scroller.getBoundingClientRect().top
      const ids = sections.map(x => x.id)
      const tops = ids.map(x => (sectionEls.current.get(x)?.getBoundingClientRect().top ?? Infinity) - top)
      const index = activeSectionIndex({ tops, anchor: Math.min(140, scroller.clientHeight * 0.25), scrollTop: scroller.scrollTop, clientHeight: scroller.clientHeight, scrollHeight: scroller.scrollHeight })
      if (index >= 0) setActive(ids[index])
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure) }
    scroller.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
    // The sections are fixed for a brief.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  // Bring what was chosen into view once it has opened.
  useLayoutEffect(() => {
    const target = pendingScroll.current
    if (!target) return
    pendingScroll.current = null
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    sectionEls.current.get(target)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }, [open, active])

  // Keep the current chip in view.
  useEffect(() => {
    const row = chipsRef.current
    const chip = row?.querySelector<HTMLElement>(`[data-chip="${active}"]`)
    if (!row || !chip) return
    row.scrollTo?.({ left: chip.offsetLeft - row.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' })
  }, [active])

  const goTo = (target: Id) => {
    holdUntil.current = Date.now() + 700
    pendingScroll.current = target
    setActive(target)
    setOpen(prev => new Set(prev).add(target))
  }

  // A link to a part opens the brief on it.
  useEffect(() => {
    const target = sections.find(x => x.id === openOn)
    if (target) goTo(target.id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openOn])

  const toggle = (target: Id) => {
    setOpen(prev => {
      const next = new Set(prev)
      if (next.has(target)) next.delete(target)
      else next.add(target)
      return next
    })
    setActive(target)
  }
  const allOpen = sections.length > 0 && sections.every(x => open.has(x.id))
  const toggleAll = () => setOpen(allOpen ? new Set() : new Set(sections.map(x => x.id)))
  const setRef = (target: Id) => (el: HTMLElement | null) => {
    if (el) sectionEls.current.set(target, el)
    else sectionEls.current.delete(target)
  }

  return (
    <div ref={rootRef} className={PROJECT_PAGE} data-testid={`${testId}-view`}>
      {sections.length > 1 && (
        <nav
          ref={chipsRef}
          aria-label="Brief outline"
          className="sticky top-0 z-10 -mx-4 -mb-2 -mt-5 flex gap-2 overflow-x-auto bg-ground px-4 pb-2 pt-3 [scrollbar-width:none] sm:-mx-6 sm:px-6"
          data-testid={`${testId}-outline`}
        >
          {sections.map(x => (
            <button
              key={x.id}
              type="button"
              data-chip={x.id}
              onClick={() => goTo(x.id)}
              aria-current={x.id === active ? 'location' : undefined}
              className={cn(
                'inline-flex h-9 shrink-0 items-center rounded-full border-[1.5px] border-foreground px-3.5 text-sm font-bold transition-colors',
                x.id === active ? 'bg-foreground text-ground' : 'hover:bg-foreground/10',
                FOCUS,
              )}
              data-testid={`${testId}-chip-${x.id}`}
            >
              {x.title}
            </button>
          ))}
          <button
            type="button"
            onClick={toggleAll}
            aria-label={allOpen ? 'Collapse all sections' : 'Expand all sections'}
            className={cn('ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full', FOCUS)}
          >
            {allOpen ? <ChevronsDownUp className="h-4 w-4" aria-hidden /> : <ChevronsUpDown className="h-4 w-4" aria-hidden />}
          </button>
        </nav>
      )}

      {lead(goTo)}

      <div className="flex flex-col gap-3">
        {sections.map(x => (
          <Fold key={x.id} spec={x} icon={icons[x.id]} testId={testId} open={open.has(x.id)} onToggle={() => toggle(x.id)} sectionRef={setRef(x.id)}>
            {body(x.id)}
          </Fold>
        ))}
      </div>
    </div>
  )
}

/** One part of the brief: a card naming it and saying in a line what is inside, opened in place. */
function Fold<Id extends string>({ spec, icon: Icon, testId, open, onToggle, sectionRef, children }: {
  spec: FoldSpec<Id>
  icon: LucideIcon
  testId: string
  open: boolean
  onToggle: () => void
  sectionRef: (el: HTMLElement | null) => void
  children: ReactNode
}) {
  const bodyId = `${testId}-${spec.id}-body`
  return (
    <section ref={sectionRef} className="scroll-mt-14" data-section={spec.id} data-testid={`${testId}-${spec.id}`} data-open={open || undefined}>
      <div className={cn(OUTLINE_TILE, 'overflow-hidden')}>
        <h2>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={bodyId}
            className="flex min-h-14 w-full items-center gap-3.5 px-4 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            <Icon className="h-[22px] w-[22px] shrink-0" strokeWidth={2} aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block text-[17px] font-semibold">{spec.title}</span>
              {!open && spec.summary && <span className="mt-0.5 block truncate text-sm font-normal">{spec.summary}</span>}
            </span>
            <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform duration-200', open && 'rotate-180')} strokeWidth={2.5} aria-hidden />
          </button>
        </h2>
        {open && (
          <div id={bodyId} className="flex flex-col gap-4 border-t border-border p-4 text-[15px] leading-relaxed sm:p-5">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
