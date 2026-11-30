// The Gem Shop as data (pages/GemShop.tsx): the things gems buy, laid out as
// a family per real animal (a character and its skins), what a reader owns of them, what
// each one's button says, and the one thing the reader is saving for.
//
// Gems are paid by the database: 10 a point of credit for a quiz's answers,
// and more for quests and Today's Study Plan (lib/gemEconomy.ts,
// docs/gem-economy.md). The database also charges the prices below
// (gem_prices); gemEconomy.test.ts holds the two copies together.

import type { AnimalType } from './avatar'
import { CHARACTERS, type CharacterRarity } from './characters'
import { COSMETICS } from './cosmetics'
import { ACCESSORIES, isWorn, type Accessory, type Worn } from './accessories'

export interface ShopItem {
  /** The id `purchase_item` is called with (`character:owl`, `owl:snowy`). */
  id: string
  kind: 'character' | 'skin' | 'accessory'
  /**
   * The character it is, or is a skin of. An accessory is worn by whichever
   * character the reader wears, and carries none.
   */
  animal?: AnimalType
  /** A skin's variant; none for a character in its own colours. */
  variantKey?: string
  name: string
  price: number
  rarity: CharacterRarity
  quote?: string
  proOnly?: boolean
  /** Dragon, Unicorn, Phoenix: sold only once every real animal is collected. */
  mythical?: boolean
  /** An item: the hat, glasses or necklace it is. */
  accessory?: Accessory
}

/** Every character in its own colours, in the shop's order. */
export const CHARACTER_ITEMS: readonly ShopItem[] = CHARACTERS.map(c => ({
  id: c.purchaseId,
  kind: 'character',
  animal: c.animal,
  name: c.label,
  price: c.priceGems,
  rarity: c.rarity,
  quote: c.quote,
  mythical: c.mythical,
}))

/** The real animals: collecting all of them opens the mythical ones. */
export const REAL_CHARACTERS: readonly ShopItem[] = CHARACTER_ITEMS.filter(c => !c.mythical)

/** The mythical characters, behind the collection. */
export const MYTHICAL_CHARACTERS: readonly ShopItem[] = CHARACTER_ITEMS.filter(c => c.mythical)

// The Custom Badge is in the catalogue but nothing draws a profile badge yet,
// so it isn't offered: a reader would pay 1,000 gems for something shown nowhere.
/** Every skin the shop sells. */
export const SKIN_ITEMS: readonly ShopItem[] = COSMETICS
  .filter(c => c.type === 'variant' && c.animal && c.variantKey)
  .map(c => ({
    id: c.id,
    kind: 'skin',
    animal: c.animal!,
    variantKey: c.variantKey,
    name: c.variantName,
    price: c.priceGems,
    rarity: c.rarity,
    proOnly: c.proOnly,
  }))

/** Everything gems buy, a character before its skins. */
export const SHOP_ITEMS: readonly ShopItem[] = CHARACTER_ITEMS.flatMap(c => [
  c,
  ...SKIN_ITEMS.filter(s => s.animal === c.animal),
])

export interface ShopFamily {
  animal: AnimalType
  name: string
  items: ShopItem[]
}

/** The hats, glasses and necklaces (lib/accessories.ts), as things on the shelf. */
export const ACCESSORY_ITEMS: readonly ShopItem[] = ACCESSORIES.map(a => ({
  id: a.id,
  kind: 'accessory',
  name: a.name,
  price: a.price,
  rarity: a.rarity,
  quote: a.line,
  accessory: a,
}))

/** Everything gems buy: characters, skins and items. */
export const ALL_ITEMS: readonly ShopItem[] = [...SHOP_ITEMS, ...ACCESSORY_ITEMS]

/** The families with skins to collect: a character, then its skins. */
export const SHOP_FAMILIES: readonly ShopFamily[] = CHARACTER_ITEMS
  .map(c => ({ animal: c.animal!, name: c.name, items: SHOP_ITEMS.filter(i => i.animal === c.animal) }))
  .filter(f => f.items.length > 1)

/** Whether every real animal is collected, which opens the mythical ones. */
export function mythicalOpen(owned: ReadonlySet<string>): boolean {
  return REAL_CHARACTERS.every(c => isOwned(c, owned))
}

export function itemById(id: string): ShopItem | undefined {
  return ALL_ITEMS.find(i => i.id === id)
}

/** The character a character or skin is worn on. */
export function characterOf(item: ShopItem): ShopItem {
  return CHARACTER_ITEMS.find(c => c.animal === item.animal)!
}

/** Whether nothing else has to be owned first: a skin needs its character. */
function readyToBuy(item: ShopItem, owned: ReadonlySet<string>): boolean {
  return item.kind !== 'skin' || isOwned(characterOf(item), owned)
}

/** Whether the reader has it: a free character always, anything else once bought. */
export function isOwned(item: ShopItem, owned: ReadonlySet<string>): boolean {
  return item.price === 0 || owned.has(item.id)
}

/** What is being worn: the character, and its skin if any. */
export interface Wearing {
  animal: AnimalType | null
  variantKey: string | null
  /** The hat, glasses and necklace on. */
  worn?: Worn
}

