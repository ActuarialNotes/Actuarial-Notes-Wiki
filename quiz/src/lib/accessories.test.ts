import { describe, expect, it } from 'vitest'
import { ACCESSORIES, SLOTS, accessoryById, isWorn, readWorn, withAccessory } from './accessories'
import { ACCESSORY_ITEMS, ALL_ITEMS, collection, itemById, itemState, savingGoal } from './gemShop'

describe('the items', () => {
  it('have one id each, in a slot the shop shelves', () => {
    expect(new Set(ACCESSORIES.map(a => a.id)).size).toBe(ACCESSORIES.length)
    for (const a of ACCESSORIES) {
      expect(a.id).toBe(`${a.slot}:${a.key}`)
      expect(SLOTS.map(s => s.slot)).toContain(a.slot)
      expect(a.price).toBeGreaterThan(0)
    }
  })

  it('read only the keys they know', () => {
    expect(readWorn({ hat: 'crown', glasses: 'x-ray', necklace: 3 })).toEqual({ hat: 'crown' })
    expect(readWorn(null)).toEqual({})
  })

  it('go on one to a slot, and come off', () => {
    const crown = accessoryById('hat:crown')!
    const beanie = accessoryById('hat:beanie')!
    let worn = withAccessory({ glasses: 'round' }, crown, true)
    expect(worn).toEqual({ glasses: 'round', hat: 'crown' })
    worn = withAccessory(worn, beanie, true)
    expect(isWorn(beanie, worn)).toBe(true)
    expect(isWorn(crown, worn)).toBe(false)
    expect(withAccessory(worn, beanie, false)).toEqual({ glasses: 'round' })
  })
})

describe('items in the shop', () => {
  const none = new Set<string>()
  const wearing = { animal: 'fox' as const, variantKey: null, worn: { hat: 'crown' as const } }

  it('need nothing else owned first, and count toward the collection', () => {
    const beanie = itemById('hat:beanie')!
    expect(itemState(beanie, { signedIn: true, owned: none, wearing, balance: 150, isPro: false })).toBe('affordable')
    expect(collection(none, ALL_ITEMS).total).toBe(collection(none).total + ACCESSORY_ITEMS.length)
  })

  it('say when one is worn', () => {
    const crown = itemById('hat:crown')!
    expect(itemState(crown, { signedIn: true, owned: new Set(['hat:crown']), wearing, balance: 0, isPro: false })).toBe('wearing')
  })

  it('can be the goal', () => {
    const everything = new Set(ALL_ITEMS.filter(i => i.kind !== 'accessory').map(i => i.id))
    expect(savingGoal(everything, 0, null, ALL_ITEMS)?.kind).toBe('accessory')
  })
})
