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
 * Every country and territory a reader can pick: ISO 3166-1's officially
 * assigned codes, plus Kosovo (XK), which the EU and most browsers use. Names
 * are the browser's own (`Intl.DisplayNames`), in English and in the reader's
 * language, so nothing here is a translation of ours.
 */
export const COUNTRY_CODES: readonly string[] = `
  AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR
  BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ
  EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW
  GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY
  KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV
  MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY
  QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG
  TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA
  ZM ZW
`.trim().split(/\s+/)

/**
 * The national stores the menu sends a reader to, where a country has its own
 * (Amazon's and AbeBooks' country sites, as each company lists them), and the
 * currency they price in. Every other country gets the .com sites, priced in
 * USD, and the row says so.
 */
const NATIONAL_STORES: Readonly<Record<string, { currency: string; amazon?: string; abebooks?: string }>> = {
  US: { currency: 'USD', amazon: 'amazon.com', abebooks: 'abebooks.com' },
  CA: { currency: 'CAD', amazon: 'amazon.ca', abebooks: 'abebooks.ca' },
  GB: { currency: 'GBP', amazon: 'amazon.co.uk', abebooks: 'abebooks.co.uk' },
  IE: { currency: 'EUR', abebooks: 'abebooks.co.uk' },
  AU: { currency: 'AUD', amazon: 'amazon.com.au' },
  IN: { currency: 'INR', amazon: 'amazon.in' },
  SG: { currency: 'SGD', amazon: 'amazon.sg' },
  JP: { currency: 'JPY', amazon: 'amazon.co.jp' },
  AE: { currency: 'AED', amazon: 'amazon.ae' },
  SA: { currency: 'SAR', amazon: 'amazon.sa' },
  EG: { currency: 'EGP', amazon: 'amazon.eg' },
  TR: { currency: 'TRY', amazon: 'amazon.com.tr' },
  ZA: { currency: 'ZAR', amazon: 'amazon.co.za' },
  DE: { currency: 'EUR', amazon: 'amazon.de', abebooks: 'abebooks.de' },
  AT: { currency: 'EUR', amazon: 'amazon.de', abebooks: 'abebooks.de' },
  CH: { currency: 'CHF', abebooks: 'abebooks.de' },
  FR: { currency: 'EUR', amazon: 'amazon.fr', abebooks: 'abebooks.fr' },
  IT: { currency: 'EUR', amazon: 'amazon.it', abebooks: 'abebooks.it' },
  ES: { currency: 'EUR', amazon: 'amazon.es' },
  NL: { currency: 'EUR', amazon: 'amazon.nl' },
  BE: { currency: 'EUR', amazon: 'amazon.com.be' },
  SE: { currency: 'SEK', amazon: 'amazon.se' },
  PL: { currency: 'PLN', amazon: 'amazon.pl' },
  MX: { currency: 'MXN', amazon: 'amazon.com.mx' },
  BR: { currency: 'BRL', amazon: 'amazon.com.br' },
}

/** Countries whose own currency is the US dollar, where "$" is home. */
const USD_COUNTRIES = new Set(['US', 'PR', 'GU', 'VI', 'AS', 'MP', 'UM', 'EC', 'SV', 'PA', 'TL', 'FM', 'MH', 'PW', 'VG', 'TC', 'BQ', 'IO', 'ZW'])

export interface CopyCountry {
  /** ISO 3166-1 alpha-2. */
  code: string
  /** In English. */
  name: string
  /** In the reader's language, when that differs: "Allemagne". */
  localName?: string
  /** Amazon's site for the country, when it has one. */
  amazon?: string
  /** AbeBooks' site for the country, when it has one. */
  abebooks?: string
  /** What those national sites price in. */
  currency?: string
}

const CODE_SET = new Set(COUNTRY_CODES)

function displayNames(locale: string): Intl.DisplayNames | null {
  try {
    return new Intl.DisplayNames([locale], { type: 'region' })
  } catch {
    return null
  }
}
const ENGLISH = displayNames('en')

