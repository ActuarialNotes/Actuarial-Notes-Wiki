import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { Headphones, Loader2, X } from 'lucide-react'
import { useAfterFirstFrame } from '@/hooks/useAfterFirstFrame'
import { bundledWikiFile, fetchWikiFile } from '@/lib/github'
import { entryRefToRepoPath, type WikiEntryRef } from '@/lib/wikiRoutes'
import { readerRef } from '@/lib/readerRef'
import { installWikiBundle } from '@/lib/wikiBundle'
import { recallPageScroll, rememberPageScroll } from '@/lib/pageScrollMemory'
import { WikiArticle } from '@/components/wiki/WikiArticle'
import { useFactCheckLayer } from '@/hooks/useFactCheckLayer'
import { FACT_CHECK_UI_ENABLED } from '@/lib/featureFlags'
import { usePastPapers } from '@/hooks/usePastPapers'
import { extractImages } from '@/lib/wikiMarkdown'
import { ResourceReferenceCard } from '@/components/wiki/ResourceReferenceCard'
import { openAncestorDetails } from '@/lib/resourceContents'
import { extractSyllabusAssignments, parseResourceMeta, type ResourceMeta, RESOURCE_ARTICLE_CLASS, preprocessResourceMarkdown } from '@/lib/resourceMeta'
import { ListenView } from '@/components/wiki/ListenView'
import { unlockListen } from '@/lib/listenUnlock'
import { listenCarriesOver, setListenReading } from '@/hooks/useListenCarry'
import { ImageGalleryModal } from '@/components/wiki/ImageGalleryModal'
import { ConceptImageBanner } from '@/components/wiki/ConceptImageBanner'
import { ConceptMoreButton, MoreRow } from '@/components/learn/ConceptMoreButton'
import { SpotlightRows } from '@/components/learn/SpotlightRows'
import type { PdfReaderDoc } from '@/hooks/usePdfReader'

// The Assumptions Bank's card for a resource page (docs/assumptions-bank.md),
// fetched with the bank only when a resource page is opened: the popup is in
// the first-paint bundle, and the bank isn't something every reader needs.
const ResourceAssumptionsCard = lazy(() =>
  import('@/components/wiki/ResourceAssumptionsCard').then(m => ({ default: m.ResourceAssumptionsCard })),
)

// A section heading is drawn at the pane title's size (text-lg, sm:text-xl
// in the header above), so a page's `##` never reads bigger than its name.
const POPUP_HEADING_CLASS = 'prose-h2:text-lg sm:prose-h2:text-xl'

// How long a page opened at a heading stays at its top before scrolling down to
// it: long enough to take in the title and cover, short enough not to wait on.
const HEADING_GLIMPSE_MS = 450

/**
 * The open page of the concept popup's stack: its header and its body (the
 * article or the Listen view), with the gallery it opens.
 *
 * A concept's header is its name as plain text, "more" (`ConceptMoreButton`:
 * the reader's level, opening Learning Progress, then Listen, Add to
 * Flashcards, Fact Check), the focus-mode toggle and the close button. A
 * reading's header is drawn the same way, less the level; its Fact Check is a
 * row of "more", not a pill on its reference card. A guide page has no actions,
 * so its header keeps Listen as a button. A figure's Hide is on the figure.
 *
 * Mounted per page, keyed by the ref, so opening another page of the stack is a
 * remount rather than a reset of a dozen pieces of state. What a reader would
 * expect to survive that — how far down the page they had read — is kept in
 * `lib/pageScrollMemory.ts` and restored when the page comes back, which is
 * what makes a folded page's title bar a way *back* to it rather than a way to
 * load it again.
 *
 * The chrome shared by the whole popup — the resize handle, the Previous/Next
 * footer, focus mode — stays in `ConceptPopup`.
 */
