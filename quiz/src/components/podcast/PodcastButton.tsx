import { useEffect } from 'react'
import { Headphones, Pause } from 'lucide-react'
import { usePodcastEpisode } from '@/hooks/usePodcastEpisode'
import { episodeId, usePodcast } from '@/stores/podcastStore'
import { episodeMinutesLabel } from '@/lib/podcast'
import { PODCAST_ENABLED } from '@/lib/featureFlags'
import type { StudyPlan } from '@/lib/studyPlan'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/**
 * Today's Study Plan's way into the daily podcast (docs/daily-podcast.md):
 * "Listen to today's plan · 11 min". It renders nothing until there is an
 * episode to play — none of today's concepts recorded yet is no button, not a
 * disabled one. It is only ever drawn for a Pro reader, as the plan is Pro:
 * the Today card's secondary button, outlined, under Start. It reads the
 * concepts that card lists (`concepts`). It says nothing of
 * the gems hearing it pays (lib/podcastGems.ts): beside the minutes, "💎 20" read
 * as a price. The player says so once they are paid.
 */
export function PodcastButton({ plan, concepts, examKey, examLabel, className }: { plan: StudyPlan | null; concepts: string[]; examKey: string; examLabel: string; className?: string }) {
  const episode = usePodcastEpisode(plan, concepts, examKey, examLabel, PODCAST_ENABLED)
  const play = usePodcast(s => s.play)
  const loaded = usePodcast(s => s.episode)
  const playing = usePodcast(s => s.playing)
  const toggle = usePodcast(s => s.toggle)
  const takeRequest = usePodcast(s => s.takeRequest)

  // The daily email's "Listen" link: open the episode as soon as it exists.
  useEffect(() => {
    if (episode && takeRequest(examKey)) play(episode, 'email')
  }, [episode, examKey, play, takeRequest])

  if (!episode) return null
  const isThis = !!loaded && episodeId(loaded) === episodeId(episode)
  const nowPlaying = isThis && playing

  const minutes = episodeMinutesLabel(episode.seconds)
  const title = episode.concepts === 1 ? '1 concept' : `${episode.concepts} concepts`

  return (
    <Button
      variant="edge"
      size="lg"
      onClick={() => (nowPlaying ? toggle() : play(episode, 'dashboard'))}
      data-testid="podcast-play"
      title={title}
      className={cn('h-[52px] w-full gap-2 text-base', className)}
    >
      {nowPlaying
        ? <Pause className="h-[18px] w-[18px] fill-current" aria-hidden />
        : <Headphones className="h-[18px] w-[18px]" aria-hidden />}
      {nowPlaying ? 'Playing today\'s plan' : 'Listen to today\'s plan'}
      <span className="font-normal tabular-nums">· {minutes}</span>
    </Button>
  )
}
