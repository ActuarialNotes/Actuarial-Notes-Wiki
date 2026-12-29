import { useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import {
  FloatingSearchBack,
  FloatingSearchBar,
  FloatingSearchInput,
  FloatingSearchStrip,
  SearchBackdrop,
  SearchScopePill,
} from '@/components/FloatingSearchBar'
import { highlightMatch } from '@/components/SearchHighlight'
import { AREAS, toolPath, type PracticeArea, type ToolSpec } from '@/lib/tools'
import { areaCounts, searchTools } from '@/lib/toolSearch'
import type { Back } from '@/hooks/useBack'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { REPLACE_AS_PUSH } from '@/lib/viewTransition'
import { cn } from '@/lib/utils'

/**
 * One step of a tool page's **breadcrumb** (docs/tool-template-v2.md §3.2):
 * `Tools › Ratemaking › Permissible Loss Ratio`, the last the page itself.
 * A step with `back` goes back through the browser's history (the page left,
 * scroll intact) rather than opening a fresh copy of it.
 */
export interface Crumb {
  label: string
  to?: string
  back?: Back
}

/**
 * The **Tools top bar** (docs/actuarial-tools.md §6.2) — the floating search
 * bar every tab carries, built from the shared parts so a search here feels
 * the same as anywhere else. It is the route's only row of top chrome below
 * `lg` (`drawsOwnTopRow` in `lib/places.ts`).
 *
 * Two shapes. On the **catalogue** the page *is* the result list: the query
 * and the practice-area pill are lifted to the page (they ride the URL), and
 * the bar only draws the input and, while there is a query, the pills. On a
 * **tool's page** the card is the page, so a query opens a dropdown of tools
 * over it — the next tool in a chain is one search away — and the strip under
 * the input carries the way back.
 */

type Props =
  | {
      kind: 'catalogue'
      query: string
      area: PracticeArea | null
      onQuery: (q: string) => void
      onArea: (area: PracticeArea | null) => void
      /** What the empty input says: "Search 37 tools". */
      placeholder?: string
    }
  | {
      kind: 'tool'
      title: string
      back: Back
      /** At the strip's right edge: the tool's answer, once its card has scrolled away (§19). */
      pinned?: ReactNode
      /** The breadcrumb that replaces the back arrow, its last step this page. */
      crumbs?: Crumb[]
    }

export function ToolsSearchBar(props: Props) {
  if (props.kind === 'catalogue') return <CatalogueBar {...props} />
  return <ToolPageBar title={props.title} back={props.back} pinned={props.pinned} crumbs={props.crumbs} />
}

/** The practice areas a search can be narrowed to, with how many tools each holds. */
export function ToolAreaPills({ query, area, onArea }: { query: string; area: PracticeArea | null; onArea: (a: PracticeArea | null) => void }) {
  const counts = useMemo(() => areaCounts(query), [query])
  return (
    <div className="flex flex-wrap gap-1.5 pb-2.5" role="group" aria-label="Practice area">
      <SearchScopePill active={area === null} onClick={() => onArea(null)}>All</SearchScopePill>
      {AREAS.map(a => (
        <SearchScopePill key={a.id} active={area === a.id} disabled={!counts[a.id]} onClick={() => onArea(area === a.id ? null : a.id)}>
          {a.label}
        </SearchScopePill>
      ))}
    </div>
  )
}

function CatalogueBar({ query, area, onQuery, onArea, placeholder = 'Search tools' }: Extract<Props, { kind: 'catalogue' }>) {
  const inputRef = useRef<HTMLInputElement>(null)
  return (
    <FloatingSearchBar>
      <FloatingSearchInput
        inputRef={inputRef}
        value={query}
        onChange={onQuery}
        onClear={() => {
          onQuery('')
          onArea(null)
          inputRef.current?.blur()
        }}
        placeholder={placeholder}
        ariaLabel="Search tools"
      />
      {query.trim() && <ToolAreaPills query={query} area={area} onArea={onArea} />}
    </FloatingSearchBar>
  )
}

function ToolPageBar({ title, back, pinned, crumbs }: { title: string; back: Back; pinned?: ReactNode; crumbs?: Crumb[] }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [area, setArea] = useState<PracticeArea | null>(null)
  const [active, setActive] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const results = useMemo(() => searchTools(query, area), [query, area])
  const hasQuery = query.trim().length > 0

  function dismiss() {
    setQuery('')
    setArea(null)
    setActive(false)
    inputRef.current?.blur()
  }

  useEffect(() => {
    if (!active) return
    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) dismiss()
    }
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') dismiss() }
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [active])

  const open = (spec: ToolSpec) => {
    dismiss()
    navigate(toolPath(spec))
  }

  return (
    <>
      {active && hasQuery && <SearchBackdrop onDismiss={dismiss} />}
      <FloatingSearchBar ref={containerRef}>
        <FloatingSearchInput
          inputRef={inputRef}
          value={query}
          onChange={setQuery}
          onFocus={() => setActive(true)}
          onClear={dismiss}
          placeholder="Search tools"
          ariaLabel="Search tools"
        />
        {active && hasQuery ? (
          <div className="pb-3">
            <ToolAreaPills query={query} area={area} onArea={setArea} />
            <ToolResults tools={results} query={query} onOpen={open} />
          </div>
        ) : (
          crumbs?.length ? (
            <div className="flex h-[calc(3.5rem-1px)] items-center gap-2.5">
              <Breadcrumb crumbs={crumbs} />
              {pinned}
            </div>
          ) : (
            <FloatingSearchStrip title={title} backLink={<FloatingSearchBack back={back} />}>{pinned}</FloatingSearchStrip>
          )
        )}
      </FloatingSearchBar>
    </>
  )
}

