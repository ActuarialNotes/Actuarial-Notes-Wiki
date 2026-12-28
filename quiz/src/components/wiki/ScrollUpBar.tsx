// A page's compact bar on a phone: once the page's title has scrolled away,
// scrolling up brings back a slim bar naming the page, with its way back and
// the search (lib/scrollUpBar.ts). Learn's titled pages, Today (the days
// left) and Practice draw it. It is solid, not material (style guide §13.14):
// blurred, a tile under its lower edge showed through sharp. The full top row stays where it is, in
// the page, so the bar costs nothing while the reader is reading down.
//
// It sits over the page's pinned strip (the In Development or Beta banner,
// FloatingSearchBar, z-50) and under every popup (z-70 and up).
//
// Nothing here carries a `view-transition-name` (no `SearchButton`, no
// `ProfileButton`): the top row's own copies do, and two elements with one
// name end a page move on the spot (lib/viewTransition.ts).

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search as SearchIcon } from 'lucide-react'
import { HeaderBack } from '@/components/nav/Places'
import { useHeaderSearch } from '@/components/nav/HeaderSearch'
import type { Back } from '@/hooks/useBack'
import { SCROLL_UP_BAR_START, nextScrollUpBar } from '@/lib/scrollUpBar'
import { cn } from '@/lib/utils'

function useScrollUpBar(): boolean {
  const state = useRef(SCROLL_UP_BAR_START)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const next = nextScrollUpBar(state.current, window.scrollY)
      if (next === state.current) return
      state.current = next
      setShown(next.shown)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
  return shown
}

export function ScrollUpBar({ title, back }: { title: string; back?: Back | null }) {
  const shown = useScrollUpBar()
  const search = useHeaderSearch()
  // Put away, it takes no focus and no taps (React 18 has no `inert` prop).
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.toggleAttribute('inert', !shown) }, [shown])
  return (
    <div
      ref={ref}
      data-testid="scroll-up-bar"
      aria-hidden={!shown}
      className={cn(
        'fixed inset-x-0 top-0 z-[55] flex h-[calc(3rem+env(safe-area-inset-top))] items-center gap-1 border-b border-border bg-ground px-3 pt-[env(safe-area-inset-top)] transition-transform duration-200 ease-out lg:hidden',
        shown ? 'translate-y-0' : '-translate-y-full',
      )}
    >
      {back && <HeaderBack back={back} restoreScroll />}
      <span className={cn('min-w-0 flex-1 truncate text-[15px] font-bold', !back && 'pl-2')}>{title}</span>
      <Link
        to={search.to}
        state={search.state}
        onClick={search.onClick}
        aria-label="Search"
        title="Search"
        data-sound="none"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <SearchIcon className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
      </Link>
    </div>
  )
}
