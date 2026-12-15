// The pictures and icons a Community Project is drawn with (lib/teamMedia.ts):
// the lucide icon behind each `TeamIcon`, an icon in an outlined tile, and a
// vault picture — a concept's figure or a resource page's cover — that hides
// itself if it fails to load rather than leaving a broken image.

import { useMemo, useState } from 'react'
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
