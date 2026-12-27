import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { PlayButton, SkipButton } from '@/components/podcast/PlayerControls'
import { TakeQuizButton } from '@/components/podcast/TakeQuizButton'
import { usePodcast, type PodcastEpisode } from '@/stores/podcastStore'
import { chapterIndexAt, clockLabel } from '@/lib/podcast'
import { cn } from '@/lib/utils'

// Focus mode keeps only the words at full strength, as Flashcards' does: every
// control fades to this and comes back while it is pointed at (on a device
// that can point) or reached by keyboard.
const FOCUS_QUIET =
  'opacity-25 transition-opacity duration-300 [@media(hover:hover)]:hover:opacity-100 focus-visible:opacity-100 has-[:focus-visible]:opacity-100'

/**
 * The podcast's focus mode (docs/daily-podcast.md, "Focus mode"): the
 * read-along alone on the ground, the whole screen, in larger type, with the
 * player cut down to a line of progress and back, play and forward at the
 * foot, faded until pointed at. Esc, F or the X leave it, back to the episode
 * popup where it was. Space plays and pauses; the arrows skip 15 seconds.
 * `children` is the read-along, which scrolls in this dialog while it is open.
 */
export function PodcastFocus({ episode, onExit, children }: { episode: PodcastEpisode; onExit: () => void; children: ReactNode }) {
  const time = usePodcast(s => s.time)
  const toggle = usePodcast(s => s.toggle)
  const skip = usePodcast(s => s.skip)
  const status = usePodcast(s => s.status)
  const ended = usePodcast(s => s.ended)
  const panelRef = useRef<HTMLDivElement>(null)
  const onExitRef = useRef(onExit)
  onExitRef.current = onExit

  const index = chapterIndexAt(episode.chapters, time)
  const progress = episode.seconds > 0 ? Math.min(1, time / episode.seconds) : 0

  useEffect(() => {
    panelRef.current?.focus()
    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target as HTMLElement | null
      const onControl = !!target?.closest('button, a, input, textarea, select, [contenteditable="true"]')
      if (e.key === 'Escape' || e.key === 'f' || e.key === 'F') {
        e.preventDefault()
        e.stopPropagation()
        onExitRef.current()
        return
      }
      if (onControl) return
      if (status !== 'ready') return
      if (e.key === ' ') { e.preventDefault(); toggle() }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); skip(-15) }
      else if (e.key === 'ArrowRight') { e.preventDefault(); skip(15) }
    }
    document.addEventListener('keydown', onKeyDown, true)
    return () => document.removeEventListener('keydown', onKeyDown, true)
  }, [toggle, skip, status])

  return (
    <OverlayPortal>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Focus mode · Today's episode · ${episode.examLabel}`}
        tabIndex={-1}
        data-testid="podcast-focus"
        className="fixed inset-0 z-[85] overflow-y-auto overscroll-contain bg-ground text-foreground outline-none"
      >
        <button
          type="button"
          onClick={onExit}
          data-sound="none"
          aria-label="Exit focus mode"
          title="Exit focus mode (Esc)"
          className={cn('fixed right-4 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-ground hover:bg-foreground/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring', FOCUS_QUIET)}
        >
          <X className="h-5 w-5" aria-hidden />
        </button>

        {/* The words, larger, with room at the foot for the controls. */}
        <div className="mx-auto w-full max-w-3xl px-6 pb-48 pt-16 sm:px-10 [&_.class-board]:text-[22px] sm:[&_.class-board]:text-[24px] [&_[data-tok]]:scroll-mb-40 [&_[data-tok]]:scroll-mt-24">
          {children}
          <TakeQuizButton episode={episode} className="mt-8" />
        </div>

        <div className={cn('fixed inset-x-0 bottom-0 z-10 bg-ground pb-[max(1rem,env(safe-area-inset-bottom))]', FOCUS_QUIET)}>
          <div className="h-[3px] w-full bg-border" aria-hidden>
            <div className="h-full bg-foreground" style={{ width: `${progress * 100}%` }} />
          </div>
          <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-6 pt-3 sm:px-10">
            <span className="w-24 text-[15px] tabular-nums">{index >= 0 ? `${index + 1} of ${episode.chapters.length}` : ''}</span>
            <div className="flex items-center gap-4">
              <SkipButton seconds={-15} />
              <PlayButton size="lg" outline={ended} />
              <SkipButton seconds={15} />
            </div>
            <span className="w-24 text-right text-[15px] tabular-nums">{clockLabel(episode.seconds - time)}</span>
          </div>
        </div>
      </div>
    </OverlayPortal>
  )
}
