// The client half of the Google Books row on the "Get a copy" menu.
// `quiz/api/book-offers.js` asks Google Books whether it sells the ebook in the
// reader's country and how much can be previewed; this module reads what it
// returns and refuses anything malformed. Nothing is stored.

import { isbnDigits, type CopyRegion } from './copyPlaces'

export interface BookOffers {
  /** The ebook's price on Google Play, in the country asked about. */
  ebook: { amount: number; currency: string } | null
  preview: 'full' | 'partial' | 'none'
  /** The book's page on Google Books, when Google gave one. */
  url: string | null
}

/** Where the endpoint lives. Elsewhere asks about the US store, which is the one Google prices without a country. */
export function bookOffersEndpoint(isbn: string, region: CopyRegion): string | null {
  const digits = isbnDigits(isbn)
  return digits ? `/api/book-offers?isbn=${digits}&country=${region === 'CA' ? 'CA' : 'US'}` : null
}

function isGoogleBooksUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false
  try {
    const url = new URL(raw)
    return url.protocol === 'https:' && /^(books|play)\.google\.[a-z.]+$/.test(url.hostname)
  } catch {
    return false
  }
}

/** The endpoint's answer, if it is one; anything else is null. */
export function sanitizeBookOffers(payload: unknown): BookOffers | null {
  if (!payload || typeof payload !== 'object') return null
  const { ebook, preview, url } = payload as Record<string, unknown>
  if (preview !== 'full' && preview !== 'partial' && preview !== 'none') return null
  let price: BookOffers['ebook'] = null
  if (ebook && typeof ebook === 'object') {
    const { amount, currency } = ebook as Record<string, unknown>
    if (typeof amount === 'number' && Number.isFinite(amount) && amount > 0 && typeof currency === 'string' && /^[A-Z]{3}$/.test(currency)) {
      price = { amount, currency }
    }
  }
  return { ebook: price, preview, url: isGoogleBooksUrl(url) ? url : null }
}

/** Google's answer about a book, or null — never throws. */
export async function fetchBookOffers(isbn: string, region: CopyRegion): Promise<BookOffers | null> {
  const endpoint = bookOffersEndpoint(isbn, region)
  if (!endpoint) return null
  try {
    const res = await fetch(endpoint)
    if (!res.ok) return null
    return sanitizeBookOffers(await res.json())
  } catch {
    return null
  }
}
