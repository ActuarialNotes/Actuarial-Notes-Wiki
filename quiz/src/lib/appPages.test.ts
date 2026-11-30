import { describe, expect, it } from 'vitest'
import { APP_PAGES, searchAppPages } from './appPages'

describe('searchAppPages', () => {
  it('finds a screen by its name or the words a reader reaches for', () => {
    expect(searchAppPages('settings')[0]?.to).toBe('/settings')
    expect(searchAppPages('dark mode')[0]?.to).toBe('/settings')
    expect(searchAppPages('past papers')[0]?.to).toBe('/papers')
  })

  it('finds nothing for an empty query', () => {
    expect(searchAppPages('  ')).toEqual([])
  })

  it('lists each screen once', () => {
    expect(new Set(APP_PAGES.map(p => p.to)).size).toBe(APP_PAGES.length)
  })
})