/** A step up replaces the page it leaves (see `useBack`'s `UP_STATE`). */
const UP_STATE = { ...RESTORE_SCROLL, ...REPLACE_AS_PUSH }

/**
 * The breadcrumb. Every step but the last is a link up the stack: Back to the
 * page left, or up in place of this page, so two pages can't lead to each other.
 * On a phone only the last two show at first; the "…" before them unfolds the rest.
 */
function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  const navigate = useNavigate()
  const [unfolded, setUnfolded] = useState(false)
  const folded = crumbs.length > 2 && !unfolded
  const up = (to: string) => (e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to, { replace: true, state: UP_STATE })
  }
  return (
    <nav aria-label="Breadcrumb" className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" data-testid="tool-breadcrumb">
      <ol className="flex min-w-0 items-center gap-1 text-sm">
        {folded && (
          <li className="flex shrink-0 items-center gap-1 sm:hidden">
            <button
              type="button"
              onClick={() => setUnfolded(true)}
              aria-label="Show the whole path"
              className="-mx-1.5 rounded-md px-1.5 py-1 font-semibold text-foreground hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              data-testid="tool-breadcrumb-more"
            >
              …
            </button>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          </li>
        )}
        {crumbs.map((c, k) => {
          const last = k === crumbs.length - 1
          const hidden = folded && k < crumbs.length - 2
          return (
            <li
              key={`${k}-${c.label}`}
              className={cn('flex items-center gap-1', hidden && 'hidden sm:flex', last ? 'min-w-0 shrink' : unfolded ? 'shrink-0' : 'min-w-0 shrink-0')}
            >
              {last ? (
                <span className={cn('font-semibold', unfolded ? 'whitespace-nowrap' : 'truncate')} aria-current="page">{c.label}</span>
              ) : (
                <>
                  <Link
                    to={c.back?.to ?? c.to ?? '/tools'}
                    state={RESTORE_SCROLL}
                    onClick={c.back?.onLinkClick ?? up(c.to ?? '/tools')}
                    className={cn('text-foreground underline-offset-2 hover:underline', unfolded ? 'whitespace-nowrap' : 'truncate')}
                  >
                    {c.label}
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-foreground" aria-hidden />
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/** The dropdown's rows: a tool's name and its question, the matched run marked. */
function ToolResults({ tools, query, onOpen }: { tools: ToolSpec[]; query: string; onOpen: (t: ToolSpec) => void }) {
  if (!tools.length) return <p className="px-2 py-2 text-[13px] text-foreground">No tools match.</p>
  return (
    <ul className="max-h-[50vh] space-y-0.5 overflow-y-auto" data-testid="tool-search-results">
      {tools.map(t => (
        <li key={t.id}>
          <button
            type="button"
            onClick={() => onOpen(t)}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-foreground/5"
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{highlightMatch(t.name, query)}</span>
              <span className="block truncate text-[13px] text-foreground">{highlightMatch(t.answers, query)}</span>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  )
}
