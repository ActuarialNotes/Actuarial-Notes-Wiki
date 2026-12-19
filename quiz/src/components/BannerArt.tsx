import type { ReactNode } from 'react'
import type { BannerId } from '@/lib/banners'
import { bannerLook } from '@/lib/bannerArt'
import { ShapeList } from '@/components/AnimalIcon'
import { cn } from '@/lib/utils'

// A banner, drawn: its colour as a field, its words on it, and its mark (a
// square of shapes, lib/bannerArt.ts) at the end. Two sizes: the card the Gem
// Shop shows, and the pill under the reader's name.

/** A banner's mark, `size` px square. */
export function BannerMark({ id, size, className }: { id: BannerId; size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" aria-hidden="true" className={cn('shrink-0', className)}>
      <ShapeList shapes={bannerLook(id).mark} />
    </svg>
  )
}

/**
 * The banner as a card: the words on the field, the mark at the right, its
 * full height. `locked` draws it as an outline with the mark faint, for a
 * banner not yet earned.
 */
export function BannerCard({ id, label, sub, locked = false }: { id: BannerId; label: ReactNode; sub?: ReactNode; locked?: boolean }) {
  const look = bannerLook(id)
  return (
    <div
      className={cn('flex min-h-[80px] items-stretch overflow-hidden rounded-[14px]', locked && 'border border-dashed border-border')}
      style={locked ? undefined : { background: look.field, color: look.text }}
      data-banner={id}
    >
      <div className="flex min-w-0 flex-1 flex-col justify-center px-5 py-3">
        <div className={cn('break-words text-xl font-extrabold uppercase leading-tight tracking-[0.18em]', locked && 'opacity-40')}>{label}</div>
        {sub && <div className="mt-1 text-[13px] font-semibold uppercase tracking-wider">{sub}</div>}
      </div>
      <svg viewBox="0 0 72 72" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={cn('w-[80px] shrink-0 self-stretch', locked && 'opacity-25 grayscale')}>
        <ShapeList shapes={look.mark} />
      </svg>
    </div>
  )
}

/** The banner as the small pill under a name: the mark, then the words. */
export function BannerPill({ id, label, title, className }: { id: BannerId; label: string; title?: string; className?: string }) {
  const look = bannerLook(id)
  return (
    <span
      title={title}
      className={cn('inline-flex h-[22px] items-center gap-1.5 overflow-hidden rounded-[6px] pr-2 text-[12px] font-bold uppercase leading-none tracking-wider', className)}
      style={{ background: look.field, color: look.text }}
      data-banner={id}
    >
      <BannerMark id={id} size={22} />
      {label}
    </span>
  )
}
