import { describe, expect, it, vi, afterEach } from 'vitest'
import handler, { readVolume, volumeMatchesIsbn } from '../../api/book-offers.js'
import { bookOffersEndpoint, sanitizeBookOffers } from './bookOffers'

// The shapes Google Books' volumes endpoint documents: volumeInfo.industryIdentifiers,
// saleInfo.{country, saleability, retailPrice}, accessInfo.viewability.
const VOLUME = {
  volumeInfo: {
    industryIdentifiers: [
      { type: 'ISBN_13', identifier: '9780134753119' },
      { type: 'ISBN_10', identifier: '013475311X' },
    ],
    infoLink: 'http://books.google.com/books?id=abc&source=gbs_api',
  },
  saleInfo: { country: 'CA', saleability: 'FOR_SALE', retailPrice: { amount: 74.99, currencyCode: 'CAD' } },
  accessInfo: { viewability: 'PARTIAL' },
}

function mockRes() {
  const res = {
    statusCode: 0,
    body: undefined as unknown,
    headers: {} as Record<string, string>,
    setHeader(k: string, v: string) { res.headers[k] = v },
    status(code: number) { res.statusCode = code; return res },
    json(b: unknown) { res.body = b; return res },
    end() { return res },
  }
  return res
}

afterEach(() => vi.unstubAllGlobals())

describe('the endpoint', () => {
  it('matches only the volume carrying the ISBN', () => {
    expect(volumeMatchesIsbn(VOLUME, '9780134753119')).toBe(true)
    expect(volumeMatchesIsbn(VOLUME, '9781647563165')).toBe(false)
  })

  it('reads a price only for the country asked and for sale there', () => {
    expect(readVolume(VOLUME, 'CA')).toEqual({
      ebook: { amount: 74.99, currency: 'CAD' },
      preview: 'partial',
      url: 'https://books.google.com/books?id=abc&source=gbs_api',
    })
    expect(readVolume(VOLUME, 'US')?.ebook).toBeNull()
    expect(readVolume({ ...VOLUME, saleInfo: { country: 'CA', saleability: 'NOT_FOR_SALE' } }, 'CA')?.ebook).toBeNull()
  })

  it('answers found:false for another edition, and on a failure', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ items: [VOLUME] }))))
    const other = mockRes()
    await handler({ method: 'GET', query: { isbn: '978-1-64756-316-5', country: 'CA' } }, other)
    expect(other.body).toEqual({ found: false })

    vi.stubGlobal('fetch', vi.fn(async () => new Response('slow down', { status: 429 })))
    const failed = mockRes()
    await handler({ method: 'GET', query: { isbn: '9780134753119', country: 'CA' } }, failed)
    expect(failed.body).toEqual({ found: false })
    expect(failed.headers['Cache-Control']).toContain('s-maxage=300')
  })

  it('returns the book when Google has it', async () => {
    const fetch = vi.fn(async () => new Response(JSON.stringify({ items: [VOLUME] })))
    vi.stubGlobal('fetch', fetch)
    const res = mockRes()
    await handler({ method: 'GET', query: { isbn: '978-0134753119', country: 'CA' } }, res)
    expect(String((fetch.mock.calls[0] as unknown[])[0])).toContain('country=CA')
    expect(res.body).toMatchObject({ ebook: { amount: 74.99, currency: 'CAD' }, preview: 'partial', country: 'CA' })
  })
})

describe('the client', () => {
  it('asks about the bare ISBN, in the reader’s country’s store', () => {
    expect(bookOffersEndpoint('978-0-13-475311-9', 'CA')).toBe('/api/book-offers?isbn=9780134753119&country=CA')
    expect(bookOffersEndpoint('978-0-13-475311-9', 'GB')).toBe('/api/book-offers?isbn=9780134753119&country=GB')
    expect(bookOffersEndpoint('978-0-13-475311-9', 'ZZ')).toBe('/api/book-offers?isbn=9780134753119&country=US')
    expect(bookOffersEndpoint('nope', 'US')).toBeNull()
  })

  it('refuses a malformed answer or a link off Google', () => {
    expect(sanitizeBookOffers({ found: false })).toBeNull()
    expect(sanitizeBookOffers({ ebook: { amount: -1, currency: 'USD' }, preview: 'none', url: 'https://evil.example/' }))
      .toEqual({ ebook: null, preview: 'none', url: null })
  })
})
