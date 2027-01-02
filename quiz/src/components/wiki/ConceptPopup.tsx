import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown, ChevronLeft, ChevronRight, Lock, Maximize2, Minimize2 } from 'lucide-react'
import { wikiRoute, type WikiEntryRef } from '@/lib/wikiRoutes'
import { newConceptPopupMountId, useConceptPopup, useConceptPopupMounts } from '@/hooks/useConceptPopup'
import { SPLIT_MIN_PX, useSplitHeight } from '@/hooks/useSplitHeight'
import { useDragToClose } from '@/hooks/useDragToClose'
import { PANE_SHELL, SheetHandle } from '@/components/ui/SheetHandle'
import { useIsReadingPdf, type PdfReaderDoc } from '@/hooks/usePdfReader'
import { ConceptPagePanel } from '@/components/wiki/ConceptPagePanel'
import { PdfPagePanel } from '@/components/wiki/PdfPagePanel'
import { PageStackBar } from '@/components/wiki/PageStackBar'
import { ProBadge } from '@/components/ProBadge'
import { pdfPage, samePage, type StackPageRef } from '@/lib/pageStack'
import { clearPageScrollMemory } from '@/lib/pageScrollMemory'
import { setListenReading } from '@/hooks/useListenCarry'
import { useAuth } from '@/hooks/useAuth'
import { useSoundEffects } from '@/hooks/useSoundEffects'
import { useSubscription } from '@/hooks/useSubscription'
import { NavProgressBar } from '@/components/NavProgressBar'
import { objectiveMarks } from '@/lib/syllabusChapters'
import { CheckMark } from '@/components/CheckMark'
import { cn } from '@/lib/utils'
import { INK_MENU, INK_MENU_ICON, inkChevron, inkMenuItem, inkTrigger } from '@/components/ui/ink'
import { PracticeButton } from '@/components/learn/PracticeButton'
import { useComprehensionCheck } from '@/hooks/useComprehensionCheck'
import { ResourceCopyAction } from '@/components/wiki/ResourceMetaCard'
import type { ResourceMeta } from '@/lib/resourceMeta'
import { useConceptPractice } from '@/hooks/usePractice'
import { conceptPracticeUrl } from '@/lib/practiceLaunch'
import { usePracticeOverlay } from '@/stores/practiceOverlay'
import { upgradePath } from '@/lib/upgradeBenefits'

/** Previous and Next in the reader's foot: 52px circles, outlined. */
const FOOT_ARROW =
  'flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:border-border disabled:opacity-60'

function pageKey(ref: StackPageRef): string {
  return ref.kind === 'pdf' ? `pdf:${ref.url}` : `${ref.kind}:${ref.name.toLowerCase()}`
}

/**
 * The split pane that reads a wiki page beside whatever surface opened it.
 *
 * This component owns the *shell*: the resize handle, the page stack, the
 * Previous / Next footer and focus mode. The open page renders as a
 * `ConceptPagePanel` — following a link there stacks the target on top rather
 * than replacing what you were reading, and the page behind it folds up into a
 * title bar above it (see `lib/pageStack.ts`). The stack runs down the pane:
 * the trail above the open page, anything stepped back past below it.
 *
 * The footer walks the *source page's* concepts, which is a different
 * sequence from the stack: stepping to another concept starts a new trail.
 *
 * A document opened from a page (a resource card's Read PDF) stacks the same
 * way, as a `PdfPagePanel`. While it is the open page its own page bar and
 * Previous / Next take the footer's place — it is what the arrows turn — and
 * the walk's footer comes back with the page it folds down to.
 */
