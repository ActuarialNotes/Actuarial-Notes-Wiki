/**
 * The app's own screens, as the search in the header finds them: a reader who
 * types "settings", "league" or "past papers" goes there. Each screen is found
 * by its name (the one `lib/navTrail.ts` names it by) and the other words a
 * reader reaches for. Screens behind a flag are listed only while it is on.
 * Pure and tested.
 */

import updatesLive from 'virtual:updates-live'
import { searchBy } from './appSearch'
import { COMMUNITY_ENABLED, GAMES_ENABLED, STICKERS_ENABLED, TOOLS_ENABLED } from './featureFlags'
import type { PlaceId } from './places'

export interface AppPage {
  label: string
  to: string
  /** The place it is in, named on its row. Null for You's screens and what is behind them. */
  place: PlaceId | null
  /** Other words it is found by. */
  aka: readonly string[]
}

const ALL_PAGES: readonly (AppPage & { shown?: boolean })[] = [
  { label: 'Today', to: '/dashboard', place: 'today', aka: ['home', 'dashboard', 'study plan', 'session'] },
  { label: 'Study Guides', to: '/wiki', place: 'learn', aka: ['learn', 'exams', 'syllabus'] },
  { label: 'Resources', to: '/wiki/resources', place: 'learn', aka: ['readings', 'books', 'textbooks', 'source material'] },
  { label: 'Practice', to: '/', place: 'practice', aka: [] },
  { label: 'Quiz', to: '/practice/quiz', place: 'practice', aka: ['practice exam', 'mock exam'] },
  { label: 'Past papers', to: '/papers', place: 'practice', aka: ['past exams', 'sittings', 'examiner report'] },
  { label: 'Quiz history', to: '/practice/history', place: 'practice', aka: ['past quizzes', 'my quizzes', 'results', 'scores'] },
  { label: 'Flashcards', to: '/flashcards', place: 'practice', aka: ['cards', 'deck'] },
  { label: 'Sprints', to: '/practice/sprints', place: 'practice', aka: ['mental math', 'speed', 'calculations', 'drills', 'formulas', 'basic maths', 'calculus'] },
  { label: 'Games', to: '/games', place: 'practice', aka: ['quiz battle', 'concept craft'], shown: GAMES_ENABLED },
  { label: 'Apply', to: '/apply', place: 'apply', aka: [] },
  { label: 'Projects', to: '/project', place: 'apply', aka: ['pcpa', 'brief'] },
  { label: 'Tools', to: '/tools', place: 'apply', aka: ['calculators'], shown: TOOLS_ENABLED },
  { label: 'Data Sources', to: '/data-sources', place: 'apply', aka: ['assumptions', 'tables', 'publishers'] },
  { label: 'You', to: '/you', place: null, aka: ['profile', 'account', 'streak'] },
  { label: 'League', to: '/you/league', place: null, aka: ['leaderboard'] },
  { label: 'Stickers', to: '/you/stickers', place: null, aka: ['achievements', 'badges', 'sticker book'], shown: STICKERS_ENABLED },
  { label: 'Notifications', to: '/you/notifications', place: null, aka: ['news', 'announcements'] },
  { label: 'Updates', to: '/updates', place: null, aka: ['what changed', 'blog', 'corrections', 'changelog', 'news'], shown: updatesLive },
  { label: 'About', to: '/you/about', place: null, aka: ['about actuarial notes', 'how it works', 'fact check', 'who makes this'] },
  { label: 'Settings', to: '/settings', place: null, aka: ['preferences', 'theme', 'dark mode', 'sound', 'daily email', 'sign out'] },
  { label: 'Store', to: '/store', place: null, aka: ['registration', 'study materials', 'calculators', 'buy'] },
  { label: 'Gem Shop', to: '/store/gems', place: null, aka: ['gems', 'avatar', 'cosmetics'] },
  { label: 'Upgrade', to: '/upgrade', place: null, aka: ['pro', 'subscription', 'pricing'] },
  { label: 'Community', to: '/community', place: null, aka: ['events', 'forums', 'meetups'], shown: COMMUNITY_ENABLED },
]

export const APP_PAGES: readonly AppPage[] = ALL_PAGES
  .filter(p => p.shown !== false)
  .map(({ label, to, place, aka }) => ({ label, to, place, aka }))

/** The screens a query finds, best first. An empty query finds none. */
export function searchAppPages(query: string, pages: readonly AppPage[] = APP_PAGES): AppPage[] {
  if (!query.trim()) return []
  return searchBy(pages, query, p => [p.label, ...p.aka], pages.length)
}