/** A country by its code, named in English and in `locale`; an unknown code reads as the United States. */
export function copyCountry(code: string, locale?: string): CopyCountry {
  const c = CODE_SET.has(code) ? code : 'US'
  const name = ENGLISH?.of(c) ?? c
  const local = locale && !/^en\b/i.test(locale) ? displayNames(locale)?.of(c) : undefined
  return {
    code: c,
    name,
    ...(local && local !== name && local !== c ? { localName: local } : {}),
    ...NATIONAL_STORES[c],
  }
}

/** Every country, by English name. */
export function allCountries(locale?: string): CopyCountry[] {
  return COUNTRY_CODES.map(code => copyCountry(code, locale)).sort((a, b) => a.name.localeCompare(b.name))
}

/** A country's flag, from its code (the two regional-indicator letters). */
export function countryFlag(code: string): string {
  return String.fromCodePoint(...[...code.toUpperCase()].map(ch => 0x1f1e6 + ch.charCodeAt(0) - 65))
}

/** Names readers type that aren't the country's English name. */
const ALIASES: Readonly<Record<string, string>> = {
  uk: 'GB', britain: 'GB', 'great britain': 'GB', england: 'GB', scotland: 'GB', wales: 'GB',
  usa: 'US', america: 'US', 'united states of america': 'US', uae: 'AE', emirates: 'AE',
  korea: 'KR', holland: 'NL', czechia: 'CZ', 'ivory coast': 'CI', burma: 'MM', swaziland: 'SZ',
  macedonia: 'MK', turkey: 'TR', 'cape verde': 'CV', 'east timor': 'TL', vatican: 'VA', drc: 'CD',
}

function fold(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

/**
 * The countries matching a query: a word of the English or local name that
 * starts with it, its code, or a common other name ("UK", "USA"). Accents and
 * case never decide a match.
 */
export function searchCountries(query: string, countries: readonly CopyCountry[]): CopyCountry[] {
  const q = fold(query.trim())
  if (!q) return [...countries]
  const alias = Object.entries(ALIASES).filter(([name]) => name.startsWith(q)).map(([, code]) => code)
  return countries.filter(c => {
    if (c.code.toLowerCase() === q || alias.includes(c.code)) return true
    return [c.name, c.localName ?? ''].some(n => {
      const f = fold(n)
      return f.startsWith(q) || f.split(/[\s,()&.-]+/).some(w => w.startsWith(q))
    })
  })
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
 * A price for a reader in `countryCode`: "$139" where the dollar is theirs,
 * "US$139" or "CA$139" where a dollar sign alone would read as the local one,
 * and the currency's own sign elsewhere ("£61.99", "₹4,999"). Whole amounts
 * drop their cents. A price from the reader's own country's store (Google's
 * ebook price) passes `local`.
 */
export function formatCopyPrice(amount: number, currency: string, countryCode: string, local = false): string {
  const whole = Number.isInteger(amount)
  const digits = { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 }
  const home =
    local ||
    (currency === 'USD' ? USD_COUNTRIES.has(countryCode) : NATIONAL_STORES[countryCode]?.currency === currency)
  try {
    if (home) {
      return new Intl.NumberFormat(`en-${CODE_SET.has(countryCode) ? countryCode : 'US'}`, {
        style: 'currency', currency, currencyDisplay: 'narrowSymbol', ...digits,
      }).format(amount)
    }
    const number = amount.toLocaleString('en-US', digits)
    if (currency === 'USD') return `US$${number}`
    if (currency === 'CAD') return `CA$${number}`
    return new Intl.NumberFormat('en-US', { style: 'currency', currency, currencyDisplay: 'symbol', ...digits }).format(amount)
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
    if (code && CODE_SET.has(code)) return code
  }
  return 'US'
}

/** A stored choice, if it is a country the list has. */
export function parseCountry(raw: unknown): string | null {
  return typeof raw === 'string' && CODE_SET.has(raw) ? raw : null
}
