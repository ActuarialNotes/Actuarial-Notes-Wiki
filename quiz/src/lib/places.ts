import { isYouRoute } from './you'

/**
 * The four places (docs/redesign-spec.md R2, §8 Phase F): Today, Learn,
 * Practice and Apply, in the order of the path a learner walks. They are a bar
 * at the bottom of a phone and a rail down the left of a wide screen
 * (`components/nav/Places.tsx`); the profile button beside them opens You.
 *
 * This module is the one place that says which place a path belongs to, where
 * the phone's bar is drawn, and which pages draw their own top row. Pure.
 */

export type PlaceId = 'today' | 'learn' | 'practice' | 'apply'

export interface Place {
  id: PlaceId
  label: string
  /** The place's home. Learn's is the exam in focus's study guide when there is one (`learnTarget`). */
  to: string
}

export const PLACES: readonly Place[] = [
  { id: 'today', label: 'Today', to: '/dashboard' },
  { id: 'learn', label: 'Learn', to: '/wiki' },
  { id: 'practice', label: 'Practice', to: '/' },
  { id: 'apply', label: 'Apply', to: '/apply' },
]

function isUnder(pathname: string, route: string): boolean {
  return pathname === route || pathname.startsWith(`${route}/`)
}

const PRACTICE_ROUTES = ['/practice', '/papers', '/flashcards', '/search', '/quiz', '/review', '/sprint', '/games', '/battle', '/craft']
const APPLY_ROUTES = ['/apply', '/project', '/tools', '/workflows', '/data-sources']

/**
 * The place a path is in, or null for a page that belongs to none: You and
 * what is behind it (the Store, Community, Upgrade), and signing in.
 */
export function placeOf(pathname: string): PlaceId | null {
  if (pathname === '/') return 'practice'
  if (isUnder(pathname, '/dashboard')) return 'today'
  if (isUnder(pathname, '/wiki') || isUnder(pathname, '/research')) return 'learn'
  if (PRACTICE_ROUTES.some(route => isUnder(pathname, route))) return 'practice'
  if (APPLY_ROUTES.some(route => isUnder(pathname, route))) return 'apply'
  return null
}

/**
 * The session (docs/redesign-spec.md §5): a quiz and its results. No rail, no
 * bar and no top row, on every width; the question screen's own top row has
 * the way out.
 */
export function isSessionRoute(pathname: string): boolean {
  // A class (docs/classes.md §6) is a session too: its own top row, its own foot.
  // A sprint (docs/sprints.md) too: its keypad owns the foot of the screen.
  return pathname === '/quiz' || pathname === '/review' || pathname === '/sprint' || pathname.startsWith('/class/')
}

/**
 * Whether the phone's place bar is drawn under a page.
 *
 * It is on every page a reader moves between places from. It is off a screen
 * that owns the bottom edge or the whole screen, each of which has its own way
 * back: the session, a game's board, You's three screens (a cross or a back
 * arrow), Upgrade (a back arrow, and Get Pro at its foot), a past quiz's results, a concept being read and a tool being used (their
 * foot is Practice this), a resource being read (its foot is Read PDF or Get a
 * copy), the flashcards and the search (sheets over
 * Practice), a project being worked and a workflow's steps.
 */
export function showsPlaceBar(pathname: string): boolean {
  if (isSessionRoute(pathname)) return false
  if (isYouRoute(pathname) || pathname === '/upgrade') return false
  if (isUnder(pathname, '/auth') || isUnder(pathname, '/design')) return false
  if (isUnder(pathname, '/battle') || isUnder(pathname, '/craft')) return false
  if (pathname === '/flashcards' || pathname === '/search') return false
  // A quiz read back from Quiz history: the results screen, with its own way back.
  if (pathname.startsWith('/practice/history/')) return false
  // A question's page keeps the bar: its Check foot rides above it.
  if (pathname.startsWith('/wiki/concept/')) return false
  // A resource page ends in its Read PDF / Get a copy, as a concept ends in Practice.
  if (pathname.startsWith('/wiki/resource/')) return false
  // The knowledge graph's map owns the screen, with its own way back.
  if (pathname === '/wiki/graph') return false
  // The formula sheet ends in its own foot: Open PDF.
  if (pathname.startsWith('/wiki/formulas/')) return false
  if (pathname.startsWith('/tools/')) return false
  if (pathname.startsWith('/project/')) return false
  // A team project's workspace, like an attempt; the cohort page keeps the bar.
  if (/^\/apply\/team\/[^/]+\/[^/]+/.test(pathname)) return false
  if (pathname.startsWith('/workflows/')) return false
  // The resume builder ends in its own foot: print and copy.
  if (pathname === '/apply/jobs/resume') return false
  return true
}

