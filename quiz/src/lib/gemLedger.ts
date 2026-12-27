// The Gem Shop's balance, explained (pages/GemShop.tsx, the balance's popup):
// where the reader's gems came from and where they went.
//
// Earned is read off gem_awards, the database's one row per payment
// (supabase/migrations/20261130_gem_economy.sql), grouped by what paid. Gems
// paid before that ledger began (or past the rows fetched) are in
// user_gems.total_earned but on no row read, so whatever the rows don't
// account for is one line of its own rather than spread over the others.
//
// Spent is user_gems.total_spent. The database keeps no row per purchase, so
// the lines are what the reader owns at the shop's prices, and the rest (a
// streak freeze is the one thing bought again) is one line. Nothing is guessed:
// a line is drawn only for a figure that is there.

import { ALL_ITEMS, type ShopItem } from './gemShop'
import { CUSTOM_BANNER_PRICE, CUSTOM_BANNER_PURCHASE_ID } from './banners'

export type AwardReason = 'session' | 'plan_bonus' | 'podcast' | 'quest'

export interface LedgerAward {
  reason: string
  amount: number
  created_at: string
  exam?: string | null
}

export interface LedgerLine {
  key: string
  label: string
  gems: number
  /** How many payments or things the line is made of. */
  count: number
}

const REASON_LABEL: Record<AwardReason, string> = {
  session: 'Quiz answers',
  plan_bonus: 'Today’s Study Plan',
  podcast: 'Daily podcast',
  quest: 'Daily quests',
}

const REASON_ORDER: AwardReason[] = ['session', 'plan_bonus', 'podcast', 'quest']

/** The label a payment's reason is shown under. */
export function reasonLabel(reason: string): string {
  return REASON_LABEL[reason as AwardReason] ?? 'Other'
}

/** Where the gems came from, biggest first, with what no row accounts for. */
export function earnedLines(awards: readonly LedgerAward[], totalEarned: number): LedgerLine[] {
  const byReason = new Map<string, LedgerLine>()
  for (const a of awards) {
    if (!(a.amount > 0)) continue
    const key = REASON_ORDER.includes(a.reason as AwardReason) ? a.reason : 'other'
    const line = byReason.get(key) ?? { key, label: reasonLabel(key), gems: 0, count: 0 }
    line.gems += a.amount
    line.count += 1
    byReason.set(key, line)
  }
  const lines = [...byReason.values()].sort((a, b) => b.gems - a.gems)
  const onRows = lines.reduce((s, l) => s + l.gems, 0)
  const earlier = totalEarned - onRows
  if (earlier > 0) lines.push({ key: 'earlier', label: 'Earlier, not broken down', gems: earlier, count: 0 })
  return lines
}

const KIND_LINE: Record<ShopItem['kind'], { key: string; label: string }> = {
  character: { key: 'characters', label: 'Characters' },
  skin: { key: 'skins', label: 'Skins' },
  accessory: { key: 'items', label: 'Items' },
}

/**
 * Where the gems went: what the reader owns at the shop's prices, by shelf,
 * and the rest of total_spent as one line. A free thing adds nothing.
 */
export function spentLines(
  owned: ReadonlySet<string>,
  totalSpent: number,
  items: readonly ShopItem[] = ALL_ITEMS,
): LedgerLine[] {
  const lines = new Map<string, LedgerLine>()
  const add = (key: string, label: string, gems: number) => {
    const line = lines.get(key) ?? { key, label, gems: 0, count: 0 }
    line.gems += gems
    line.count += 1
    lines.set(key, line)
  }
  for (const item of items) {
    if (item.price > 0 && owned.has(item.id)) add(KIND_LINE[item.kind].key, KIND_LINE[item.kind].label, item.price)
  }
  if (owned.has(CUSTOM_BANNER_PURCHASE_ID)) add('banner', 'Custom banner', CUSTOM_BANNER_PRICE)
  const out = [...lines.values()].sort((a, b) => b.gems - a.gems)
  const shelf = out.reduce((s, l) => s + l.gems, 0)
  const rest = totalSpent - shelf
  if (rest > 0) out.push({ key: 'other', label: 'Streak freezes and the rest', gems: rest, count: 0 })
  return out
}

/** The newest payments first, at most `n`. */
export function recentAwards(awards: readonly LedgerAward[], n = 8): LedgerAward[] {
  return [...awards]
    .filter(a => a.amount > 0)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, n)
}
