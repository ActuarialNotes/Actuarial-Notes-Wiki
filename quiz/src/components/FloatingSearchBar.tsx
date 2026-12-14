import { forwardRef, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode, type Ref } from 'react'
import { ChevronLeft, ChevronRight, Hammer, Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSearchTracking } from '@/hooks/useSearchTracking'
import { backLabel, type Back } from '@/hooks/useBack'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { cn } from '@/lib/utils'
import { inkChip } from '@/components/ui/ink'
import { BetaMark } from '@/components/BetaMark'
import type { ExamStatus } from '@/lib/examStatus'

const BetaExamInfo = lazy(() => import('@/components/wiki/BetaExamInfo'))

/**
 * The **floating search bar** — the bar a top-level place pins to the top of
 * the viewport, and the parts that make it that bar.
 *
 * This is the format, not a component that owns a search: what a query *means*
 * differs per place (the wiki searches concepts, Cowork searches publishers and
 * documents), but the chrome around it does not, and it had been re-typed per
 * place until the bars disagreed about their own input height. So the pieces
 * live here and the places supply the results:
 *
 *   `FloatingSearchBar`      the sticky, blurred, bordered container
 *   `FloatingSearchInput`    the input line — glyph, field, clear, a trailing control
 *   `FloatingSearchStrip`    the second line, for a page that is *about* something
 *   `SearchScopePill`        one pill of the scope row above the results
 *   `SearchBackdrop`         the dim behind an open dropdown
 *
 * Two things they encode that a place should not re-decide. The bar is the
 * route's **only** row of top chrome below `lg` (`drawsOwnTopRow` in
 * `lib/places.ts` is what tells `App.tsx` not to draw the app's top row above
 * it). Learn's bar is the exception on a phone: it draws the app's top row
 * itself and its field as a pill on the line under it, as Practice's search
 * is, so the top row is the same on both. And every row is `h-[calc(3.5rem-1px)]`, one line of chrome measuring
 * the same whichever place a reader is in.
 */

/** How wide the bar's content runs — its page's own measure. */
export type FloatingSearchWidth = 'md' | 'lg'

const WIDTH_CLASS: Record<FloatingSearchWidth, string> = {
  md: 'max-w-4xl',
  lg: 'max-w-5xl',
}

export interface FloatingSearchBarProps {
  /** The input line, the strip, the dropdown — everything on the page's measure. */
  children: ReactNode
  /**
   * Rendered full-bleed under the container, for a status banner that spans the
   * viewport rather than the text column.
   */
  banner?: ReactNode
  width?: FloatingSearchWidth
  className?: string
}

export const FloatingSearchBar = forwardRef(function FloatingSearchBar(
  { children, banner, width = 'md', className }: FloatingSearchBarProps,
  ref: Ref<HTMLDivElement>,
) {
  // The bar's height, published as `--floating-search-height` on the root, so
  // what pins itself below the bar (a concept page's section headings) lines
  // up with its bottom edge whatever strip or banner the bar carries.
  const own = useRef<HTMLDivElement | null>(null)
  const setRef = useCallback((node: HTMLDivElement | null) => {
    own.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) (ref as { current: HTMLDivElement | null }).current = node
  }, [ref])
  useEffect(() => {
    const node = own.current
    if (!node || typeof ResizeObserver === 'undefined') return
    const root = document.documentElement
    const publish = () => root.style.setProperty('--floating-search-height', `${node.offsetHeight}px`)
    publish()
    const observer = new ResizeObserver(publish)
    observer.observe(node)
    return () => {
      observer.disconnect()
      root.style.removeProperty('--floating-search-height')
    }
  }, [])
  return (
    <div
      ref={setRef}
      data-floating-search
      className={cn('sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md', className)}
    >
      <div className={cn('mx-auto px-4 sm:px-6', WIDTH_CLASS[width])}>{children}</div>
      {banner}
    </div>
  )
})

