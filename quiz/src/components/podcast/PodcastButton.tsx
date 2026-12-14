import { useEffect, useState } from 'react'
import { Gem, Headphones, Pause } from 'lucide-react'
import { usePodcastEpisode } from '@/hooks/usePodcastEpisode'
import { usePodcast } from '@/stores/podcastStore'
import { episodeMinutesLabel } from '@/lib/podcast'
import { PODCAST_ENABLED } from '@/lib/featureFlags'
import type { StudyPlan } from '@/lib/studyPlan'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { PODCAST_GEMS, PODCAST_GEMS_EVENT, podcastGemsClaimed } from '@/lib/podcastGems'

/**
 * Today's Study Plan's way into the daily podcast (docs/daily-podcast.md):
 * "Listen to today's plan · 11 min". It renders nothing until there is an
 * episode to play — none of today's concepts recorded yet is no button, not a
 * disabled one. It is only ever drawn for a Pro reader, as the plan is Pro:
 * the Today card's secondary button, outlined, under Start. Until the day's
 * episode on this exam has been heard to the end it carries the gems that pays
 * (lib/podcastGems.ts).
 */
export function PodcastButton({ plan, examKey, examLabel, className }: { plan: StudyPlan | null; examKey: string; examLabel: string; className?: string }) {
  const episode = usePodcastEpisode(plan, examKey, examLabel, PODCAST_ENABLED)
  const play = usePodcast(s => s.play)
  const loaded = usePodcast(s => s.episode)
  const playing = usePodcast(s => s.playing)
  const toggle = usePodcast(s => s.toggle)
  const takeRequest = usePodcast(s => s.takeRequest)

  // The daily email's "Listen" link: open the episode as soon as it exists.
  useEffect(() => {
    if (episode && takeRequest(examKey)) play(episode, 'email')
  }, [episode, examKey, play, takeRequest])

  const gemsPaid = useGemsPaid(examKey, episode?.date ?? null)

  if (!episode) return null
  const isThis = loaded?.examKey === examKey && loaded.date === episode.date
  const nowPlaying = isThis && playing

  const minutes = episodeMinutesLabel(episode.seconds)
  const concepts = episode.concepts === 1 ? '1 concept' : `${episode.concepts} concepts`

  return (
    <Button
      variant="edge"
      size="lg"
      onClick={() => (nowPlaying ? toggle() : play(episode, 'dashboard'))}
      data-testid="podcast-play"
      title={concepts}
      className={cn('h-[52px] w-full gap-2 text-base', className)}
    >
      {nowPlaying
        ? <Pause className="h-[18px] w-[18px] fill-current" aria-hidden />
        : <Headphones className="h-[18px] w-[18px]" aria-hidden />}
      {nowPlaying ? 'Playing today\'s plan' : 'Listen to today\'s plan'}
      <span className="font-normal tabular-nums">· {minutes}</span>
      {!gemsPaid && (
        <span className="inline-flex items-center gap-1 font-normal tabular-nums" aria-label={`${PODCAST_GEMS} gems for hearing it to the end`}>
          · <Gem className="h-4 w-4" strokeWidth={1.75} aria-hidden />{PODCAST_GEMS}
        </span>
      )}
    </Button>
  )
}

/** Whether the day's podcast gems on an exam are paid, kept up as they are. */
function useGemsPaid(examKey: string, day: string | null): boolean {
  const [paid, setPaid] = useState(() => (day ? podcastGemsClaimed(examKey, day) : false))
  useEffect(() => {
    if (!day) return
    setPaid(podcastGemsClaimed(examKey, day))
    const onPaid = (e: Event) => {
      if ((e as CustomEvent<{ examKey: string }>).detail?.examKey === examKey) setPaid(true)
    }
    window.addEventListener(PODCAST_GEMS_EVENT, onPaid)
    return () => window.removeEventListener(PODCAST_GEMS_EVENT, onPaid)
  }, [examKey, day])
  return paid
}
