import { describe, expect, it } from 'vitest'
import {
  checkedOn,
  copySources,
  formatCopyPrice,
  groupByWay,
  offerFrom,
  offerLine,
  parseRegion,
  readerRegion,
} from './copyPlaces'

describe('copySources by region', () => {
  // The region swaps national sites and nothing else: the same places, the
  // same order, every one still a search on the bare ISBN.
  it('sends a Canadian reader to the Canadian sites', () => {
    const ca = copySources('978-0134753119', 'CA')
    expect(ca.map(s => s.id)).toEqual(['worldcat', 'amazon-ca', 'google-books', 'abebooks-ca', 'bookfinder'])
    expect(ca.find(s => s.id === 'amazon-ca')?.url).toBe('https://www.amazon.ca/s?k=9780134753119&i=stripbooks')
    expect(ca.find(s => s.id === 'abebooks-ca')?.url).toBe('https://www.abebooks.ca/servlet/SearchResults?isbn=9780134753119')
  })

  it('sends everyone else to the US sites', () => {
    expect(copySources('978-0134753119', 'elsewhere').map(s => s.id)).toEqual(copySources('978-0134753119', 'US').map(s => s.id))
  })

  it('puts every place on the ISBN, never a title guess', () => {
    for (const region of ['US', 'CA', 'elsewhere'] as const) {
      for (const s of copySources('978-1-64756-316-5', region)) {
        if (s.id === 'actuarial-bookstore') continue
        expect(s.url, s.id).toContain('9781647563165')
      }
    }
  })

  it('carries the bookstore’s own prices, with the day they were read', () => {
    const offer = copySources('978-1-64756-316-5').find(s => s.id === 'actuarial-bookstore')?.offer
    expect(offer?.availability).toBe('In stock')
    expect(offer?.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(offerFrom(offer!)).toBe(89)
  })

  it('groups the rows borrow, buy, ebook, used', () => {
    expect(groupByWay(copySources('978-1-64756-316-5')).map(g => [g.way, g.sources.length])).toEqual([
      ['borrow', 1],
      ['buy', 2],
      ['ebook', 1],
      ['used', 2],
    ])
  })
})

describe('prices', () => {
  it('marks a foreign dollar as foreign, and drops whole cents', () => {
    expect(formatCopyPrice(139, 'USD', 'US')).toBe('$139')
    expect(formatCopyPrice(139, 'USD', 'CA')).toBe('US$139')
    expect(formatCopyPrice(42.5, 'CAD', 'CA')).toBe('$42.50')
    expect(formatCopyPrice(42.5, 'CAD', 'US')).toBe('CA$42.50')
    expect(formatCopyPrice(10, 'GBP', 'elsewhere')).toBe('GBP 10')
  })

  it('sums an offer up by format at its lowest price', () => {
    const offer = copySources('978-1-64756-316-5').find(s => s.offer)!.offer!
    expect(offerLine(offer, 'US')).toBe('In stock · Printed $139 · Digital from $89 · Printed & digital from $148')
    expect(offerLine(offer, 'CA')).toContain('Printed US$139')
  })

  it('prints the day read', () => {
    expect(checkedOn('2026-11-29')).toBe('Nov 29, 2026')
  })
})

describe('readerRegion', () => {
  it('reads the time zone first', () => {
    expect(readerRegion('America/Toronto', ['en-US'])).toBe('CA')
    expect(readerRegion('America/Vancouver')).toBe('CA')
    expect(readerRegion('America/Chicago', ['en-CA'])).toBe('US')
    expect(readerRegion('America/Indiana/Indianapolis')).toBe('US')
    expect(readerRegion('Pacific/Honolulu')).toBe('US')
  })

  it('falls back to the language’s country, then elsewhere', () => {
    expect(readerRegion('UTC', ['fr-CA'])).toBe('CA')
    expect(readerRegion(undefined, ['en-US'])).toBe('US')
    expect(readerRegion('Europe/London', ['en-GB'])).toBe('elsewhere')
    expect(readerRegion('America/Mexico_City', ['es'])).toBe('elsewhere')
  })

  it('accepts only a region it knows when reading a stored choice', () => {
    expect(parseRegion('CA')).toBe('CA')
    expect(parseRegion('UK')).toBeNull()
    expect(parseRegion(null)).toBeNull()
  })
})
