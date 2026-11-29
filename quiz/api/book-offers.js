// Vercel serverless function — what Google Books says about a book, for the
// "Get a copy" menu's ebook row: whether Google sells the ebook in the reader's
// country and at what price, and how much of it can be previewed.
//
//   GET /api/book-offers?isbn=9781647567873&country=CA
//   → { ebook: { amount, currency } | null, preview: 'full' | 'partial' | 'none',
//       url, country, asOf }                         Google has the book
//   → { found: false }                               anything else
//
// The vault's rule holds: a figure is read, never constructed. The volume must
// carry the page's ISBN (a search on an ISBN can return other editions), and a
// price is shown only as Google's `retailPrice` states it for that country. A
// throttle, a timeout or an answer of the wrong shape is `{ found: false }`, and
// the row simply shows no price.
//
// It asks from the server, not the browser, so opening the menu sends nothing
// about the reader to Google. The API needs no key; GOOGLE_BOOKS_API_KEY (Vercel
// settings, never VITE_*) only raises the quota.
//
// Under `quiz/api/` for the reason `amazon-price.js` gives: the app is its own
// Vercel project.

import { isbnDigits, toIsbn10, toIsbn13 } from './amazon-price.js'

const API = 'https://www.googleapis.com/books/v1/volumes'
const FETCH_TIMEOUT_MS = 8000
/** A country code as `lib/copyPlaces.ts` lists them: ISO 3166-1 alpha-2. */
const COUNTRY_RE = /^[A-Z]{2}$/

// A day at the edge: an ebook's price changes rarely, and a miss is as stable.
// A failure only briefly, so a throttle doesn't blank the row for the day.
const CACHE_FOUND = 'public, max-age=0, s-maxage=86400'
const CACHE_FAILED = 'public, max-age=0, s-maxage=300'

/** Whether a volume Google returned is the book with this ISBN. */
export function volumeMatchesIsbn(volume, isbn) {
  const ids = Array.isArray(volume?.volumeInfo?.industryIdentifiers) ? volume.volumeInfo.industryIdentifiers : []
  const listed = ids.map(id => String(id?.identifier ?? '').replace(/[\s-]/g, '').toUpperCase())
  const isbn10 = toIsbn10(isbn)
  return listed.includes(toIsbn13(isbn)) || (isbn10 !== null && listed.includes(isbn10))
}

/** One volume, as the menu reads it — or null when it isn't one. */
export function readVolume(volume, country) {
  if (!volume || typeof volume !== 'object') return null
  const sale = volume.saleInfo ?? {}
  const price = sale.retailPrice
  const forSale = sale.saleability === 'FOR_SALE' && sale.country === country
  const ebook =
    forSale &&
    price &&
    typeof price.amount === 'number' &&
    Number.isFinite(price.amount) &&
    price.amount > 0 &&
    typeof price.currencyCode === 'string' &&
    /^[A-Z]{3}$/.test(price.currencyCode)
      ? { amount: price.amount, currency: price.currencyCode }
      : null
  const view = volume.accessInfo?.viewability
  const preview = view === 'ALL_PAGES' ? 'full' : view === 'PARTIAL' ? 'partial' : 'none'
  const link = volume.volumeInfo?.infoLink
  const url = typeof link === 'string' && /^https:\/\/(books|play)\.google\.[a-z.]+\//.test(link.replace(/^http:/, 'https:'))
    ? link.replace(/^http:/, 'https:')
    : null
  return { ebook, preview, url }
}

async function lookUp(isbn, country, key) {
  const params = new URLSearchParams({ q: `isbn:${isbn}`, country, maxResults: '10' })
  if (key) params.set('key', key)
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const res = await fetch(`${API}?${params}`, { signal: controller.signal })
    if (!res.ok) throw new Error(`Google Books answered ${res.status}`)
    const body = await res.json()
    const items = Array.isArray(body?.items) ? body.items : []
    const volume = items.find(v => volumeMatchesIsbn(v, isbn))
    return volume ? readVolume(volume, country) : null
  } finally {
    clearTimeout(timer)
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')

  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })

  const isbn = isbnDigits(req.query?.isbn)
  if (!isbn) return res.status(400).json({ error: 'Missing or invalid ?isbn' })
  const country = typeof req.query?.country === 'string' && COUNTRY_RE.test(req.query.country) ? req.query.country : 'US'

  try {
    const found = await lookUp(isbn, country, process.env.GOOGLE_BOOKS_API_KEY)
    res.setHeader('Cache-Control', CACHE_FOUND)
    return res.status(200).json(found ? { ...found, country, asOf: new Date().toISOString() } : { found: false })
  } catch (err) {
    console.error(`book-offers: ${isbn} ${country}: ${err?.message || err}`)
    res.setHeader('Cache-Control', CACHE_FAILED)
    return res.status(200).json({ found: false })
  }
}
