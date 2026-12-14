import type { ReactNode } from 'react'
import { useFiguresCollapsed } from '@/hooks/useFiguresCollapsed'
import { useTheme } from '@/hooks/useTheme'
import { themedFigureSrc } from '@/lib/figureTheme'

/**
 * Showing and hiding a concept figure, the same way on the concept page and in
 * the reader (`docs/image-refresh-plan.md`, decision I3).
 *
 * A figure is shown by default. **Hide** sits on the figure's own top-right
 * corner, where a generated figure draws nothing. Hidden, the figure becomes
 * one row: a thumbnail of it, its name, and **Show**. The choice is the
 * reader's and is global (`hooks/useFiguresCollapsed`), so it holds from page
 * to page and on both surfaces.
 */

/** The corner control on a shown figure. Its parent must be `relative`. */
export function FigureHideButton({ label, onHide }: { label: string; onHide: () => void }) {
  return (
    <button
      type="button"
      data-sound="figureHide"
      onClick={onHide}
      className="absolute right-2 top-2 rounded-full border border-border bg-ground px-3 py-1 text-[13px] font-semibold text-foreground transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`Hide ${label}`}
    >
      Hide
    </button>
  )
}

/** A hidden figure: one row with a thumbnail, the figure's name and Show. */
export function FigureFoldedRow({
  src,
  label,
  onShow,
}: {
  /** The picture's URL, already themed for the surface. */
  src: string | undefined
  label: string
  onShow: () => void
}) {
  return (
    <button
      type="button"
      data-sound="figureShow"
      onClick={onShow}
      className="flex w-full items-center gap-3 rounded-xl border border-border px-3 py-2 text-left transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`Show ${label}`}
    >
      {src && <img src={src} alt="" aria-hidden className="h-10 w-10 shrink-0 object-contain" />}
      <span className="min-w-0 flex-1 text-sm font-semibold capitalize">{label}</span>
      <span className="text-sm font-semibold">Show</span>
    </button>
  )
}

/**
 * A generated figure inside a page's article (`WikiArticle`): shown with Hide
 * on its corner, or folded to a row. Tapping the picture opens the viewer
 * (`data-zoomable`, `lib/imageFocus.ts`).
 */
export function ArticleFigure({ src, alt }: { src: string; alt: string }): ReactNode {
  const [collapsed, setCollapsed] = useFiguresCollapsed()
  const { theme } = useTheme()
  const themed = themedFigureSrc(src, theme)
  if (collapsed) {
    return (
      <span className="not-prose my-3 block">
        <FigureFoldedRow src={themed} label="figure" onShow={() => setCollapsed(false)} />
      </span>
    )
  }
  return (
    <span className="not-prose relative my-3 block w-full max-w-[360px]">
      <img
        src={themed}
        alt={alt}
        data-zoomable=""
        className="block w-full cursor-zoom-in"
        onError={e => { (e.currentTarget.parentElement as HTMLElement).style.display = 'none' }}
      />
      <FigureHideButton label="figure" onHide={() => setCollapsed(true)} />
    </span>
  )
}
