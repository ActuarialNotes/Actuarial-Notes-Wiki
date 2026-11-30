import { describe, expect, it } from 'vitest'
import {
  MYTHICAL_CHARACTERS, REAL_CHARACTERS, SHOP_FAMILIES, SHOP_ITEMS, affordableCount, collection, gemsToGo, itemById,
  itemState, mythicalOpen, savingGoal,
} from './gemShop'

const none = new Set<string>()
const ctx = (over: Partial<Parameters<typeof itemState>[1]> = {}) => ({
  signedIn: true, owned: none, wearing: { animal: 'fox' as const, variantKey: null }, balance: 0, isPro: false, ...over,
})

describe('the catalogue', () => {
  it('sells no badge and puts each character before its skins', () => {
    expect(SHOP_ITEMS.some(i => i.id.startsWith('badge:'))).toBe(false)
    for (const family of SHOP_FAMILIES) {
      expect(family.items[0].kind).toBe('character')
      expect(family.items.slice(1).every(i => i.kind === 'skin' && i.animal === family.animal)).toBe(true)
    }
    // Only the characters with skins have a family on the Skins shelf.
    expect(SHOP_FAMILIES.map(f => f.animal)).toEqual(['fox', 'koala', 'frog', 'owl', 'wolf', 'octopus'])
  })

  it('counts the free characters as collected', () => {
    expect(collection(none)).toEqual({ owned: 3, total: SHOP_ITEMS.length })
    expect(collection(new Set(['character:owl', 'owl:snowy'])).owned).toBe(5)
  })
})

describe('itemState', () => {
  const owl = itemById('character:owl')!
  const snowy = itemById('owl:snowy')!
  const fox = itemById('character:fox')!
  const redFox = itemById('fox:crimson')!

  it('says what is worn and what is owned', () => {
    expect(itemState(fox, ctx())).toBe('wearing')
    expect(itemState(fox, ctx({ wearing: { animal: 'fox', variantKey: 'crimson' } }))).toBe('owned')
    expect(itemState(redFox, ctx({ owned: new Set(['fox:crimson']), wearing: { animal: 'fox', variantKey: 'crimson' } }))).toBe('wearing')
  })

  it('asks a visitor to sign in, and a skin for its character first', () => {
    expect(itemState(owl, ctx({ signedIn: false }))).toBe('sign-in')
    expect(itemState(snowy, ctx({ balance: 999 }))).toBe('needs-character')
  })

  it('sets the price against the balance', () => {
    expect(itemState(owl, ctx({ balance: 50 }))).toBe('affordable')
    expect(itemState(owl, ctx({ balance: 49 }))).toBe('short')
  })
})

describe('the goal', () => {
  it('is the cheapest thing out of reach, skins only once their character is owned', () => {
    expect(savingGoal(none, 5)?.price).toBe(10)
    // The cheapest out of reach is a 25-gem animal; past 25, a free character's rare skin
    // is in reach of the goal, and a bought character's isn't yet.
    expect(savingGoal(none, 20)?.id).toBe('character:bear')
    expect(savingGoal(none, 30)?.id).toBe('fox:arctic')
    expect(savingGoal(new Set(['fox:arctic', 'koala:slate', 'frog:tropical']), 30)?.id).toBe('character:owl')
  })

  it('keeps a pinned goal until it is owned', () => {
    expect(savingGoal(none, 5, 'owl:snowy')?.id).toBe('owl:snowy')
    expect(savingGoal(new Set(['owl:snowy']), 5, 'owl:snowy')?.id).not.toBe('owl:snowy')
  })

  it('is none when everything left is affordable', () => {
    expect(savingGoal(none, 10_000)).toBeNull()
    expect(affordableCount(none, 10)).toBe(3)
  })

  it('counts the gems to go, never below none', () => {
    expect(gemsToGo(50, 34)).toBe(16)
    expect(gemsToGo(50, 80)).toBe(0)
  })
})

describe('the mythical shelf', () => {
  const allReal = new Set(REAL_CHARACTERS.map(c => c.id))

  it('opens once every real animal is collected', () => {
    expect(MYTHICAL_CHARACTERS.map(c => c.name)).toEqual(['Dragon', 'Unicorn', 'Phoenix'])
    expect(mythicalOpen(none)).toBe(false)
    expect(mythicalOpen(allReal)).toBe(true)
  })

  it('keeps a mythical character off the goal and the shelf count until then', () => {
    const dragon = itemById('character:dragon')!
    expect(itemState(dragon, ctx({ balance: 9999 }))).toBe('needs-collection')
    expect(itemState(dragon, ctx({ balance: 9999, owned: allReal }))).toBe('affordable')
    const almost = new Set([...allReal].filter(id => id !== 'character:panda'))
    expect(savingGoal(almost, 0, null, REAL_CHARACTERS.concat(MYTHICAL_CHARACTERS))?.id).toBe('character:panda')
    expect(affordableCount(none, 9999, MYTHICAL_CHARACTERS)).toBe(0)
  })
})
