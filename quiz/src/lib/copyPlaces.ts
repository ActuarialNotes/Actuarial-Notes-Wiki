// Where a book can be had — the "Get a copy" menu's rows, and the Store's
// "Where to get it" list. Every row is either a search on the book's own ISBN
// (it can't point at the wrong edition or a page that doesn't exist) or, for
// The Actuarial Bookstore, a product page read off its site. Prices are only
// ever transcribed (the bookstore's, with the date read) or fetched live
// (Amazon's Creators API, `lib/amazonPrice.ts`; Google Books, `lib/bookOffers.ts`).
// A row with no price says what kind of copy the place has, never a guessed
// figure.
//
// Pure: no React, no storage, no fetch. Relative imports only.

/** Which country's stores the menu lists. */
export type CopyRegion = 'US' | 'CA' | 'elsewhere'

export const COPY_REGIONS: readonly { id: CopyRegion; label: string }[] = [
  { id: 'US', label: 'US' },
  { id: 'CA', label: 'Canada' },
  { id: 'elsewhere', label: 'Elsewhere' },
]

/** What a place offers, which is how the menu groups its rows. */
export type CopyWay = 'borrow' | 'buy' | 'ebook' | 'used'

export const COPY_WAYS: readonly { id: CopyWay; label: string }[] = [
  { id: 'borrow', label: 'Borrow free' },
  { id: 'buy', label: 'Buy new' },
  { id: 'ebook', label: 'Ebook and preview' },
  { id: 'used', label: 'Used and compare prices' },
]

/**
 * Each place's own icon, copied from its site into `quiz/public/copy-sources/`
 * rather than hotlinked, so merely opening the menu sends nothing to any of
 * them. An approximation of a mark would be an invented brand, so these are
 * the files the sites serve:
 *
 *   WorldCat — search.worldcat.org/favicons/android-chrome-192x192.png, at 64px
 *   Amazon — www.amazon.com/favicon.ico, its 48px frame (Amazon.ca serves the same)
 *   The Actuarial Bookstore — the emblem from its wordmark, as the Store's
 *     seller logo (`quiz/public/store-sellers/actuarial-bookstore.png`)
 *   AbeBooks — www.abebooks.com/apple-touch-icon.png
 *   BookFinder — www.bookfinder.com/favicon.ico (a 114px PNG)
 *   Google Books — books.google.com/favicon.ico, its 32px frame
 */
export const COPY_SOURCE_LOGOS = {
  worldcat: '/copy-sources/worldcat.png',
  'actuarial-bookstore': '/copy-sources/actuarial-bookstore.png',
  amazon: '/copy-sources/amazon.png',
  'amazon-ca': '/copy-sources/amazon.png',
  'google-books': '/copy-sources/google-books.png',
  abebooks: '/copy-sources/abebooks.png',
  'abebooks-ca': '/copy-sources/abebooks.png',
  bookfinder: '/copy-sources/bookfinder.png',
} as const

export type CopySourceId = keyof typeof COPY_SOURCE_LOGOS

/** One format a seller lists, at its price. */
export interface CopyOption {
  name: string
  amount: number
}

/** What a seller's page said, transcribed with the day it was read. */
export interface CopyOffer {
  currency: 'USD' | 'CAD'
  options: readonly CopyOption[]
  /** The page's own availability line, as printed ("In-Stock" → "In stock"). */
  availability: string
  /** ISO date the page was read. */
  checked: string
}

/** One place to get a book. */
export interface CopySource {
  id: CopySourceId
  /** The place as the reader knows it: "Amazon.ca". */
  label: string
  url: string
  logo: string
  way: CopyWay
  /** What kind of copy the place has, in a line. */
  note: string
  /** A seller's own prices, where they have been read off its page. */
  offer?: CopyOffer
}

/**
 * The books The Actuarial Bookstore stocks, keyed by ISBN digits: the id of the
 * product's page (`/order_selection.aspx?id=…`) and what that page lists. The
 * bookstore's search is a form post with no address of its own, so a link has
 * to be to a product page, and a product page is only worth linking when the
 * bookstore has the book — which is why this is a table read off the site, not
 * a rule ("ACTEX books are sold there"). The ISBN may be any edition's: the page
 * offers print and digital together (Brown & Kopp's page prints its digital
 * ISBN, 979-8-89016-313-4).
 *
 * Products first read 2026-10-05; prices and availability read 2026-11-29.
 */
