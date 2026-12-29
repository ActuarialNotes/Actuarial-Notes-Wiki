import { useCallback, useLayoutEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { remembersWikiPlace, type WikiEntryRef } from '@/lib/wikiRoutes'
import { ConceptPopup } from '@/components/wiki/ConceptPopup'
import { WikiFloatingSearch } from '@/components/wiki/WikiFloatingSearch'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import type { Back } from '@/hooks/useBack'
import { WikiPageContext } from '@/hooks/useWikiPage'
import wikiBundle from 'virtual:wiki-content'
import { installWikiBundle } from '@/lib/wikiBundle'

installWikiBundle(wikiBundle)

export function WikiLayout({ children }: { children: ReactNode }) {
  const [pageRefs, setPageRefsState] = useState<WikiEntryRef[]>([])
  const [, setExamIdState] = useState<string | null>(null)
  const [pageTitle, setPageTitleState] = useState<string | null>(null)
  const [pageIcon, setPageIconState] = useState<ReactNode>(null)
  const [pageTitleBadge, setPageTitleBadgeState] = useState<ReactNode>(null)
  const [backLink, setBackLinkState] = useState<ReactNode>(null)
  const [headerBack, setHeaderBackState] = useState<Back | null>(null)
  const [isInDevelopment, setIsInDevelopmentState] = useState(false)
  const [isBeta, setIsBetaState] = useState(false)
  const [ground, setGroundState] = useState(false)
  const location = useLocation()
  const closeOnNavigation = useConceptPopup(s => s.closeOnNavigation)
  const popupOpen = useConceptPopup(s => s.open)

  const setPageRefs = useCallback((refs: WikiEntryRef[]) => setPageRefsState(refs), [])
  const setExamId = useCallback((id: string | null) => setExamIdState(id), [])
  const setPageTitle = useCallback((title: string | null) => setPageTitleState(title), [])
  const setPageIcon = useCallback((icon: ReactNode) => setPageIconState(icon), [])
  const setPageTitleBadge = useCallback((badge: ReactNode) => setPageTitleBadgeState(badge), [])
  const setBackLink = useCallback((link: ReactNode) => setBackLinkState(link), [])
  const setHeaderBack = useCallback((back: Back | null) => setHeaderBackState(back), [])
  const setIsInDevelopment = useCallback((v: boolean) => setIsInDevelopmentState(v), [])
  const setIsBeta = useCallback((v: boolean) => setIsBetaState(v), [])
  const setGround = useCallback((v: boolean) => setGroundState(v), [])

  // A layout effect so this reset always commits before the descendant page's
  // own useEffect calls that populate pageTitle/pageTitleBadge/backLink on the
  // same initial mount — otherwise ordering between this effect and the page's
  // is unspecified and the page's values can get clobbered back to null.
  // On a new page only: a change of query is the same page, which won't set them again
  // (a filter ticked on Resources would lose the back arrow).
  useLayoutEffect(() => {
    setPageRefsState([])
    setExamIdState(null)
    setPageTitleState(null)
    setPageIconState(null)
    setPageTitleBadgeState(null)
    setBackLinkState(null)
    setHeaderBackState(null)
    setIsInDevelopmentState(false)
    setIsBetaState(false)
    setGroundState(false)
  }, [location.pathname])

  useLayoutEffect(() => {
    // Detect if this is a return to the same wiki page (e.g. coming back from another tab).
    // Read before saving so we can compare the previous location against the current one.
    let isReturn = false
    try {
      const stored = sessionStorage.getItem('wiki:last-path') || ''
      isReturn = stored.split('?')[0] === location.pathname
    } catch { /* ignore */ }

    // Where Learn returns to from another place (lib/places.ts). A page opened as a
    // search result is not that place (lib/wikiRoutes.ts).
    if (remembersWikiPlace(location.pathname, location.state)) {
      try {
        sessionStorage.setItem('wiki:last-path', location.pathname + location.search)
      } catch { /* ignore */ }
    }

    // Only close the popup when genuinely navigating to a different page within
    // the wiki. On a return visit (same pathname, component remounted) the popup
    // was already open and should stay that way.
    if (!isReturn) {
      closeOnNavigation(location.pathname)
    }
  }, [location.pathname, location.search, location.state, closeOnNavigation])

  // A page that is read (a concept, a resource, a question) is paper: white, with outlined cards (`.on-paper`, index.css).
  // A formula sheet is a list to tick through, so it is on the ground (style guide §13.1); its route is outside this layout.
  const paper = /^\/wiki\/(concept|resource|question)\//.test(location.pathname)
  return (
    <WikiPageContext.Provider value={{ setPageRefs, setExamId, setPageTitle, setPageIcon, setPageTitleBadge, setBackLink, setHeaderBack, setIsInDevelopment, setIsBeta, setGround }}>
      <div className={`min-h-screen flex flex-col ${paper ? 'on-paper bg-ground' : ground ? 'bg-ground' : ''}`}>
        <WikiFloatingSearch
          pageRefs={pageRefs}
          pageTitle={pageTitle}
          pageIcon={pageIcon}
          pageTitleBadge={pageTitleBadge}
          backLink={backLink}
          headerBack={headerBack}
          isInDevelopment={isInDevelopment}
          isBeta={isBeta}
        />
        <div
          className="flex-1 px-4 sm:px-6 py-8 max-w-4xl mx-auto w-full"
          style={popupOpen ? { paddingBottom: 'calc(var(--concept-split-height, 50vh) + 1.5rem)' } : undefined}
        >
          {children}
        </div>
      </div>
      <ConceptPopup />
    </WikiPageContext.Provider>
  )
}

export default WikiLayout
