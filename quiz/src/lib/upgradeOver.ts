/**
 * Upgrade, laid over the page it was opened from.
 *
 * A reader who taps "Pace my plan" hasn't finished with Today, so Pro opens as
 * a popup on top of it. It works as the header's search does
 * (lib/searchContext.ts): the address is Upgrade's (`/upgrade?for=…`, so Back
 * closes it and a link to it still opens the whole page), and the entry's state
 * carries the page under it, which App.tsx keeps drawing beneath. An entry with
 * no such state (a shared link, a new tab, a redirect) is a page of its own.
 *
 * No link opts in: `PaperRouter` puts the page under on every push to Upgrade.
 *
 * Pure and tested.
 */

import { searchUnder, type UnderLocation } from './searchContext'

export const UPGRADE_PATH = '/upgrade'

/** The key on a history entry's state naming the page Upgrade is laid over. */
const UPGRADE_OVER = 'upgradeOver'

type At = { pathname: string; state: unknown; key: string }

/** Pages Upgrade never lies over: itself, and the sign-in screens it sends a reader to. */
function cantLieUnder(pathname: string): boolean {
  return pathname === UPGRADE_PATH || pathname === '/auth' || pathname.startsWith('/auth/')
}

/** The page Upgrade at `location` is laid over, or null when it is a page of its own. */
export function upgradeUnder(location: { pathname: string; state: unknown }): UnderLocation | null {
  if (location.pathname !== UPGRADE_PATH) return null
  const state = location.state as Record<string, unknown> | null | undefined
  const under = state && typeof state === 'object' ? state[UPGRADE_OVER] : null
  if (!under || typeof under !== 'object') return null
  const u = under as Partial<UnderLocation>
  if (typeof u.pathname !== 'string' || cantLieUnder(u.pathname)) return null
  return {
    pathname: u.pathname,
    search: typeof u.search === 'string' ? u.search : '',
    hash: typeof u.hash === 'string' ? u.hash : '',
    state: u.state ?? null,
    key: typeof u.key === 'string' ? u.key : 'default',
  }
}

/**
 * The state a push from `from` to the path `to` carries: for Upgrade, its own
 * with the page under it added, and anything else untouched. Opened from the
 * search laid over a page, Upgrade lies over that page too.
 */
export function stateWithUnder(from: UnderLocation, to: string, state: unknown): unknown {
  if (to !== UPGRADE_PATH || cantLieUnder(from.pathname)) return state
  const { pathname, search, hash, state: pageState, key } = searchUnder(from) ?? from
  const own = state && typeof state === 'object' ? state : {}
  return { ...own, [UPGRADE_OVER]: { pathname, search, hash, state: pageState, key } }
}

/** The key of the page drawn at `location`, under whatever is laid over it. */
function pageKey(location: At): string {
  return (upgradeUnder(location) ?? searchUnder(location) ?? location).key
}

/**
 * Whether a move only lays Upgrade over a page or lifts it off again: the page
 * under it never moved, so nothing slides and the window keeps its place.
 */
export function isUpgradeOverlayMove(from: At | null, to: At): boolean {
  if (!from || (!upgradeUnder(from) && !upgradeUnder(to))) return false
  return pageKey(from) === pageKey(to)
}

/**
 * How far back the entry `key` is from the one on screen, as `navigate()` takes
 * it, or null when the record (lib/navTrail.ts) doesn't reach it. Signing in
 * from Upgrade leaves entries between the two, so closing can't just go back one.
 */
export function stepsBackTo(trail: { entries: readonly ({ key: string } | null)[]; index: number }, key: string): number | null {
  for (let i = trail.index - 1; i >= 0; i--) {
    if (trail.entries[i]?.key === key) return i - trail.index
  }
  return null
}
