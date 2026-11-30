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
 * class per exam, on demand. It says whether the class is live, read off the
 * room's presence without joining it: LIVE, the concept the room is on and how
 * many are in it, or that no one is yet. Every state leads to the class with
 * one word, Join (an empty room is started by the first reader to join). For a
 * reader without Pro it is the dashed edge of a locked Pro feature, and leads
 * to Upgrade. Drawn only for an exam with a concept the class can teach (a
 * brief recorded and current).
 */
export function ClassTodayRow({ syllabus, examKey, pro, className }: { syllabus: WikiExamSyllabus; examKey: string; pro: boolean; className?: string }) {
  const teachable = useTeachable(syllabus)
  const peek = useClassRoomPeek(examKey, pro && teachable)
  if (!teachable || !syllabus.fileName) return null
  const live = pro && peek.inRoom > 0
  return (
    <Link
      to={pro ? classPath(syllabus.fileName) : '/upgrade'}
      className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'block w-full rounded-[22px] px-4 py-3.5 lg:px-6', !pro && PRO_LOCKED_EDGE, className)}
      data-testid="class-today"
    >
      <span className="flex min-h-[48px] items-center gap-3.5">
        <span className="h-12 w-12 shrink-0"><Ami state="resting" size="card" /></span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="flex flex-wrap items-center gap-2 text-[17px] font-semibold leading-tight">
            Class with Ami
            {!pro && <ProBadge />}
            {live && <LiveTag />}
          </span>
          <span className="mt-0.5 text-[15px] leading-snug">
            {!pro ? 'Ami teaches your exam out loud'
              : live ? (peek.on ? <>On <span className="font-semibold">{peek.on}</span></> : 'Starting now')
                : "No one's in class yet. Join to get class started."}
          </span>
        </span>
        {pro && !live && <JoinMark />}
        {!pro && <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />}
      </span>
      {live && (
        <span className="mt-3 flex items-center gap-3 border-t border-border pt-3">
          <span className="whitespace-nowrap text-[22px] font-bold tabular-nums">
            {peek.inRoom}<span className="ml-1 text-[15px] font-medium">in it</span>
          </span>
          <JoinMark />
        </span>
      )}
    </Link>
  )
}

/** LIVE, as the pick: the inverted solid with a dot that pulses (still under reduced motion). */
function LiveTag() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-pick py-0.5 pl-2 pr-2.5 text-[13px] font-bold leading-tight text-pick-foreground">
      <span className="h-[7px] w-[7px] rounded-full bg-pick-foreground motion-safe:animate-pulse" aria-hidden />
      LIVE
    </span>
  )
}

/** Join, drawn as an edge button. The whole tile is the link, so this is its label, not a second control. */
function JoinMark() {
  return (
    <span className="ml-auto inline-flex h-11 shrink-0 items-center rounded-full border-[1.5px] border-foreground px-[18px] text-[15px] font-semibold">
      Join
    </span>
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