const ACTUARIAL_BOOKSTORE: Readonly<Record<string, { id: string; offer: CopyOffer }>> = (() => {
  const checked = '2026-11-29'
  // The four pages list the same ACTEX textbook prices.
  const printAndDigital: CopyOption[] = [
    { name: 'Printed', amount: 139 },
    { name: 'Digital, 180-day license', amount: 89 },
    { name: 'Digital, 365-day license', amount: 116 },
    { name: 'Printed & digital, 180-day license', amount: 148 },
    { name: 'Printed & digital, 365-day license', amount: 153 },
  ]
  const offer = (options: CopyOption[]): CopyOffer => ({ currency: 'USD', options, availability: 'In stock', checked })
  return {
    '9781647563165': { id: '453151265', offer: offer(printAndDigital) }, // R for Actuaries and Data Scientists (Fannin)
    '9781647563226': { id: '453151403', offer: offer(printAndDigital) }, // Probability for Risk Management (Hassett)
    '9781625424723': { id: '453151268', offer: offer(printAndDigital) }, // Probability and Statistics with Applications (Asimow)
    '9798890161871': { id: '453151387', offer: offer(printAndDigital.slice(1, 3)) }, // Financial Mathematics (Brown & Kopp), digital only
  }
})()

/** The ISBN with its hyphens and spaces gone, or nothing if it isn't one. */
export function isbnDigits(isbn?: string): string | undefined {
  if (!isbn) return undefined
  const digits = isbn.replace(/[\s-]/g, '').toUpperCase()
  return /^(?:\d{9}[\dX]|\d{13})$/.test(digits) ? digits : undefined
}

/**
 * Every place to get a book, for the reader's region, in the menu's order:
 * borrow, buy new, ebook, used. Empty unless the ISBN is well formed.
 *
 * The region changes only which national site a row goes to (Amazon.ca and
 * AbeBooks.ca for Canada); the places themselves are the same everywhere.
 * WorldCat leads because borrowing is free and every reader has a library.
 */
export function copySources(isbn?: string, region: CopyRegion = 'US'): CopySource[] {
  const digits = isbnDigits(isbn)
  if (!digits) return []
  const ca = region === 'CA'
  const bookstore = ACTUARIAL_BOOKSTORE[digits]
  const rows: CopySource[] = [
    {
      id: 'worldcat',
      label: 'WorldCat',
      url: `https://search.worldcat.org/search?q=bn%3A${digits}`,
      logo: COPY_SOURCE_LOGOS.worldcat,
      way: 'borrow',
      note: 'Libraries that hold it. Add your city to see the nearest.',
    },
  ]
  if (bookstore) {
    rows.push({
      id: 'actuarial-bookstore',
      label: 'The Actuarial Bookstore',
      url: `https://www.actuarialbookstore.com/order_selection.aspx?id=${bookstore.id}`,
      logo: COPY_SOURCE_LOGOS['actuarial-bookstore'],
      way: 'buy',
      note: 'Print and digital editions.',
      offer: bookstore.offer,
    })
  }
  rows.push(
    ca
      ? {
          id: 'amazon-ca',
          label: 'Amazon.ca',
          url: `https://www.amazon.ca/s?k=${digits}&i=stripbooks`,
          logo: COPY_SOURCE_LOGOS['amazon-ca'],
          way: 'buy',
          note: 'Amazon’s Canadian store, in CAD.',
        }
      : {
          id: 'amazon',
          label: 'Amazon',
          url: `https://www.amazon.com/s?k=${digits}&i=stripbooks`,
          logo: COPY_SOURCE_LOGOS.amazon,
          way: 'buy',
          note: region === 'US' ? 'New, and used from other sellers.' : 'Amazon.com, in USD.',
        },
    {
      id: 'google-books',
      label: 'Google Books',
      url: `https://books.google.com/books?vid=ISBN${digits}`,
      logo: COPY_SOURCE_LOGOS['google-books'],
      way: 'ebook',
      note: 'Look inside before you buy.',
    },
    ca
      ? {
          id: 'abebooks-ca',
          label: 'AbeBooks.ca',
          url: `https://www.abebooks.ca/servlet/SearchResults?isbn=${digits}`,
          logo: COPY_SOURCE_LOGOS['abebooks-ca'],
          way: 'used',
          note: 'Used copies from independent booksellers, in CAD.',
        }
      : {
          id: 'abebooks',
          label: 'AbeBooks',
          url: `https://www.abebooks.com/servlet/SearchResults?isbn=${digits}`,
          logo: COPY_SOURCE_LOGOS.abebooks,
          way: 'used',
          note: 'Used copies from independent booksellers.',
        },
    {
      id: 'bookfinder',
      label: 'BookFinder',
      url: `https://www.bookfinder.com/search/?isbn=${digits}&mode=isbn&st=sr&ac=qr`,
      logo: COPY_SOURCE_LOGOS.bookfinder,
      way: 'used',
      note: 'New and used prices across many stores, side by side.',
    },
  )
  return rows
}

