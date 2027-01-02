// **Paper on a desk** — how the app moves between its states.
//
// Every page is a sheet of paper, and the app is the desk they lie on. The
// four places lie side by side in the order the navigation lists them, so
// moving between them slides the desk along (`next` / `prev`); following a link deeper into
// a tab lays a new sheet on top of the one you were reading (`push`); and
// coming back up swipes the top sheet away to uncover the one beneath it
// (`pop`). Inside a page, a run of sheets — a quiz's questions — is turned the
// same way: the answered question is swiped off the pile (`turn`) and Back
// slides it back on (`return`).
//
// The browser's View Transitions API does the drawing: it snapshots the page
// before and after an update and hands the two pictures to CSS, and
// `index.css` animates them according to `data-paper` on the root element.
// This module decides *which* move a change is (`paperMove`, pure, from two
// paths and how the history moved) and starts it (`startViewTransition`).
// `components/PaperRouter.tsx` is what calls it for every navigation, and
// `moveScreen` is what a page calls for a change of screen the address doesn't
// show — the Quiz tab's exam list giving way to one exam's builder.
//
// Everything on a page travels with its page. An exam's row on the Quiz tab
// and the same exam's row on Study Guides are on two different sheets, so a
// tab switch slides them apart with their sheets rather than lifting either
// one out: an object flying one way across two sheets moving the other reads
// as two motions fighting, not as one desk.
//
// Two pairs of pages are not two sheets: Practice and its Quiz screen, and
// Study Guides and an exam's study guide
// open on the same cover, short on the one and tall on the other, so
// the cover opens downwards between them (`open`) and closes on the way back
// (`shut`), and nothing moves sideways (`coverMove`).
//
// Between any two pages that open on a cover, the cover itself never slides: it
// stays where it is and takes the next one's size and picture. On a phone that
// is true of every page with one. On a wide screen the cover is a card in the
// page's column, so it is held only when both pages have one (`coverHeld`), and
// otherwise goes with its page.
//
// This module is pure: nothing here reaches for a global it isn't handed. The
// document and window it needs are arguments (defaulted for callers in the
// browser), so every decision is testable.

import { flushSync } from 'react-dom'

// ── Moves ─────────────────────────────────────────────────────────────────

/**
 * How one sheet gives way to the next.
 *
 * - `next` / `prev` — a tab switch: the desk slides so the tab to the right
 *   (`next`) or left (`prev`) comes into view, both sheets moving together.
 * - `push` — deeper into the same tab: a new sheet is laid over the current
 *   one from the right, and the one underneath shades as it is covered.
 * - `pop` — back up: the top sheet is swiped off to the right, uncovering the
 *   one it was lying on.
 * - `turn` / `return` — within a page, a run of sheets (a quiz's questions):
 *   the top one is flicked off the pile, or slid back onto it.
 * - `open` / `shut` — a `push` or `pop` between two pages under one cover: the
 *   cover grows down to its new height, or back up, with the page at its foot.
 */
export type PaperMove = 'next' | 'prev' | 'push' | 'pop' | 'turn' | 'return' | 'open' | 'shut'

/** Where a path lies on the desk: which tab, and how many sheets deep. */
export interface DeskPlace {
  /** Left-to-right position of the place — the navigation's order. */
  tab: number
  /** 0 for the tab's own page, one more per sheet laid on top of it. */
  depth: number
}

