import type { ObjectiveIndex } from '@/lib/syllabusChapters'
import { createContext } from 'react'
import { create } from 'zustand'
import type { WikiEntryRef } from '@/lib/wikiRoutes'
import {
  closePage as closeStackPage,
  focusPage as focusStackPage,
  openStack,
  pushPage as pushStackPage,
  replacePage as replaceStackPage,
  type PageStack,
  type StackPageRef,
} from '@/lib/pageStack'
import { readerRef } from '@/lib/readerRef'

// An ordered list of concept/resource refs plus the current index — drives
// the popup's prev/next footer and keyboard arrows.
//
// Layered on top of that walk is the **page stack** (`lib/pageStack.ts`): a
// link followed from inside the popup opens a new page rather than replacing
// the one being read, and the pages behind it fold up into title bars down the
// pane. The stack is a side-branch of wherever the walk currently stands, so
// every move of the walk — prev/next, a filter change, a jump from another
// surface — rebuilds it from the single page the walk landed on.

type DashboardFilter = 'study-plan' | 'entire-syllabus' | 'source-material'

/**
 * What the walk handed to the popup *is*.
 *
 * `syllabus` — the default, and everything the wiki opens: a sequence of
 * concepts belonging to an exam, which the footer's picker can re-slice into
 * today's plan or the source material behind it.
 *
 * `corpus` — a sequence of documents with no syllabus behind it (Cowork's
 * sources). The picker is dropped for the same reason a guide walk drops it:
 * every filter it offers would be either a no-op or a lie about what is being
 * read.
 *
 * `question` — the concepts one quiz question names (lib/conceptMentions.ts).
 * No picker either: re-slicing two mentions into "today's plan" says nothing.
 */
export type WalkKind = 'syllabus' | 'corpus' | 'question'

// A single mention of a concept on the source page, in document order. The
// same concept mentioned N times (a primary link + N-1 dimmed repeats) yields
// N entries with occurrence 0..N-1. `occurrence` is the concept's position
// among the same-name links in the rendered article, so the highlight can
// target the exact one that was clicked / navigated to. The concept *count*
// (the deduped `list`) is unaffected — occurrences only steer highlighting and
// prev/next stops so a repeat is never skipped over.
export interface OccurrenceRef {
  name: string
  occurrence: number
}

interface DashboardContext {
  studyPlanList: WikiEntryRef[] | null
  fullList: WikiEntryRef[]
  resourceList: WikiEntryRef[] | null
  filter: DashboardFilter
  circular: boolean
  fromRadial: boolean
  /** What the study-plan walk is called in the footer: Today names it "Today's session". */
  studyPlanLabel?: string
  // Document-ordered occurrences for the "entire syllabus" view (null elsewhere).
  occurrences: OccurrenceRef[] | null
}

