import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { ChevronDown, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'
import { placeMenu, type MenuPlacement } from '@/lib/menuPlacement'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { LogoTile } from '@/components/LogoTile'
import { INK_MENU, INK_MENU_HEADING, inkChip } from '@/components/ui/ink'
import {
  COPY_REGIONS,
  checkedOn,
  copySources,
  formatCopyPrice,
  groupByWay,
  offerFrom,
  offerLine,
  type CopyRegion,
  type CopySource,
} from '@/lib/copyPlaces'
import { fetchBookOffers, type BookOffers } from '@/lib/bookOffers'
import { useCopyRegion } from '@/hooks/useCopyRegion'
import {
  AMAZON_ASSOCIATE_DISCLOSURE,
  AMAZON_CONTENT_DISCLAIMER,
  AMAZON_PRICE_DISCLAIMER,
  fetchAmazonPrice,
  priceStamp,
  type AmazonPrice,
} from '@/lib/amazonPrice'

/**
 * The resource card's "Get a copy" button for a book the vault has no link
 * for: one control that opens the places to get it (`lib/copyPlaces.ts`),
 * grouped by what each offers — borrow free, buy new, ebook and preview, used
 * and compare — so the reader can weigh cost against waiting.
 *
 * At the top, which country's stores are listed: a guess from the reader's
 * time zone (`hooks/useCopyRegion.ts`), changed with one tap. It swaps the
 * national sites (Amazon.ca, AbeBooks.ca) and prints a foreign dollar as such.
 *
 * Each row says what kind of copy the place has, and a price where one is
 * known: free at a library; The Actuarial Bookstore's own prices, read off its
 * page with the day; Amazon's, from its Creators API (with the statements its
 * licence requires); the ebook's, from Google Books. A price is never guessed:
 * a row with none shows none.
 *
 * The menu portals to the body and is placed by `placeMenu`, for the same
 * reason the concept action menu is — the card sits inside the concept popup,
 * whose stacking context and viewport edge would otherwise clip it.
 */

interface GetCopyMenuProps {
  /** Ignored for the rows (they follow the reader's region); still says the menu has places. */
  sources: CopySource[]
  /** The book's ISBN, which every place is searched on. */
  isbn?: string
  /** The resource's title, for the button's accessible name. */
  title?: string
  className?: string
}

const MENU_WIDTH_PX = 344
const MENU_MAX_HEIGHT_PX = 560
/** Room kept between the menu and a phone's edges. */
const EDGE_PX = 12

function menuWidth(): number {
  return Math.min(MENU_WIDTH_PX, window.innerWidth - 2 * EDGE_PX)
}

export function GetCopyMenu({ sources, isbn, title, className }: GetCopyMenuProps) {
  const [open, setOpen] = useState(false)
  const [box, setBox] = useState<MenuPlacement | null>(null)
  const [amazon, setAmazon] = useState<AmazonPrice | null>(null)
  const [google, setGoogle] = useState<BookOffers | null>(null)
  const [showDisclaimer, setShowDisclaimer] = useState(false)
  const [region, setRegion] = useCopyRegion()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const places = useMemo(() => (isbn ? copySources(isbn, region) : sources), [isbn, region, sources])
  const groups = useMemo(() => groupByWay(places), [places])
  // Amazon's API prices amazon.com, so only that row is priced.
  const offersAmazon = places.some(s => s.id === 'amazon')

  // Asked again on every open rather than kept: Amazon's licence forbids a
  // client from caching its prices, and the endpoint's CDN answers a repeat.
  // The last price stays on screen while the new one is on its way.
  useEffect(() => {
    if (!open || !isbn || !offersAmazon) return
    let live = true
    fetchAmazonPrice(isbn).then(price => {
      if (live) setAmazon(price)
    })
    return () => {
      live = false
    }
  }, [open, isbn, offersAmazon])

  // The ebook's price and preview, in the region's store. Cleared on a change
  // of region so one country's price never sits on another's row.
  useEffect(() => {
    setGoogle(null)
    if (!open || !isbn) return
    let live = true
    fetchBookOffers(isbn, region).then(offers => {
      if (live) setGoogle(offers)
    })
    return () => {
      live = false
    }
  }, [open, isbn, region])

  const close = useCallback((refocus = false) => {
    setOpen(false)
    if (refocus) triggerRef.current?.focus()
  }, [])

  const measure = useCallback(() => {
    const el = triggerRef.current
    if (!el) return
    setBox(placeMenu(
      el.getBoundingClientRect(),
      { width: window.innerWidth, height: window.innerHeight },
      { width: menuWidth(), maxHeight: MENU_MAX_HEIGHT_PX },
    ))
  }, [])

  useLayoutEffect(() => {
    if (open) measure()
  }, [open, measure])

  // Follow the trigger if the page scrolls or resizes under an open menu, and
  // close it on a press anywhere else or on Escape.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null
      if (target && (menuRef.current?.contains(target) || triggerRef.current?.contains(target))) return
      close()
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      // The popup this sits in closes on Escape too — the menu takes it first.
      e.stopPropagation()
      close(true)
    }
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, true)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure, true)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown, true)
    }
  }, [open, measure, close])

  // Opening lands focus on the first row, so the arrow keys work at once.
  useEffect(() => {
    if (open && box) menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus()
  }, [open, box])

  const onMenuKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])
    const at = items.indexOf(document.activeElement as HTMLElement)
    const step = e.key === 'ArrowDown' ? 1 : -1
    items[(at + step + items.length) % items.length]?.focus()
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Get a copy of ${title ?? 'this resource'}`}
        onClick={() => setOpen(o => !o)}
        className={cn(
          'inline-flex min-h-[36px] items-center gap-2 rounded-md border border-border bg-muted px-3 py-1.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          className,
        )}
      >
        <ExternalLink className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        Get a copy
        <ChevronDown
          className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')}
          aria-hidden
        />
      </button>

      {open && box && (
        <OverlayPortal>
          <div
            ref={menuRef}
            className={cn('fixed z-[70] flex flex-col overflow-hidden', INK_MENU, 'p-0')}
            style={{
              left: box.left,
              width: menuWidth(),
              ...(box.top !== null ? { top: box.top } : { bottom: box.bottom ?? 0 }),
              maxHeight: box.maxHeight,
            }}
          >
            <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2">
              <p className="text-[15px] font-semibold">Where to get it</p>
              <div role="radiogroup" aria-label="Stores in" className="flex shrink-0 gap-0.5">
                {COPY_REGIONS.map(r => (
                  <button
                    key={r.id}
                    type="button"
                    role="radio"
                    aria-checked={region === r.id}
                    onClick={() => setRegion(r.id)}
                    className={inkChip(region === r.id, 'h-7 px-2.5 text-xs')}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div role="menu" aria-label="Get a copy from" onKeyDown={onMenuKeyDown} className="min-h-0 flex-1 overflow-y-auto p-1">
              {groups.map(group => (
                <div key={group.way} role="group" aria-label={group.label}>
                  <p className={INK_MENU_HEADING}>{group.label}</p>
                  {group.sources.map(source => (
                    <CopyRow
                      key={source.id}
                      source={source}
                      region={region}
                      amazon={source.id === 'amazon' ? amazon : null}
                      google={source.id === 'google-books' ? google : null}
                      onPick={() => close()}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* What Amazon's licence asks for beside one of its prices: when it
                was read, the price disclaimer (here behind "Details", which the
                licence allows), and — in plain view — the content notice and
                the associate disclosure. Only while a price is on screen. */}
            {amazon && offersAmazon && (
              <div className="space-y-1.5 border-t border-border px-3 py-2 text-[11px] leading-4 text-muted-foreground">
                <p>
                  Amazon price as of {priceStamp(amazon.asOf)}.{' '}
                  <button
                    type="button"
                    aria-expanded={showDisclaimer}
                    onClick={() => setShowDisclaimer(s => !s)}
                    className="underline underline-offset-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Details
                  </button>
                </p>
                {showDisclaimer && <p>{AMAZON_PRICE_DISCLAIMER}</p>}
                <p>{AMAZON_ASSOCIATE_DISCLOSURE}</p>
                <p className="text-[10px] leading-[14px]">{AMAZON_CONTENT_DISCLAIMER}</p>
              </div>
            )}
          </div>
        </OverlayPortal>
      )}
    </>
  )
}

/**
 * One place: its logo, its name and what kind of copy it has, and on the right
 * the price, when one is known. A library is "Free"; a seller's own prices are
 * "from" their lowest; Amazon's and the ebook's are fetched live.
 */
function CopyRow({
  source,
  region,
  amazon,
  google,
  onPick,
}: {
  source: CopySource
  region: CopyRegion
  amazon: AmazonPrice | null
  google: BookOffers | null
  onPick: () => void
}) {
  let price: string | null = null
  let priceNote: string | null = null
  let detail = source.note
  let when: string | null = null
  let href = source.url

  if (source.way === 'borrow') {
    price = 'Free'
  } else if (source.offer) {
    price = formatCopyPrice(offerFrom(source.offer), source.offer.currency, region)
    priceNote = 'from'
    detail = offerLine(source.offer, region)
    when = `Prices as of ${checkedOn(source.offer.checked)}`
  } else if (amazon) {
    price = amazon.display
    priceNote = 'new'
    href = amazon.url
  } else if (google) {
    if (google.ebook) {
      price = formatCopyPrice(google.ebook.amount, google.ebook.currency, region)
      priceNote = 'ebook'
    }
    detail =
      google.preview === 'full'
        ? 'The whole book can be read online.'
        : google.preview === 'partial'
          ? `Preview some pages${google.ebook ? '; ebook on Google Play.' : ' before you buy.'}`
          : google.ebook
            ? 'Ebook on Google Play. No preview.'
            : 'Listed, with no preview or ebook.'
    href = google.url ?? source.url
  }

  const spoken = !price ? null : priceNote === 'from' ? `from ${price}` : priceNote ? `${price} ${priceNote}` : price

  return (
    <a
      role="menuitem"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onPick}
      aria-label={`${source.label}${spoken ? `, ${spoken}` : ''} (opens in a new tab)`}
      className="flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
    >
      {/* A white plate under the mark in both themes: each is drawn for a light
          page, and the plate makes different icons read as one row of tiles. */}
      <LogoTile size="sm" className="mt-0.5 overflow-hidden bg-white ring-1 ring-black/5">
        <img src={source.logo} alt="" className="h-full w-full object-contain" />
      </LogoTile>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[15px] font-semibold leading-5">
          <span className="truncate">{source.label}</span>
          <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground" aria-hidden />
        </span>
        <span className="mt-0.5 block text-xs leading-4 text-muted-foreground">{detail}</span>
        {when && <span className="mt-0.5 block text-[11px] leading-4 text-muted-foreground/80">{when}</span>}
      </span>
      {price && (
        <span className="shrink-0 text-right leading-5">
          {priceNote && <span className="block text-[11px] leading-4 text-muted-foreground">{priceNote}</span>}
          <span className="block text-[15px] font-semibold tabular-nums">{price}</span>
        </span>
      )}
    </a>
  )
}
