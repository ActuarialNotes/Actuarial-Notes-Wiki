import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'
import { FOLD_EASING, foldMs, foldRise, foldTravel } from '@/lib/fold'
import { anchorShift, scrolledBy, scrollWith } from '@/lib/scrollAnchor'
import { motionAllowed } from '@/lib/viewTransition'
import { cn } from '@/lib/utils'

/** The height still to go from the folds shutting above `el`. Theirs start first: effects run down the page. */
function closingAbove(el: Element): number {
  let height = 0
  for (const other of document.querySelectorAll('.fold-moving[data-fold="shut"]')) {
    if (other.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) height += other.getBoundingClientRect().height
  }
  return height
}

interface FoldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  open: boolean
  children: ReactNode
  /** Stays in the document while shut (`hidden`), for content something else looks for there. */
  keep?: boolean
  /** `span` inside a button or a line of text, where a `div` isn't valid. Its content is then spans too. */
  as?: 'div' | 'span'
}

/**
 * **The** fold (docs/style-guide.md §9.2): content under a row that opens and
 * closes. Use it for every disclosure in the flow of a page rather than
 * `{open && …}`, which makes everything below it jump.
 *
 * - Pressed again half way, it turns round from where it is.
 * - Shut, its content is not in the document (unless `keep`). While it folds
 *   shut it draws what it held while open and can't be pressed or tabbed to.
 * - Open when it first appears, it is simply open: nobody asked for a move.
 * - A reader who asked for less motion gets the end state at once.
 *
 * Space above or below the content is padding **inside** the fold, never the
 * parent's `gap`: a gap comes and goes whole, as a jump at one end of the move.
 * In a list with one open at a time, call `holdInPlace` (lib/scrollAnchor.ts)
 * on the row pressed, so the one closing above it doesn't slide it away.
 */
export function Fold({ open, children, keep = false, as: Tag = 'div', className, ...rest }: FoldProps) {
  const ref = useRef<HTMLDivElement & HTMLSpanElement>(null)
  const move = useRef<Animation | null>(null)
  const was = useRef(open)
  const [mounted, setMounted] = useState(open)
  if (open && !mounted) setMounted(true)

  // What it held while open is what it folds away.
  const held = useRef(children)
  if (open || keep) held.current = children

  useLayoutEffect(() => {
    if (was.current === open) return
    was.current = open
    const el = ref.current
    if (!el) return
    const settle = () => {
      move.current = null
      el.classList.remove('fold-moving')
      delete el.dataset.hold
      if (!open) setMounted(false)
    }
    if (!motionAllowed() || typeof el.animate !== 'function') {
      move.current?.cancel()
      settle()
      return
    }

    // Where it is now: half way through the last move, or at one end.
    const moving = move.current !== null
    const height = moving ? el.getBoundingClientRect().height : open ? 0 : el.offsetHeight
    const opacity = moving ? Number(getComputedStyle(el).opacity) : open ? 0 : 1
    if (move.current) {
      move.current.onfinish = null
      move.current.cancel()
    }
    el.classList.remove('fold-moving')
    const target = open ? el.offsetHeight : 0
    const { from, to, hold } = foldTravel(height, target, el.getBoundingClientRect().top, window.innerHeight,
      open ? foldRise(closingAbove(el), scrolledBy(el)) : 0)
    const duration = foldMs(to - from)
    const foot = el.getBoundingClientRect().bottom
    el.classList.add('fold-moving')
    el.dataset.hold = hold
    const animation = el.animate(
      [{ height: `${from}px`, opacity }, { height: `${to}px`, opacity: open ? 1 : 0 }],
      // Held at its last frame until React has taken the content away.
      { duration, easing: FOLD_EASING, fill: 'both' },
    )
    // What was off screen above is gone: what the reader sees stays put.
    if (hold === 'end') scrollWith(el, anchorShift(foot, el.getBoundingClientRect().bottom))
    animation.onfinish = () => {
      if (open) animation.cancel()
      settle()
    }
    move.current = animation
  }, [open])

  useEffect(() => () => {
    if (move.current) move.current.onfinish = null
  }, [])

  const shown = open || mounted
  if (!shown && !keep) return null
  return (
    <Tag
      {...rest}
      ref={ref}
      hidden={!shown}
      className={cn('fold', className)}
      data-fold={open ? 'open' : 'shut'}
      {...(open ? {} : { inert: '' })}
    >
      <Tag className="fold-body">{held.current}</Tag>
    </Tag>
  )
}
