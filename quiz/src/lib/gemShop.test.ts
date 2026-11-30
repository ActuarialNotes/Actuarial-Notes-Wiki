import { describe, expect, it } from 'vitest'
import {
  MYTHICAL_CHARACTERS, REAL_CHARACTERS, SHOP_FAMILIES, SHOP_ITEMS, affordableCount, collection, gemsToGo, itemById,
  itemState, mythicalOpen, savingGoal, awayLine, formatGems, purchaseErrorMessage,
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
    // Every real animal has a family of skins; the mythical ones have none.
    expect(SHOP_FAMILIES.map(f => f.animal)).toEqual(REAL_CHARACTERS.map(c => c.animal))
    for (const family of SHOP_FAMILIES) expect(family.items).toHaveLength(3)
  })

  it('prices a new animal above a new colour of one', () => {
    const price = (kind: 'character' | 'skin', rarity: string) =>
      [...new Set(SHOP_ITEMS.filter(i => i.kind === kind && i.rarity === rarity).map(i => i.price))]
    expect(price('skin', 'common')).toEqual([150])
    expect(price('skin', 'rare')).toEqual([400])
    expect(price('character', 'common')).toEqual([400])
    expect(price('character', 'rare')).toEqual([800])
    expect(price('character', 'mythic')).toEqual([3000])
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
    expect(itemState(owl, ctx({ balance: 800 }))).toBe('affordable')
    expect(itemState(owl, ctx({ balance: 799 }))).toBe('short')
  })
})

describe('the goal', () => {
  it('is the cheapest thing out of reach, skins only once their character is owned', () => {
    expect(savingGoal(none, 5)?.price).toBe(150)
    // Past the basic skins, a free character's rare skin comes before a new
    // animal at the same price (the shelf's order), and a bought character's
    // skins aren't in reach of the goal yet.
    expect(savingGoal(none, 200)?.id).toBe('fox:arctic')
    const rares = new Set(['fox:arctic', 'koala:slate', 'frog:tropical'])
    expect(savingGoal(rares, 200)?.id).toBe('character:bear')
    expect(savingGoal(rares, 500)?.id).toBe('character:owl')
  })

  it('keeps a pinned goal until it is owned', () => {
    expect(savingGoal(none, 5, 'owl:snowy')?.id).toBe('owl:snowy')
    expect(savingGoal(new Set(['owl:snowy']), 5, 'owl:snowy')?.id).not.toBe('owl:snowy')
  })

  it('is none when everything left is affordable', () => {
    expect(savingGoal(none, 10_000)).toBeNull()
    expect(affordableCount(none, 150)).toBe(3)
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

describe('the words', () => {
  it('prints gems with thousands marked', () => {
    expect(formatGems(3000)).toBe('3,000')
    expect(formatGems(150)).toBe('150')
  })

  it('counts a goal in days of study, or in gems with no pace yet', () => {
    expect(awayLine(450, 2)).toBe('About 2 days of study away.')
    expect(awayLine(100, 1)).toBe('About 1 day of study away.')
    expect(awayLine(450, null)).toBe('450 gems to go.')
  })

  it('turns the database\'s refusals into the shop\'s words', () => {
    expect(purchaseErrorMessage('insufficient gems')).toBe('Not enough gems yet.')
    expect(purchaseErrorMessage('character not owned')).toBe('Get the character first, then its skins.')
    expect(purchaseErrorMessage('something else')).toBe('something else')
  })
})
