import { describe, expect, it } from 'vitest'
import {
  checkedOn,
  copySources,
  formatCopyPrice,
  groupByWay,
  offerFrom,
  offerLine,
  parseCountry,
  readerCountry,
  COUNTRY_CODES,
  allCountries,
  copyCountry,
  countryFlag,
  searchCountries,
} from './copyPlaces'

describe('copySources by country', () => {
  // The country swaps national sites and nothing else: the same places, the
  // same order, every one still a search on the bare ISBN.
  it('sends a reader to their own country’s sites', () => {
    const ca = copySources('978-0134753119', 'CA')
    expect(ca.map(s => s.id)).toEqual(['worldcat', 'amazon', 'google-books', 'abebooks', 'bookfinder'])
    expect(ca.find(s => s.id === 'amazon')?.url).toBe('https://www.amazon.ca/s?k=9780134753119&i=stripbooks')
    expect(ca.find(s => s.id === 'amazon')?.label).toBe('Amazon.ca')
    expect(ca.find(s => s.id === 'abebooks')?.url).toBe('https://www.abebooks.ca/servlet/SearchResults?isbn=9780134753119')
    const gb = copySources('978-0134753119', 'GB')
    expect(gb.find(s => s.id === 'amazon')?.label).toBe('Amazon.co.uk')
    expect(gb.find(s => s.id === 'abebooks')?.label).toBe('AbeBooks.co.uk')
  })

  it('sends a country with no store of its own to the .com sites, and says they are in USD', () => {
    const ng = copySources('978-0134753119', 'NG')
    const amazon = ng.find(s => s.id === 'amazon')!
    expect(amazon.site).toBe('amazon.com')
    expect(amazon.label).toBe('Amazon')
    expect(amazon.note).toContain('in USD')
    expect(copySources('978-0134753119', 'US').find(s => s.id === 'amazon')?.note).not.toContain('USD')
  })

  it('reads an unknown country as the United States', () => {
    expect(copySources('978-0134753119', 'ZZ')).toEqual(copySources('978-0134753119', 'US'))
  })

  it('puts every place on the ISBN, never a title guess', () => {
    for (const region of ['US', 'CA', 'GB', 'IN']) {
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
    expect(formatCopyPrice(10, 'GBP', 'GB')).toBe('£10')
    expect(formatCopyPrice(139, 'USD', 'GB')).toBe('US$139')
    expect(formatCopyPrice(139, 'USD', 'EC')).toBe('$139')
    expect(formatCopyPrice(4999, 'INR', 'NG')).toBe('₹4,999')
    expect(formatCopyPrice(2500, 'NGN', 'NG', true)).toBe('₦2,500')
  })

  it('sums an offer up by format at its lowest price', () => {
    const offer = copySources('978-1-64756-316-5').find(s => s.offer)!.offer!
    expect(offerLine(offer, 'US')).toBe('In stock · Printed $139 · Digital from $89')
    expect(offerLine(offer, 'CA')).toContain('Printed US$139')
  })

  it('prints the day read', () => {
    expect(checkedOn('2026-11-29')).toBe('Nov 29, 2026')
  })
})

describe('readerCountry', () => {
  it('reads the time zone first', () => {
    expect(readerCountry('America/Toronto', ['en-US'])).toBe('CA')
    expect(readerCountry('America/Chicago', ['en-CA'])).toBe('US')
    expect(readerCountry('America/Indiana/Indianapolis')).toBe('US')
    expect(readerCountry('Europe/London')).toBe('GB')
    expect(readerCountry('Australia/Sydney')).toBe('AU')
    expect(readerCountry('Asia/Kolkata')).toBe('IN')
  })

  it('falls back to the language’s country, then the United States', () => {
    expect(readerCountry('UTC', ['fr-CA'])).toBe('CA')
    expect(readerCountry('Europe/Warsaw', ['en-ZA'])).toBe('ZA')
    expect(readerCountry('Europe/Warsaw', ['pl-PL'])).toBe('PL')
    expect(readerCountry('Europe/Warsaw', ['pl'])).toBe('US')
  })

  it('accepts only a country it lists when reading a stored choice', () => {
    expect(parseCountry('GB')).toBe('GB')
    expect(parseCountry('ZZ')).toBeNull()
    expect(parseCountry(null)).toBeNull()
  })
})

describe('the country list', () => {
  it('holds every country and territory once, each with a name and a flag', () => {
    expect(COUNTRY_CODES.length).toBeGreaterThanOrEqual(249)
    expect(new Set(COUNTRY_CODES).size).toBe(COUNTRY_CODES.length)
    for (const code of ['US', 'NG', 'BD', 'PK', 'KE', 'FJ', 'PS', 'TW', 'XK', 'GL', 'VA']) {
      expect(COUNTRY_CODES, code).toContain(code)
    }
    for (const c of allCountries()) {
      expect(c.name, c.code).not.toBe(c.code)
      expect([...countryFlag(c.code)]).toHaveLength(2)
    }
  })

  it('lists them by English name', () => {
    const names = allCountries().map(c => c.name)
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)))
  })

  it('names them in the reader’s language too', () => {
    expect(copyCountry('DE', 'fr-FR').localName).toBe('Allemagne')
    expect(copyCountry('DE', 'en-GB').localName).toBeUndefined()
  })

  it('finds a country by any word of its name, its code, its local name or a common other name', () => {
    const all = allCountries('fr-FR')
    const codes = (q: string) => searchCountries(q, all).map(c => c.code)
    expect(codes('king')).toContain('GB')
    expect(codes('uk')).toContain('GB')
    expect(codes('usa')).toEqual(['US'])
    expect(codes('gb')).toContain('GB')
    expect(codes('allem')).toEqual(['DE'])
    expect(codes('cote')).toContain('CI')
    expect(codes('nigeria')).toEqual(['NG'])
    expect(searchCountries('', all)).toHaveLength(all.length)
  })
})
