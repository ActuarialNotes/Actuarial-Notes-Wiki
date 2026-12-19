import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Users } from 'lucide-react'
import { OUTLINE_TILE, OUTLINE_TILE_PRESSABLE } from '@/components/ui/OutlineCard'
import { COMMUNITY_EVENTS } from '@/data/communityEvents'
import { COMMUNITY_PLACES } from '@/data/communityPlaces'
import { useCommunity } from '@/hooks/useCommunity'
import { cityFromTimeZone, todayCardLine } from '@/lib/community/hub'
import { homeCities, localDay } from '@/lib/community/places'
import { eventLists, groupLists } from '@/lib/community/screen'
import { cn } from '@/lib/utils'

const CITIES = homeCities(COMMUNITY_PLACES, COMMUNITY_EVENTS)

function timeZone(): string | null {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone ?? null
  } catch {
    return null
  }
}

/**
 * Community on Today (docs/community.md, "Today's card"): drawn only once
 * Community is out of Preview (COMMUNITY_TODAY_CARD). It names the next
 * meeting within reach of the reader's city in the next three months, or how
 * many groups meet near it, and opens Community. The city is the one chosen on
 * Community, else the one the time zone suggests.
 */
export function CommunityTodayRow({ className }: { className?: string }) {
  const home = useCommunity(s => s.home)
  const radiusKm = useCommunity(s => s.radiusKm)
  const city = useMemo(() => home ?? cityFromTimeZone(timeZone(), CITIES), [home])
  const today = localDay(new Date())
  const says = useMemo(() => {
    const events = eventLists(COMMUNITY_EVENTS, today, city, radiusKm)
    const groups = groupLists(COMMUNITY_PLACES, city, radiusKm)
    return todayCardLine(events.near, groups.near.length, city?.label ?? null, today)
  }, [city, radiusKm, today])
  return (
    <Link
      to="/community"
      className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'block w-full rounded-[22px] px-4 py-3.5 lg:px-6', className)}
      data-testid="community-today"
    >
      <span className="flex min-h-[48px] items-center gap-3.5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground">
          <Users className="h-5 w-5" strokeWidth={2.25} aria-hidden />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[17px] font-semibold leading-tight">{says.title ?? 'Community'}</span>
          <span className="mt-0.5 text-[15px] leading-snug">{says.line}</span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
      </span>
    </Link>
  )
}