/**
 * Whether a page draws the top row of a phone itself.
 *
 * Below `lg` every page opens on one row. A page that has one of its own (the
 * exam and the profile button on Today and Practice, a search bar, a back
 * arrow and a title) draws it; every other page gets the app's
 * (`PlaceHeader`): the exam in focus and the profile button. `App.tsx` reads
 * this to decide whether to draw that row, so a route added here must draw a
 * top row of its own or it ends up with none.
 */
export function drawsOwnTopRow(pathname: string): boolean {
  if (isSessionRoute(pathname)) return true
  // Practice's home and Today: the exam switcher and the profile button.
  if (pathname === '/' || pathname === '/dashboard') return true
  // Apply's home: the same row, on its cover.
  if (pathname === '/apply') return true
  // Practice's own screens: a back arrow to Practice and a title.
  if (pathname === '/flashcards' || pathname === '/papers' || pathname === '/search') return true
  if (isUnder(pathname, '/practice')) return true
  // A project attempt and a brief (their top bars). The list of projects is a plain page.
  if (pathname.startsWith('/project/')) return true
  // Team projects: the cohort page, a workspace and the join screen (their top bars).
  if (isUnder(pathname, '/apply/team')) return true
  // Jobs: a back arrow to Apply.
  if (pathname === '/apply/jobs' || pathname === '/apply/jobs/resume') return true
  // The Concept Craft board, and the topic links that open it.
  if (isUnder(pathname, '/craft')) return true
  // The Store's search bar, and the Gem Shop's back arrow, title and balance.
  if (pathname === '/store' || pathname === '/store/gems') return true
  // Community: a back arrow to You, its title and the reader's city.
  if (isUnder(pathname, '/community')) return true
  // Tools, Workflows and Data Sources: a search bar or a workflow's header.
  if (isUnder(pathname, '/tools') || isUnder(pathname, '/workflows') || isUnder(pathname, '/data-sources')) return true
  // You's three screens: a cross or a back arrow. Upgrade, over them: a back arrow.
  if (isYouRoute(pathname) || pathname === '/upgrade') return true
  // The study guides and the flag-gated research tab: a search bar on every page.
  return isUnder(pathname, '/wiki') || isUnder(pathname, '/research')
}

function bare(path: string): string {
  // One spelling for a page however its address was written: `+` or `%20`
  // for a space, with or without the file's `.md`.
  const pathname = (path.split(/[?#]/)[0] || '/').replace(/\+/g, ' ')
  let plain = pathname
  try { plain = decodeURIComponent(pathname) } catch { /* keep it as written */ }
  return plain.replace(/\.md$/i, '')
}

/**
 * Where Learn leads. Its home is the study guide of the exam in focus (`home`,
 * null for a reader with no exam), and Study Guides, the list above it, is one
 * step up. From another place it returns to the page last read in Learn; from
 * inside Learn it goes home; and from home it goes up to Study Guides, so the
 * place is always a way out of the page showing.
 */
export function learnTarget(pathname: string, lastPath: string | null, home: string | null): string {
  const here = bare(pathname)
  if (placeOf(here) === 'learn') {
    return home && bare(home) !== here ? home : '/wiki'
  }
  if (lastPath && placeOf(bare(lastPath)) === 'learn') return lastPath
  return home ?? '/wiki'
}

export type LearnSubplaceId = 'exams' | 'resources' | 'graph'

/**
 * Learn's pages, listed under it in the wide screen's rail: the exams (Study
 * Guides' home, every exam and concept page), the Resources shelf and the
 * knowledge graph. The phone reaches the same pages from Study Guides' home.
 */
export const LEARN_SUBPLACES: readonly { id: LearnSubplaceId; label: string; to: string }[] = [
  { id: 'exams', label: 'Exams', to: '/wiki' },
  { id: 'resources', label: 'Resources', to: '/wiki/resources' },
  { id: 'graph', label: 'Knowledge graph', to: '/wiki/graph' },
]

/** Which of Learn's pages a path is on, or null outside Learn. */
export function learnSubplace(pathname: string): LearnSubplaceId | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  if (isUnder(path, '/wiki/graph')) return 'graph'
  if (path === '/wiki/resources' || path.startsWith('/wiki/resource/')) return 'resources'
  if (isUnder(path, '/wiki')) return 'exams'
  return null
}