// The four places, left to right, in the order the navigation lists them —
// Today, Learn, Practice, Apply (lib/places.ts) — then You and what is behind
// it. `depth` is how many sheets down its place a page lies; `below` is the
// depth of a page *under* the prefix (`/wiki/exam/Exam P` under
// `/wiki/exam`), where that differs. The longest matching prefix wins, and a
// path none of them match is a tab of its own at the far end of the desk.
const DESK: { prefix: string; tab: number; depth: number; below?: number }[] = [
  { prefix: '/dashboard', tab: 0, depth: 0 },
  // Learn: Study Guides, with an exam's guide over it and a concept over that.
  { prefix: '/wiki', tab: 1, depth: 0, below: 1 },
  { prefix: '/wiki/exam', tab: 1, depth: 1 },
  { prefix: '/wiki/concept', tab: 1, depth: 2 },
  // An exam's formula sheet is a row of its study guide: a sheet over it.
  { prefix: '/wiki/formulas', tab: 1, depth: 2 },
  // A class is opened from an objective on an exam page: a sheet over it.
  { prefix: '/class', tab: 1, depth: 2 },
  { prefix: '/wiki/question', tab: 1, depth: 2 },
  // Resources is a row of Study Guides: the shelf is a sheet over it, and a
  // resource page a sheet over the shelf.
  { prefix: '/wiki/resources', tab: 1, depth: 1 },
  // The knowledge graph is a row of Study Guides too: a sheet over it.
  { prefix: '/wiki/graph', tab: 1, depth: 1 },
  { prefix: '/wiki/resource', tab: 1, depth: 2 },
  { prefix: '/research', tab: 1, depth: 1, below: 2 },
  { prefix: '/', tab: 2, depth: 0 },
  // Practice's own screens are sheets laid over it: the Quiz screen, the past
  // papers, the flashcards and the one search (docs/redesign-spec.md §7a).
  { prefix: '/practice', tab: 2, depth: 1 },
  // Quiz history, and a quiz's results read back over it.
  { prefix: '/practice/history', tab: 2, depth: 1, below: 2 },
  // A sprint is laid over the Sprints screen.
  { prefix: '/sprint', tab: 2, depth: 2 },
  { prefix: '/papers', tab: 2, depth: 1 },
  { prefix: '/flashcards', tab: 2, depth: 1 },
  { prefix: '/search', tab: 2, depth: 1 },
  { prefix: '/quiz', tab: 2, depth: 1 },
  // Games is a row of Practice, a sheet over it; Quiz Battle and Concept
  // Craft are opened from Games, a sheet over that.
  { prefix: '/games', tab: 2, depth: 1 },
  { prefix: '/battle', tab: 2, depth: 2 },
  { prefix: '/craft', tab: 2, depth: 2 },
  { prefix: '/review', tab: 2, depth: 2 },
  // Apply's home, and its cards as sheets over it: Projects (an attempt over
  // the list), Tools (a tool over the catalogue) and Workflows (a workflow over the library). Data Sources is a row
  // of Tools, one sheet further down.
  { prefix: '/apply', tab: 3, depth: 0 },
  { prefix: '/project', tab: 3, depth: 1, below: 2 },
  { prefix: '/tools', tab: 3, depth: 1, below: 2 },
  { prefix: '/workflows', tab: 3, depth: 1, below: 2 },
  // Team projects: the cohort a sheet over Apply, a project's workspace a
  // sheet over the cohort (`teamDepth`, by the address's segments).
  { prefix: '/apply/team', tab: 3, depth: 1, below: 2 },
  { prefix: '/apply/jobs/resume', tab: 3, depth: 2 },
  { prefix: '/apply/jobs', tab: 3, depth: 1 },
  { prefix: '/data-sources', tab: 3, depth: 2, below: 3 },
  // You: the profile, with the league, Settings, the Store, Community and
  // Upgrade each a sheet laid over it.
  { prefix: '/you', tab: 4, depth: 0, below: 1 },
  // About, and each of its pages a sheet over it.
  { prefix: '/you/about', tab: 4, depth: 1, below: 2 },
  // Updates, and a week's post a sheet over the list.
  { prefix: '/updates', tab: 4, depth: 1, below: 2 },
  // Your reports, and for an admin the Reports inbox under it, a report's
  // reply screen a sheet over that.
  { prefix: '/you/reports', tab: 4, depth: 1 },
  { prefix: '/you/reports/inbox', tab: 4, depth: 2, below: 3 },
  { prefix: '/settings', tab: 4, depth: 1 },
  { prefix: '/store', tab: 4, depth: 1, below: 2 },
  { prefix: '/community', tab: 4, depth: 1, below: 2 },
  { prefix: '/upgrade', tab: 4, depth: 1 },
  { prefix: '/auth', tab: 11, depth: 0 },
]

const FAR_END = 100

