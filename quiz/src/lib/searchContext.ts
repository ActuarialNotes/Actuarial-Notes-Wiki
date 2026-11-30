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
import { placeOf, type PlaceId } from './places'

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

  const exam = path.match(/^\/wiki\/exam\/([^/]+)$/)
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
export function searchHref(from: string, query = ''): string {
  const params = new URLSearchParams()
  if (query.trim()) params.set('q', query.trim())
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
