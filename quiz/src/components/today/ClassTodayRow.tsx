import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Ami } from '@/components/ami/Ami'
import { ProBadge } from '@/components/ProBadge'
import { OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, PRO_LOCKED_EDGE } from '@/components/ui/OutlineCard'
import { useClassRoomPeek } from '@/hooks/useClassRoom'
import { loadPodcastSources } from '@/hooks/usePodcastEpisode'
import { classPath } from '@/lib/classes'
import { isCurrentClip, podcastClipKey } from '@/lib/podcast'
import type { WikiExamSyllabus } from '@/lib/wikiParser'
import { cn } from '@/lib/utils'

/**
 * The exam in focus's class with Ami, on Today (docs/classes.md §6.5): one
 * class per exam, on demand. It says who is in it now, read off the room's
 * presence without joining it, so a reader can see a class running before
 * opening it. For a reader without Pro it is the dashed edge of a locked Pro
 * feature, and leads to Upgrade. Drawn only for an exam with a concept the
 * class can teach (a brief recorded and current).
 */
export function ClassTodayRow({ syllabus, examKey, pro, className }: { syllabus: WikiExamSyllabus; examKey: string; pro: boolean; className?: string }) {
  const teachable = useTeachable(syllabus)
  const peek = useClassRoomPeek(examKey, pro && teachable)
  if (!teachable || !syllabus.fileName) return null
  const line = !pro ? 'Ami teaches your exam out loud, and the room votes on what comes next'
    : peek.inRoom > 0
      ? `${peek.inRoom} in it now${peek.on ? `, on ${peek.on}` : ''}`
      : "No one's in it. Start it, and the room chooses where it goes"
  return (
    <Link
      to={pro ? classPath(syllabus.fileName) : '/upgrade'}
      className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'flex min-h-[64px] w-full items-center gap-3.5 px-4 py-2.5 lg:rounded-[22px] lg:px-6', !pro && PRO_LOCKED_EDGE, className)}
      data-testid="class-today"
    >
      <span className="h-12 w-12 shrink-0"><Ami state="resting" size="card" /></span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-2 text-[17px] font-medium">
          Class with Ami{!pro && <ProBadge />}
          {pro && peek.inRoom > 0 && <span className="h-2 w-2 rounded-full bg-foreground" aria-label="Running now" />}
        </span>
        <span className="text-sm">{line}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
    </Link>
  )
}

/** Whether any concept of the syllabus has its brief recorded and current. */
function useTeachable(syllabus: WikiExamSyllabus): boolean {
  const [teachable, setTeachable] = useState(false)
  useEffect(() => {
    let live = true
    void loadPodcastSources().then(src => {
      if (!live || !src) return
      const names = syllabus.topics.flatMap(t => t.concepts.map(c => c.name))
      setTeachable(names.some(name => {
        const key = podcastClipKey('brief', name)
        const clip = src.clips[key]
        return !!clip && clip.d > 0 && isCurrentClip(key, clip.h, src.scripts)
      }))
    })
    return () => { live = false }
  }, [syllabus])
  return teachable
}