function normalizePath(path: string): string {
  const bare = path.split(/[?#]/)[0] || '/'
  const trimmed = bare.length > 1 ? bare.replace(/\/+$/, '') : bare
  return trimmed || '/'
}

// `/apply/team/<cohort>` is two sheets down, `/apply/team/<cohort>/<project>`
// three; the join screen sits where a cohort does.
function teamDepth(p: string): number {
  return p.split('/').filter(Boolean).length >= 4 ? 3 : 2
}

/** Where a path lies on the desk. */
export function deskPlace(path: string): DeskPlace {
  const p = normalizePath(path)
  let best: (typeof DESK)[number] | null = null
  let bestBelow = false
  for (const entry of DESK) {
    const exact = p === entry.prefix
    // `/` is only ever itself — every path would lie "under" it otherwise.
    const below = entry.prefix !== '/' && p.startsWith(`${entry.prefix}/`)
    if (!exact && !below) continue
    if (best && entry.prefix.length <= best.prefix.length) continue
    best = entry
    bestBelow = !exact
  }
  if (!best) return { tab: FAR_END, depth: 0 }
  if (best.prefix === '/apply/team' && bestBelow) return { tab: best.tab, depth: teamDepth(p) }
  return { tab: best.tab, depth: bestBelow ? best.below ?? best.depth : best.depth }
}

/** How the history moved — React Router's `Action`, as a string. */
export type HistoryAction = 'PUSH' | 'POP' | 'REPLACE'

/**
 * Navigation state for a `replace` that is still a move to a new page: a
 * finished quiz hands its place in the history to its review, so Back from the
 * review returns to where the quiz was started rather than onto a quiz that is
 * over — but the reader still sees the review laid down like any new page,
 * opened at its top.
 */
export const REPLACE_AS_PUSH = { replaceAsPush: true } as const

/** The action a history update should be drawn (and scrolled) as. */
export function effectiveAction(action: HistoryAction, state: unknown): HistoryAction {
  if (action !== 'REPLACE') return action
  const asPush = typeof state === 'object' && state !== null && (state as { replaceAsPush?: unknown }).replaceAsPush === true
  return asPush ? 'PUSH' : action
}

/**
 * Navigation state for a step along a run of pages that sit side by side — a
 * paper's questions, one page each. The link says which way it steps, so the
 * next question slides in from the right and the previous one from the left,
 * rather than both being laid on top like a page deeper in the tab.
 */
export const STEP_NEXT = { paperStep: 'next' } as const
export const STEP_PREV = { paperStep: 'prev' } as const

function stepOf(state: unknown): 'next' | 'prev' | null {
  const step = typeof state === 'object' && state !== null ? (state as { paperStep?: unknown }).paperStep : null
  return step === 'next' || step === 'prev' ? step : null
}

/**
 * The move a sideways step asks for, or null to let `paperMove` decide. A step
 * forward (a link, or Forward onto an entry a step made) slides the way the
 * step went; Back off an entry a step made slides the other way, so going back
 * along the run reads as going back.
 */
export function steppedMove(
  action: HistoryAction,
  fromState: unknown,
  toState: unknown,
  delta?: number | null,
): PaperMove | null {
  if (action === 'PUSH') return stepOf(toState)
  if (action !== 'POP' || delta == null || delta === 0) return null
  if (delta > 0) return stepOf(toState)
  const left = stepOf(fromState)
  return left === 'next' ? 'prev' : left === 'prev' ? 'next' : null
}

/**
 * Which move takes the reader from `from` to `to`, or null when the change
 * isn't one to animate.
 *
 * - Only a change of *page* moves a sheet. A new query string or hash is the
 *   same sheet showing something else — the search page writes its query to
 *   the URL on every keystroke.
 * - A `REPLACE` is the app correcting where it is (a redirect, a sign-in
 *   bounce), not the reader going somewhere, so it lands at once.
 * - Between tabs the desk slides, whichever way the history moved: Back from
 *   Practice to Today slides Today in from the left, the
 *   same way clicking it would.
 * - Within a tab, Back (`delta < 0`) always swipes the top sheet away, and a
 *   link swipes it away too when it leads *up* the tab (the review screen's
 *   "back to the quiz builder"); any other link lays a sheet on top.
 */
export function paperMove(
  from: string,
  to: string,
  action: HistoryAction,
  delta?: number | null,
): PaperMove | null {
  if (action === 'REPLACE') return null
  if (normalizePath(from) === normalizePath(to)) return null
  const a = deskPlace(from)
  const b = deskPlace(to)
  if (a.tab !== b.tab) return b.tab > a.tab ? 'next' : 'prev'
  if (action === 'POP' && delta != null && delta !== 0) return delta < 0 ? 'pop' : 'push'
  return b.depth < a.depth ? 'pop' : 'push'
}

/**
 * The move a `push` or `pop` between Study Guides and an exam's study guide, or
 * Practice and its Quiz screen, is drawn as where both open on a cover, or null for any other pair of pages.
 * Whether the covers are there is for `startViewTransition` to see.
 */
export function coverMove(from: string, to: string, move: PaperMove): 'open' | 'shut' | null {
  const a = normalizePath(from)
  const b = normalizePath(to)
  const under = (home: string, page: string) =>
    (home === '/wiki' && page.startsWith('/wiki/exam/')) || (home === '/' && page === '/practice/quiz')
  if (move === 'push' && under(a, b)) return 'open'
  if (move === 'pop' && under(b, a)) return 'shut'
  return null
}

// The pages that open on a place's cover (`PLACE_COVER`, components/ui/Cover.tsx).
// Add a page here when it gets one.
const COVER_PAGES = new Set(['/', '/practice/quiz', '/dashboard', '/apply', '/store', '/tools', '/wiki', '/wiki/resources'])

/** Does the page at a path open on a cover? */
export function opensOnCover(path: string): boolean {
  const p = normalizePath(path)
  return COVER_PAGES.has(p) || p.startsWith('/wiki/exam/')
}

/** Is the cover held still between two pages, rather than carried off with the one it is on? */
export function coverHeld(from: string, to: string): boolean {
  return opensOnCover(from) && opensOnCover(to)
}

/** Does a move lay down, uncover or slide a whole page (as opposed to a sheet within one)? */
export function isPageMove(move: PaperMove): boolean {
  return move === 'next' || move === 'prev' || move === 'push' || move === 'pop'
}

// ── Running a transition ───────────────────────────────────────────────────

/** Does this browser have the View Transitions API? */
export function viewTransitionsSupported(doc: Document | null = globalThis.document ?? null): boolean {
  return typeof doc?.startViewTransition === 'function'
}

/** Has the reader asked for less motion? Then there is no transition to run. */
export function motionAllowed(win: Window | null = globalThis.window ?? null): boolean {
  if (typeof win?.matchMedia !== 'function') return true
  try {
    return !win.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return true
  }
}

/** Can a transition run here at all? */
export function canTransition(env: TransitionEnv = {}): boolean {
  const doc = env.doc === undefined ? globalThis.document ?? null : env.doc
  const win = env.win === undefined ? globalThis.window ?? null : env.win
  return viewTransitionsSupported(doc) && motionAllowed(win)
}

interface TransitionEnv {
  doc?: Document | null
  win?: Window | null
}

interface StartOptions extends TransitionEnv {
  /** The move to draw — written to `data-paper` on the root for `index.css`. */
  paper?: PaperMove
  /** Draw it as this instead when the page has a cover before the update and after it (`coverMove`). */
  cover?: 'open' | 'shut' | null
  /** Hold the cover still on a wide screen too, both pages having one (`coverHeld`): `data-cover` on the root. */
  held?: boolean
  /**
   * How far in from the left the page's sheet starts, in px — the width of
   * the sidebar beside it. The sheet is cut to it, so a sliding page never
   * drags a sidebar-shaped hole across the desk.
   */
  inset?: number
  /**
   * What to do instead when no transition runs, where that differs from
   * `update` — an update that has to `flushSync` inside a transition must not
   * when it is called straight from a render or an effect.
   */
  fallback?: () => void
}

/**
 * Where the page's sheet starts: the left edge of `<main>`, which is the
 * sidebar's width on a desktop and 0 on a phone, where the sidebar is a drawer.
 */
export function sheetInset(doc: Document | null = globalThis.document ?? null): number {
  const main = doc?.querySelector?.('main')
  return main ? main.getBoundingClientRect().left : 0
}

/** The foot of the page's cover on the screen, 0 when it is scrolled away, or null when the page has none. */
export function coverFoot(doc: Document | null = globalThis.document ?? null): number | null {
  const cover = doc?.querySelector?.('.paper-chrome-cover')
  return cover ? Math.max(0, cover.getBoundingClientRect().bottom) : null
}

// The transition currently drawing, so the one that finishes last doesn't
// clear the move a newer one has just written.
let current: object | null = null

// ── A tap during a move ───────────────────────────────────────────────────
//
// While a transition draws, the browser hit-tests its pictures, not the page:
// every pointer event goes to the root element, whatever `pointer-events` the
// `::view-transition` pseudo-elements are given. A tap in those 400ms (a close
// button, the next tab, a link on the arriving page) would be lost, and the
// smear cut makes the page look arrived well before the move ends. So a press
// during a move finishes the move at once (its last frame is the live page, so
// nothing jumps) and the click it ends in is handed to what is under the finger.

/** A press began on the root while a move was drawing; its click is to be retargeted. */
let pressDuringMove = false
let tapsInstalled = false

/** What a retargeted click is given to: the element under the point, or null. */
export function tapTarget(doc: Document, x: number, y: number): HTMLElement | null {
  let el: Element | null = doc.elementFromPoint?.(x, y) ?? null
  while (el && !(el instanceof HTMLElement)) el = el.parentElement
  if (!el || el === doc.documentElement || el === doc.body) return null
  return el
}

function isField(el: HTMLElement): boolean {
  if (el.isContentEditable) return true
  if (el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) return true
  return el instanceof HTMLInputElement && !['button', 'submit', 'reset', 'checkbox', 'radio', 'file', 'range', 'color', 'image'].includes(el.type)
}

function installTapRetarget(doc: Document): void {
  if (tapsInstalled || typeof doc.addEventListener !== 'function') return
  tapsInstalled = true
  const root = doc.documentElement
  doc.addEventListener('pointerdown', e => {
    pressDuringMove = false
    if (!current || e.target !== root) return
    pressDuringMove = true
    ;(current as { skipTransition?: () => void }).skipTransition?.()
  }, { capture: true })
  doc.addEventListener('click', e => {
    if (!pressDuringMove) return
    pressDuringMove = false
    if (e.target !== root) return
    const target = tapTarget(doc, e.clientX, e.clientY)
    if (!target) return
    e.stopPropagation()
    e.preventDefault()
    if (isField(target)) target.focus()
    else target.click()
  }, { capture: true })
}

// Set while a transition's update runs. A move asked for in there — a page
// changing its screen as it mounts — is part of the page being laid down, not
// a move of its own: starting one would skip the move already drawing it.
let updating = false

/**
 * Run `update` inside a view transition where one is possible, and plainly
 * where it isn't. Never throws: a browser without the API, a reader who wants
 * no motion, and a transition the browser refuses are all the same outcome —
 * the update still happens, it just happens at once. So does one asked for
 * from inside another transition's update, which lands in that one's picture.
 */
export function startViewTransition(update: () => void, options: StartOptions = {}): void {
  const doc = options.doc === undefined ? globalThis.document ?? null : options.doc
  const plain = options.fallback ?? update
  if (updating || !canTransition({ doc, win: options.win })) {
    plain()
    return
  }
  const root = doc!.documentElement as HTMLElement | undefined
  const foot = options.cover ? coverFoot(doc) : null
  const paper = options.cover && foot !== null ? options.cover : options.paper
  try {
    if (root) {
      if (paper) root.dataset.paper = paper
      else delete root.dataset.paper
      if (options.held) root.dataset.cover = 'held'
      else delete root.dataset.cover
      root.style?.setProperty('--paper-inset', `${Math.max(0, Math.round(options.inset ?? 0))}px`)
    }
    const transition = doc!.startViewTransition(() => {
      updating = true
      try {
        update()
      } finally {
        updating = false
      }
      if (foot === null || !root) return
      // How far the cover's foot travels, which the page under it travels too.
      const arrived = coverFoot(doc)
      if (arrived !== null) root.style.setProperty('--paper-cover-travel', `${Math.round(arrived - foot)}px`)
      else if (options.paper) root.dataset.paper = options.paper
    })
    current = transition
    installTapRetarget(doc!)
    const settle = () => {
      if (current !== transition) return
      current = null
      if (!root) return
      delete root.dataset.paper
      delete root.dataset.cover
    }
    // A transition the browser skips (another one started, the tab hid) still
    // applies the update; the rejections that says so are not errors to report.
    transition.ready?.catch(() => { /* skipped */ })
    transition.finished?.then(settle, settle)
  } catch {
    if (root) {
      delete root.dataset.paper
      delete root.dataset.cover
    }
    plain()
  }
}

/**
 * Draw a change of *screen* — one the address doesn't show — as the page move
 * it reads as. The Quiz tab's exam list and one exam's builder are both `/`,
 * and Quiz Battle's way in, its lobby and a battle are all `/battle`, so
 * `PaperRouter`, which watches addresses, never sees the reader go deeper.
 * The page does, and names the move: `push` into the deeper screen, `pop`
 * back out of it.
 *
 * `update` is a plain state update. It is flushed inside the transition, so
 * the "after" picture is the new screen, and runs as it is where no
 * transition can — which also makes this safe to call from an effect. Where
 * the arriving screen is scrolled to is the page's to set, in a layout effect,
 * so it holds with motion or without.
 */
export function moveScreen(move: PaperMove, update: () => void, env: TransitionEnv = {}): void {
  startViewTransition(() => flushSync(update), {
    ...env,
    paper: move,
    inset: isPageMove(move) ? sheetInset(env.doc) : 0,
    fallback: update,
  })
}
