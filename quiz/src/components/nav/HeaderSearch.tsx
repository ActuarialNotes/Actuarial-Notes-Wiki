// The search in the header (lib/searchContext.ts): a button in the top row of
// a phone and a row at the head of the rail on a wide screen, on every page
// that draws either. Both open the one search (pages/Search.tsx) over the page
// they were pressed on, which stays underneath, so what that page is about
// comes first and closing the search goes back to it where it was left. A page
// that searches its own list (stores/pageSearch.ts) opens its own field instead.

import type { MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search as SearchIcon } from 'lucide-react'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { bankLabelFor } from '@/lib/examIds'
import { examDisplayName } from '@/lib/wikiRoutes'
import { SEARCH_NO_FOCUS, SEARCH_PATH, headerSearchHref, opensWithoutFocus, searchOverState } from '@/lib/searchContext'
import { cn } from '@/lib/utils'
import { inkToolTile } from '@/components/ui/ink'
import { openPageSearch } from '@/stores/pageSearch'

/** The id of the search's own field, which a press on the search itself goes to. */
export const SEARCH_FIELD_ID = 'one-search-field'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** The search's address from the page showing, and what a press does on the search itself. */
export function useHeaderSearch() {
  const location = useLocation()
  const { pathname, search } = location
  const { active } = useExamInFocus()
  const onSearch = pathname === SEARCH_PATH
  const onClick = (e: MouseEvent) => {
    // A page with a search of its own (the Resources shelf) filters in place.
    if (!onSearch && openPageSearch()) {
      e.preventDefault()
      return
    }
    if (!onSearch) return
    e.preventDefault()
    const field = document.getElementById(SEARCH_FIELD_ID) as HTMLInputElement | null
    field?.focus()
    field?.select()
  }
  // Practice's own exam: the one its address names, else the exam in focus.
  const bank = new URLSearchParams(search).get('topic') || (active ? bankLabelFor(active) ?? null : null)
  // The exam in focus as the Resources shelf names it ("Exam P-1").
  const focusExam = active?.fileName ? examDisplayName(active.fileName) : null
  return {
    to: onSearch ? pathname + search : headerSearchHref(pathname + search, bank, focusExam),
    state: onSearch ? location.state : searchOverState(location),
    onClick,
  }
}

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform ?? '')

/** The search in a phone's top row: a magnifier beside the profile button. */
export function SearchButton({ className }: { className?: string }) {
  const { to, state, onClick } = useHeaderSearch()
  // A tap opens the search with the keyboard down: it comes up when the field is tapped.
  const quietState = state && typeof state === 'object' && !opensWithoutFocus(state)
    ? { ...(state as Record<string, unknown>), [SEARCH_NO_FOCUS]: true }
    : state
  return (
    // `paper-chrome-search` holds the magnifier still while the page under it
    // moves (index.css), as `paper-chrome-profile` does the profile button.
    <span className={cn('paper-chrome-search flex shrink-0 items-center', className)}>
      <Link
        to={to}
        state={quietState}
        onClick={onClick}
        aria-label="Search"
        title="Search"
        // The search's own drawer is the cue (SearchOverlay in App.tsx).
        data-sound="none"
        data-testid="header-search"
        className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10', FOCUS)}
      >
        <SearchIcon className="h-[22px] w-[22px]" strokeWidth={2.2} aria-hidden="true" />
      </Link>
    </span>
  )
}

/**
 * The search as a labelled tool in a page's own top row on a wide screen,
 * beside the page's other tools (the Quiz screen's Info). Below lg the
 * magnifier (`SearchButton`) is already in that row.
 */
export function SearchTile() {
  const { to, state, onClick } = useHeaderSearch()
  return (
    <Link
      to={to}
      state={state}
      onClick={onClick}
      aria-label="Search"
      title="Search"
      data-sound="none"
      data-testid="header-search-tile"
      className={inkToolTile(false, 'max-lg:hidden')}
    >
      <SearchIcon className="h-[18px] w-[18px]" aria-hidden="true" />
      <span aria-hidden="true">Search</span>
    </Link>
  )
}

/** The search at the head of the rail: a field-shaped row that opens it, with its key. */
export function RailSearch() {
  const { to, state, onClick } = useHeaderSearch()
  return (
    <Link
      to={to}
      state={state}
      onClick={onClick}
      data-sound="none"
      data-testid="rail-search"
      aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
      className={cn(
        'mb-3 flex h-11 shrink-0 items-center gap-2.5 rounded-full border-[1.5px] border-foreground pl-3.5 pr-2.5 text-base font-medium hover:bg-foreground/10',
        FOCUS,
      )}
    >
      <SearchIcon className="h-[18px] w-[18px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate">Search</span>
      <kbd className="shrink-0 rounded-md border border-border px-1.5 font-sans text-[12px] font-semibold leading-5" aria-hidden="true">
        {isMac ? '⌘K' : 'Ctrl K'}
      </kbd>
    </Link>
  )
}
