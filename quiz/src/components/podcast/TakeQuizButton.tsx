import { useLocation, useNavigate } from 'react-router-dom'
import { usePodcast, type PodcastEpisode } from '@/stores/podcastStore'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/**
 * What the episode's last sentence asks for ("When you're ready, take today's
 * quiz"), once it has been said: Today's session, started as its own Start
 * does (`startSession` in pages/Dashboard.tsx). It ends the episode, and goes
 * again if the reader plays or scrubs back.
 */
export function TakeQuizButton({ episode, className }: { episode: PodcastEpisode; className?: string }) {
  const ended = usePodcast(s => s.ended)
  const stop = usePodcast(s => s.stop)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  if (!ended) return null

  const take = () => {
    stop()
    navigate('/dashboard', { state: { startSession: episode.examKey }, replace: pathname === '/dashboard' })
  }
  return (
    <Button size="main" onClick={take} data-testid="podcast-take-quiz" className={cn('w-full', className)}>
      Take today's quiz
    </Button>
  )
}
