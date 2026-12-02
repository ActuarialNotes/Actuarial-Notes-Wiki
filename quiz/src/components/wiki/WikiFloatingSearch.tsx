// Learn's top chrome. The search is the header's (components/nav/HeaderSearch.tsx),
// opened over the page with the page's exam leading; this is what is left
// around it. Below lg the app's top row, with the page's way back and its exam
// control at the left; on a wide screen, where the rail carries the exam and the
// search, the strip naming the page. Under either, the line saying how far
// along the exam's material is.

import React from 'react'
import { PlaceHeader } from '@/components/nav/Places'
import { useIsMobile } from '@/hooks/useIsMobile'
import { ExamStatusBanner, FloatingSearchBar, FloatingSearchStrip } from '@/components/FloatingSearchBar'
import type { WikiEntryRef } from '@/lib/wikiRoutes'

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
  isInDevelopment?: boolean
  isBeta?: boolean
}

export function WikiFloatingSearch({ pageTitle, pageIcon, pageTitleBadge, backLink, isInDevelopment, isBeta }: WikiFloatingSearchProps) {
  const phone = useIsMobile(1023)
  const banner = pageTitle
    ? <ExamStatusBanner status={isInDevelopment ? 'development' : isBeta ? 'beta' : 'ready'} />
    : null
  // On a phone the page's way back and its exam stand at the left of the top row.
  const phoneLead = phone && pageTitle && pageIcon
    ? <span className="flex min-w-0 items-center gap-1">{backLink}{pageIcon}</span>
    : undefined
  const strip = pageTitle && !phoneLead

  return (
    <>
      {phone && <PlaceHeader lead={phoneLead} />}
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
