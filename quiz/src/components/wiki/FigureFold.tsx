import type { ReactNode } from 'react'
import { useFiguresCollapsed } from '@/hooks/useFiguresCollapsed'
import { useTheme } from '@/hooks/useTheme'
import { themedFigureSrc } from '@/lib/figureTheme'

/**
 * Showing and hiding a concept figure, the same way on the concept page and in
 * the reader (`docs/image-refresh-plan.md`, decision I3).
 *
 * A figure is shown by default. **Hide** sits on the figure's own top-right
 * corner, where a generated figure draws nothing. Hidden, the figure leaves
 * only a small **Show figure** link at the top right. The choice is the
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

/** A hidden figure: a quiet text link at the top right, "Show figure". */
export function FigureShowLink({ label, onShow }: { label: string; onShow: () => void }) {
  return (
    <span className="flex justify-end">
      {/* The padding is the touch target; the negative margin keeps it from
          pushing the definition down. */}
      <button
        type="button"
        data-sound="figureShow"
        onClick={onShow}
        className="-mx-2 -my-2 rounded-md px-2 py-2 text-[13px] leading-5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Show {label}
      </button>
    </span>
  )
}

/**
 * A generated figure inside a page's article (`WikiArticle`): shown with Hide
 * on its corner, or hidden behind Show figure. Tapping the picture opens the viewer
 * (`data-zoomable`, `lib/imageFocus.ts`).
 */
export function ArticleFigure({ src, alt }: { src: string; alt: string }): ReactNode {
  const [collapsed, setCollapsed] = useFiguresCollapsed()
  const { theme } = useTheme()
  if (collapsed) {
    return (
      <span className="not-prose mb-2 block">
        <FigureShowLink label="figure" onShow={() => setCollapsed(false)} />
      </span>
    )
  }
  return (
    <span className="not-prose relative my-3 block w-full max-w-[360px]">
      <img
        src={themedFigureSrc(src, theme)}
        alt={alt}
        data-zoomable=""
        className="block w-full cursor-zoom-in"
        onError={e => { (e.currentTarget.parentElement as HTMLElement).style.display = 'none' }}
      />
      <FigureHideButton label="figure" onHide={() => setCollapsed(true)} />
    </span>
  )
}
