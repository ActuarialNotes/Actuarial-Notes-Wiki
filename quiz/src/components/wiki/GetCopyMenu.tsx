import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ExternalLink, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { LogoTile } from '@/components/LogoTile'
import { CheckMark } from '@/components/CheckMark'
import {
  checkedOn,
  copyCountry,
  copySources,
  countryFlag,
  formatCopyPrice,
  groupByWay,
  offerFrom,
  offerLine,
  searchCountries,
  allCountries,
  readerCountry,
  type CopyCountry,
  type CopySource,
} from '@/lib/copyPlaces'
import { fetchBookOffers, type BookOffers } from '@/lib/bookOffers'
import { useCopyCountry } from '@/hooks/useCopyCountry'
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
 * for. It opens the redesign's popup (style guide §13.5: the ground, an edge in
 * the text colour, a sheet on a phone) listing the places to get the book
 * (`lib/copyPlaces.ts`) as outlined grouped lists — Borrow free, Buy new, Ebook
 * and preview, Used and compare prices — so the reader can weigh cost against
 * waiting at a glance.
 *
 * At the top, the country whose stores are listed: a guess from the reader's
 * time zone (`hooks/useCopyCountry.ts`), changed from a searchable list and
 * kept in the browser. It swaps in the national sites (Amazon.co.uk,
 * AbeBooks.de…) and prints a foreign currency as such.
 *
 * Each row says what kind of copy the place has, and a price where one is
 * known: free at a library; The Actuarial Bookstore's own prices, read off its
 * page with the day; Amazon's, from its Creators API (amazon.com only, with
 * the statements its licence requires); the ebook's, from Google Books. A price
 * is never guessed: a row with none shows none.
 */

interface GetCopyMenuProps {
  /** The places for a US reader; the popup asks again for the reader's own country. */
  sources: CopySource[]
  /** The book's ISBN, which every place is searched on. */
  isbn?: string
  /** The resource's title, for the button's accessible name and the popup. */
  title?: string
  className?: string
}

