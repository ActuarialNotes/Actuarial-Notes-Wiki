import { describe, expect, it } from 'vitest'
import { searchOverState } from './searchContext'
import { isUpgradeOverlayMove, stateWithUnder, stepsBackTo, upgradeUnder } from './upgradeOver'

const today = { pathname: '/dashboard', search: '', hash: '', state: null, key: 'a1' }
const upgrade = { pathname: '/upgrade', search: '?for=plan', hash: '', state: stateWithUnder(today, '/upgrade', null), key: 'b2' }

describe('the page under Upgrade', () => {
  it('is the page a push to Upgrade came from', () => {
    expect(upgradeUnder(upgrade)).toEqual(today)
  })

  it('is none for Upgrade opened by its address, or for another page', () => {
    expect(upgradeUnder({ pathname: '/upgrade', state: null })).toBeNull()
    expect(upgradeUnder({ pathname: '/you', state: upgrade.state })).toBeNull()
  })

  it('is never Upgrade itself or a sign-in screen', () => {
    for (const pathname of ['/upgrade', '/auth', '/auth/callback']) {
      expect(stateWithUnder({ ...today, pathname }, '/upgrade', null)).toBeNull()
    }
  })

  it('leaves every other push alone, and keeps the state a push to Upgrade had', () => {
    const state = { from: 'x' }
    expect(stateWithUnder(today, '/store', state)).toBe(state)
    expect(stateWithUnder(today, '/upgrade', state)).toMatchObject(state)
  })

  it('is the page under the search, when Upgrade is opened from the search', () => {
    const search = { pathname: '/search', search: '?q=pro', hash: '', state: searchOverState(today), key: 's1' }
    const state = stateWithUnder(search, '/upgrade', null)
    expect(upgradeUnder({ pathname: '/upgrade', state })).toEqual(today)
    expect(isUpgradeOverlayMove(search, { pathname: '/upgrade', state, key: 'u1' })).toBe(true)
  })
})

describe('isUpgradeOverlayMove', () => {
  it('is laying Upgrade over a page, and lifting it off', () => {
    expect(isUpgradeOverlayMove(today, upgrade)).toBe(true)
    expect(isUpgradeOverlayMove(upgrade, today)).toBe(true)
  })

  it('is not a move to another page, or to Upgrade as a page', () => {
    expect(isUpgradeOverlayMove(upgrade, { pathname: '/auth', state: null, key: 'c3' })).toBe(false)
    expect(isUpgradeOverlayMove(today, { pathname: '/upgrade', state: null, key: 'd4' })).toBe(false)
    expect(isUpgradeOverlayMove(null, upgrade)).toBe(false)
    expect(isUpgradeOverlayMove(today, { pathname: '/store', state: null, key: 'a1' })).toBe(false)
  })
})

describe('stepsBackTo', () => {
  it('reaches past the entries signing in left', () => {
    const entries = [today, upgrade, { ...upgrade, key: 'e5' }]
    expect(stepsBackTo({ entries, index: 1 }, 'a1')).toBe(-1)
    expect(stepsBackTo({ entries, index: 2 }, 'a1')).toBe(-2)
  })

  it('is null when the page is not in the record', () => {
    expect(stepsBackTo({ entries: [null, upgrade], index: 1 }, 'a1')).toBeNull()
  })
})
