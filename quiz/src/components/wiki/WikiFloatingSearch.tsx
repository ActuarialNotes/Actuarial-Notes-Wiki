// Learn's top chrome. The search is the header's (components/nav/HeaderSearch.tsx),
// opened over the page with the page's exam leading; this is what is left
// around it. Below lg the app's top row, with the page's way back and its exam
// control at the left; on a wide screen, where the rail carries the exam and the
// search, the strip naming the page. Under either, the line saying how far
// along the exam's material is.

import React from 'react'
import { useLocation } from 'react-router-dom'
import { HeaderBack, PlaceHeader } from '@/components/nav/Places'
import type { Back } from '@/hooks/useBack'
import { useIsMobile } from '@/hooks/useIsMobile'
import { ExamStatusBanner, FloatingSearchBar, FloatingSearchStrip } from '@/components/FloatingSearchBar'
import { RESOURCES_ROUTE, type WikiEntryRef } from '@/lib/wikiRoutes'
import { ScrollUpBar } from '@/components/wiki/ScrollUpBar'

interface WikiFloatingSearchProps {
  /** The page's concepts and readings. Kept for the page context; the header's search orders by the page's exam. */
  pageRefs?: WikiEntryRef[]
  pageTitle?: string | null
  /**
   * Stands in for the title text in the strip — see `setPageIcon` in
   * `WikiLayout`. `pageTitle` is still what the strip is *named*: the icon
   * carries it as its accessible label, and the text comes back if no icon
   * is supplied.
   */
  pageIcon?: React.ReactNode
  pageTitleBadge?: React.ReactNode
  backLink?: React.ReactNode
  /** The page's way back, at the left of the phone's top row. */
  headerBack?: Back | null
  isInDevelopment?: boolean
  isBeta?: boolean
}

export function WikiFloatingSearch({ pageTitle, pageIcon, pageTitleBadge, backLink, headerBack, isInDevelopment, isBeta }: WikiFloatingSearchProps) {
  const phone = useIsMobile(1023)
  // Study Guides' home, Resources and an exam's page draw the row themselves, on their cover (components/nav/PlaceCover.tsx, pages/wiki/WikiExam.tsx).
  const { pathname } = useLocation()
  const cover = pathname === '/wiki' || pathname === RESOURCES_ROUTE || pathname.startsWith('/wiki/exam/')
  const banner = pageTitle
    ? <ExamStatusBanner status={isInDevelopment ? 'development' : isBeta ? 'beta' : 'ready'} />
    : null
  // On a phone the page's way back and its exam stand at the left of the top row.
  const phoneLead = phone && pageTitle && pageIcon ? pageIcon : undefined
  const strip = pageTitle && !phoneLead

  return (
    <>
      {phone && !cover && <PlaceHeader lead={phoneLead} back={headerBack ? <HeaderBack back={headerBack} restoreScroll /> : undefined} />}
      {/* Once the page's title has scrolled away, a scroll up brings back a slim bar naming it. */}
      {phone && pageTitle && <ScrollUpBar title={pageTitle} back={headerBack} />}
      {(strip || (phone && banner)) && (
        <FloatingSearchBar className={phone ? 'border-b-0' : undefined} banner={banner}>
          {strip && (
            <FloatingSearchStrip title={pageTitle} icon={pageIcon} backLink={backLink}>
              {pageTitleBadge && <span className="shrink-0">{pageTitleBadge}</span>}
            </FloatingSearchStrip>
          )}
        </FloatingSearchBar>
      )}
    </>
  )
}
