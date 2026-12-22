import { describe, expect, it } from 'vitest'
import data from '@/data/employerHqs.json'
import { hqSites, readHqLayer, siteLine, siteTitle, sourceHost, writeHqLayer, type EmployerHq } from './employerHqs'

const employers = data.employers as EmployerHq[]

const hq = (name: string, city: string, lat = 1, lng = 2): EmployerHq => ({ id: name.toLowerCase(), name, city, country: 'US', lat, lng, source: 'https://example.com/', stated: 'x', checked: '2026-12-22' })

describe('hqSites', () => {
  it('groups by city, the fullest first, employers by name', () => {
    const sites = hqSites([hq('Voya', 'New York, NY'), hq('Allstate', 'Northbrook, IL'), hq('AIG', 'New York, NY')])
    expect(sites.map(s => s.city)).toEqual(['New York, NY', 'Northbrook, IL'])
    expect(sites[0].employers.map(e => e.name)).toEqual(['AIG', 'Voya'])
  })

  it('names a site by its employers, or counts them', () => {
    expect(siteTitle({ employers: [hq('AIG', 'x')] })).toBe('AIG')
    expect(siteTitle({ employers: [hq('AIG', 'x'), hq('Voya', 'x')] })).toBe('AIG and Voya')
    expect(siteTitle({ employers: [hq('A', 'x'), hq('B', 'x'), hq('C', 'x')] })).toBe('3 head offices')
    expect(siteLine({ city: 'Northbrook, IL', employers: [hq('Allstate', 'x')] })).toBe('Head office · Northbrook, IL')
    expect(siteLine({ city: 'New York, NY', employers: [hq('A', 'x'), hq('B', 'x')] })).toBe('Head offices · New York, NY')
  })
})

describe('the layer in the address', () => {
  it('is ?hq=1, and off leaves nothing behind', () => {
    const on = writeHqLayer(new URLSearchParams('q=intact'), true)
    expect(on.toString()).toBe('q=intact&hq=1')
    expect(readHqLayer(on)).toBe(true)
    expect(writeHqLayer(on, false).toString()).toBe('q=intact')
    expect(readHqLayer(new URLSearchParams('hq=yes'))).toBe(false)
  })
})

describe('data/employerHqs.json', () => {
  it('holds every entry to a source, a day and a place on the globe', () => {
    expect(employers.length).toBeGreaterThan(40)
    expect(new Set(employers.map(e => e.id)).size).toBe(employers.length)
    for (const e of employers) {
      expect(e.name, e.id).toBeTruthy()
      expect(e.city, e.id).toMatch(/^\S.*, \S/)
      expect(e.source, e.id).toMatch(/^https:\/\//)
      expect(e.checked, e.id).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Math.abs(e.lat), e.id).toBeLessThanOrEqual(90)
      expect(Math.abs(e.lng), e.id).toBeLessThanOrEqual(180)
      // A city read off a page keeps the page's words, and they name the city.
      if (!e.source.includes('sec.gov')) expect(e.quote, e.id).toBeTruthy()
    }
  })

  it('puts employers in one city on one point', () => {
    for (const site of hqSites(employers)) {
      for (const e of site.employers) expect([e.lat, e.lng], e.id).toEqual([site.lat, site.lng])
    }
  })

  it('names a source by its host', () => {
    expect(sourceHost('https://www.sec.gov/cgi-bin/browse-edgar?x=1')).toBe('sec.gov')
  })
})
