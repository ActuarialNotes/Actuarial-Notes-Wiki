import { describe, expect, it } from 'vitest'
import { ABOUT_SECTIONS, aboutPath, aboutSection, nextAboutSection } from './about'
import { isYouRoute } from './you'
import { deskPlace } from './viewTransition'

describe('about', () => {
  it('addresses each page under the index', () => {
    expect(aboutPath()).toBe('/you/about')
    expect(aboutPath('how-it-works')).toBe('/you/about/how-it-works')
  })

  it('finds a page by its segment, and none for anything else', () => {
    for (const s of ABOUT_SECTIONS) expect(aboutSection(s.id)).toBe(s)
    expect(aboutSection('nope')).toBeNull()
    expect(aboutSection(undefined)).toBeNull()
  })

  it('walks the pages in order and stops at the last', () => {
    expect(nextAboutSection('what')?.id).toBe('how-it-works')
    expect(nextAboutSection('how-its-checked')?.id).toBe('fact-check-agent')
    expect(nextAboutSection('fact-check-agent')).toBeNull()
  })

  it('treats every page as one of You’s screens, a sheet over the index', () => {
    expect(isYouRoute('/you/about')).toBe(true)
    expect(isYouRoute('/you/about/how-its-made')).toBe(true)
    expect(deskPlace('/you/about')).toEqual({ tab: deskPlace('/you').tab, depth: 1 })
    expect(deskPlace('/you/about/what')).toEqual({ tab: deskPlace('/you').tab, depth: 2 })
  })
})
