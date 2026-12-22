import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { BOARD_LOGOS, SOURCE_LOGOS, cityPhoto, monogram, photoCredit, postingBoard, postingLogo } from './jobMedia'
import data from '@/data/jobCityPhotos.json'
import { SOURCES } from '../../api/_jobs/sources.js'

const PUBLIC = join(__dirname, '../../public')

describe('city photos', () => {
  it('finds a city by the map label', () => {
    expect(cityPhoto('Minneapolis, MN')?.src).toMatch(/^\/job-photos\/.+\.jpg$/)
    expect(cityPhoto('Nowhere, ZZ')).toBeNull()
  })

  it('has a file, a free licence and a Commons page for every photo', () => {
    for (const p of Object.values(data.photos)) {
      expect(existsSync(join(PUBLIC, p.src))).toBe(true)
      expect(p.license).toMatch(/^(CC BY|CC0|Public domain|PD)/i)
      expect(p.file).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
    }
    for (const article of Object.values(data.cities)) expect(data.photos).toHaveProperty([article])
  })

  it('credits the author and licence', () => {
    expect(photoCredit({ artist: 'Tony Webster', license: 'CC BY 2.0' })).toBe('Photo: Tony Webster, CC BY 2.0')
    expect(photoCredit({ artist: null, license: 'CC0' })).toBe('Photo, CC0')
  })
})

describe('logos', () => {
  it('has a file for every logo, each a board the feed reads; a board with none gets a monogram', () => {
    const boards = SOURCES.flatMap((s: { boards?: Record<string, unknown> }) => Object.keys(s.boards ?? {}))
    expect(Object.keys(BOARD_LOGOS).filter(b => !boards.includes(b))).toEqual([])
    for (const src of [...Object.values(BOARD_LOGOS), ...Object.values(SOURCE_LOGOS)]) expect(existsSync(join(PUBLIC, src))).toBe(true)
    // A PNG, not a page an icon URL answered with.
    for (const src of Object.values(BOARD_LOGOS)) expect(readFileSync(join(PUBLIC, src)).subarray(1, 4).toString()).toBe('PNG')
  })

  it('reads the board off a posting id', () => {
    expect(postingBoard('gh:oscar:123')).toBe('oscar')
    expect(postingBoard('ashby:kin:abc-1')).toBe('kin')
    expect(postingBoard('dwsimpson:13645304')).toBeNull()
  })

  it('picks the employer’s logo, else the recruiter’s, else a monogram', () => {
    expect(postingLogo({ id: 'ashby:lemonade:1', source: 'ashby' }, 'Lemonade').logo).toBe('/job-logos/lemonade.png')
    expect(postingLogo({ id: 'dwsimpson:1', source: 'dwsimpson' }, 'Through DW Simpson').logo).toBe('/job-logos/dwsimpson.png')
    const none = postingLogo({ id: 'gh:newco:1', source: 'greenhouse' }, 'New Co')
    expect(none.logo).toBeUndefined()
    expect(none.short).toBe('NC')
    expect(monogram('Through DW Simpson')).toBe('DS')
  })
})