interface ConceptPopupState {
  open: boolean
  list: WikiEntryRef[]
  index: number
  // The stacked pages, oldest first, and which one is open on screen (the rest
  // are folded to title bars). `pages[0]` is the walk's own entry until the
  // trail outgrows the stack and the oldest page drops off; everything after it
  // was reached by following a link — or is a document opened from a page's
  // Read PDF (`PdfPageRef`). Reset to one page by every move of the walk.
  pages: StackPageRef[]
  pageIndex: number
  // Document-ordered occurrences for the current (entire-syllabus) view, or
  // null when occurrence-aware navigation doesn't apply (dashboard, study-plan
  // / source-material filters). Drives which mention gets highlighted.
  occurrences: OccurrenceRef[] | null
  occurrenceIndex: number
  // What triggered the popup — used by "This Page" search to compute scope.
  sourcePath: string | null
  /** The address the popup was opened on. */
  openedOn: string | null
  /**
   * Opened from something that lies over the page (Practice's search): the
   * pane is drawn above it instead of under.
   */
  raised: boolean
  // What the walk is — see WalkKind. Decides whether the footer offers the
  // syllabus-filter picker at all.
  walkKind: WalkKind
  // Which learning objective each concept of the source page belongs to, keyed
  // by lowercased name (`lib/syllabusChapters.ts`). Set when the popup is opened
  // from an exam page, which is the only place a syllabus's objectives exist;
  // it is what cuts the footer's progress bar into the syllabus's own sections.
  // Null everywhere else, and the bar is then the plain strip it has always been.
  objectives: ObjectiveIndex | null
  // Set when opened from the dashboard to support the Viewing filter bar.
  dashboardContext: DashboardContext | null
  openAt: (list: WikiEntryRef[], index: number, sourcePath?: string | null, studyPlanList?: WikiEntryRef[] | null, resourceList?: WikiEntryRef[] | null, options?: { initialFilter?: DashboardFilter; fullList?: WikiEntryRef[]; occurrences?: OccurrenceRef[] | null; occurrenceIndex?: number; objectives?: ObjectiveIndex | null; walk?: WalkKind; raised?: boolean }) => void
  // Opens the popup from the dashboard with optional study-plan/entire-syllabus filter.
  openDashboard: (
    fullList: WikiEntryRef[],
    studyPlanList: WikiEntryRef[] | null,
    filter: DashboardFilter,
    initialIndex: number,
    options?: { circular?: boolean; fromRadial?: boolean; studyPlanLabel?: string },
  ) => void
  setDashboardFilter: (filter: DashboardFilter) => void
  navigate: (delta: number) => void
  jumpTo: (ref: WikiEntryRef) => void
  // Follow a link found on the stacked page at `from`, opening the target on
  // top of it. Anything opened from that page is dropped first — see pushPage.
  // A document the page offers is opened the same way, as a `PdfPageRef`.
  pushPage: (from: number, ref: StackPageRef) => void
  // The page at `i` turned out to be `ref` (a reading linked as a concept).
  replacePage: (i: number, ref: WikiEntryRef) => void
  // Open the stacked page at `i` (tapping its bar).
  focusPage: (i: number) => void
  // Close one stacked page; closing the last one closes the popup.
  closePage: (i: number) => void
  close: () => void
  // Closes the popup if the user navigated away from the page that opened it —
  // called by WikiLayout on every route change to keep the split pane in sync.
  closeOnNavigation: (pathname: string) => void
  // Closes a popup opened outside the wiki (the search, Today, Flashcards, a
  // tool) once the reader is on another page. Such a popup names no source
  // page, so `closeOnNavigation` leaves it alone, and it would come up again
  // over whichever page mounts the popup next. Called on every change of page.
  closeIfLeft: (pathname: string) => void
}

// The stack the walk resets to whenever it moves: just the entry it landed on.
// An empty list (nothing to show) yields an empty stack rather than a hole.
function stackState(list: WikiEntryRef[], index: number): { pages: StackPageRef[]; pageIndex: number } {
  const ref = list[index]
  const stack: PageStack = ref ? openStack(readerRef(ref)) : { pages: [], index: 0 }
  return { pages: stack.pages, pageIndex: stack.index }
}

/** The address the reader is on, for `openedOn`. */
function currentPathname(): string | null {
  return typeof window === 'undefined' ? null : window.location.pathname
}

const CLOSED = { open: false, list: [], index: 0, pages: [], pageIndex: 0, occurrences: null, occurrenceIndex: 0, sourcePath: null, openedOn: null, raised: false, walkKind: 'syllabus' as WalkKind, objectives: null, dashboardContext: null }

