/**
 * The search in the header (docs/redesign-spec.md §7a.4, R18): one search for
 * the whole app, opened from the top row of a phone, the head of the rail and
 * Ctrl/⌘ K on every page. It reads the page it was opened from, `from` on its
 * address, and that page decides three things:
 *
 *   - which exam's results come first: the exam the page shows (an exam's
 *     study guide, a concept read for an exam, Practice on an exam), else the
 *     exam in focus;
 *   - the order the kinds are listed in under All: Learn leads with concepts,
 *     Practice with questions, Apply with tools, and a page in no place (You,
 *     Settings, the Store) with the app's own pages;
 *   - what is offered before anything is typed: the page's own concept's or
 *     exam's questions, or the tools.
 *
 * Pure and tested.
 */

import { foldText } from './appSearch'
import { TOOLS_LISTED } from './featureFlags'
import { placeOf, type PlaceId } from './places'
import { RESOURCES_ROUTE, examDisplayName } from './wikiRoutes'

/** The Resources shelf's `?exam=` for every exam (`ALL_EXAMS` in lib/resourceFilters.ts). */
const ALL_EXAMS_PARAM = 'all'

/** Every kind of result the search finds. */
export type SearchKind = 'exams' | 'concepts' | 'resources' | 'questions' | 'tools' | 'pages'

export interface SearchContext {
  /** The page the search was opened from, path and query, or null. */
  from: string | null
  /** The place that page is in. */
  place: PlaceId | null
  /** The study guide the page shows or was reached from: its file name, "Exam MAS-I (CAS)". */
  examFile: string | null
  /** The question bank the page shows: "Exam P". */
  bank: string | null
  /** The concept the page shows. */
  concept: string | null
}

const NO_CONTEXT: SearchContext = { from: null, place: null, examFile: null, bank: null, concept: null }

/** Where the search lives. */
export const SEARCH_PATH = '/search'

function decoded(segment: string): string {
  const spaced = segment.replace(/\+/g, ' ')
  try { return decodeURIComponent(spaced) } catch { return spaced }
}

/**
 * Whether `from` is a page of this app worth going back to: a path on this
 * origin, never the search itself (a search opened from the search keeps the
 * page the first one was opened from).
 */