/** The rows grouped by what they offer, in `COPY_WAYS` order, empty groups dropped. */
export function groupByWay(sources: readonly CopySource[]): { way: CopyWay; label: string; sources: CopySource[] }[] {
  return COPY_WAYS
    .map(({ id, label }) => ({ way: id, label, sources: sources.filter(s => s.way === id) }))
    .filter(g => g.sources.length > 0)
}

// ── Prices ──────────────────────────────────────────────────────────────────

/**
 * A price for a reader in `region`: "$139" at home, "US$139" where a dollar
 * sign alone would read as the local one. Whole amounts drop their cents.
 */
export function formatCopyPrice(amount: number, currency: string, region: CopyRegion): string {
  const whole = Number.isInteger(amount)
  const number = amount.toLocaleString('en-US', {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  })
  const home = (currency === 'USD' && region === 'US') || (currency === 'CAD' && region === 'CA')
  if (currency === 'USD') return `${home ? '' : 'US'}$${number}`
  if (currency === 'CAD') return `${home ? '' : 'CA'}$${number}`
  return `${currency} ${number}`
}

/** The lowest price a transcribed offer lists. */
export function offerFrom(offer: CopyOffer): number {
  return Math.min(...offer.options.map(o => o.amount))
}

/**
 * The line under a seller's row: its availability, then each kind of format
 * at its lowest price ("In stock · Printed $139 · Digital from $89"), then the
 * day it was read.
 */
export function offerLine(offer: CopyOffer, region: CopyRegion): string {
  const kinds = new Map<string, number[]>()
  for (const option of offer.options) {
    const kind = option.name.split(',')[0]
    kinds.set(kind, [...(kinds.get(kind) ?? []), option.amount])
  }
  const parts = [...kinds].map(([kind, amounts]) => {
    const low = Math.min(...amounts)
    return `${kind} ${amounts.length > 1 ? 'from ' : ''}${formatCopyPrice(low, offer.currency, region)}`
  })
  return [offer.availability, ...parts].join(' · ')
}

/** "Nov 29, 2026" — the day a price was read. */
export function checkedOn(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

// ── The reader's region ─────────────────────────────────────────────────────

/**
 * The IANA zones in Canada. A reader's time zone is the one hint the browser
 * gives about where they are without asking for their location, and it is
 * only used to pick which country's stores to list first; the menu lets them
 * change it.
 */
const CANADIAN_ZONES = new Set([
  'America/St_Johns', 'America/Halifax', 'America/Glace_Bay', 'America/Moncton', 'America/Goose_Bay',
  'America/Toronto', 'America/Montreal', 'America/Nipigon', 'America/Thunder_Bay', 'America/Iqaluit',
  'America/Pangnirtung', 'America/Atikokan', 'America/Winnipeg', 'America/Rainy_River', 'America/Resolute',
  'America/Rankin_Inlet', 'America/Regina', 'America/Swift_Current', 'America/Edmonton',
  'America/Cambridge_Bay', 'America/Yellowknife', 'America/Inuvik', 'America/Creston', 'America/Dawson_Creek',
  'America/Fort_Nelson', 'America/Vancouver', 'America/Whitehorse', 'America/Dawson', 'America/Blanc-Sablon',
  'Canada/Atlantic', 'Canada/Central', 'Canada/Eastern', 'Canada/Mountain', 'Canada/Newfoundland',
  'Canada/Pacific', 'Canada/Saskatchewan', 'Canada/Yukon',
])

/** The IANA zones in the fifty states (and the aliases browsers still report). */
const US_ZONE_RE =
  /^(America\/(New_York|Detroit|Chicago|Denver|Boise|Phoenix|Los_Angeles|Anchorage|Juneau|Sitka|Metlakatla|Yakutat|Nome|Adak|Menominee|Indiana\/.+|Kentucky\/.+|North_Dakota\/.+|Indianapolis|Louisville)|Pacific\/Honolulu|US\/.+)$/

/**
 * Which country's stores to list for a reader, read off their time zone, then
 * the region of their language ("en-CA"). Anyone else is `elsewhere`.
 */
export function readerRegion(timeZone?: string, languages: readonly string[] = []): CopyRegion {
  if (timeZone && CANADIAN_ZONES.has(timeZone)) return 'CA'
  if (timeZone && US_ZONE_RE.test(timeZone)) return 'US'
  for (const lang of languages) {
    const country = lang.split('-')[1]?.toUpperCase()
    if (country === 'CA') return 'CA'
    if (country === 'US') return 'US'
  }
  return 'elsewhere'
}

/** A stored choice, if it is one. */
export function parseRegion(raw: unknown): CopyRegion | null {
  return raw === 'US' || raw === 'CA' || raw === 'elsewhere' ? raw : null
}