export const useConceptPopup = create<ConceptPopupState>((set, get) => ({
  open: false,
  list: [],
  index: 0,
  pages: [],
  pageIndex: 0,
  occurrences: null,
  occurrenceIndex: 0,
  sourcePath: null,
  openedOn: null,
  raised: false,
  walkKind: 'syllabus',
  objectives: null,
  dashboardContext: null,
  openAt: (list, index, sourcePath = null, studyPlanList, resourceList, options) => {
    const filter = options?.initialFilter ?? 'entire-syllabus'
    const occurrences = options?.occurrences ?? null
    const at = Math.max(0, Math.min(index, list.length - 1))
    set({
      open: true,
      list,
      index: at,
      ...stackState(list, at),
      // Occurrence nav only applies to the entire-syllabus view.
      occurrences: filter === 'entire-syllabus' ? occurrences : null,
      occurrenceIndex: filter === 'entire-syllabus' ? Math.max(0, options?.occurrenceIndex ?? 0) : 0,
      sourcePath,
      openedOn: currentPathname(),
      raised: !!options?.raised,
      walkKind: options?.walk ?? 'syllabus',
      // Kept whatever the filter is: a study-plan or source-material walk is
      // still a walk through the same syllabus, so its concepts still belong to
      // the objectives that introduce them.
      objectives: options?.objectives ?? null,
      dashboardContext: { studyPlanList: studyPlanList ?? null, fullList: options?.fullList ?? list, resourceList: resourceList ?? null, filter, circular: false, fromRadial: false, occurrences },
    })
  },
  openDashboard: (fullList, studyPlanList, filter, initialIndex, options = {}) => {
    const list = filter === 'study-plan' && studyPlanList ? studyPlanList : fullList
    const at = Math.max(0, Math.min(initialIndex, list.length - 1))
    set({
      open: true,
      list,
      index: at,
      ...stackState(list, at),
      occurrences: null,
      occurrenceIndex: 0,
      sourcePath: null,
      openedOn: currentPathname(),
      walkKind: 'syllabus',
      // The dashboard's walk is cross-exam, so it has no one syllabus to cut by.
      objectives: null,
      dashboardContext: {
        studyPlanList,
        fullList,
        resourceList: null,
        filter,
        circular: options.circular ?? false,
        fromRadial: options.fromRadial ?? false,
        studyPlanLabel: options.studyPlanLabel,
        occurrences: null,
      },
    })
  },
  setDashboardFilter: filter => {
    const { list, index, dashboardContext } = get()
    if (!dashboardContext) return
    const currentName = list[index]?.name.toLowerCase()
    const newList =
      filter === 'study-plan' && dashboardContext.studyPlanList
        ? dashboardContext.studyPlanList
        : filter === 'source-material' && dashboardContext.resourceList
        ? dashboardContext.resourceList
        : dashboardContext.fullList
    const newIndex = currentName
      ? Math.max(0, newList.findIndex(r => r.name.toLowerCase() === currentName))
      : 0
    // Re-enable occurrence nav only for the entire-syllabus view.
    const occurrences = filter === 'entire-syllabus' ? dashboardContext.occurrences : null
    const occurrenceIndex =
      occurrences && currentName
        ? Math.max(0, occurrences.findIndex(o => o.name.toLowerCase() === currentName))
        : 0
    set({
      list: newList,
      index: newIndex,
      ...stackState(newList, newIndex),
      occurrences,
      occurrenceIndex,
      dashboardContext: { ...dashboardContext, filter },
    })
  },
  navigate: delta => {
    const { list, index, occurrences, occurrenceIndex } = get()
    // Occurrence mode: step through every mention (including dimmed repeats) in
    // document order. The concept `index` follows the occurrence's name, so the
    // count never changes but a repeat is never skipped.
    if (occurrences && occurrences.length) {
      const nextOcc = Math.max(0, Math.min(occurrences.length - 1, occurrenceIndex + delta))
      const name = occurrences[nextOcc]?.name.toLowerCase()
      const nextIndex = name ? list.findIndex(r => r.name.toLowerCase() === name) : -1
      const at = nextIndex >= 0 ? nextIndex : index
      set({ occurrenceIndex: nextOcc, index: at, ...stackState(list, at) })
      return
    }
    if (!list.length) return
    const { dashboardContext } = get()
    const next = dashboardContext?.circular
      ? ((index + delta) % list.length + list.length) % list.length
      : Math.max(0, Math.min(list.length - 1, index + delta))
    set({ index: next, ...stackState(list, next) })
  },
  jumpTo: ref => {
    const { list, occurrences, occurrenceIndex } = get()
    const name = ref.name.toLowerCase()
    // Keep occurrence highlighting in sync: jump to the concept's first mention.
    const syncOcc = occurrences ? occurrences.findIndex(o => o.name.toLowerCase() === name) : -1
    const existingIdx = list.findIndex(r => r.kind === ref.kind && r.name.toLowerCase() === name)
    if (existingIdx >= 0) {
      // A concept with no mention on the source page keeps the walk where it
      // is rather than snapping it back to the first one.
      set({
        index: existingIdx,
        ...stackState(list, existingIdx),
        occurrenceIndex: syncOcc >= 0 ? syncOcc : occurrenceIndex,
      })
      return
    }
    // Append & jump — mirrors publish.js behaviour when following a link from
    // inside a concept. The mention list grows with it, because prev/next walk
    // occurrences: leaving the jumped-to concept out of them stranded the walk
    // at the top of the page (Previous dead, Next landing on the page's second
    // concept) and left the footer progress bar reading the wrong position.
    const next = [...list, ref]
    const nextOccurrences = occurrences ? [...occurrences, { name: ref.name, occurrence: 0 }] : null
    set({
      list: next,
      index: next.length - 1,
      ...stackState(next, next.length - 1),
      occurrences: nextOccurrences,
      occurrenceIndex: nextOccurrences ? nextOccurrences.length - 1 : 0,
    })
  },
  pushPage: (from, ref) => {
    const { pages, pageIndex } = get()
    if (!pages.length) return
    const next = pushStackPage({ pages, index: pageIndex }, from, ref.kind === 'pdf' ? ref : readerRef(ref))
    set({ pages: next.pages, pageIndex: next.index })
  },
  replacePage: (i, ref) => {
    const { pages, pageIndex } = get()
    const next = replaceStackPage({ pages, index: pageIndex }, i, ref)
    set({ pages: next.pages, pageIndex: next.index })
  },
  focusPage: i => {
    const { pages, pageIndex } = get()
    const next = focusStackPage({ pages, index: pageIndex }, i)
    set({ pages: next.pages, pageIndex: next.index })
  },
  closePage: i => {
    const { pages, pageIndex } = get()
    const next = closeStackPage({ pages, index: pageIndex }, i)
    // Closing the only page closes the popup — there is nothing left to read.
    if (!next.pages.length) {
      get().close()
      return
    }
    set({ pages: next.pages, pageIndex: next.index })
  },
  close: () => set(CLOSED),
  closeOnNavigation: pathname => {
    const { open, sourcePath } = get()
    if (open && sourcePath && sourcePath !== pathname) {
      set(CLOSED)
    }
  },
  closeIfLeft: pathname => {
    const { open, sourcePath, openedOn } = get()
    if (open && !sourcePath && openedOn && openedOn !== pathname) set(CLOSED)
  },
}))

