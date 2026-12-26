import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { LOGO_KEYS, cityPhoto, monogram, photoCredit, postingBoard, postingLogo } from './jobMedia'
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
  const sources = SOURCES as { id: string; employer?: string; recruiter?: boolean; boards?: Record<string, unknown> }[]
  const keys = sources.flatMap(s => (s.boards ? Object.keys(s.boards) : s.employer || s.recruiter ? [s.id] : []))

  it('has a PNG for every logo, each of a source or board the feed reads', () => {
    expect([...LOGO_KEYS].filter(k => !keys.includes(k))).toEqual([])
    // A PNG, not a page an icon URL answered with.
    for (const k of LOGO_KEYS) expect(readFileSync(join(PUBLIC, 'job-logos', `${k}.png`)).subarray(1, 4).toString()).toBe('PNG')
  })

  it('has a logo for every employer but those whose site offers none', () => {
    // A new source needs a line in scripts/job_logos.py; one with no usable icon is listed here.
    const none = ['icbc', 'kpmggs', 'protective', 'wd-bcbsri', 'wd-devoted', 'wd-empower', 'wd-evolent', 'wd-foresters', 'wd-fwd', 'wd-nationwide', 'wd-pacificsource', 'wd-pennmutual', 'wd-tmhcc', 'wd-unum']
    expect(keys.filter(k => !LOGO_KEYS.has(k)).sort()).toEqual(none)
  })

  it('reads the board off a posting id', () => {
    expect(postingBoard('gh:oscar:123')).toBe('oscar')
    expect(postingBoard('ashby:kin:abc-1')).toBe('kin')
    expect(postingBoard('lever:perrknight:3b7c')).toBe('perrknight')
    expect(postingBoard('dwsimpson:13645304')).toBeNull()
  })

  it('picks the employer’s logo, else the recruiter’s, else a monogram', () => {
    expect(postingLogo({ id: 'ashby:lemonade:1', source: 'ashby' }, 'Lemonade').logo).toBe('/job-logos/lemonade.png')
    expect(postingLogo({ id: 'dwsimpson:1', source: 'dwsimpson' }, 'Through DW Simpson').logo).toBe('/job-logos/dwsimpson.png')
    expect(postingLogo({ id: 'hcsc:1x', source: 'hcsc' }, 'HCSC').logo).toBe('/job-logos/hcsc.png')
    expect(postingLogo({ id: 'wd-cna:1x', source: 'wd-cna' }, 'CNA').logo).toBe('/job-logos/wd-cna.png')
    const none = postingLogo({ id: 'gh:newco:1', source: 'greenhouse' }, 'New Co')
    expect(none.logo).toBeUndefined()
    expect(none.short).toBe('NC')
    expect(monogram('Through DW Simpson')).toBe('DS')
  })
})
