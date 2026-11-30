// The unlock of an award (lib/awards.ts): when it plays and what it counts.
// The drawing is components/BannerUnlock.tsx, mounted once at the app root.
//
// It plays once per account on a device: the moment the award is earned (a
// gifted key redeemed on the Upgrade page, a syllabus fully developed on
// Today, an exam marked as passed), or, for one earned before this existed or
// on another device, the first time the Gem Shop sees it owned. Requests made
// while one is playing wait their turn.

import type { AwardId } from './awards'

export interface BannerUnlockRequest {
  banner: AwardId
  /** The exam that earned it ("Exam P"), when it was one. */
  exam?: string | null
  /** When the gifted Pro runs to, if known: said under the banner. */
  proUntil?: string | null
  /** Played again from the Gem Shop: nothing is new, so nothing says so. */
  replay?: boolean
}

type Listener = (request: BannerUnlockRequest) => void
let listener: Listener | null = null
let queued: BannerUnlockRequest[] = []

/** Ask the host to play the unlock; held until the host listens. */
export function requestBannerUnlock(request: BannerUnlockRequest): void {
  if (listener) listener(request)
  else queued.push(request)
}

export function onBannerUnlockRequest(fn: Listener): () => void {
  listener = fn
  const held = queued
  queued = []
  held.forEach(fn)
  return () => { if (listener === fn) listener = null }
}

/** Add a request to the line, unless the same award is already in it. */
export function enqueueUnlock(line: readonly BannerUnlockRequest[], request: BannerUnlockRequest): BannerUnlockRequest[] {
  return line.some(r => r.banner === request.banner) ? [...line] : [...line, request]
}

export function unlockSeenKey(userId: string, banner: string): string {
  return `actuarial_banner_unlock_seen:${userId}:${banner}`
}

export function hasSeenUnlock(userId: string, banner: string): boolean {
  try { return localStorage.getItem(unlockSeenKey(userId, banner)) !== null } catch { return true }
}

export function markUnlockSeen(userId: string, banner: string): void {
  try { localStorage.setItem(unlockSeenKey(userId, banner), new Date().toISOString()) } catch { /* plays again, at worst */ }
}

/** The ceremony's beats, in ms from the start. */
export const UNLOCK_BEATS = {
  /** Z climbs from 0 to 1 over this long. */
  count: 1500,
  /** The stamp comes down. */
  stamp: 1650,
  /** The banner, the character and the buttons. */
  reveal: 2050,
} as const

/**
 * Z at `ms` into the count: slow to start, quick through the middle, and
 * creeping the last hundredths, the way a credibility weight approaches 1.
 * Exactly 0 at the start and 1 from the end of the count on.
 */
export function credibilityAt(ms: number, duration: number = UNLOCK_BEATS.count): number {
  if (ms <= 0) return 0
  if (ms >= duration) return 1
  const t = ms / duration
  // easeInOutCubic, then held a touch below 1 until the very end.
  const eased = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
  return Math.min(0.99, eased)
}

/** Z as the ceremony prints it: two decimals. */
export function formatZ(z: number): string {
  return z.toFixed(2)
}

/** "Mar 30, 2027", or null when the date is missing or far off (a beta code's 2099). */
export function proUntilLabel(iso: string | null | undefined): string | null {
  if (!iso) return null
  const d = new Date(iso)
  if (Number.isNaN(d.getTime()) || d.getUTCFullYear() >= 2090) return null
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}