export function cleanFrom(from: string | null | undefined): string | null {
  if (!from || !from.startsWith('/') || from.startsWith('//')) return null
  const path = from.split(/[?#]/)[0]!
  if (path === SEARCH_PATH) return null
  return from
}

/** What the page at `from` says about itself. */
export function searchContextOf(from: string | null | undefined): SearchContext {
  const clean = cleanFrom(from)
  if (!clean) return NO_CONTEXT
  const [path = '/', query = ''] = clean.split('#')[0]!.split('?')
  const params = new URLSearchParams(query)
  const ctx: SearchContext = { ...NO_CONTEXT, from: clean, place: placeOf(path) }

  const exam = path.match(/^\/wiki\/(?:exam|formulas)\/([^/]+)$/)
  if (exam) {
    ctx.examFile = decoded(exam[1]!)
    ctx.concept = params.get('concept') || null
    return ctx
  }
  const concept = path.match(/^\/wiki\/concept\/([^/]+)$/)
  if (concept) {
    ctx.concept = decoded(concept[1]!)
    ctx.examFile = params.get('from') || null
    return ctx
  }
  if (ctx.place === 'practice') ctx.bank = params.get('topic') || null
  return ctx
}

/**
 * The order the kinds are listed in under All, by the place the search was
 * opened from. A query that names one of the app's screens ("settings",
 * "flashcards") puts that screen first wherever it was opened.
 */
export function kindOrder(ctx: Pick<SearchContext, 'place'>, query = '', screens: readonly { label: string }[] = []): SearchKind[] {
  const order = placeOrder(ctx.place)
  const q = foldText(query)
  if (q && screens.some(s => foldText(s.label).startsWith(q))) {
    return ['pages', ...order.filter(k => k !== 'pages')]
  }
  return order
}

function placeOrder(place: PlaceId | null): SearchKind[] {
  switch (place) {
    case 'learn': return ['exams', 'concepts', 'resources', 'questions', 'tools', 'pages']
    case 'practice': return ['questions', 'concepts', 'exams', 'resources', 'tools', 'pages']
    case 'apply': return ['tools', 'concepts', 'resources', 'questions', 'exams', 'pages']
    case 'today': return ['concepts', 'questions', 'exams', 'resources', 'tools', 'pages']
    default: return ['pages', 'concepts', 'questions', 'exams', 'resources', 'tools']
  }
}

/** The search's address, opened from the page at `from` (path and query), already holding `query`. */
export function searchHref(
  from: string,
  query = '',
  start: { tab?: string; exam?: string | null; on?: readonly string[]; answers?: boolean } = {},
): string {
  const params = new URLSearchParams()
  if (query.trim()) params.set('q', query.trim())
  if (start.tab) params.set('tab', start.tab)
  if (start.exam) params.append('exam', start.exam)
  // The Concepts and Resources tabs' Exam filter (`EXAM_FILTER_PARAM` in lib/oneSearch.ts).
  for (const exam of start.on ?? []) params.append('on', exam)
  // The Questions tab's Show answers (`ANSWERS_PARAM` in lib/oneSearch.ts).
  if (start.answers) params.set('answers', '1')
  const clean = cleanFrom(from)
  if (clean) params.set('from', clean)
  const qs = params.toString()
  return qs ? `${SEARCH_PATH}?${qs}` : SEARCH_PATH
}

/**
 * The place a page counts as being in: the search is in the place it was
 * opened from, so the rail keeps that place lit while the reader searches.
 */
export function placeShown(pathname: string, search: string): PlaceId | null {
  if (pathname === SEARCH_PATH) {
    const from = cleanFrom(new URLSearchParams(search).get('from'))
    if (from) return placeOf(from.split(/[?#]/)[0]!)
  }
  return placeOf(pathname)
}

/**
 * Where the header's search opens from a page: on the tab of what that page
 * is about, filtered to the exam it shows.
 *
 *   - Practice: the questions of its exam (`bank`, "Exam P").
 *   - An exam's study guide, or a concept read for one: that exam's concepts.
 *   - A resource's page: resources, on the shelf's
 *     exam (`?exam=`, else `focusExam`, "Exam P-1"; none for `?exam=all`).
 *     (The shelf itself searches in place: stores/pageSearch.ts.)
 *   - Anywhere else in Learn: concepts.
 *   - Apply: tools (All while the tools are hidden, `TOOLS_LISTED`).
 *   - Anywhere else: All, with the page's own exam leading.
 */
export function headerSearchHref(from: string, bank: string | null, focusExam: string | null = null): string {
  const [path = '/', query = ''] = from.split('#')[0]!.split('?')
  const place = placeOf(path)
  if (place === 'practice') return searchHref(from, '', { tab: 'questions', exam: bank })
  if (place === 'apply') return TOOLS_LISTED ? searchHref(from, '', { tab: 'tools' }) : searchHref(from)
  if (place !== 'learn') return searchHref(from)
  const params = new URLSearchParams(query)
  if (path === RESOURCES_ROUTE || path.startsWith('/wiki/resource/')) {
    const named = params.getAll('exam').filter(Boolean)
    const on = named.includes(ALL_EXAMS_PARAM) ? [] : named.length > 0 ? named : focusExam ? [focusExam] : []
    return searchHref(from, '', { tab: 'resources', on })
  }
  const ctx = searchContextOf(from)
  const on = ctx.examFile ? [examDisplayName(ctx.examFile)] : []
  return searchHref(from, '', { tab: 'concepts', on })
}

// ─── The search as an overlay ─────────────────────────────────────────────────
//
// The header opens the search over the page it was pressed on: the address is
// the search's (`/search?…`, so Back closes it and a link to it still opens the
// whole page), and the entry's state carries the page under it, which App.tsx
// keeps drawing beneath. A search opened from a link or a reload with no such
// state is a page of its own.

/** The key on a history entry's state naming the page the search is laid over. */
export const SEARCH_OVER = 'searchOver'

/** The parts of a location the overlay keeps of the page under it. */
export interface UnderLocation {
  pathname: string
  search: string
  hash: string
  state: unknown
  key: string
}

/** The page the search at `location` is laid over, or null when it is a page of its own. */
export function searchUnder(location: { pathname: string; state: unknown }): UnderLocation | null {
  if (location.pathname !== SEARCH_PATH) return null
  const state = location.state as Record<string, unknown> | null | undefined
  const under = state && typeof state === 'object' ? state[SEARCH_OVER] : null
  if (!under || typeof under !== 'object') return null
  const u = under as Partial<UnderLocation>
  if (typeof u.pathname !== 'string' || u.pathname === SEARCH_PATH) return null
  return {
    pathname: u.pathname,
    search: typeof u.search === 'string' ? u.search : '',
    hash: typeof u.hash === 'string' ? u.hash : '',
    state: u.state ?? null,
    key: typeof u.key === 'string' ? u.key : 'default',
  }
}

/** The state a link opening the search over `location` carries. */
export function searchOverState(location: UnderLocation): Record<string, unknown> {
  const { pathname, search, hash, state, key } = location
  return { [SEARCH_OVER]: { pathname, search, hash, state, key } }
}

/**
 * Marks a search opened by a tap on the phone's magnifier: the field is not
 * focused on arrival, so the keyboard stays down until the field is tapped.
 */
export const SEARCH_NO_FOCUS = 'searchNoFocus'

/** Whether the search was opened asking that its field not be focused. */
export function opensWithoutFocus(state: unknown): boolean {
  return !!state && typeof state === 'object' && (state as Record<string, unknown>)[SEARCH_NO_FOCUS] === true
}

/**
 * Whether a move only lays the search over a page or lifts it off again: the
 * page under it never moved, so nothing slides and the window keeps its place.
 */
export function isSearchOverlayMove(
  from: { pathname: string; state: unknown; key: string } | null,
  to: { pathname: string; state: unknown; key: string },
): boolean {
  if (!from) return false
  const opening = searchUnder(to)
  if (opening && from.pathname !== SEARCH_PATH) return true
  const closing = searchUnder(from)
  if (closing && to.pathname !== SEARCH_PATH && closing.key === to.key) return true
  return !!opening && !!searchUnder(from)
}
