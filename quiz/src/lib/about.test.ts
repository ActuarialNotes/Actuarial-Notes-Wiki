import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { ABOUT_SECTIONS, FACT_CHECK_AGENT, aboutPath, aboutSection, nextAboutSection } from './about'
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

  it('names the fact-check agent by its real file and the version its checks are signed with', () => {
    const root = join(__dirname, '../../..')
    expect(existsSync(join(root, FACT_CHECK_AGENT.path))).toBe(true)
    const script = readFileSync(join(root, 'scripts/verify_record.py'), 'utf8')
    expect(script).toContain(`DEFAULT_AUTHOR = "agent:${FACT_CHECK_AGENT.name}-${FACT_CHECK_AGENT.version}"`)
  })
})
