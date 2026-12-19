import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import data from '@/data/communityPhotos.json'
import { COMMUNITY_EVENTS } from '@/data/communityEvents'
import { COMMUNITY_PLACES } from '@/data/communityPlaces'
import { eventPhoto, placePhoto } from './photos'

const PUBLIC = resolve(__dirname, '../../../public')
const FREE = /^(CC BY(-SA)? \d(\.\d)?( [a-z]{2,})?|CC0|Public domain|PD.*)$/i

describe('community photos', () => {
  it.each(Object.entries(data.photos))('%s is a local, freely licensed, credited copy', (_name, p) => {
    expect(p.src).toMatch(/^\/community-photos\/[a-z0-9-]+\.jpg$/)
    const path = resolve(PUBLIC, p.src.slice(1))
    expect(existsSync(path)).toBe(true)
    expect(createHash('sha256').update(readFileSync(path)).digest('hex')).toBe(p.sha256)
    expect(p.license).toMatch(FREE)
    expect(p.file).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
    if (!/^(CC0|Public domain|PD)/i.test(p.license)) expect(p.artist).toBeTruthy()
  })

  it('names only photos it has', () => {
    for (const a of [...Object.values(data.venues), ...Object.values(data.cities)]) expect(data.photos, a).toHaveProperty([a])
  })

  it('gives every event held in person a photo, and none to one held online', () => {
    for (const e of COMMUNITY_EVENTS) {
      if (e.virtual || !e.location) expect(eventPhoto(e), e.id).toBeNull()
      else expect(eventPhoto(e), e.id).not.toBeNull()
    }
  })

  it('shows the venue where it has one, and says when it shows the city', () => {
    const asna = COMMUNITY_EVENTS.find(e => e.id === 'asna-2027')!
    expect(eventPhoto(asna)).toMatchObject({ of: 'venue', shows: 'Le Centre Sheraton Montreal Hotel' })
    const cia = COMMUNITY_EVENTS.find(e => e.id === 'cia-annual-2027')!
    expect(eventPhoto(cia)).toMatchObject({ of: 'city', shows: 'Charlottetown, PE' })
  })

  it('gives every group with a city a photo', () => {
    for (const p of COMMUNITY_PLACES) {
      if (p.location) expect(placePhoto(p), p.id).not.toBeNull()
      else expect(placePhoto(p), p.id).toBeNull()
    }
  })
})