/**
 * **A concept always opens in the reader, over the page it was tapped on.**
 * For a surface with no walk of its own (a question's concepts in Question
 * info, the podcast's chapters, a link in an explanation): `names` is what
 * Previous and Next step through and `index` the one tapped. `raised` draws
 * the pane above an overlay the tap came from.
 */
export function openConceptOverlay(names: string[], index = 0, options: { raised?: boolean } = {}): void {
  openPagesOverlay(names.map(name => ({ kind: 'concept' as const, name })), index, options)
}

/**
 * `openConceptOverlay` for any vault page — a resource page as well as a
 * concept (`pathToEntryRef` turns a vault path into one).
 */
export function openPagesOverlay(refs: WikiEntryRef[], index = 0, options: { raised?: boolean } = {}): void {
  if (refs.length === 0) return
  const state = useConceptPopup.getState()
  // The reader is already open: the page stacks on the page being read,
  // like a link followed there, so closing it returns to that page.
  if (state.open) {
    state.pushPage(state.pageIndex, refs[Math.max(0, Math.min(index, refs.length - 1))])
    if (options.raised) useConceptPopup.setState({ raised: true })
    return
  }
  state.openAt(
    refs,
    index,
    null,
    null,
    null,
    { walk: 'question', raised: options.raised },
  )
}

/**
 * The readers pages have on screen, in the order they were mounted. The app's
 * root keeps one for every page that has none (`components/ConceptPopupHost.tsx`),
 * so a concept can be opened from anywhere. Only the newest draws: the search,
 * laid over a page with a reader of its own, opens concepts in its reader, and
 * the one beneath must not draw a second pane or answer the arrows too.
 */
let nextMountId = 1
export const useConceptPopupMounts = create<{ count: number; top: number | null; ids: number[]; mount: (id: number) => () => void }>(set => ({
  count: 0,
  top: null,
  ids: [],
  mount: id => {
    set(s => {
      const ids = [...s.ids, id]
      return { ids, count: ids.length, top: id }
    })
    return () => set(s => {
      const ids = s.ids.filter(i => i !== id)
      return { ids, count: ids.length, top: ids.length ? ids[ids.length - 1]! : null }
    })
  },
}))

/** A reader's own id, for `useConceptPopupMounts`. */
export function newConceptPopupMountId(): number {
  return nextMountId++
}

/**
 * A full-screen dialog that would cover the reader (the concept's questions,
 * Learning Progress) provides its own close here; a concept tapped inside it
 * closes the dialog first, so the reader is what the reader sees.
 */
export const ClosesForConcept = createContext<(() => void) | null>(null)