export function GetCopyMenu({ sources, isbn, title, className }: GetCopyMenuProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Get a copy of ${title ?? 'this resource'}`}
        onClick={() => setOpen(true)}
        className={cn(
          'inline-flex min-h-[36px] items-center gap-2 rounded-md border border-border bg-muted px-3 py-1.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          className,
        )}
      >
        <ExternalLink className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        Get a copy
      </button>

      {open && <GetCopyPopup sources={sources} isbn={isbn} title={title} onClose={() => setOpen(false)} />}
    </>
  )
}

function GetCopyPopup({
  sources,
  isbn,
  title,
  onClose,
}: Omit<GetCopyMenuProps, 'className'> & { onClose: () => void }) {
  const titleId = useId()
  const [country, setCountry] = useCopyCountry()
  const [picking, setPicking] = useState(false)
  const [amazon, setAmazon] = useState<AmazonPrice | null>(null)
  const [google, setGoogle] = useState<BookOffers | null>(null)
  const [showDisclaimer, setShowDisclaimer] = useState(false)

  const places = useMemo(() => (isbn ? copySources(isbn, country) : sources), [isbn, country, sources])
  const groups = useMemo(() => groupByWay(places), [places])
  // Amazon's API prices amazon.com, so only that site's row is priced.
  const pricesAmazon = places.some(p => p.id === 'amazon' && p.site === 'amazon.com')

  // Asked on every open rather than kept: Amazon's licence forbids a client
  // from caching its prices, and the endpoint's CDN answers a repeat.
  useEffect(() => {
    if (!isbn || !pricesAmazon) return
    let live = true
    fetchAmazonPrice(isbn).then(price => {
      if (live) setAmazon(price)
    })
    return () => {
      live = false
    }
  }, [isbn, pricesAmazon])

  // The ebook's price and preview in the country's store, cleared on a change
  // of country so one country's price never sits on another's row.
  useEffect(() => {
    setGoogle(null)
    if (!isbn) return
    let live = true
    fetchBookOffers(isbn, country).then(offers => {
      if (live) setGoogle(offers)
    })
    return () => {
      live = false
    }
  }, [isbn, country])

  if (picking) {
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        <CountryPicker
          titleId={titleId}
          current={country}
          onBack={() => setPicking(false)}
          onPick={code => {
            setCountry(code)
            setPicking(false)
          }}
        />
      </Popup>
    )
  }

  const here = copyCountry(country, readerLocale())

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex flex-col gap-1">
        <PopupTitle id={titleId}>Get a copy</PopupTitle>
        {title && <p className="line-clamp-2 text-[15px] leading-snug">{title}</p>}
      </div>

      {/* shrink-0: the popup is a scrolling column, and a panel that clips its
          overflow would otherwise be squeezed to its border. */}
      <ListPanel className="shrink-0">
        <ListRow
          icon
          leading={<span className="w-[26px] text-center text-[24px] leading-none" aria-hidden>{countryFlag(here.code)}</span>}
          title={here.name}
          subtitle="Stores and prices for this country"
          subtitleLines={2}
          trailing={<span className="text-[15px] font-semibold">Change</span>}
          onClick={() => setPicking(true)}
        />
      </ListPanel>

      {groups.map(group => (
        <section key={group.way} aria-label={group.label} className="flex shrink-0 flex-col gap-2">
          <h3 className="text-[15px] font-bold">{group.label}</h3>
          <ListPanel>
            {group.sources.map(source => (
              <PlaceRow
                key={source.id}
                source={source}
                country={country}
                amazon={source.id === 'amazon' && source.site === 'amazon.com' ? amazon : null}
                google={source.id === 'google-books' ? google : null}
              />
            ))}
          </ListPanel>
        </section>
      ))}

      {/* What Amazon's licence asks for beside one of its prices: when it was
          read, the price disclaimer (behind "Details", which the licence
          allows), and — in plain view — the content notice and the associate
          disclosure. Only while a price is on screen. */}
      {amazon && pricesAmazon && (
        <div className="space-y-1.5 text-[13px] leading-snug text-muted-foreground">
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
          <p>{AMAZON_CONTENT_DISCLAIMER}</p>
        </div>
      )}
    </Popup>
  )
}

/**
 * One place, a row of an outlined grouped list: its logo, its name, what kind
 * of copy it has, and on the right the price when one is known. A library is
 * "Free"; a seller's own prices are "from" their lowest; Amazon's and the
 * ebook's are fetched live.
 */
function PlaceRow({
  source,
  country,
  amazon,
  google,
}: {
  source: CopySource
  country: string
  amazon: AmazonPrice | null
  google: BookOffers | null
}) {
  let price: string | null = null
  let priceNote: string | null = null
  let detail = source.note
  let when: string | null = null
  let href = source.url

  if (source.way === 'borrow') {
    price = 'Free'
  } else if (source.offer) {
    price = formatCopyPrice(offerFrom(source.offer), source.offer.currency, country)
    priceNote = 'from'
    detail = offerLine(source.offer, country)
    when = `Prices as of ${checkedOn(source.offer.checked)}`
  } else if (amazon) {
    price = amazon.display
    priceNote = 'new'
    href = amazon.url
  } else if (google) {
    if (google.ebook) {
      price = formatCopyPrice(google.ebook.amount, google.ebook.currency, country, true)
      priceNote = 'ebook'
    }
    detail =
      google.preview === 'full'
        ? 'The whole book can be read online.'
        : google.preview === 'partial'
          ? `Preview some pages${google.ebook ? '. Ebook on Google Play.' : ' before you buy.'}`
          : google.ebook
            ? 'Ebook on Google Play. No preview.'
            : 'Listed, with no preview or ebook.'
    href = google.url ?? source.url
  }

  const spoken = !price ? null : priceNote === 'from' ? `from ${price}` : priceNote ? `${price} ${priceNote}` : price

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${source.label}${spoken ? `, ${spoken}` : ''} (opens in a new tab)`}
      className={cn(
        'group relative flex w-full items-center gap-3 py-3 pl-4 pr-3 text-left transition-colors duration-150',
        'hover:bg-foreground/5 active:bg-foreground/10',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
        // The hairline above every row but the first, under the text (16 + 34 + 12).
        "before:pointer-events-none before:absolute before:left-[62px] before:right-0 before:top-0 before:h-px before:bg-border before:content-['']",
      )}
    >
      {/* A white plate under each mark: they are drawn for a light page. */}
      <LogoTile size="md" className="overflow-hidden bg-white ring-1 ring-black/5">
        <img src={source.logo} alt="" className="h-full w-full object-contain p-1" />
      </LogoTile>
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] font-semibold leading-snug">{source.label}</span>
        <span className="block text-[15px] leading-snug">{detail}</span>
        {when && <span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground">{when}</span>}
      </span>
      <span className="flex shrink-0 items-center gap-2">
        {price && (
          <span className="text-right leading-tight">
            {priceNote && <span className="block text-[13px]">{priceNote}</span>}
            <span className="block text-[17px] font-bold tabular-nums">{price}</span>
          </span>
        )}
        <ExternalLink className="h-4 w-4" strokeWidth={2.25} aria-hidden />
      </span>
    </a>
  )
}

