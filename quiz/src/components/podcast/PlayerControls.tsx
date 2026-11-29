import { Loader2, Pause, Play, RotateCcw, RotateCw } from 'lucide-react'
import { usePodcast } from '@/stores/podcastStore'
import { cn } from '@/lib/utils'

// The podcast player's controls, shared by the episode popup, the pill and the
// read-along (components/podcast/).

/** The big round play button, filled: the player's one solid control. */
export function PlayButton({ size }: { size: 'sm' | 'lg' }) {
  const status = usePodcast(s => s.status)
  const playing = usePodcast(s => s.playing)
  const toggle = usePodcast(s => s.toggle)
  const icon = size === 'lg' ? 'h-6 w-6' : 'h-[18px] w-[18px]'
  return (
    <button
      type="button"
      onClick={toggle}
      disabled={status !== 'ready'}
      aria-label={playing ? 'Pause' : 'Play'}
      data-sound="none"
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        size === 'lg' ? 'h-16 w-16' : 'h-10 w-10',
      )}
    >
      {status === 'loading'
        ? <Loader2 className={cn(icon, 'animate-spin')} aria-hidden />
        : playing ? <Pause className={cn(icon, 'fill-current')} aria-hidden /> : <Play className={cn(icon, 'translate-x-0.5 fill-current')} aria-hidden />}
    </button>
  )
}

/** Back and forward 15 seconds. */
export function SkipButton({ seconds, size = 'lg' }: { seconds: 15 | -15; size?: 'sm' | 'lg' }) {
  const status = usePodcast(s => s.status)
  const skip = usePodcast(s => s.skip)
  const Icon = seconds < 0 ? RotateCcw : RotateCw
  return (
    <button
      type="button"
      onClick={() => skip(seconds)}
      disabled={status !== 'ready'}
      aria-label={seconds < 0 ? 'Back 15 seconds' : 'Forward 15 seconds'}
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full text-foreground hover:bg-muted disabled:opacity-40',
        size === 'lg' ? 'h-12 w-12' : 'h-10 w-10',
      )}
    >
      <Icon className={size === 'lg' ? 'h-6 w-6' : 'h-5 w-5'} aria-hidden />
    </button>
  )
}

