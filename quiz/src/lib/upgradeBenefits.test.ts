import { describe, expect, it } from 'vitest'
import { isUpgradeBenefit, orderBenefits, upgradePath, UPGRADE_BENEFITS } from './upgradeBenefits'

const items = UPGRADE_BENEFITS.map(id => ({ id }))

describe('upgradeBenefits', () => {
  it('keeps the authored order with no focus, or one it does not know', () => {
    expect(orderBenefits(items, null).map(i => i.id)).toEqual([...UPGRADE_BENEFITS])
    expect(orderBenefits(items, 'gems').map(i => i.id)).toEqual([...UPGRADE_BENEFITS])
  })

  it('draws the benefit asked for first and the rest as authored', () => {
    expect(orderBenefits(items, 'grade').map(i => i.id)).toEqual(
      ['grade', 'plan', 'strategy', 'listen', 'analytics', 'history', 'spreadsheet', 'email', 'voices', 'project'],
    )
  })

  it('writes and recognises the address', () => {
    expect(upgradePath()).toBe('/upgrade')
    expect(upgradePath('analytics')).toBe('/upgrade?for=analytics')
    expect(isUpgradeBenefit('analytics')).toBe(true)
    expect(upgradePath('history')).toBe('/upgrade?for=history')
    expect(isUpgradeBenefit('')).toBe(false)
  })
})