export interface ConceptPagePanelProps {
  entry: WikiEntryRef
  /** True while the popup fills the viewport — drops the page's extra chrome. */
  focusMode: boolean
  /** The popup is opening with this page: it slides up first, and the article is drawn on the way. */
  arriving?: boolean
  /** Called when a link on this page is followed, to stack the target on top. */
  onOpenLink: (ref: WikiEntryRef) => void
  /** The page is a reading that was linked as a concept: `ref` is what to open. */
  onResolved: (ref: WikiEntryRef) => void
  /**
   * Called when a document this page offers is opened (a resource card's Read
   * PDF), to stack it on top the same way — rather than covering the popup with
   * the app's reader.
   */
  onOpenPdf: (doc: PdfReaderDoc) => void
  /** Close this page. The popup closes when its last page does. */
  onClose: () => void
  /** Popup-level controls (the focus-mode toggle), shown on the active panel. */
  trailing?: React.ReactNode
  /**
   * Set when the footer's Previous / Next was pressed while the gallery was
   * open: this page should open its own gallery once loaded, and report back
   * so the walk can keep stepping when the page has no images at all.
   */
  gallerySeek?: 0 | 1 | -1
  onGallerySeekResolved?: (hadImages: boolean) => void
  /** Reports the gallery opening and closing, so the footer can hand it over. */
  onGalleryOpenChange?: (open: boolean) => void
  /**
   * Reports the open resource's front matter (null for any other page, and on
   * unmount), so the reader's foot can carry its Read PDF / Get a copy.
   */
  onResourceMeta?: (meta: ResourceMeta | null) => void
}

/**
 * The page's figures. A resource page's first embed is its cover, and the
 * cover is already the jacket on the metadata card — it is not one of the
 * page's figures. Reading the images off the same cover-stripped markdown the
 * article renders keeps the banner, its pager and the gallery walk agreeing
 * with what's actually on the page (a book with nothing but a jacket then has
 * no figure banner at all, rather than a "Show figure" strip that reveals the
 * cover a second time).
 */
function pageImages(raw: string, kind: WikiEntryRef['kind']) {
  return extractImages(kind === 'resource' ? preprocessResourceMarkdown(raw) : raw)
}

const HEADER_BUTTON = 'inline-flex items-center justify-center h-10 w-10 rounded-lg shrink-0 transition-colors'
const HEADER_BUTTON_IDLE = 'text-muted-foreground hover:text-foreground hover:bg-accent'

