import { describe, expect, it } from 'vitest'
import stored from '../data/jobCities.json'
import { cityChoices, nearestPickCity, readCities, searchCities, type StoredCity } from './jobCityList'

const world = readCities(stored.cities as unknown as StoredCity[])

describe('the cities Jobs offers', () => {
  it('reads every stored city with a label, a place on the globe and a country', () => {
    expect(world.length).toBeGreaterThan(5000)
    for (const c of world) {
      expect(c.label).toMatch(/.+, .+/)
      expect(Math.abs(c.lat)).toBeLessThanOrEqual(90)
      expect(Math.abs(c.lng)).toBeLessThanOrEqual(180)
      expect(c.country).toMatch(/^[A-Z]{2}$/)
    }
    expect(new Set(world.map(c => c.label)).size).toBe(world.length)
    expect(world.find(c => c.label === 'Toronto, ON')?.country).toBe('CA')
    expect(world.some(c => c.label === 'London, United Kingdom')).toBe(true)
  })

  it('lists the cities with postings first and each city once', () => {
    const jobs = [{ label: 'Overland Park, KS', lat: 38.98, lng: -94.67, country: 'US' }, { label: 'Toronto, ON', lat: 43.7, lng: -79.42, country: 'CA' }]
    const all = cityChoices(jobs, world)
    expect(all.slice(0, 2).map(c => c.label)).toEqual(['Overland Park, KS', 'Toronto, ON'])
    expect(all.filter(c => c.label === 'Toronto, ON')).toHaveLength(1)
  })

  it('finds a city by the start of its name first, accents aside, and opens on the reader’s country', () => {
    expect(searchCities(world, 'toron', null)[0].label).toBe('Toronto, ON')
    expect(searchCities(world, 'montreal', null)[0].label).toBe('Montréal, QC')
    expect(searchCities(world, 'zzzz', null)).toEqual([])
    expect(searchCities(world, '', 'CA', 5).every(c => c.country === 'CA')).toBe(true)
    expect(searchCities(world, '', null, 3)).toHaveLength(3)
  })

  it('settles a location on the nearest city', () => {
    expect(nearestPickCity(world, { lat: 43.8, lng: -79.5 })?.label).toBe('Toronto, ON')
    expect(nearestPickCity([], { lat: 0, lng: 0 })).toBeNull()
  })
})