/** The reader's language, for naming countries in it as well as in English. */
function readerLocale(): string | undefined {
  try {
    return navigator.language
  } catch {
    return undefined
  }
}

/**
 * The country list: every country and territory, a search over their names
 * in English and in the reader's language, the current choice and the browser's
 * guess first, the current one ticked.
 */
function CountryPicker({
  titleId,
  current,
  onBack,
  onPick,
}: {
  titleId: string
  current: string
  onBack: () => void
  onPick: (code: string) => void
}) {
  const [query, setQuery] = useState('')
  const locale = readerLocale()
  const countries = useMemo(() => allCountries(locale), [locale])
  const guess = useMemo(() => {
    try {
      return readerCountry(Intl.DateTimeFormat().resolvedOptions().timeZone, navigator.languages ?? [])
    } catch {
      return null
    }
  }, [])
  const found = searchCountries(query, countries)
  // Before anything is typed: the current choice (and the guess, if it
  // differs) above the whole list, so the likely rows need no scrolling.
  const firstCodes = query.trim() ? [] : [...new Set([current, guess].filter((c): c is string => !!c))]
  const first = firstCodes.map(code => countries.find(c => c.code === code)).filter((c): c is CopyCountry => !!c)

  const row = (c: CopyCountry) => (
    <ListRow
      key={c.code}
      icon
      leading={<span className="w-[26px] text-center text-[24px] leading-none" aria-hidden>{countryFlag(c.code)}</span>}
      title={c.name}
      subtitle={c.localName}
      trailing={c.code === current ? <CheckMark className="h-5 w-5" label="Chosen" /> : undefined}
      // Another country: the desk globe spun round to it.
      data-sound={c.code === current ? undefined : 'globeSpin'}
      onClick={() => onPick(c.code)}
    />
  )

  return (
    <>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to the stores"
          className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeft className="h-6 w-6" strokeWidth={2.25} aria-hidden />
        </button>
        <PopupTitle id={titleId}>Your country</PopupTitle>
      </div>
      <label className="flex h-12 shrink-0 items-center gap-2.5 rounded-full border-[1.5px] border-foreground px-4">
        <Search className="h-5 w-5 shrink-0" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search countries and territories"
          aria-label="Search countries and territories"
          className="min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-muted-foreground"
        />
      </label>
      {first.length > 0 && <ListPanel className="shrink-0">{first.map(row)}</ListPanel>}
      {found.length > 0 ? (
        <section aria-label="Every country and territory" className="flex shrink-0 flex-col gap-2">
          {first.length > 0 && <h3 className="text-[15px] font-bold">All countries and territories</h3>}
          <ListPanel className="shrink-0">{found.map(row)}</ListPanel>
        </section>
      ) : (
        <p className="text-[15px]">No country or territory by that name.</p>
      )}
    </>
  )
}