export function ConceptPagePanel({
  entry,
  focusMode,
  arriving = false,
  onOpenLink,
  onResolved,
  onOpenPdf,
  onClose,
  trailing,
  gallerySeek = 0,
  onGallerySeekResolved,
  onGalleryOpenChange,
  onResourceMeta,
}: ConceptPagePanelProps) {
  // A page the app holds is drawn on the first frame: Next turns from one
  // concept to the next with no blank pane between them.
  const [content, setContent] = useState<string | null>(() => bundledWikiFile(entryRefToRepoPath(entry)) ?? null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>(content === null ? 'loading' : 'idle')
  const images = useMemo(() => (content === null ? [] : pageImages(content, entry.kind)), [content, entry.kind])
  const [showGallery, setShowGallery] = useState(false)
  const sheetUp = useAfterFirstFrame(arriving)
  const drawn = content !== null && sheetUp
  // How often the past papers tested the concept: a row of More (components/learn/PastPapers.tsx).
  const pastPapers = usePastPapers(entry.kind === 'concept' && content !== null ? entry.name : null)
  const [galleryIndex, setGalleryIndex] = useState(0)
  // A page opened while the last one was being read aloud opens in Listen and
  // reads on — see hooks/useListenCarry.ts.
  const [listenView, setListenView] = useState(listenCarriesOver)
  const bodyRef = useRef<HTMLDivElement>(null)

  // Fetch this page's markdown. The panel is keyed by its ref, so this runs
  // once per page rather than on every step of the walk.
  useEffect(() => {
    let cancelled = false
    fetchWikiFile(entryRefToRepoPath(entry))
      .catch(async (error: unknown) => {
        // Not where the link said, or GitHub is out of reach: the app's own
        // copy of the vault knows every page and where it lives.
        const { default: bundle } = await import('virtual:wiki-content')
        installWikiBundle(bundle)
        const ref = readerRef(entry)
        if (ref.kind === entry.kind) return fetchWikiFile(entryRefToRepoPath(entry))
        if (cancelled) throw error
        onResolved(ref)
        return null
      })
      .then(raw => {
        if (cancelled || raw === null) return
        setContent(raw)
        setStatus('idle')
        // Stepping with the gallery open: reopen it here, or tell the walk this
        // page had nothing to show so it can carry on in the same direction.
        if (gallerySeek !== 0) {
          const hasImages = pageImages(raw, entry.kind).length > 0
          if (hasImages) {
            setGalleryIndex(0)
            setShowGallery(true)
          }
          onGallerySeekResolved?.(hasImages)
        }
      })
      .catch(() => {
        if (cancelled) return
        setStatus('error')
      })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entry.kind, entry.name])

  // Put the reader back where they were when this page is opened again from its
  // bar. The restore waits for the article to be laid out — before that the body
  // has nothing to scroll through. See lib/pageScrollMemory.ts.
  useEffect(() => {
    if (!drawn) return
    // A link to a heading (`[[Page#Heading]]`) opens the page at its top, holds
    // there a moment so the reader sees what page this is, then scrolls down to
    // the heading. A reader who scrolls first keeps their own place.
    if (entry.heading) {
      const heading = entry.heading
      const body = bodyRef.current
      let timer: ReturnType<typeof setTimeout> | undefined
      let stopped = false
      const stop = () => { stopped = true }
      body?.addEventListener('wheel', stop, { passive: true })
      body?.addEventListener('touchstart', stop, { passive: true })
      body?.addEventListener('keydown', stop)
      const frame = requestAnimationFrame(() => requestAnimationFrame(() => {
        const el = bodyRef.current
        if (!el) return
        el.scrollTop = 0
        const target = el.querySelector<HTMLElement>(`[id="${CSS.escape(heading)}"]`)
        if (!target) return
        // A resource's chapter may be folded (lib/resourceContents.ts): open it first.
        openAncestorDetails(target, el)
        const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
        timer = setTimeout(() => {
          if (stopped) return
          const top = el.scrollTop + target.getBoundingClientRect().top - el.getBoundingClientRect().top - 8
          el.scrollTo({ top, behavior: still ? 'auto' : 'smooth' })
        }, still ? 0 : HEADING_GLIMPSE_MS)
      }))
      return () => {
        cancelAnimationFrame(frame)
        if (timer) clearTimeout(timer)
        body?.removeEventListener('wheel', stop)
        body?.removeEventListener('touchstart', stop)
        body?.removeEventListener('keydown', stop)
      }
    }
    const saved = recallPageScroll(entry)
    if (saved <= 0) return
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => {
      if (bodyRef.current) bodyRef.current.scrollTop = saved
    }))
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawn])

  useEffect(() => {
    onGalleryOpenChange?.(showGallery)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showGallery])

  const resourceMeta = useMemo(() => {
    if (!content || entry.kind !== 'resource') return null
    return parseResourceMeta(content)
  }, [content, entry.kind])

  useEffect(() => {
    onResourceMeta?.(resourceMeta)
  }, [resourceMeta, onResourceMeta])
  useEffect(() => () => onResourceMeta?.(null), [onResourceMeta])

  // The resource's "On the syllabus" callout, drawn as a card under its
  // metadata card — `preprocessResourceMarkdown` takes it out of the article.
  const syllabusAssignments = useMemo(
    () => (content && entry.kind === 'resource' ? extractSyllabusAssignments(content).assignments : []),
    [content, entry.kind],
  )

  const processedContent = useMemo(() => {
    if (!content) return content
    if (entry.kind !== 'resource') return content
    return preprocessResourceMarkdown(content)
  }, [content, entry.kind])

  const sourcePath = entryRefToRepoPath(entry)
  // Fact Check on the page: the article's text marked by its record, with the
  // strip a row of its own under the header, outside the scroller, so a pane
  // at half height still shows it (components/wiki/FactCheckLayer.tsx).
  const factCheck = useFactCheckLayer({
    content: entry.kind !== 'guide' && FACT_CHECK_UI_ENABLED ? content : null,
    contentPath: sourcePath,
    contentName: entry.name,
    prepare: entry.kind === 'resource' ? preprocessResourceMarkdown : undefined,
    className: `relative mt-0 shrink-0 border-b border-t-0 ${focusMode ? 'w-full max-w-4xl mx-auto px-4 sm:px-6' : 'px-4 sm:px-6'}`,
  })
  // A resource's header names the document by its own title, not the vault's
  // file name ("A First Course in Probability (Ross - 2019)" was cut off at the
  // bracket on a phone).
  const headerTitle = resourceMeta?.title ?? entry.name

  // A guide page (an exam's "How to Study" tip) has no action menu at all:
  // quizzing, keeping a card and tracking mastery are all about a concept being
  // learned, and a tip is advice about the exam. Listen stays — it is a way of
  // reading the page.
  const hasActions = entry.kind !== 'guide'

  return (
    <>
      {/* Header. Focus mode spans the full viewport, so the header and the body
          below share a max-width reading column to keep line lengths sane on
          desktop and stay aligned with each other. */}
      {hasActions ? (
        // A concept or a reading (docs/redesign-spec.md §7.2): its name as plain
        // text, then "more", the focus toggle and close. Practice is the
        // popup's foot. The level (a concept's), Listen, On past papers and
        // Fact Check are rows of "more", so the title keeps the width.
        <div data-sheet-grip={focusMode ? undefined : ''} className={`flex items-center gap-1.5 h-16 shrink-0 ${focusMode ? 'w-full max-w-4xl mx-auto px-4 sm:px-6' : 'pl-4 pr-2 sm:pl-6'}`}>
          <h2 data-focus-title={headerTitle} className="min-w-0 flex-1 truncate text-lg font-bold sm:text-xl" title={headerTitle}>{headerTitle}</h2>
          <ConceptMoreButton
            entry={entry}
            content={content}
            levelRow={entry.kind === 'concept'}
            factCheckInPage
            rows={close => (
              <>
                <MoreRow
                  icon={<Headphones />}
                  pressed={listenView}
                  onClick={() => {
                    if (listenView) setListenReading(false)
                    else unlockListen()
                    setListenView(!listenView)
                    close()
                  }}
                >
                  {listenView ? 'Stop listening' : 'Listen'}
                </MoreRow>
                {pastPapers.row(close)}
                {entry.kind === 'concept' && <SpotlightRows />}
              </>
            )}
          />
          {pastPapers.sheet}
          {trailing}
          {!focusMode && (
            <button
              type="button"
              onClick={onClose}
              data-sound="none"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              title="Close page"
              aria-label={`Close ${entry.name}`}
            >
              <X className="h-5 w-5" strokeWidth={2.5} />
            </button>
          )}
        </div>
      ) : (
      // A guide page: no actions, so no "more". Listen stays in the header.
      <div data-sheet-grip={focusMode ? undefined : ''} className={`flex items-center gap-2 h-16 shrink-0 ${focusMode ? 'w-full max-w-4xl mx-auto px-4 sm:px-6' : 'px-3'}`}>
        <span className="flex-1 truncate font-semibold text-lg sm:text-xl min-w-0">
          {headerTitle}
        </span>
        <button
          type="button"
          onClick={() => {
            if (listenView) setListenReading(false)
            else unlockListen()
            setListenView(!listenView)
          }}
          aria-pressed={listenView}
          className={`${HEADER_BUTTON} ${listenView ? 'rainbow-glow text-foreground' : HEADER_BUTTON_IDLE}`}
          title={listenView ? 'Exit Listen' : 'Listen'}
          aria-label={listenView ? 'Exit Listen' : 'Listen'}
        >
          <Headphones className="h-5 w-5" />
        </button>
        {trailing}
        {!focusMode && (
          <button
            type="button"
            onClick={onClose}
            data-sound="none"
            className={`${HEADER_BUTTON} ${HEADER_BUTTON_IDLE}`}
            title="Close page"
            aria-label={`Close ${entry.name}`}
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
      )}

      {!listenView && content !== null && factCheck.strip}

      {/* Body — overflow-y:scroll (not auto) keeps this a scroll container even when
          content is short, so overscroll-contain traps wheel events and the dashboard
          behind never scrolls. Scrollbar is hidden via CSS. */}
      <div
        ref={bodyRef}
        onScroll={e => rememberPageScroll(entry, e.currentTarget.scrollTop)}
        // The body is one math-focus scope: tapping any equation on the page
        // steps through all of them. See lib/mathFocus.ts.
        data-math-scope=""
        data-fact-check-page={sourcePath}
        className={`calculator-host flex-1 min-h-0 w-full overflow-y-scroll overscroll-contain px-4 sm:px-6 pb-4 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] ${focusMode ? 'max-w-4xl mx-auto' : ''} ${listenView ? 'pt-0' : 'pt-4'}`}
      >
        {status === 'loading' && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading…
          </div>
        )}
        {status === 'error' && (
          <div className="text-sm text-muted-foreground">
            Couldn't load <span className="font-medium">{entry.name}</span>.
          </div>
        )}
        {drawn && (
          listenView ? (
            <ListenView markdown={content} recordingFor={entry.kind === 'concept' ? entry.name : undefined} spotlight={entry.kind === 'concept'} />
          ) : (
            <>
              {/* The concept's figure leads the page — see ConceptImageBanner. */}
              <ConceptImageBanner
                images={images}
                onOpen={i => { setGalleryIndex(i); setShowGallery(true) }}
              />
              {/* The reference card: what the document is, how to get it, and the
                  exams it is a reading for (docs/resource-page-v2.md). */}
              {resourceMeta && (
                <ResourceReferenceCard
                  meta={resourceMeta}
                  assignments={syllabusAssignments}
                  contentName={entry.name}
                  onOpen={onOpenLink}
                  compact
                  className="mb-4"
                >
                  {entry.kind === 'resource' && (
                    <Suspense fallback={null}>
                      <ResourceAssumptionsCard resource={entry.name} compact />
                    </Suspense>
                  )}
                </ResourceReferenceCard>
              )}
              <WikiArticle
                markdown={processedContent ?? content}
                className={`${POPUP_HEADING_CLASS} ${resourceMeta ? RESOURCE_ARTICLE_CLASS : '[--sticky-heading-top:-1rem]'}`}
                outlineItems={!!resourceMeta}
                // A concept's section headings pin to the top of the pane while
                // their section is read — flush with its edge, over the body's
                // pt-4, so no text shows above them.
                stickyHeadings={entry.kind === 'concept'}
                sourcePath={sourcePath}
                hideImages
                onReadPdf={onOpenPdf}
                onWikiLink={ref => {
                  // Stay inside the popup, and keep this page: the target opens
                  // as a new panel stacked on top of it.
                  onOpenLink(ref)
                  return true
                }}
                factCheckMarks={factCheck.marks}
                spotlight={entry.kind === 'concept'}
                spotlightScroll={bodyRef}
              />
            </>
          )
        )}
      </div>

      {showGallery && (
        <ImageGalleryModal
          images={images}
          initialIndex={galleryIndex}
          placement={focusMode ? 'popup-focus' : 'popup'}
          title={headerTitle}
          onClose={() => setShowGallery(false)}
        />
      )}
    </>
  )
}
