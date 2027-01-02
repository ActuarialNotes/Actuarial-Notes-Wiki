import { useState, type ReactNode } from 'react'
import { useFiguresCollapsed } from '@/hooks/useFiguresCollapsed'
import { useTheme } from '@/hooks/useTheme'
import { figureSize, themedFigureSrc } from '@/lib/figureTheme'

/**
 * Showing and hiding a concept figure, the same way on the concept page and in
 * the reader (`docs/image-refresh-plan.md`, decision I3).
 *
 * A figure is shown by default. One small text link sits at the top right,
 * above the figure: **Hide figure**, or **Show figure** once it is hidden. The
 * link never moves; the figure opens and closes beneath it. The choice is the
 * reader's and is global (`hooks/useFiguresCollapsed`), so it holds from page
 * to page and on both surfaces.
 */

/** The link above a figure. Draw it in the same place shown or hidden. */
export function FigureToggleLink({
  label,
  collapsed,
  onToggle,
}: {
  label: string
  collapsed: boolean
  onToggle: () => void
}) {
  return (
    <span className="flex justify-end">
      {/* The padding is the touch target; the negative margin keeps it from
          pushing the page down. */}
      <button
        type="button"
        data-sound={collapsed ? 'figureShow' : 'figureHide'}
        onClick={onToggle}
        className="-mx-2 -my-2 rounded-md px-2 py-2 text-[13px] leading-5 text-muted-foreground transition-colors [@media(hover:hover)]:hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {collapsed ? 'Show' : 'Hide'} {label}
      </button>
    </span>
  )
}

/**
 * A generated figure inside a page's article (`WikiArticle`), under its Show /
 * Hide link. Tapping the picture opens the viewer (`data-zoomable`,
 * `lib/imageFocus.ts`).
 */
export function ArticleFigure({ src, alt }: { src: string; alt: string }): ReactNode {
  const [collapsed, setCollapsed] = useFiguresCollapsed()
  const { theme } = useTheme()
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  if (failedSrc === src) return null
  return (
    <span className={`not-prose block ${collapsed ? 'mb-2' : 'mb-3'}`}>
      <FigureToggleLink label="figure" collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      {!collapsed && (
        <img
          src={themedFigureSrc(src, theme)}
          {...figureSize(src)}
          alt={alt}
          data-zoomable=""
          className="mt-2 block w-full max-w-[360px] cursor-zoom-in"
          onError={() => setFailedSrc(src)}
        />
      )}
    </span>
  )
}
