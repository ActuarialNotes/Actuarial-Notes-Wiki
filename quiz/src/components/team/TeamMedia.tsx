// The pictures and icons a Community Project is drawn with (lib/teamMedia.ts):
// the lucide icon behind each `TeamIcon`, an icon in an outlined tile, and a
// vault picture — a concept's figure or a resource page's cover — that hides
// itself if it fails to load rather than leaving a broken image.

import { useEffect, useMemo, useState } from 'react'
import { useTheme } from '@/hooks/useTheme'
import { themedFigureSrc } from '@/lib/figureTheme'
import type { TeamIcon } from '@/lib/teamMedia'
import type { TeamPhoto } from '@/lib/teamProjects'
import { cn } from '@/lib/utils'
import { TEAM_ICON } from './teamPictures'

/** An icon alone, at the size of the text beside it. */
export function TeamIconGlyph({ icon, className }: { icon: TeamIcon; className?: string }) {
  const Icon = TEAM_ICON[icon]
  return <Icon className={cn('h-4 w-4 shrink-0', className)} strokeWidth={1.75} aria-hidden />
}

/** An icon in an outlined tile: the head of a row or a section. */
export function IconTile({ icon, size = 'md', className }: { icon: TeamIcon; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const Icon = TEAM_ICON[icon]
  const box = size === 'lg' ? 'h-11 w-11 rounded-[13px]' : size === 'sm' ? 'h-7 w-7 rounded-[8px]' : 'h-9 w-9 rounded-[11px]'
  const glyph = size === 'lg' ? 'h-6 w-6' : size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'
  return (
    <span className={cn('grid shrink-0 place-items-center border-[1.5px] border-foreground bg-ground', box, className)} aria-hidden>
      <Icon className={glyph} strokeWidth={1.75} />
    </span>
  )
}

/**
 * A vault picture on the ground: a concept figure (drawn in the app's theme)
 * or a cover. Gone, not broken, when it can't be loaded.
 */
export function VaultPicture({ src, alt, className, fit = 'contain' }: { src: string; alt: string; className?: string; fit?: 'contain' | 'cover' }) {
  const { theme } = useTheme()
  const [failed, setFailed] = useState(false)
  const url = useMemo(() => themedFigureSrc(src, theme) ?? src, [src, theme])
  if (failed) return null
  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={cn(fit === 'cover' ? 'object-cover' : 'object-contain', className)}
      data-testid="team-picture"
    />
  )
}

/** Initials in a disc: a person on the team, in place of a photo the app doesn't hold. */
export function PersonDisc({ initials, className }: { initials: string; className?: string }) {
  return (
    <span aria-hidden className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-full bg-foreground text-[13px] font-extrabold text-background', className)}>
      {initials}
    </span>
  )
}

/**
 * A project's photograph, filling its frame, with its credit on it: the credit
 * links to the page the photo was read from. Gone when it can't be loaded, and
 * `onFail` lets the frame fall back to a figure.
 */
export function ProjectPhoto({ photo, className, credit = true, onFail }: { photo: TeamPhoto; className?: string; credit?: boolean; onFail?: () => void }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <span className={cn('relative block overflow-hidden', className)}>
      <img
        src={photo.url}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        referrerPolicy="no-referrer"
        onError={() => { setFailed(true); onFail?.() }}
        className="h-full w-full object-cover"
        data-testid="team-photo"
      />
      {credit && (
        <span className="absolute bottom-1.5 right-1.5 max-w-[85%] truncate rounded-full bg-black/60 px-2 py-0.5 text-[11px] text-white">
          {photo.credit}
        </span>
      )}
    </span>
  )
}

/** How long one photo of a reel stays up before the next fades in. */
const REEL_HOLD_MS = 7000

/**
 * A project's photographs in one frame, the same wherever the project is
 * pictured: the first is up when the frame is drawn, each drifts slowly while
 * it is up, and the next fades in over it in turn, its own credit with it. A
 * reader who asked for less motion sees the first, still. A photo that can't be
 * loaded is left out, and `onFail` is called once none is left.
 */
export function ProjectPhotoReel({ photos, className, onFail }: { photos: TeamPhoto[]; className?: string; onFail?: () => void }) {
  const [failed, setFailed] = useState<readonly string[]>([])
  const [turn, setTurn] = useState(0)
  const shown = useMemo(() => photos.filter(p => !failed.includes(p.url)), [photos, failed])
  const count = shown.length
  useEffect(() => {
    if (count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => { if (!document.hidden) setTurn(t => t + 1) }, REEL_HOLD_MS)
    return () => window.clearInterval(id)
  }, [count])
  useEffect(() => { if (photos.length > 0 && count === 0) onFail?.() }, [photos.length, count, onFail])
  if (count === 0) return null
  const at = turn % count
  return (
    <span className={cn('relative block overflow-hidden', className)} data-testid="team-photo-reel">
      {shown.map((photo, i) => (
        <img
          key={photo.url}
          src={photo.url}
          alt={i === at ? photo.alt : ''}
          aria-hidden={i === at ? undefined : true}
          loading={i === 0 ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          onError={() => setFailed(f => [...f, photo.url])}
          className={cn('team-photo-drift absolute inset-0 h-full w-full object-cover transition-opacity duration-1000', i === at ? 'opacity-100' : 'opacity-0', i % 2 === 1 && 'team-photo-drift-back')}
          data-testid={i === at ? 'team-photo' : undefined}
        />
      ))}
      <span key={shown[at].url} className="team-photo-credit absolute bottom-1.5 right-1.5 max-w-[85%] truncate rounded-full bg-black/60 px-2 py-0.5 text-[11px] text-white">
        {shown[at].credit}
      </span>
      {count > 1 && (
        <span className="absolute bottom-2.5 left-3 flex gap-1" aria-hidden>
          {shown.map((photo, i) => (
            <span key={photo.url} className={cn('h-1.5 rounded-full bg-white transition-all duration-500', i === at ? 'w-4 opacity-100' : 'w-1.5 opacity-60')} />
          ))}
        </span>
      )}
    </span>
  )
}