export function isWearing(item: ShopItem, wearing: Wearing): boolean {
  if (item.accessory) return isWorn(item.accessory, wearing.worn ?? {})
  if (item.animal !== wearing.animal) return false
  return item.kind === 'character' ? !wearing.variantKey : item.variantKey === wearing.variantKey
}

/** How many of the shop's things the reader has, of how many. */
export function collection(owned: ReadonlySet<string>, items: readonly ShopItem[] = SHOP_ITEMS): { owned: number; total: number } {
  return { owned: items.filter(i => isOwned(i, owned)).length, total: items.length }
}

/** What an item's button can do for this reader. */
export type ItemState =
  | 'wearing'
  | 'owned'
  | 'sign-in'
  | 'needs-character'
  | 'needs-collection'
  | 'needs-pro'
  | 'affordable'
  | 'short'

export function itemState(
  item: ShopItem,
  ctx: { signedIn: boolean; owned: ReadonlySet<string>; wearing: Wearing; balance: number; isPro: boolean },
): ItemState {
  if (isOwned(item, ctx.owned)) return isWearing(item, ctx.wearing) ? 'wearing' : 'owned'
  if (!ctx.signedIn) return 'sign-in'
  if (item.kind === 'skin' && !isOwned(characterOf(item), ctx.owned)) return 'needs-character'
  if (item.mythical && !mythicalOpen(ctx.owned)) return 'needs-collection'
  if (item.proOnly && !ctx.isPro) return 'needs-pro'
  return ctx.balance >= item.price ? 'affordable' : 'short'
}

/** Gems still to earn before the price is reached: never below 0. */
export function gemsToGo(price: number, balance: number): number {
  return Math.max(0, Math.ceil(price - balance))
}

/**
 * The thing the reader is saving for. The one they pinned, while they don't
 * own it; else the cheapest thing they can't yet afford (a skin only once its
 * character is theirs). None when everything left is within reach.
 */
export function savingGoal(
  owned: ReadonlySet<string>,
  balance: number,
  pinned: string | null,
  items: readonly ShopItem[] = SHOP_ITEMS,
): ShopItem | null {
  const pin = pinned ? items.find(i => i.id === pinned) : undefined
  if (pin && !isOwned(pin, owned)) return pin
  const open = mythicalOpen(owned)
  const out = items
    .filter(i => !isOwned(i, owned) && !i.proOnly && i.price > balance && (open || !i.mythical))
    .filter(i => readyToBuy(i, owned))
    .sort((a, b) => a.price - b.price)
  return out[0] ?? null
}

/** How many of the things not yet owned the balance would buy now. */
export function affordableCount(
  owned: ReadonlySet<string>,
  balance: number,
  items: readonly ShopItem[] = SHOP_ITEMS,
): number {
  const open = mythicalOpen(owned)
  return items
    .filter(i => !isOwned(i, owned) && !i.proOnly && i.price <= balance && (open || !i.mythical))
    .filter(i => readyToBuy(i, owned))
    .length
}

/** The mythical shelf's opening, played once per account on a device. */
export function mythicalSeenKey(userId: string): string {
  return `actuarial_mythical_opened:${userId}`
}

/** The pinned goal, kept in the browser. */
export const GOAL_KEY = 'actuarial_gem_goal'

export function loadGoal(): string | null {
  try { return localStorage.getItem(GOAL_KEY) } catch { return null }
}

export function saveGoal(id: string | null): void {
  try {
    if (id) localStorage.setItem(GOAL_KEY, id)
    else localStorage.removeItem(GOAL_KEY)
  } catch { /* the goal is a convenience */ }
}

/** A rarity's word on screen. */
export function rarityLabel(rarity: CharacterRarity): string {
  return rarity === 'free' ? 'Free' : rarity.charAt(0).toUpperCase() + rarity.slice(1)
}

/** A number of gems as the shop prints it: "3,000". */
export function formatGems(n: number): string {
  return Math.round(n).toLocaleString('en-US')
}

/**
 * What the shop says when the database refuses a purchase. The database's
 * reasons are fixed words (supabase/migrations/20261130_gem_economy.sql);
 * anything else is shown as it came.
 */
export function purchaseErrorMessage(raw: string): string {
  if (raw.includes('insufficient gems')) return 'Not enough gems yet.'
  if (raw.includes('already owned')) return 'This is already yours.'
  if (raw.includes('character not owned')) return 'Get the character first, then its skins.'
  if (raw.includes('collection not complete')) return 'Collect every animal first.'
  if (raw.includes('not for sale')) return 'This isn’t for sale.'
  if (raw.includes('freezes full')) return 'You already hold the most streak freezes you can.'
  if (raw.includes('not authenticated')) return 'Sign in to spend gems.'
  return raw
}

/** How far away a gap is, in the reader's own days of study, or in gems. */
export function awayLine(gap: number, days: number | null): string {
  if (days == null) return `${formatGems(gap)} gems to go.`
  return `About ${days} ${days === 1 ? 'day' : 'days'} of study away.`
}
