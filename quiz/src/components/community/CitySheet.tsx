// The reader's city (docs/community.md, "Near me"): the one control the
// Community screen's top row carries, and this popup it opens. A city is
// picked from the cities a group or an in-person event is in, or settled by
// "Use my location" as the one of those nearest where the browser says the
// reader is. Only the city is kept, never the location itself.

import { useId, useMemo, useState } from 'react'
import { LocateFixed, Search } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { ListPanel } from '@/components/ui/ListPanel'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { foldText } from '@/lib/appSearch'
import { nearestCity, RADIUS_OPTIONS, type Home } from '@/lib/community/places'
import { SwitchRow } from '@/components/you/rows'
import { countryFlag } from '@/lib/copyPlaces'
import { cn } from '@/lib/utils'
import { ROW_LINE } from './CommunityRows'
import { MAP_SEARCH } from './MapScreen'

export function CitySheet({
  cities,
  home,
  radiusKm,
  onHome,
  onRadius,
  counted,
  onClose,
}: {
  /**
   * "Count me on the map": the reader counted among the readers on their exam
   * and sitting in this city (`community_presence`). Absent for a visitor or a
   * reader with no exam; `on` null while it is read.
   */
  counted?: { on: boolean; examName: string; onChange: (on: boolean) => void }
  cities: readonly Home[]
  home: Home | null
  radiusKm: number | null
  /** `keepReach`: the reader chose the reach in this popup, so it stands. */
  onHome: (home: Home, opts?: { keepReach?: boolean }) => void
  onRadius: (km: number | null) => void
  onClose: () => void
}) {
  const titleId = useId()
  const [query, setQuery] = useState('')
  const [locating, setLocating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [reachChosen, setReachChosen] = useState(false)
  const canLocate = typeof navigator !== 'undefined' && 'geolocation' in navigator
  const shown = useMemo(() => {
    const q = foldText(query.trim())
    return q ? cities.filter(c => foldText(c.label).includes(q)) : cities
  }, [cities, query])

  const pick = (city: Home) => {
    onHome(city, { keepReach: reachChosen })
    onClose()
  }

  const locate = () => {
    setLocating(true)
    setError(null)
    navigator.geolocation.getCurrentPosition(
      pos => {
        setLocating(false)
        const city = nearestCity(cities, { lat: pos.coords.latitude, lng: pos.coords.longitude })
        if (city) pick(city)
      },
      () => {
        setLocating(false)
        setError('Your browser didn’t share a location. Pick a city instead.')
      },
      { maximumAge: 3_600_000, timeout: 10_000 },
    )
  }

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <PopupTitle id={titleId}>Your city</PopupTitle>
      <div className="flex flex-col gap-2.5">
        <label className="relative block">
          <span className="sr-only">Search cities</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search cities"
            data-testid="community-city-search"
            className={MAP_SEARCH}
          />
        </label>
        {canLocate && (
          <button type="button" onClick={locate} disabled={locating} className={cn(buttonVariants({ variant: 'edge' }), 'w-full gap-2')}>
            <LocateFixed className="h-[18px] w-[18px]" strokeWidth={2.25} aria-hidden />
            {locating ? 'Finding your city…' : 'Use my location'}
          </button>
        )}
        {error && <p className="text-sm" role="status">{error}</p>}
      </div>

      <div role="radiogroup" aria-label="How far" className="grid grid-cols-4 gap-1 rounded-full surface-card p-1">
        {RADIUS_OPTIONS.map(o => {
          const on = o.km === radiusKm
          return (
            <button
              key={String(o.km)}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => {
                setReachChosen(true)
                onRadius(o.km)
              }}
              className={cn(
                'h-10 whitespace-nowrap rounded-full px-1 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                on ? 'bg-pick text-pick-foreground' : 'hover:bg-foreground/5',
              )}
            >
              {o.label}
            </button>
          )
        })}
      </div>

      {counted && home && (
        <div className="flex flex-col gap-1.5" data-testid="community-count-me">
          <ListPanel>
            <SwitchRow label="Count me on the map" on={counted.on} onChange={counted.onChange} testId="community-count-me-switch" />
          </ListPanel>
          <p className="text-sm leading-normal">
            Adds one to the readers on {counted.examName} in {home.label.split(',')[0]}. No one sees who: a city shows from five readers up.
          </p>
        </div>
      )}

      {shown.length > 0 ? (
        <ListPanel>
          {shown.map(c => {
            const on = home?.label === c.label
            return (
              <button
                key={c.label}
                type="button"
                onClick={() => pick(c)}
                aria-pressed={on}
                data-testid="community-city"
                className={cn(
                  'relative flex min-h-[52px] w-full items-center justify-between gap-3 px-4 text-left text-base font-semibold hover:bg-foreground/5',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                  ROW_LINE, 'before:left-4',
                )}
              >
                {c.country && <span aria-hidden className="w-5 shrink-0 text-center text-lg leading-none">{countryFlag(c.country)}</span>}
                <span className="min-w-0 flex-1 truncate">{c.label}</span>
                {on && <CheckMark className="h-5 w-5" label="Your city" />}
              </button>
            )
          })}
        </ListPanel>
      ) : (
        <p className="text-base">No city by that name. Try a nearby one.</p>
      )}
    </Popup>
  )
}
