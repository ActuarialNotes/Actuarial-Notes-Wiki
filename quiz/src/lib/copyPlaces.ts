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

/**
 * The countries a reader can pick, each with the national sites the menu sends
 * them to where one exists (Amazon's and AbeBooks' own country sites, as each
 * company lists them) and the currency prices are compared in. A country with
 * no Amazon or AbeBooks of its own gets the .com sites, priced in USD — said
 * plainly on the row. Actuarial exams are sat worldwide (the SOA's and CAS's
 * Pearson VUE and Prometric centres), so the list is the countries candidates
 * come from, not only North America.
 */
export interface CopyCountry {
  /** ISO 3166-1 alpha-2. */
  code: string
  name: string
  currency: string
  /** Amazon's site for the country, when it has one. */
  amazon?: string
  /** AbeBooks' site for the country, when it has one. */
  abebooks?: string
}

export const COPY_COUNTRIES: readonly CopyCountry[] = [
  { code: 'US', name: 'United States', currency: 'USD', amazon: 'amazon.com', abebooks: 'abebooks.com' },
  { code: 'CA', name: 'Canada', currency: 'CAD', amazon: 'amazon.ca', abebooks: 'abebooks.ca' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', amazon: 'amazon.co.uk', abebooks: 'abebooks.co.uk' },
  { code: 'IE', name: 'Ireland', currency: 'EUR', abebooks: 'abebooks.co.uk' },
  { code: 'AU', name: 'Australia', currency: 'AUD', amazon: 'amazon.com.au' },
  { code: 'NZ', name: 'New Zealand', currency: 'NZD' },
  { code: 'IN', name: 'India', currency: 'INR', amazon: 'amazon.in' },
  { code: 'CN', name: 'China', currency: 'CNY' },
  { code: 'HK', name: 'Hong Kong', currency: 'HKD' },
  { code: 'TW', name: 'Taiwan', currency: 'TWD' },
  { code: 'SG', name: 'Singapore', currency: 'SGD', amazon: 'amazon.sg' },
  { code: 'MY', name: 'Malaysia', currency: 'MYR' },
  { code: 'PH', name: 'Philippines', currency: 'PHP' },
  { code: 'JP', name: 'Japan', currency: 'JPY', amazon: 'amazon.co.jp' },
  { code: 'KR', name: 'South Korea', currency: 'KRW' },
  { code: 'AE', name: 'United Arab Emirates', currency: 'AED', amazon: 'amazon.ae' },
  { code: 'ZA', name: 'South Africa', currency: 'ZAR', amazon: 'amazon.co.za' },
  { code: 'NG', name: 'Nigeria', currency: 'NGN' },
  { code: 'KE', name: 'Kenya', currency: 'KES' },
  { code: 'GH', name: 'Ghana', currency: 'GHS' },
  { code: 'DE', name: 'Germany', currency: 'EUR', amazon: 'amazon.de', abebooks: 'abebooks.de' },
  { code: 'FR', name: 'France', currency: 'EUR', amazon: 'amazon.fr', abebooks: 'abebooks.fr' },
  { code: 'IT', name: 'Italy', currency: 'EUR', amazon: 'amazon.it', abebooks: 'abebooks.it' },
  { code: 'ES', name: 'Spain', currency: 'EUR', amazon: 'amazon.es' },
  { code: 'NL', name: 'Netherlands', currency: 'EUR', amazon: 'amazon.nl' },
  { code: 'CH', name: 'Switzerland', currency: 'CHF', abebooks: 'abebooks.de' },
  { code: 'MX', name: 'Mexico', currency: 'MXN', amazon: 'amazon.com.mx' },
  { code: 'BR', name: 'Brazil', currency: 'BRL', amazon: 'amazon.com.br' },
  { code: 'BM', name: 'Bermuda', currency: 'BMD' },
  { code: 'JM', name: 'Jamaica', currency: 'JMD' },
  { code: 'TT', name: 'Trinidad and Tobago', currency: 'TTD' },
]

const BY_CODE = new Map(COPY_COUNTRIES.map(c => [c.code, c]))

/** A country by its code; an unknown code reads as the United States' sites. */
export function copyCountry(code: string): CopyCountry {
  return BY_CODE.get(code) ?? BY_CODE.get('US')!
}

/** A country's flag, from its code (the two regional-indicator letters). */
export function countryFlag(code: string): string {
  return String.fromCodePoint(...[...code.toUpperCase()].map(ch => 0x1f1e6 + ch.charCodeAt(0) - 65))
}

/** The countries whose name or code starts a word with the query. */
export function searchCountries(query: string): CopyCountry[] {
  const q = query.trim().toLowerCase()
  if (!q) return [...COPY_COUNTRIES]
  return COPY_COUNTRIES.filter(c =>
    c.code.toLowerCase() === q || c.name.toLowerCase().split(/\s+/).some(w => w.startsWith(q)) || c.name.toLowerCase().startsWith(q),
  )
}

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
 *   Amazon — www.amazon.com/favicon.ico, its 48px frame (every national site serves it)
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
  'google-books': '/copy-sources/google-books.png',
  abebooks: '/copy-sources/abebooks.png',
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
  /** The site the row goes to, which says which country it sells in: "amazon.ca". */
  site: string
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

/** "Amazon.co.uk" from "amazon.co.uk"; the US sites keep their plain names. */
function siteLabel(site: string, plain: string): string {
  return site.endsWith('.com') ? plain : plain + site.slice(site.indexOf('.'))
}

/**
 * Every place to get a book, for a reader in `country`, in the menu's order:
 * borrow, buy new, ebook, used. Empty unless the ISBN is well formed.
 *
 * The country changes only which national site a row goes to (Amazon.co.uk,
 * AbeBooks.de…); the places themselves are the same everywhere. WorldCat leads
 * because borrowing is free and every reader has a library.
 */
export function copySources(isbn?: string, countryCode = 'US'): CopySource[] {
  const digits = isbnDigits(isbn)
  if (!digits) return []
  const country = copyCountry(countryCode)
  const bookstore = ACTUARIAL_BOOKSTORE[digits]
  const amazonSite = country.amazon ?? 'amazon.com'
  const abeSite = country.abebooks ?? 'abebooks.com'
  const inCurrency = (site: string, local: boolean) =>
    local ? (country.code === 'US' ? '' : ` Prices in ${country.currency}.`) : ` ${site[0].toUpperCase()}${site.slice(1)}, in USD.`
  const rows: CopySource[] = [
    {
      id: 'worldcat',
      label: 'WorldCat',
      site: 'worldcat.org',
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
      site: 'actuarialbookstore.com',
      url: `https://www.actuarialbookstore.com/order_selection.aspx?id=${bookstore.id}`,
      logo: COPY_SOURCE_LOGOS['actuarial-bookstore'],
      way: 'buy',
      note: 'Print and digital editions.',
      offer: bookstore.offer,
    })
  }
  rows.push(
    {
      id: 'amazon',
      label: siteLabel(amazonSite, 'Amazon'),
      site: amazonSite,
      url: `https://www.${amazonSite}/s?k=${digits}&i=stripbooks`,
      logo: COPY_SOURCE_LOGOS.amazon,
      way: 'buy',
      note: ('New, and used from other sellers.' + inCurrency(amazonSite, !!country.amazon)).trim(),
    },
    {
      id: 'google-books',
      label: 'Google Books',
      site: 'books.google.com',
      url: `https://books.google.com/books?vid=ISBN${digits}`,
      logo: COPY_SOURCE_LOGOS['google-books'],
      way: 'ebook',
      note: 'Look inside before you buy.',
    },
    {
      id: 'abebooks',
      label: siteLabel(abeSite, 'AbeBooks'),
      site: abeSite,
      url: `https://www.${abeSite}/servlet/SearchResults?isbn=${digits}`,
      logo: COPY_SOURCE_LOGOS.abebooks,
      way: 'used',
      note: ('Used copies from independent booksellers.' + inCurrency(abeSite, !!country.abebooks)).trim(),
    },
    {
      id: 'bookfinder',
      label: 'BookFinder',
      site: 'bookfinder.com',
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
 * A price for a reader in `countryCode`: "$139" in its home currency, "US$139"
 * where a dollar sign alone would read as the local one. Whole amounts drop
 * their cents.
 */
export function formatCopyPrice(amount: number, currency: string, countryCode: string): string {
  const whole = Number.isInteger(amount)
  const home = copyCountry(countryCode).currency === currency
  try {
    return new Intl.NumberFormat(`en-${countryCode}`, {
      style: 'currency',
      currency,
      currencyDisplay: home ? 'narrowSymbol' : 'symbol',
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: whole ? 0 : 2,
    }).format(amount)
  } catch {
    return `${currency} ${amount.toFixed(whole ? 0 : 2)}`
  }
}

/** The lowest price a transcribed offer lists. */
export function offerFrom(offer: CopyOffer): number {
  return Math.min(...offer.options.map(o => o.amount))
}

/**
 * The line under a seller's row: its availability, then each kind of format
 * at its lowest price ("In stock · Printed $139 · Digital from $89"). A bundle
 * of two kinds already listed ("Printed & digital") is left to the seller's
 * page, to keep the line short.
 */
export function offerLine(offer: CopyOffer, countryCode: string): string {
  const kinds = new Map<string, number[]>()
  for (const option of offer.options) {
    const kind = option.name.split(',')[0]
    kinds.set(kind, [...(kinds.get(kind) ?? []), option.amount])
  }
  const shown = [...kinds].filter(([kind]) => !kind.includes('&') || kinds.size === 1)
  const parts = shown.map(([kind, amounts]) => {
    const low = Math.min(...amounts)
    return `${kind} ${amounts.length > 1 ? 'from ' : ''}${formatCopyPrice(low, offer.currency, countryCode)}`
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

// ── The reader's country ────────────────────────────────────────────────────

/**
 * The IANA zones in Canada. A reader's time zone is the one hint the browser
 * gives about where they are without asking for their location; it only picks
 * which country's stores to list first, and the popup changes it in a tap.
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

/** A zone that lies in one listed country. */
const ZONE_COUNTRY: Readonly<Record<string, string>> = {
  'Europe/London': 'GB', 'Europe/Belfast': 'GB', 'Europe/Dublin': 'IE',
  'Pacific/Auckland': 'NZ', 'Asia/Kolkata': 'IN', 'Asia/Calcutta': 'IN',
  'Asia/Shanghai': 'CN', 'Asia/Chongqing': 'CN', 'Asia/Urumqi': 'CN', 'Asia/Hong_Kong': 'HK', 'Asia/Taipei': 'TW',
  'Asia/Singapore': 'SG', 'Asia/Kuala_Lumpur': 'MY', 'Asia/Kuching': 'MY', 'Asia/Manila': 'PH',
  'Asia/Tokyo': 'JP', 'Asia/Seoul': 'KR', 'Asia/Dubai': 'AE',
  'Africa/Johannesburg': 'ZA', 'Africa/Lagos': 'NG', 'Africa/Nairobi': 'KE', 'Africa/Accra': 'GH',
  'Europe/Berlin': 'DE', 'Europe/Paris': 'FR', 'Europe/Rome': 'IT', 'Europe/Madrid': 'ES',
  'Europe/Amsterdam': 'NL', 'Europe/Zurich': 'CH', 'America/Mexico_City': 'MX', 'America/Sao_Paulo': 'BR',
  'Atlantic/Bermuda': 'BM', 'America/Jamaica': 'JM', 'America/Port_of_Spain': 'TT',
}

/**
 * Which country's stores to list for a reader, read off their time zone, then
 * the country of their language ("en-GB"). Neither known: the United States,
 * whose .com sites ship furthest.
 */
export function readerCountry(timeZone?: string, languages: readonly string[] = []): string {
  if (timeZone) {
    if (CANADIAN_ZONES.has(timeZone)) return 'CA'
    if (US_ZONE_RE.test(timeZone)) return 'US'
    if (timeZone.startsWith('Australia/')) return 'AU'
    if (ZONE_COUNTRY[timeZone]) return ZONE_COUNTRY[timeZone]
  }
  for (const lang of languages) {
    const code = lang.split('-')[1]?.toUpperCase()
    if (code && BY_CODE.has(code)) return code
  }
  return 'US'
}

/** A stored choice, if it is a country the list has. */
export function parseCountry(raw: unknown): string | null {
  return typeof raw === 'string' && BY_CODE.has(raw) ? raw : null
}
