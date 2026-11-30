// The Gem Shop's items: hats, glasses and necklaces, worn by whichever
// character the reader wears. One of each at a time. Each is a row in
// `user_cosmetics` under its id (`hat:mortarboard`), bought through
// `purchase_cosmetic` like a skin, and what is worn rides in the avatar
// (`avatar_url`'s `hat`, `glasses` and `necklace`, lib/avatar.ts). The drawing
// is components/AccessoryArt.tsx.

export type AccessorySlot = 'hat' | 'glasses' | 'necklace'

export type HatKey = 'beanie' | 'party' | 'eyeshade' | 'mortarboard' | 'tophat' | 'crown'
export type GlassesKey = 'round' | 'halfmoon' | 'sunglasses' | 'monocle'
export type NecklaceKey = 'bowtie' | 'lanyard' | 'pearls' | 'chain' | 'medal'
export type AccessoryKey = HatKey | GlassesKey | NecklaceKey

/** What a character wears: one key per slot. */
export interface Worn {
  hat?: HatKey
  glasses?: GlassesKey
  necklace?: NecklaceKey
}

export interface Accessory {
  /** `<slot>:<key>`, the id `purchase_cosmetic` is called with. */
  id: string
  slot: AccessorySlot
  key: AccessoryKey
  name: string
  price: number
  rarity: 'common' | 'rare' | 'mythic'
  /** One deadpan line, as a character's quote is. */
  line: string
}

const item = (slot: AccessorySlot, key: AccessoryKey, name: string, price: number, rarity: Accessory['rarity'], line: string): Accessory =>
  ({ id: `${slot}:${key}`, slot, key, name, price, rarity, line })

// Priced as skins are (docs/gem-economy.md): 150 common, 400 rare, and 1,200
// for the two mythic ones. The database charges these (gem_prices).
export const ACCESSORIES: readonly Accessory[] = [
  item('hat', 'beanie', 'Beanie', 150, 'common', 'For the walk to the test centre in February.'),
  item('hat', 'party', 'Party Hat', 150, 'common', 'For the day the results come out.'),
  item('hat', 'eyeshade', 'Green Eyeshade', 400, 'rare', 'What the office wore before spreadsheets.'),
  item('hat', 'mortarboard', 'Mortarboard', 400, 'rare', 'Four years of this, and then the exams start.'),
  item('hat', 'tophat', 'Top Hat', 400, 'rare', 'Formal enough for a reserving committee.'),
  item('hat', 'crown', 'Crown', 1200, 'mythic', 'Heavy is the head that signs the opinion.'),
  item('glasses', 'round', 'Round Glasses', 150, 'common', 'For the fine print in the syllabus.'),
  item('glasses', 'halfmoon', 'Reading Glasses', 150, 'common', 'For peering at a loss triangle over the top.'),
  item('glasses', 'sunglasses', 'Sunglasses', 400, 'rare', 'The pass list is out. Look relaxed.'),
  item('glasses', 'monocle', 'Monocle', 400, 'rare', 'One eye on the data.'),
  item('necklace', 'bowtie', 'Bow Tie', 150, 'common', 'Business casual, actuarial edition.'),
  item('necklace', 'lanyard', 'Exam Lanyard', 150, 'common', 'Proof you were in the room.'),
  item('necklace', 'pearls', 'Pearls', 400, 'rare', 'Classic, like a five-year average.'),
  item('necklace', 'chain', 'Gold Chain', 400, 'rare', 'Every link a development factor.'),
  item('necklace', 'medal', 'Gold Medal', 1200, 'mythic', 'Awarded to yourself, for 1,200 gems.'),
]

export const SLOTS: readonly { slot: AccessorySlot; title: string; one: string }[] = [
  { slot: 'hat', title: 'Hats', one: 'Hat' },
  { slot: 'glasses', title: 'Glasses', one: 'Glasses' },
  { slot: 'necklace', title: 'Necklaces', one: 'Necklace' },
]

export function accessoryById(id: string): Accessory | undefined {
  return ACCESSORIES.find(a => a.id === id)
}

const KEYS: Record<AccessorySlot, ReadonlySet<string>> = {
  hat: new Set(ACCESSORIES.filter(a => a.slot === 'hat').map(a => a.key)),
  glasses: new Set(ACCESSORIES.filter(a => a.slot === 'glasses').map(a => a.key)),
  necklace: new Set(ACCESSORIES.filter(a => a.slot === 'necklace').map(a => a.key)),
}

/** What is worn, read from a parsed avatar: unknown keys are dropped. */
export function readWorn(raw: { hat?: unknown; glasses?: unknown; necklace?: unknown } | null | undefined): Worn {
  const worn: Worn = {}
  if (!raw) return worn
  if (typeof raw.hat === 'string' && KEYS.hat.has(raw.hat)) worn.hat = raw.hat as HatKey
  if (typeof raw.glasses === 'string' && KEYS.glasses.has(raw.glasses)) worn.glasses = raw.glasses as GlassesKey
  if (typeof raw.necklace === 'string' && KEYS.necklace.has(raw.necklace)) worn.necklace = raw.necklace as NecklaceKey
  return worn
}

export function isWorn(a: Accessory, worn: Worn): boolean {
  return worn[a.slot] === a.key
}

/** `worn` with the item put on, replacing what was in its slot, or taken off. */
export function withAccessory(worn: Worn, a: Accessory, on: boolean): Worn {
  const next: Worn = { ...worn }
  if (on) (next as Record<string, string>)[a.slot] = a.key
  else if (next[a.slot] === a.key) delete next[a.slot]
  return next
}
