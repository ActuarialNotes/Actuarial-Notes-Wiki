import type { ReactNode } from 'react'
import { FactCheckStrip } from '@/components/wiki/FactCheckLayer'
import { useFactCheckMarks } from '@/hooks/useFactCheckMarks'
import type { FactCheckMarks } from '@/lib/factCheckMarks'
import { useFactCheckMarksSwitch } from '@/stores/factCheckMarks'

/**
 * Fact Check on the page, for a host that draws an article: the marks to pass
 * to `WikiArticle` and the strip to place (components/wiki/FactCheckLayer.tsx).
 * Both are null while the switch is off.
 */
export function useFactCheckLayer({
  content,
  contentPath,
  contentName,
  prepare,
  className,
}: {
  content: string | null
  contentPath: string
  contentName: string
  prepare?: (markdown: string) => string
  /** Where the strip sticks: `bottom-0` in a scroller, above a fixed foot on a page. */
  className?: string
}): { marks: FactCheckMarks | null; strip: ReactNode } {
  const on = useFactCheckMarksSwitch(s => s.on)
  const state = useFactCheckMarks(on, content, contentPath, prepare)
  const marks = state.kind === 'ready' ? state.marks : null
  const strip = state.kind === 'off'
    ? null
    : <FactCheckStrip state={state} contentPath={contentPath} contentName={contentName} className={className} />
  return { marks, strip }
}