export function ConceptPopup({ fallback = false, noPractice = false }: {
  /** The app root's own, for a page that mounts none. */
  fallback?: boolean
  /** No Practice at the foot: the quiz mounts it so, since Practice would leave the quiz. */
  noPractice?: boolean
} = {}) {
  const mount = useConceptPopupMounts(s => s.mount)
  const [mountId] = useState(newConceptPopupMountId)
  useEffect(() => (fallback ? undefined : mount(mountId)), [fallback, mount, mountId])
  // Another page's reader mounted after this one (the search, laid over this
  // page) is the one on screen: this one stands down.
  const covered = useConceptPopupMounts(s => !fallback && s.top !== null && s.top !== mountId)
  const raised = useConceptPopup(s => s.raised)
  const { open: storeOpen, list, index, pages, pageIndex, occurrences, occurrenceIndex, objectives, walkKind, navigate, pushPage, replacePage, focusPage, closePage, close, dashboardContext, setDashboardFilter } = useConceptPopup()
  const open = storeOpen && !covered
  const current: WikiEntryRef | undefined = list[index]
  const activePage: StackPageRef | undefined = pages[pageIndex]
  const { height, resize } = useSplitHeight()
  // The handle resizes the pane, and pulled down past its smallest closes it.
  const paneRef = useRef<HTMLElement>(null)
  useDragToClose(paneRef, close, { enabled: open && !!current, handleOnly: true, anyWidth: true, minHeight: SPLIT_MIN_PX, onResize: resize })
  // Focus mode — the popup's counterpart to the Flashcards page focus mode:
  // it fills the viewport (covering the sidebar, the mobile header and the
  // search bar) and
  // strips the chrome back to the concept title, its text, and Previous/Next.
  const [focusMode, setFocusMode] = useState(false)
  const [viewingDropdownOpen, setViewingDropdownOpen] = useState(false)
  const [showProInfo, setShowProInfo] = useState(false)
  const [showGalleryInPanel, setShowGalleryInPanel] = useState(false)
  // A source document being read (`PdfViewerPanel`, opened from a resource
  // page's "Read PDF" or from anywhere else in the app). It lays over the popup
  // and binds the same keys, so while it is up the popup keeps its hands off
  // them. Read from the reader's own store rather than reported up by the page
  // that opened it — the reader outlives that page, and can be put up by a
  // surface the popup knows nothing about.
  const readingPdf = useIsReadingPdf()
  // Set when Previous / Next is pressed with the gallery open, so the page
  // stepped onto opens its own gallery. Mirrored in a ref because it is read
  // back from a panel's load callback, not from a render.
  const [gallerySeek, setGallerySeek] = useState<0 | 1 | -1>(0)
  const gallerySeekRef = useRef<0 | 1 | -1>(0)
  const viewingRef = useRef<HTMLDivElement>(null)
  const { user } = useAuth()
  const { isPro } = useSubscription()

  // The pane's own arriving and leaving is heard by `OverlaySound`, whichever
  // of a wiki link, the search panel, Today or a keyboard shortcut opened it.
  const { play } = useSoundEffects()

  // Closing a stacked page is a sheet sliding back in. The last page is left to
  // `OverlaySound`, which hears the whole pane closing: otherwise the two
  // would fire together.
  const closePageAt = useCallback((i: number) => {
    if (useConceptPopup.getState().pages.length > 1) play('close')
    closePage(i)
  }, [play, closePage])

  // Stepping to the previous/next concept is paper moving, not a press —
  // the same `ruffle` the bar above the footer makes when it's dragged, so
  // stepping one concept and dragging past ten are the same gesture at
  // different speeds. Shared by the footer buttons and the ←/→ shortcuts so
  // both sound the same. The trail collapses back to one page: it hung off the
  // concept being left.
  const turnPage = useCallback((direction: -1 | 1) => {
    play('ruffle')
    if (showGalleryInPanel) {
      gallerySeekRef.current = direction
      setGallerySeek(direction)
    }
    navigate(direction)
  }, [play, navigate, showGalleryInPanel])

  // A page stepped onto during a gallery walk reports whether it had any images.
  // One that had none is skipped over, so the walk keeps moving in the same
  // direction rather than stalling on a page with nothing to show.
  const handleGallerySeek = useCallback((hadImages: boolean) => {
    const direction = gallerySeekRef.current
    const stop = () => {
      gallerySeekRef.current = 0
      setGallerySeek(0)
    }
    if (hadImages || direction === 0) return stop()

    const state = useConceptPopup.getState()
    const occMode = !!(state.occurrences && state.occurrences.length)
    const atEnd = direction > 0
      ? occMode
        ? state.occurrenceIndex >= state.occurrences!.length - 1
        : state.index >= state.list.length - 1
      : occMode
        ? state.occurrenceIndex <= 0
        : state.index <= 0
    if (atEnd && !state.dashboardContext?.circular) return stop()
    state.navigate(direction)
  }, [])

  // Following a link from a page stacks the target on top of it. A link back to
  // a page already open just returns to it, so the two get different cues: a
  // sheet sliding out, or a flick back through the ones already there.
  const routerNavigate = useNavigate()
  const openLinkFrom = useCallback((from: number) => (ref: StackPageRef) => {
    // An exam's study guide is a page of its own (`WikiExam`: objectives as
    // cards, the syllabus bar), not an article: stacked here it would draw the
    // exam's raw markdown, the old study guide. Leave the reader and go there.
    if (ref.kind === 'exam') {
      close()
      routerNavigate(wikiRoute(ref))
      return
    }
    const reopened = useConceptPopup.getState().pages.slice(0, from + 1).some(p => samePage(p, ref))
    play(reopened ? 'page' : 'pageStack')
    pushPage(from, ref)
  }, [close, play, pushPage, routerNavigate])

  // A document a page offers is opened the same way: on top of that page, with
  // the page folded into a bar above it, instead of the app's reader sliding up
  // over the whole popup.
  const openPdfFrom = useCallback((from: number) => (doc: PdfReaderDoc) => {
    openLinkFrom(from)(pdfPage(doc))
  }, [openLinkFrom])

  // Keyboard: Esc steps back out, arrows navigate. Scoped to the popup so
  // typing in the sidebar search input still works.
  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return
      // The gallery is the top layer while it is open and binds the same keys,
      // so it owns them: otherwise Esc closed it *and* unwound a page, and an
      // arrow stepped to the next figure *and* to the next concept at once.
      // The footer's Previous / Next still walk concepts — see `turnPage`.
      if (showGalleryInPanel) return
      // Same hand-over for a document opened on the page: Esc closes the
      // reader, arrows turn its pages, and neither reaches the concept behind.
      if (readingPdf) return
      // A concept's practice open over the popup has the keys too.
      if (usePracticeOverlay.getState().target) return
      // So does its Comprehension Check.
      if (checkOpenRef.current) return
      // Esc unwinds one layer at a time: the page just opened, then focus mode,
      // then the popup — so a link followed by mistake costs one key, not the
      // whole reading position.
      const { pages: stacked, pageIndex: at, closePage: closeOne } = useConceptPopup.getState()
      if (e.key === 'Escape') {
        if (stacked.length > 1) closeOne(at)
        else if (focusMode) setFocusMode(false)
        else close()
        return
      }
      // A document open in the stack turns its own pages with the arrows (the
      // footer it shows says so), so they don't walk the concepts behind it.
      if (stacked[at]?.kind === 'pdf') return
      if (e.key === 'ArrowLeft') turnPage(-1)
      else if (e.key === 'ArrowRight') turnPage(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close, turnPage, focusMode, showGalleryInPanel, readingPdf])

  // Close viewing dropdown / Pro info when clicking outside.
  useEffect(() => {
    if (!viewingDropdownOpen && !showProInfo) return
    function onPointerDown(e: PointerEvent) {
      if (viewingRef.current && !viewingRef.current.contains(e.target as Node)) {
        setViewingDropdownOpen(false)
        setShowProInfo(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [viewingDropdownOpen, showProInfo])

  // Publish the pane's height to the layout so it can reserve space below
  // the main column. Cleaned up on close.
  useEffect(() => {
    // A reader stood down leaves the layout to the one on screen.
    if (covered) return
    const root = document.documentElement
    if (open) {
      root.style.setProperty('--concept-split-height', `${height}px`)
      root.dataset.conceptSplitOpen = 'true'
    } else {
      root.style.removeProperty('--concept-split-height')
      delete root.dataset.conceptSplitOpen
    }
    return () => {
      root.style.removeProperty('--concept-split-height')
      delete root.dataset.conceptSplitOpen
    }
  }, [open, height, covered])

  // Focus mode covers the whole viewport, so lock the page behind it the same
  // way the Flashcards focus mode does.
  useEffect(() => {
    if (!focusMode) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [focusMode])

  // Reset focus view when popup closes, and forget where each page was read up
  // to — the trail is gone with it, so those offsets belong to nothing.
  useEffect(() => {
    if (!storeOpen) {
      setFocusMode(false)
      clearPageScrollMemory()
      setListenReading(false)
    }
  }, [storeOpen])

  // The syllabus's chapters for the footer's bar, built from whatever sequence
  // it is walking — the deduped concept list, or the document-ordered mentions
  // when the whole syllabus is being read — so the segments line up with the
  // positions under them either way. Above the early return, like every hook.
  const objectiveSegments = useMemo(
    () => objectiveMarks(
      // In occurrence mode each stop is a *mention*, and its objective is the
      // callout that mention is written in — which is what keeps a concept
      // re-used by a later objective from cutting the chapter in two.
      occurrences && occurrences.length
        ? occurrences.map(o => ({ name: o.name, occurrence: o.occurrence }))
        : list.map(ref => ({ name: ref.name })),
      objectives,
    ),
    [occurrences, list, objectives],
  )

  // The open resource's front matter, reported by its panel: the foot carries
  // its Read PDF / Get a copy where a concept's carries Practice.
  const [resourceMeta, setResourceMeta] = useState<ResourceMeta | null>(null)

  // The concept the foot's Practice is about: the open page, when it is one.
  const practiceConcept = open && !noPractice && activePage?.kind === 'concept' ? activePage.name : null
  const practiceOn = useConceptPractice(practiceConcept)
  // Beside it, the concept's Comprehension Check. The quiz's reader has it too:
  // it opens over the page and leaves nothing.
  const check = useComprehensionCheck(open && activePage?.kind === 'concept' ? activePage.name : null, {
    size: 'foot',
    practice: practiceConcept && practiceOn?.count ? close => (
      <PracticeButton to={conceptPracticeUrl(practiceConcept, practiceOn.exam)} concept={practiceConcept} exam={practiceOn.exam} onClick={close}>Practice</PracticeButton>
    ) : null,
  })
  const checkOpenRef = useRef(false)
  checkOpenRef.current = check.open

  // True for the render that opens the pane, and no other.
  const wasOpen = useRef(false)
  useEffect(() => { wasOpen.current = open }, [open])

  if (!open || !current || !activePage) return null

  // A document is the open page: its own page bar and footer stand in for the
  // walk's (see PdfPagePanel).
  const readingStackedPdf = activePage.kind === 'pdf'

  const isCircular = !!(dashboardContext?.circular)
  // In occurrence mode, prev/next step through every mention (repeats included),
  // so bounds follow the occurrence list; the count shown stays the deduped
  // concept total so a repeat never changes "the number of concepts".
  const occMode = !!(occurrences && occurrences.length)
  const canPrev = isCircular || (occMode ? occurrenceIndex > 0 : index > 0)
  // The tips behind an exam's "How to Study" card: a walk of its own, not a
  // slice of the syllabus. See components/wiki/ExamGuideCards.tsx.
  const isGuideWalk = current?.kind === 'guide'
  // A walk with no syllabus behind it — an exam's tips, or Cowork's corpus of
  // source documents — has nothing for the filter picker to re-slice.
  const hasSyllabusToFilter = walkKind === 'syllabus' && !isGuideWalk

  const canNext = isCircular || (occMode ? occurrenceIndex < occurrences!.length - 1 : index < list.length - 1)
  // The footer bar measures the sequence prev/next actually walks, which in
  // occurrence mode is the mention list rather than the deduped concepts: every
  // press moves the fill by exactly one step, and the last stop reads full.
  const navTotal = occMode ? occurrences!.length : list.length
  const navCurrent = occMode ? occurrenceIndex + 1 : index + 1
  const hasStudyPlan = !!(dashboardContext?.studyPlanList?.length)
  const hasSourceMaterial = !!(dashboardContext?.resourceList?.length)
  const isLoggedInPro = !!user && isPro
  const currentFilter = dashboardContext?.filter ?? 'entire-syllabus'

  // The footer's syllabus-filter picker. Below `sm` it is wide enough
  // ("Today's Study Plan") that Previous / Next drop their words and keep
  // their arrows, or Next is pushed off the right edge of a phone.
  const showFooterPicker = !focusMode && hasSyllabusToFilter
  const todayLabel = dashboardContext?.studyPlanLabel ?? "Today's Study Plan"

  // Focus mode's toggle is the only control that survives it, so there's always
  // a way back out (Esc also works). It rides in the active page's header.
  const focusToggle = (
    <button
      type="button"
      onClick={() => setFocusMode(v => !v)}
      aria-pressed={focusMode}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      title={focusMode ? 'Exit focus mode (Esc)' : 'Focus mode'}
      aria-label={focusMode ? 'Exit focus mode' : 'Focus mode'}
    >
      {focusMode ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
    </button>
  )

  const picker = showFooterPicker ? (
            <div className="flex min-w-0 flex-col items-center px-1 sm:px-2" ref={viewingRef}>
              <div className="relative max-w-full">
                <button
                  type="button"
                  onClick={() => { setViewingDropdownOpen(v => !v); setShowProInfo(false) }}
                  aria-expanded={viewingDropdownOpen}
                  aria-haspopup="menu"
                  className={inkTrigger(viewingDropdownOpen, 'text-[15px] max-w-full shrink')}
                >
                  <span className="truncate">{currentFilter === 'study-plan' ? todayLabel : currentFilter === 'source-material' ? 'Source Material' : 'Entire Syllabus'}</span>
                  <ChevronDown className={inkChevron(viewingDropdownOpen)} />
                </button>

                {viewingDropdownOpen && (
                  <div data-overlay-sound="menu" className={`absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 z-50 w-64 ${INK_MENU}`}>
                    {hasStudyPlan ? (
                      <button
                        type="button"
                        onClick={() => { setDashboardFilter('study-plan'); setViewingDropdownOpen(false) }}
                        className={inkMenuItem(currentFilter === 'study-plan')}
                      >
                        <span className="min-w-0 flex-1 truncate">{todayLabel}</span>
                        {currentFilter === 'study-plan' && <CheckMark className="ml-auto h-5 w-5 text-foreground" />}
                      </button>
                    ) : isLoggedInPro ? (
                      <Link
                        to="/dashboard"
                        onClick={() => { close(); setViewingDropdownOpen(false) }}
                        className={inkMenuItem(false)}
                      >
                        Set up Today's Study Plan →
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => { setShowProInfo(v => !v); setViewingDropdownOpen(false) }}
                        className={inkMenuItem(false, 'opacity-60')}
                      >
                        <span className={INK_MENU_ICON}><Lock /></span>
                        {todayLabel}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => { setDashboardFilter('entire-syllabus'); setViewingDropdownOpen(false) }}
                      className={inkMenuItem(currentFilter === 'entire-syllabus')}
                    >
                      <span className="min-w-0 flex-1">Entire Syllabus</span>
                      {currentFilter === 'entire-syllabus' && <CheckMark className="ml-auto h-5 w-5 text-foreground" />}
                    </button>
                    {hasSourceMaterial && (
                      <button
                        type="button"
                        onClick={() => { setDashboardFilter('source-material'); setViewingDropdownOpen(false) }}
                        className={inkMenuItem(currentFilter === 'source-material')}
                      >
                        <span className="min-w-0 flex-1">Source Material</span>
                        {currentFilter === 'source-material' && <CheckMark className="ml-auto h-5 w-5 text-foreground" />}
                      </button>
                    )}
                  </div>
                )}

                {showProInfo && (
                  <div className={cn(INK_MENU, 'absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 z-50 w-64 divide-y-0 p-4')}>
                    <div className="mb-1.5 flex items-center gap-1.5 text-[15px] font-semibold">
                      <Lock className="h-4 w-4 shrink-0" />
                      <ProBadge />
                      feature
                    </div>
                    <p className="mb-2.5 text-[15px]">
                      {user
                        ? "Today's Study Plan is part of Pro."
                        : "Today's Study Plan is part of Pro. Sign in first."
                      }
                    </p>
                    <Link
                      to={user ? upgradePath('plan') : '/auth'}
                      onClick={() => setShowProInfo(false)}
                      className="text-[15px] font-semibold underline underline-offset-4"
                    >
                      {user ? 'Upgrade to Pro →' : 'Sign in →'}
                    </Link>
                  </div>
                )}
              </div>
            </div>
  ) : null

  // "Practice": the concept's questions on the search, when the bank has
  // questions on it. Following it leaves the reader.
  const practice = practiceConcept && practiceOn?.count ? (
    <PracticeButton
      size="foot"
      to={conceptPracticeUrl(practiceConcept, practiceOn.exam)}
      concept={practiceConcept}
      exam={practiceOn.exam}
      className={cn('w-full', check.button && 'flex-1 px-3 max-[359px]:[&>svg]:hidden')}
    >
      Practice
    </PracticeButton>
  ) : null

  // A resource's one action, Read PDF or Get a copy, in the same place. A PDF
  // opens as the next page of the stack, over this one — a link, not a lid.
  const copyAction = !practice && resourceMeta && activePage.kind === 'resource' ? (
    <ResourceCopyAction meta={resourceMeta} onReadPdf={openPdfFrom(pageIndex)} main />
  ) : null
  const footAction = check.button ? <>{check.button}{practice}</> : practice ?? copyAction

  return (
    <aside
      ref={paneRef}
      className={`concept-popup-aside on-paper fixed left-0 right-0 bottom-0 flex flex-col ${raised ? 'z-[56]' : 'z-40'} ${PANE_SHELL}`}
      data-focus={focusMode}
      style={{ height: focusMode ? undefined : `min(${height}px, 100vh)` }}
      role="complementary"
      aria-label={`${readingStackedPdf ? 'Document' : 'Concept'}: ${activePage.name}`}
    >
      {/* Drag handle — hidden in focus mode, visible otherwise */}
      {!focusMode && (
        <SheetHandle label="Resize or close the concept panel" />
      )}

      {/* The stack, running down the pane: the trail folded into title bars
          above the open page, anything stepped back past folded below it. Only
          one page is open — height is what this pane has least of, and two
          half-height pages would leave neither readable. */}
      <div className="flex flex-1 min-h-0 flex-col">
        {pages.map((page, i) =>
          i === pageIndex ? (
            <div
              key={pageKey(page)}
              role="group"
              aria-label={page.name}
              aria-current="page"
              // Only a stacked page animates in: the base page is there from
              // the moment the popup opens, and the aside's own slide-up is
              // already that page arriving.
              className={`flex flex-1 flex-col min-h-0 ${i > 0 ? 'page-panel' : ''}`}
              data-page-open="true"
            >
              {page.kind === 'pdf' ? (
                <PdfPagePanel
                  entry={page}
                  focusMode={focusMode}
                  onClose={() => closePageAt(i)}
                  trailing={focusToggle}
                  // The app's reader can still open over the popup (a sheet
                  // above it has a PDF button of its own); the keys are its.
                  keyboard={!readingPdf}
                />
              ) : (
                <ConceptPagePanel
                  entry={page}
                  focusMode={focusMode}
                  arriving={!wasOpen.current}
                  onOpenLink={openLinkFrom(i)}
                  onResolved={ref => replacePage(i, ref)}
                  onOpenPdf={openPdfFrom(i)}
                  onClose={() => closePageAt(i)}
                  trailing={focusToggle}
                  gallerySeek={gallerySeek}
                  onGallerySeekResolved={handleGallerySeek}
                  onGalleryOpenChange={setShowGalleryInPanel}
                  onResourceMeta={setResourceMeta}
                />
              )}
            </div>
          ) : (
            <PageStackBar
              key={pageKey(page)}
              entry={page}
              above={i < pageIndex}
              onOpen={() => focusPage(i)}
              onClose={() => closePageAt(i)}
            />
          ),
        )}
      </div>

      {/* Footer nav. The bar is the only position readout — there is no "N of
          M" text under it — so it has to answer "where am I" on every press,
          including Previous and a wiki-link jump backwards. Its drag bubble
          names the concept, which is the more useful answer anyway. A document
          open in the stack brings its own, over its pages, in place of this. */}
      {!readingStackedPdf && (
        <>
          <NavProgressBar
            current={navCurrent}
            total={navTotal}
            label={`Concept ${index + 1} of ${list.length}`}
            // Dragging is the same walk Previous / Next takes, just several stops at
            // once, so it goes through `navigate` rather than setting the index
            // itself — that's what keeps occurrence mode's concept/mention pairing
            // (and the dashboard's circular list) working from the bar too.
            onScrub={next => navigate(next - navCurrent)}
            formatValue={n => (occMode ? occurrences![n - 1]?.name : list[n - 1]?.name) ?? `${n} of ${navTotal}`}
            // …and cut into the syllabus's own sections when the walk is an exam's:
            // a segment per learning objective, so the bar shows that these eight
            // concepts are General Probability and the next twenty are Univariate
            // Random Variables. The bubble then names the objective above the
            // concept. Empty for a walk with no syllabus behind it (the dashboard,
            // a search result), and the bar is the plain strip it always was.
            segments={objectiveSegments}
          />
          {/* The walk's filter, on a syllabus walk. Beside Practice it takes a line of
              its own; with no Practice it sits between the arrows. A guide walk and
              focus mode drop it. */}
          {showFooterPicker && footAction && (
            <div className="flex shrink-0 justify-center pt-1">{picker}</div>
          )}
          {check.sheet}
          {/* The foot (docs/redesign-spec.md §4.2): Previous, Check, Practice, Next. A
              concept ends the same way here as on its own page; a resource puts its
              Read PDF or Get a copy there. */}
          <div className="flex shrink-0 items-center gap-2.5 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
            <button
              type="button"
              disabled={!canPrev}
              data-sound="none"
              onClick={() => turnPage(-1)}
              aria-label="Previous"
              title="Previous"
              className={FOOT_ARROW}
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </button>
            <div className="flex min-w-0 flex-1 justify-center gap-2.5">
              {footAction ?? (showFooterPicker ? picker : null)}
            </div>
            <button
              type="button"
              disabled={!canNext}
              data-sound="none"
              onClick={() => turnPage(1)}
              aria-label="Next"
              title="Next"
              className={FOOT_ARROW}
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </aside>
  )
}
