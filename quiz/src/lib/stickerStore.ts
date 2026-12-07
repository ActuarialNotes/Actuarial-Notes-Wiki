// Where the sticker book is kept (docs/stickers.md): the browser, and the
// account's `user_metadata.stickers`. The engine is lib/stickers.ts.
//
// A visitor's record is kept under one browser key; an account's under its
// own. On sign-in (components/StickerSync.tsx) the visitor's record is joined
// into the account's and cleared, so what was earned before signing in is
// kept, and the account's copy is joined in so the book follows the reader to
// another device. Every change after that is written back to the account,
// a few seconds later.
//
// `noteSticker` / `noteStickerEvent` are called from wherever a moment
// happens (lib/analytics.ts's `track` among them). They never throw: a sticker
// must not break what earned it.

import { STICKERS, type StickerCounter, type StickerDef } from '@/data/stickers'
import { localDayKey } from '@/lib/streak'
import {
  applyStickerProgress,
  emptyStickers,
  mergeStickers,
  parseStickers,
  sameStickers,
  stickerProgressFor,
  type StickerProgress,
  type StickerState,
} from '@/lib/stickers'

/** Dispatched (detail: StickerDef[]) when a moment unlocks stickers. */
export const STICKER_UNLOCKED_EVENT = 'actuarial_stickers_unlocked'

/** The account's key in `user_metadata`. */
export const STICKERS_METADATA = 'stickers'

const GUEST_KEY = 'actuarial_stickers'
const accountKey = (id: string) => `actuarial_stickers:${id}`
const SAVE_DELAY_MS = 4000

let userId: string | null = null
let state: StickerState | null = null
let saveTimer: ReturnType<typeof setTimeout> | null = null
const listeners = new Set<() => void>()

function storageKey(): string {
  return userId ? accountKey(userId) : GUEST_KEY
}

function readKey(key: string): StickerState {
  try {
    const raw = localStorage.getItem(key)
    return raw ? parseStickers(JSON.parse(raw)) : emptyStickers()
  } catch {
    return emptyStickers()
  }
}

function writeKey(key: string, value: StickerState): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* kept for this visit only */
  }
}

/** The reader's record as it stands. */
export function readStickers(): StickerState {
  if (!state) state = readKey(storageKey())
  return state
}

export function subscribeStickers(listener: () => void): () => void {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

function set(next: StickerState): void {
  state = next
  writeKey(storageKey(), next)
  listeners.forEach(l => l())
  if (userId) scheduleSave()
}

function scheduleSave(): void {
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    saveTimer = null
    const record = state
    if (!userId || !record) return
    import('@/lib/supabase')
      .then(({ supabase }) => supabase.auth.updateUser({ data: { [STICKERS_METADATA]: record } }))
      .catch(() => { /* best effort: the browser still has it */ })
  }, SAVE_DELAY_MS)
}

function announce(unlocked: StickerDef[]): void {
  if (unlocked.length === 0) return
  try {
    window.dispatchEvent(new CustomEvent(STICKER_UNLOCKED_EVENT, { detail: unlocked }))
  } catch {
    /* non-browser */
  }
}

/** Add to the reader's counts and unlock what they reach. */
export function noteStickers(progress: readonly StickerProgress[], now: Date = new Date()): void {
  if (progress.length === 0) return
  try {
    const current = readStickers()
    const { next, unlocked } = applyStickerProgress(current, progress, localDayKey(now), STICKERS)
    if (next === current) return
    set(next)
    announce(unlocked)
  } catch {
    /* a sticker must never break what earned it */
  }
}

/** One moment: add `amount` to a count. */
export function noteSticker(counter: StickerCounter, amount = 1): void {
  noteStickers([{ counter, amount }])
}

/** An analytics event (lib/analytics.ts), read for the counts it adds to. */
export function noteStickerEvent(event: string, params?: Record<string, unknown>): void {
  try {
    noteStickers(stickerProgressFor(event, params))
  } catch {
    /* never */
  }
}

/**
 * The reader signed in or out. Signed in, the visitor's record and the
 * account's are joined into the account's browser copy (the visitor's then
 * cleared), and the account is brought up to date when it is behind.
 */
export function setStickerAccount(id: string | null, accountRecord: unknown): void {
  if (saveTimer) {
    clearTimeout(saveTimer)
    saveTimer = null
  }
  userId = id
  if (!id) {
    state = readKey(GUEST_KEY)
    listeners.forEach(l => l())
    return
  }
  const account = parseStickers(accountRecord)
  const guest = readKey(GUEST_KEY)
  const merged = mergeStickers(mergeStickers(readKey(accountKey(id)), account), guest)
  try { localStorage.removeItem(GUEST_KEY) } catch { /* ignore */ }
  state = merged
  writeKey(accountKey(id), merged)
  listeners.forEach(l => l())
  if (!sameStickers(merged, account)) scheduleSave()
}

/** Test seam. */
export function resetStickerStoreForTests(): void {
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = null
  userId = null
  state = null
  listeners.clear()
}