export interface FloatingSearchInputProps {
  value: string
  onChange: (value: string) => void
  onFocus?: () => void
  onClear?: () => void
  placeholder: string
  /** What the field is called for a screen reader, which is rarely the placeholder. */
  ariaLabel: string
  inputRef?: Ref<HTMLInputElement>
  /** A control at the end of the line: the profile button, on a place's own bar. */
  trailing?: ReactNode
  /**
   * Draw the field as Practice's search row, an outlined pill, on a line under
   * the page's top row (Learn on a phone).
   */
  pill?: boolean
  /** A control before the field: the way back, on a pill's line. */
  leading?: ReactNode
}

export function FloatingSearchInput({
  value,
  onChange,
  onFocus,
  onClear,
  placeholder,
  ariaLabel,
  inputRef,
  trailing,
  pill = false,
  leading,
}: FloatingSearchInputProps) {
  useSearchTracking(value)
  if (pill) {
    return (
      <div className="flex items-center gap-1 pb-2 pt-3 max-sm:px-1">
        {leading}
        <label className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-full border border-border pl-4 pr-1.5 transition-colors focus-within:border-foreground hover:border-foreground">
          <Search className="h-[18px] w-[18px] shrink-0" strokeWidth={2.2} aria-hidden />
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={e => onChange(e.target.value)}
            onFocus={onFocus}
            placeholder={placeholder}
            aria-label={ariaLabel}
            autoComplete="off"
            spellCheck={false}
            className="h-full w-0 min-w-0 flex-1 border-0 bg-transparent text-[16px] text-foreground placeholder:text-foreground focus:outline-none"
          />
          {value && (
            <button
              type="button"
              onClick={() => (onClear ? onClear() : onChange(''))}
              aria-label="Clear search"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="h-4 w-4" strokeWidth={2.5} />
            </button>
          )}
        </label>
      </div>
    )
  }
  return (
    <div className="flex h-[calc(3.5rem-1px)] items-center gap-2">
      <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
      <input
        ref={inputRef}
        // `type="text"`, not `search`: the field is cleared by the button on its
        // own line, and a UA-drawn clear glyph beside it is the same control twice.
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={onFocus}
        placeholder={placeholder}
        aria-label={ariaLabel}
        autoComplete="off"
        spellCheck={false}
        // 16px below `sm` is what stops iOS zooming the page on focus.
        className="min-w-0 flex-1 border-0 bg-transparent text-[16px] text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-sm"
      />
      {value && (
        <button
          type="button"
          onClick={() => (onClear ? onClear() : onChange(''))}
          aria-label="Clear search"
          className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      {trailing}
    </div>
  )
}

export interface FloatingSearchStripProps {
  /** The strip's subject — the page this bar sits on top of. */
  title: string
  /**
   * Stands in for the title text: the subject's own mark. The page below opens
   * with its name in display type, so the strip repeating it in bold 14px was
   * the same word twice in one eyeful. The name rides along for a screen reader.
   */
  icon?: ReactNode
  /** The way back out, at the head of the strip. */
  backLink?: ReactNode
  /**
   * Controls that belong to the subject. With an `icon` they sit straight after
   * it, on the left; with a text title they stay at the tail, since the title
   * takes the room between.
   */
  children?: ReactNode
}

export function FloatingSearchStrip({ title, icon, backLink, children }: FloatingSearchStripProps) {
  return (
    <div className="flex h-[calc(3.5rem-1px)] items-center gap-2.5">
      {backLink}
      {icon ? (
        <>
          <span className="flex min-w-0 shrink-0 items-center">
            {icon}
            <span className="sr-only">{title}</span>
          </span>
          {children}
        </>
      ) : (
        <>
          <span className="min-w-0 flex-1 truncate text-sm font-semibold">{title}</span>
          {children}
        </>
      )}
    </div>
  )
}

/**
 * What an exam's status says, and its mark. `line` is the sentence a notice
 * with room draws (the quiz builder); `short` is the banner's, which has to fit
 * on one line beside the title on the narrowest phone.
 */
function BetaIcon({ className }: { className?: string }) {
  return <BetaMark size="xs" className={className} />
}

export const EXAM_STATUS_NOTICE = {
  development: { icon: Hammer, title: 'In Development', line: 'Syllabus outline only. No practice questions yet.', short: 'Syllabus outline only.' },
  beta: { icon: BetaIcon, title: 'Beta', line: 'Questions and pages are still being added and checked.', short: 'Still being added and checked.' },
} as const

/**
 * The thin full-bleed line under an exam's strip saying how far along its
 * material is (`lib/examStatus.ts`) — passed as the bar's `banner`. A notice
 * (style guide §13.11) at the strip's scale: the text colour on the ground,
 * a hairline above it, dashed while the exam is in development. The quiz
 * builder draws the same words as a `Notice`. A ready exam has none.
 */
export function ExamStatusBanner({ status }: { status: ExamStatus }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  if (status === 'ready') return null
  // Beta is one line that opens what it means (`BetaExamInfo`).
  if (status === 'beta') {
    return (
      <>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          data-sound="click"
          className="flex w-full items-center justify-center gap-1.5 border-t border-border px-4 py-2 text-[13px] font-semibold leading-snug text-foreground transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <BetaMark size="xs" />
          This exam is in Beta
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </button>
        {open && (
          <Suspense fallback={null}>
            <BetaExamInfo onClose={close} />
          </Suspense>
        )}
      </>
    )
  }
  const { icon: Icon, title, line, short } = EXAM_STATUS_NOTICE[status]
  return (
    <div
      role="status"
      title={line}
      className={cn(
        'truncate whitespace-nowrap border-t border-border px-4 py-2 text-center text-[13px] leading-snug text-foreground',
        status === 'development' && 'border-dashed',
      )}
    >
      <Icon className="-mt-0.5 mr-1.5 inline h-3.5 w-3.5 align-middle" aria-hidden="true" />
      <span className="font-semibold">{title}</span> · <span className="sm:hidden">{short}</span>
      <span className="max-sm:hidden">{line}</span>
    </div>
  )
}

/**
 * The way back at the head of a strip — the study guide's and the quiz
 * builder's are the same chevron, at the same size, so it is drawn once. A
 * 36px target with a 24px chevron: it is the one control on the strip a thumb
 * reaches for most.
 *
 * A page passes `back` (`hooks/useBack.ts`): the chevron then leads to the
 * page the reader came from, and names it, and only up to the page's parent
 * for a reader who arrived from outside the app. `onClick` is for a change of
 * screen the address doesn't show.
 */
export function FloatingSearchBack({
  back,
  label,
  onClick,
}: {
  back?: Back
  label?: string
  onClick?: () => void
}) {
  const className =
    'not-prose -ml-2 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
  const chevron = <ChevronLeft className="h-6 w-6" aria-hidden />
  if (back) {
    const name = backLabel(back)
    return (
      <Link to={back.to} state={RESTORE_SCROLL} onClick={back.onLinkClick} aria-label={name} title={name} className={className}>
        {chevron}
      </Link>
    )
  }
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className={className}>
      {chevron}
    </button>
  )
}

export interface SearchScopePillProps {
  active: boolean
  disabled?: boolean
  onClick: () => void
  children: ReactNode
}

/** One pill of the row that says *where* the query is being asked. */
export function SearchScopePill({ active, disabled, onClick, children }: SearchScopePillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      data-sound="select"
      className={inkChip(active, 'h-8 px-3')}
    >
      {children}
    </button>
  )
}

/**
 * The dim behind an open dropdown.
 *
 * `z-[44]` rather than `z-40`: at a tie the concept popup stayed bright under a
 * dropdown that overlapped it.
 */
export function SearchBackdrop({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[44] bg-background/60 backdrop-blur-sm"
      onMouseDown={e => {
        e.preventDefault()
        onDismiss()
      }}
    />
  )
}
